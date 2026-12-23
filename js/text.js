/* text.js: turns the short markup used in the lesson files into HTML.
   Text:  $math$   **new word**   [b:blue] [p:purple] [o:orange] [r:red] [g:green]
   Math:  \frac{a}{b}  \sqrt{x}  x_0  x^2  5.0~m/s (unit)  \b{} \p{} \o{} \r{} \g{} colors  \t{plain words}  \vec{F} */
(function () {
  "use strict";
  const UPRIGHT = new Set(["sin", "cos", "tan", "max", "min", "net", "avg", "top", "bot", "cm"]);
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function math(src) {
    let i = 0;
    const RAD = '<svg class="radsvg" viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.5 12 L3 10.5 L6 19 L9.7 0.8" vector-effect="non-scaling-stroke"/></svg>';
    function group(inSub) {
      while (src[i] === " ") i++;
      /* without braces, only ONE letter or digit belongs to the subscript: μ_kF_N is μ_k times F_N */
      if (inSub && /[A-Za-z0-9]/.test(src[i])) { const c = src[i++]; return /[A-Za-z]/.test(c) ? `<i>${c}</i>` : c; }
      if (src[i] !== "{") return one(inSub);
      i++;
      const out = parse("}", inSub);
      i++;
      return out;
    }
    function rawGroup() {
      const end = src.indexOf("}", i);
      const s = src.slice(i + 1, end);
      i = end + 1;
      return esc(s);
    }
    function one(inSub) {
      const c = src[i];
      if (c === "\\") {
        const name = /^[a-zA-Z]+/.exec(src.slice(i + 1))[0];
        i += name.length + 1;
        if (name === "frac") {
          const a = group(), b = group();
          return `<span class="frac"><span class="num">${a}</span><span class="sr"> over </span><span class="den">${b}</span></span>`;
        }
        if (name === "sqrt") return `<span class="sqrt"><span class="sr">square root of </span>${RAD}<span class="arg">${group()}</span></span>`;
        if (name === "vec") return `<span class="vec">${group()}</span>`;
        if (UPRIGHT.has(name)) return `<span class="u">${name}</span>\u202f`;
        if (name === "t") return `<span class="u">${rawGroup()}</span>`;
        if ("bprgo".includes(name) && name.length === 1) return `<span class="c-${name}">${group()}</span>`;
        throw new Error("Unknown math command \\" + name + " in: " + src);
      }
      if (c === "_") { i++; return `<sub>${group(true)}</sub>`; }
      if (c === "^") { i++; return `<sup>${group(true)}</sup>`; }
      if (c === "~") {
        const u = /^[^\s{}(),=;|\\]+/.exec(src.slice(i + 1))[0];
        i += u.length + 1;
        return `<span class="u">\u202f${esc(u)}</span>`;
      }
      if (c === "-") { i++; return "−"; }
      const word = /^[A-Za-z]+/.exec(src.slice(i));
      if (word) {
        i += word[0].length;
        if (UPRIGHT.has(word[0])) return `<span class="u">${word[0]}</span>` + (/^(sin|cos|tan)$/.test(word[0]) ? "\u202f" : "");
        return inSub && word[0].length > 1 ? `<span class="u">${word[0]}</span>` : `<i>${word[0]}</i>`;
      }
      i++;
      if (/[α-ω]/.test(c) && c !== "π") return `<i>${c}</i>`;
      return esc(c);
    }
    function parse(end, inSub) {
      let out = "";
      while (i < src.length && src[i] !== end) out += one(inSub);
      if (end && i >= src.length) throw new Error("Missing } in: " + src);
      return out;
    }
    return `<span class="m">${parse(null)}</span>`;
  }

  function rich(s) {
    const bits = [];
    s = s.replace(/\$([^$]+)\$/g, (_, m) => { bits.push(math(m)); return "\u0001" + (bits.length - 1) + "\u0002"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<b class="term">$1</b>')
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\[([bprgo]):([^\]]+)\]/g, '<span class="c-$1">$2</span>');
    return s.replace(/\u0001(\d+)\u0002/g, (_, n) => bits[+n]);
  }

  window.math = math;
  window.rich = rich;
  window.R = String.raw;
  window.LESSONS = [];
})();
