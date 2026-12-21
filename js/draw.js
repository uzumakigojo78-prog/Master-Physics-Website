/* draw.js: small SVG toolkit for every diagram on the site. */
(function () {
  "use strict";
  const f = n => (Math.round(n * 100) / 100);
  const rad = d => d * Math.PI / 180;

  /* "F_N = 20 N" becomes text with a real subscript */
  function sub(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/_(\{[^}]+\}|[A-Za-z0-9])/g, (_, x) => `<tspan dy="4" font-size="74%">${x.replace(/[{}]/g, "")}</tspan><tspan dy="-4">\u200b</tspan>`);
  }
  const plain = s => String(s).replace(/_\{?([^}\s=]+)\}?/g, " $1");

  function svg(w, h, body, title, cls) {
    return `<svg class="dia ${cls || ""}" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${plain(title).replace(/"/g, "&quot;")}">${body}</svg>`;
  }
  function txt(x, y, s, o) {
    o = o || {};
    return `<text x="${f(x)}" y="${f(y)}" class="${o.c || ""}" text-anchor="${o.a || "middle"}"${o.s ? ` font-size="${o.s}"` : ""}${o.b ? ' font-weight="700"' : ""}${o.rot ? ` transform="rotate(${o.rot} ${f(x)} ${f(y)})"` : ""}>${sub(s)}</text>`;
  }
  const line = (x1, y1, x2, y2, c) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${c || "ln"}"/>`;
  const rect = (x, y, w, h, c, r) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r === undefined ? 3 : r}" class="${c || "obj"}"/>`;
  const circ = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" class="${c || "obj"}"/>`;
  const path = (d, c) => `<path d="${d}" class="${c || "ln"}"/>`;
  const poly = (pts, c) => `<polyline points="${pts.map(p => f(p[0]) + "," + f(p[1])).join(" ")}" class="${c || "ln"}"/>`;
  const area = (pts, c) => `<polygon points="${pts.map(p => f(p[0]) + "," + f(p[1])).join(" ")}" class="${c || "shade"}"/>`;

  /* arrow; c = f-w weight, f-n normal, f-t push/pull/tension/spring, f-f friction, mv velocity, ma acceleration */
  function arr(x1, y1, x2, y2, c, label, o) {
    o = o || {};
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 1.5) return "";
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L, hd = Math.min(o.head || 11, L * 0.7), hw = hd * 0.55;
    const bx = x2 - ux * hd, by = y2 - uy * hd;
    let s = `<g class="arrow ${c}"><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}"/>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(bx - uy * hw)},${f(by + ux * hw)} ${f(bx + uy * hw)},${f(by - ux * hw)}"/>`;
    if (label) {
      let lx, ly, a = "middle";
      if (o.lx !== undefined) { lx = o.lx; ly = o.ly; a = o.a || "middle"; }
      else if (Math.abs(uy) > 0.9) { lx = x2 + 10; ly = y2 + (uy > 0 ? 2 : 8); a = "start"; }
      else if (Math.abs(uy) < 0.15) { lx = x2; ly = y2 - 12; if (L < 60) { a = ux > 0 ? "start" : "end"; lx = x2 + ux * 7; ly = y2 + 5; } }
      else { lx = x2 + ux * 8; ly = y2 + uy * 14 + 4; a = ux > 0 ? "start" : "end"; }
      s += txt(lx, ly, label, { a, b: true });
    }
    return s + "</g>";
  }

  function ground(x1, x2, y) {
    let s = line(x1, y, x2, y, "ln");
    for (let x = x1 + 6; x < x2; x += 12) s += line(x, y, x - 6, y + 7, "hair");
    return s;
  }

  /* Free body diagram. forces: [label, angle in degrees from +x, size, class, {optional label place}] */
  function fbd(name, forces, o) {
    o = o || {};
    const W = o.w || 340, H = o.h || 270, cx = o.cx || W / 2, cy = o.cy || H / 2, max = o.max || Math.max(...forces.map(q => q[2])), len = o.len || 88;
    let s = "";
    if (o.ramp !== undefined) {
      const t = rad(o.ramp), c = Math.cos(t), n = Math.sin(t);
      s += `<g transform="rotate(${-o.ramp} ${cx} ${cy})">${rect(cx - 24, cy - 16, 48, 32, "ghost")}${line(cx - 120, cy + 17, cx + 120, cy + 17, "dash")}</g>`;
    } else if (o.shape === "ball") s += circ(cx, cy, 17, "ghost");
    else if (o.shape !== "none") s += rect(cx - 26, cy - 18, 52, 36, "ghost");
    const words = [];
    const say = d => { d = ((d % 360) + 360) % 360; const off = Math.min(d % 90, 90 - d % 90); if (off > 2) { const up = d < 180, rt = d < 90 || d > 270, k = Math.round(d % 180 > 90 ? 180 - d % 180 : d % 180); return `${up ? "up" : "down"} and to the ${rt ? "right" : "left"}, ${k} degrees ${up ? "above" : "below"} horizontal`; } return ["right", "up and right", "up", "up and left", "left", "down and left", "down", "down and right"][Math.round(d / 45) % 8]; };
    forces.forEach(q => {
      const L = Math.max(o.min || 16, q[2] / max * len), t = rad(q[1]);
      const e = q[4] || {};
      const x0 = cx + (e.dx || 0), y0 = cy + (e.dy || 0);
      const x2 = x0 + L * Math.cos(t), y2 = y0 - L * Math.sin(t);
      s += arr(x0, y0, x2, y2, q[3], q[0], e.lx !== undefined ? { lx: x2 + e.lx, ly: y2 + e.ly, a: e.a } : {});
      words.push(plain(q[0]) + " points " + say(q[1]));
    });
    s += circ(cx, cy, 4.5, "dot");
    return `<div class="fbd">${svg(W, H, s, "Free body diagram of " + name + ". " + words.join(". ") + ".")}<p class="fbdname">${o.cap || "Forces on " + name}</p></div>`;
  }

  /* axes with a data-to-pixel map */
  function plot(o) {
    const { x, y, w, h, xr, yr } = o;
    const X = v => x + (v - xr[0]) / (xr[1] - xr[0]) * w;
    const Y = v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
    const y0 = yr[0] <= 0 && yr[1] >= 0 ? 0 : yr[0];
    let s = "";
    (o.xt || []).forEach(v => { s += line(X(v), y, X(v), y + h, "grid"); if (v !== 0 || yr[0] >= 0) s += txt(X(v), (o.xtBottom ? y + h : Y(y0)) + 16, String(v).replace("-", "−"), { c: "tick" }); });
    (o.yt || []).forEach(v => { s += line(x, Y(v), x + w, Y(v), "grid") + txt(x - 7, Y(v) + 4, String(v).replace("-", "−"), { c: "tick", a: "end" }); });
    s += line(x, y, x, y + h, "axis") + line(x, Y(y0), x + w, Y(y0), "axis");
    if (o.xl) s += txt(x + w, (o.xtBottom || yr[0] >= 0 ? y + h : Y(y0)) + (o.xt && o.xt.length ? 33 : 18), o.xl, { a: "end", c: "lab" });
    if (o.yl) s += txt(x - (o.yt && o.yt.length ? 30 : 0), y - 10, o.yl, { a: "start", c: "lab" });
    return { X, Y, s };
  }

  function spring(x1, y1, x2, y2, n, amp) {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    n = n || 9; amp = amp || 8;
    const pts = [[x1, y1]], lead = Math.min(8, L * 0.08);
    for (let k = 0; k <= n * 2; k++) {
      const d = lead + (L - 2 * lead) * (k / (n * 2)), a = k === 0 || k === n * 2 ? 0 : (k % 2 ? amp : -amp);
      pts.push([x1 + ux * d - uy * a, y1 + uy * d + ux * a]);
    }
    pts.push([x2, y2]);
    return poly(pts, "coil");
  }

  /* energy bars. data: [{name, K, U, Q}], each in blocks out of max. Null values draw no bar. */
  function bars(data, o) {
    o = o || {};
    const bw = 26, gap = 10, set = 3 * bw + 2 * gap + 34, W = data.length * set + 30, H = 190, base = 150, top = 24, max = o.max;
    let s = line(12, base, W - 12, base, "axis");
    data.forEach((d, i) => {
      const x0 = 28 + i * set;
      [["K", d.K, "bar-k"], [o.uName || "U", d.U, "bar-u"], ["heat", d.Q, "bar-q"]].forEach((b, j) => {
        if (b[0] === "heat" && o.noHeat) return;
        const x = x0 + j * (bw + gap), h = (b[1] || 0) / max * (base - top);
        if (h > 0) s += rect(x, base - h, bw, h, b[2], 0);
        else s += line(x, base - 1, x + bw, base - 1, "ln");
        s += txt(x + bw / 2, base - h - 6, b[3] || (b[1] + (o.unit || "")), { c: "tick" }) + txt(x + bw / 2, base + 16, b[0], { c: "tick" });
      });
      s += txt(x0 + (o.noHeat ? bw + gap / 2 : 1.5 * bw + gap), base + 34, d.name, { b: true });
    });
    return svg(W, H, s, o.title || "Energy bar charts");
  }

  window.D = { svg, txt, line, rect, circ, path, poly, area, arr, ground, fbd, plot, spring, bars, rad, f };
  window.HATCH = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" class="hatch-bg"/><line x1="0" y1="0" x2="0" y2="7" class="hatch-ln"/></pattern></defs></svg>';
})();
