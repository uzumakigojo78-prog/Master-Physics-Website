# Master Physics Website

An interactive study site for AP Physics 1, Units 1 to 3 (kinematics, forces, and work, energy and power).

**Live site: https://uzumakigojo78-prog.github.io/Master-Physics-Website/**

You can also download this repo and open `index.html` in any browser. There is nothing to install and no login. Ratings and answers are saved in that browser.

## What is in it

- 19 lessons, topics 1.1 to 3.5
- 6 labs with sliders
- 170 problem types, each with a plan and a full worked example
- 111 derivations, step by step
- 93 multiple-choice questions and 4 free-response questions with scoring guides
- Tests with 38 extra questions, scored by lesson, with what to study first
- An energy bar chart builder with 11 situations
- A Methods page, a Mistakes page, and a table that matches class lessons to College Board topics
- A formula sheet and a page to rate each topic

All numerical answers use g = 10 m/s².

## Where things are

| File | What it holds |
| --- | --- |
| `js/unit1.js`, `unit2a.js`, `unit2b.js`, `unit3.js` | lessons |
| `js/types1.js`, `types2.js`, `types3.js` | problem types |
| `js/derive.js`, `derive2.js` | derivations |
| `js/practice.js` | practice questions |
| `js/testbank.js`, `tests.js` | test questions and the Tests page |
| `js/classwork.js` | Methods, Mistakes, the bar chart builder and the class table |
| `js/labs.js` | the six labs |
| `js/text.js`, `js/draw.js` | math layout and diagrams |
| `js/app.js` | pages, menu, quizzes and saving |

## Tests

- `node tests/recalculate.cjs` works out the printed arithmetic again and compares it.
- `node tests/browser.mjs` clicks through the site in Chrome. It needs `npm install --no-save playwright-core`.

## License

The code and the written content are under the [MIT License](LICENSE). Free to use, copy and change, with the copyright notice kept.

The fonts in `fonts/` (Jost, Atkinson Hyperlegible Next and STIX Two Text) are not covered by the MIT License. Each is under the SIL Open Font License 1.1, and the license texts are in that folder.

AP and College Board are trademarks of the College Board, which is not affiliated with this project and does not endorse it.
