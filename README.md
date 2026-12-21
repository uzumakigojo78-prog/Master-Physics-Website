# Master Physics Website

An interactive study site for AP Physics 1, Units 1 to 3 (kinematics, forces, and work, energy and power).

Open `index.html` in any browser. There is nothing to install and no login. Ratings and answers are saved in that browser.

## What is in it

- 19 lessons, topics 1.1 to 3.5
- 6 labs with sliders
- 111 problem types, each with a plan and a full worked example
- 94 derivations, step by step
- 93 multiple-choice questions and 4 free-response questions with scoring guides
- A formula sheet and a page to rate each topic

All numerical answers use g = 10 m/s².

## Where things are

| File | What it holds |
| --- | --- |
| `js/unit1.js`, `unit2a.js`, `unit2b.js`, `unit3.js` | lessons |
| `js/types1.js`, `types2.js` | problem types |
| `js/derive.js` | derivations |
| `js/practice.js` | practice questions |
| `js/labs.js` | the six labs |
| `js/text.js`, `js/draw.js` | math layout and diagrams |
| `js/app.js` | pages, menu, quizzes and saving |

## Tests

- `node tests/recalculate.cjs` works out the printed arithmetic again and compares it.
- `node tests/browser.mjs` clicks through the site in Chrome. It needs `npm install --no-save playwright-core`.

Fonts: Jost, Atkinson Hyperlegible Next and STIX Two Text, all under the SIL Open Font License.
