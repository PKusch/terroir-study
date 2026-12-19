# Contributing

The most useful thing you can send is something the app gets wrong: a wine fact
that is off, a quiz question whose answer is not right, or a region whose map or
grapes are misplaced. There is a "wrong fact" issue form for exactly this — give
the region or question and what it should say, with a source if you have one.

## Where things live

- `src/data/` holds the facts: regions and their climate, soils and grapes;
  the grape profiles; the place coordinates; and the quiz questions. This is
  what to fix for a wrong fact.
- `src/*.js` is the pure logic — quiz progress and spaced repetition, the taste
  marker, backups, the map maths — with no React or browser, so it is tested
  directly.
- Colours: small text must read at 4.5 to 1 or better on the dark
  backgrounds. Use the shades in `src/Figure.jsx` (`ink`); a test checks them.
- `src/*.jsx` is the screens. Every form field on them needs a name a screen
  reader can read out (a `<label htmlFor>`, an `aria-label`, or a label wrapped
  round a tick box); a test checks this. Another test fails if any file imports
  a name it never uses, so drop an import along with its last use.
- Exam practice that is not a region fact lives in its own file:
  `src/data/styles.js` for the Service and Food cards, `src/notedrill.js` for
  the tasting-note mistakes WSET lists, `src/lookalike.js` for which aroma
  words count as one smell in the look-alike grape drill, and `src/fullwritten.js` for the
  service and food parts of the full written question. A new point in any of
  them needs a source, like a region fact.
- The revision sheet's lines are gathered by `scripts/build-remember.mjs`
  into `src/data/remember.js`; its *Test me* cards are in `src/recall.js` and
  `src/RecallCards.jsx`.
- The diagrams live in one folder per page: `src/climate/`, `src/viticulture/`,
  `src/winemaking/`, `src/law/`, `src/styles/` and `src/topics/` (tasting,
  price and health). Each is a `Figure` card from `src/Figure.jsx`, and the
  numbers behind them sit in that folder's `data.js` or `logic.js`.

## Adding a diagram

1. Wrap it in `<Figure title idea remember source>` from `src/Figure.jsx`: the
   idea in a sentence, the picture, then one line to remember for the exam.
   A test fails if any of the three is missing.
2. Give every number a source the reader can open, in `source`. Where a
   drawing shows a direction rather than a measurement, say so on the card.
3. Ask a second reviewer to check it against those sources before it ships,
   as with new questions.
4. Add it to its page's list (for example `ClimateVisuals.jsx`), and to the
   page's summary cards in `src/data/sectionVisuals.js` if a section should
   link to it. If a region's notes explain the same idea, link it from
   `src/data/regionDiagrams.js`: the region then points to the diagram, and
   the diagram shows the region under "See it in". Only link where the
   region's own notes say the same thing. Tests check that every link names
   a real diagram.
5. Check it at phone width: nothing may stick out past the screen.
6. Run `node scripts/build-remember.mjs` so its Remember line joins the
   revision sheet; a test fails until you do. If quiz questions are about it,
   map them in `src/data/questionDiagrams.js` so their answers link to it.

## Offline copy

The build writes `precache.json`, a list of every file, and the offline
worker (from `sw/sw.js`, stamped with the build's version so browsers notice
each deploy). The worker saves every file on a visitor's first visit so the
app works offline, and offers a reload when a newer version arrives. Nothing to
update by hand: a new file is listed automatically. Test offline with
`npx vite preview`, load the page once, then stop the server and reload.

## Adding a question

Every fact in the app was checked against a source (see "How far to trust the
facts" in the README), so a new question should be built from a fact you can
point to, not from memory.

- Add it to the end of `src/data/quiz.js`. The `id` is the country's two letters
  and the next number, such as `hu-18`, and it never changes: progress is kept
  against it.
- A multiple-choice question has four options, an `answer` index, a `region` key
  and an `explanation` that says why. If a diagram explains it better than the
  region does, map its id in `src/data/questionDiagrams.js`, so the answer links
  to the picture. The quiz and the mock exam shuffle the
  options, so their stored order does not matter to the player.
- A grape profile's aromas should be the grape's own. Butter, toast, vanilla,
  cedar, brioche and the like come from the cellar; list one only if the notes
  say where it comes from (a test checks this).
- A question about serving, storing, faults or food pairing belongs to no
  region: give it `topic: "service"`, no `region` or `country`, and an id that
  starts with `sv-`.
- A general climate or viticulture question works the same way, with
  `topic: "vineyard"` and an id that starts with `vy-`.
- After a batch of new questions, have them checked again by someone who did
  not write them, against the same notes and sources: the writer tends to read
  back what they meant, not what they wrote.
- Words are never smaller than 11px. When text takes a region's or a chart's
  colour, pass it through `readable()` in `src/readable.js`, which lightens it
  until it can be read on the dark page.
- Which version of a rule book a question rests on goes in `sourceNote`, not in
  the explanation: it shows as a small *Source* line under the explanation.
- An explanation should teach something the question did not already say: why
  the answer is right, or a related fact from the region's notes. Do not repeat
  the question, and do not add a claim the notes or a rule book cannot back.
- Prefer a question that asks why, or what a grower or winemaker should do, over
  one that only asks for a number: the exam rewards explaining causes.
- Make the wrong options as long and as plausible as the right one. `npm test`
  fails if any question has the right answer as the single longest option, and
  `npm run quizcheck` lists the ones that do.
- Every region needs at least thirteen questions (a test checks), and every fact
  should come from a rule book or an official page; say in the README's "How far
  to trust the facts" when one rests on a secondary source.
- Use the newest rule book you can find, and note its date. Rules change often:
  in 2026 alone, Castelli di Jesi raised its vine density and Asti added a rosé.
- A new multiple-choice question joins the mock exams automatically. Papers 1 and
  2 are frozen and do not change; the new question lands on one of the later
  papers, which appear as the bank grows.
- A random mix and the full theory paper draw questions in WSET's split of the
  50 marks, using `outcomeOf` in `src/mockexam.js` to place each question. A new
  quiz topic must be added there (a test fails until it is). The Principles
  questions are placed by id: pr-01 to pr-20 tasting (left out of the theory
  papers), pr-21 to pr-28 price, pr-29 to pr-40 health. New Principles
  questions need new ranges there.

## Keeping the first visit light

The home page downloads about 141 KB (compressed), and the deploy fails over
160 KB. A new screen, data file or diagram should load only when it is opened:
add it with `lazy()` like the other tabs, and import small helpers (a count,
an id) from small files rather than from the big data they sit beside.

## On a phone

Most studying happens on a phone, so check a change at 375 px wide too. Phone
rules live in the `@media (max-width: 520px)` block of `src/index.css`, and
`tests/layout.test.mjs` keeps the ones that matter: Taste puts its tools first,
the quiz shows the map only for map questions, and picking a region scrolls
to its notes.

## Telling people what changed

A change someone studying would notice (a new drill, a fixed fact, a new
screen) gets one line in `CHANGELOG.md`, under the day it went live.

## Running it

```bash
npm install
npm test           # the tests over the data and the logic, no browser needed
npm run dev        # the app, for a visual change
npm run readme     # update the counts the README quotes after adding content
npm run remember   # update the revision sheet after changing a diagram
npm run diagrams   # update the diagram lookup after adding or renaming one
npm run check      # everything CI checks, in one go
npm run coverage   # questions per region, fewest first, per topic, and why vs recall
npm run quizcheck  # quiz questions where the right answer is the longest option
npm run size       # after npm run build: what a first visit downloads (budget 160 KB)
```

A map or quiz-flow change should be tried in the browser; a data or logic fix is
covered by `npm test`.

## In plain words

Write anything a person reads so it says what a thing does and why, not how. One
idea per sentence. Put the plain meaning next to any number.
