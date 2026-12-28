# dar-alfikr-math-tools

Tooling and finished worksheets for Mr Malek Thiab's mathematics work (Dar Alfikr Schools: Grades 9–12, SAT, SAAT/Tahsili, GAT/Qudurat, AP Precalculus) and private tutoring (SAT, Calculus 2, Linear Algebra).

Read `docs/HOUSE-RULES.md` and `docs/LESSONS-LEARNED.md` before changing an engine or a worksheet.

Everything we achieved (Sawab platform and teaching work, to 30 Nov 2026): docs/ACHIEVEMENTS.md. Sawab version notes: docs/sawab/.

## Where things are

| Folder | What it holds |
|---|---|
| `calculus-2-tutoring/` | Calculus 2 course: `COURSE-MAP-15-WEEKS.md`, one `week-XX/` folder per week (worksheet PDF, with-solutions PDF, markdown source), `tools/` (build scripts), `_staged/` (older source copies) |
| `linear-algebra-tutoring/` | Linear Algebra course: `00-Weekly-Schedule.md`, `week-XX/` source and `week-XX-v2/` current PDFs, `notes-summary/` (summary of the MATA22 lecture notes Weeks 0 to 12 and Homework 12), `tools/`, `sources/`, `gap-analysis/` |
| `sat-math/` | `9-week-levelup/` (36 level-up PDFs, 36 Plus PDFs, README), `11-session-plan/` (11-session plan CSV, Session 1 worksheet and answers, builder), `trick-pack/` (Trick Pack 1 A–M, 26 PDFs, README), older Week 1 files |
| `sat-bank/` | `verified-item-bank/` (919-item SAT bank, gap analysis, generator and dedupe scripts, README), `question-set/` (275-question set) |
| `presentations/` | Finished FIKR decks and lesson materials by week (`week-06/`, `week-07/`); week 7 also holds the Wayground kick-off PDFs |
| `engines/` | Config-driven builders: lesson deck, lesson-plan docs, exam paper, pre-session, deck animation, GeoGebra embed |
| `generators/` | LaTeX, figure and graph generators that feed the engines |
| `builders/` | Per-product configs: `lessons`, `exam-prep`, `gat-bank`, `saat-bank`, `sat-bank`, `mawhiba`, `ap-precalculus` |
| `data/` | Item banks, ledgers and skill maps (JSON) |
| `config/` | Shared house-rule constants: branding, colours, FIKR timing, page-fill limits |
| `assets/` | Logos and fixed-format templates |
| `docs/` | `HOUSE-RULES.md`, `LESSONS-LEARNED.md`, `ARCHITECTURE.md`, `MIGRATION.md`, `WEEK6.md` |
| `scripts/` | One-off PDF and media utilities |

## Current versions (use these)

| Course | Current files |
|---|---|
| Calculus 2 Week 3 | `calculus-2-tutoring/week-03/Week-03-worksheet-with-solutions.pdf` |
| Calculus 2 Week 4 | `calculus-2-tutoring/week-04/Week-04-worksheet.pdf` and `Week-04-worksheet-with-solutions.pdf` |
| Calculus 2 Week 5 | `calculus-2-tutoring/week-05/Week-05-worksheet.pdf` and `Week-05-worksheet-with-solutions.pdf` |
| Linear Algebra Week 2 | `linear-algebra-tutoring/week-02-v2/` |
| Linear Algebra Week 3 | `linear-algebra-tutoring/week-03-v2/` (fully detailed solutions) |
| Linear Algebra Week 4 | `linear-algebra-tutoring/week-04-v2/` (Row Reduction, Solving Linear Systems and Bases from RREF; worksheet and with-answers PDFs, plus the builder `build.py`, `data.py`, `h4.py`, `zlib4.py`) |
| Linear Algebra lecture notes | `linear-algebra-tutoring/notes-summary/` (`LA Notes Summary Weeks 0-12.pdf`, `00-Index.md`, one `Week-NN.md` per week, `Homework-12.md`) |
| SAT Math sessions | `sat-math/9-week-levelup/` (level-up and Plus sheets, worksheet + answers pairs) |
| SAT 11-session plan | `sat-math/11-session-plan/` (`session_plan_11.csv`; Session 1 worksheet and answers) |
| SAT item bank | `sat-bank/verified-item-bank/` (919 items) |
| SAT Trick Pack | `sat-math/trick-pack/` |

Folders without a `-v2` suffix and the `_staged/` folder hold older copies and markdown sources. The old `Week-04-Trigonometric-...md` source in `calculus-2-tutoring/week-04/` has a wrong sign in the problem 8 key; the corrected solution is in `Week-04-worksheet-solutions.md`.

The `notes-summary/` files summarize the MATA22 lecture notes (Prof. T. Kielstra, University of Toronto Scarborough) using only what the notes state. Weeks 2 to 12 were scanned pages read by text recognition, so a few passages are marked "[unclear in scan]".

## Rules for tutoring worksheets (SAT, Calculus 2, Linear Algebra)

- English only, no logos, no Saudi context, no hints or cautions, no grey subtitle.
- Label by week and title. Answers version = identical copy of the worksheet with every solution step in green under each problem.
- Never remove questions; more questions is better.
- File names carry chapter number, lesson number, lesson title and file type (for example `Lesson 6-4 Logarithmic Functions presentation`). Deliver PDF, plus .pptx for presentations; no .docx.

## Working agreement

1. Read `docs/LESSONS-LEARNED.md` and the relevant `builders/<product>/README.md` first.
2. Engines are config-driven: add a new week or bank part with a new config under `builders/`, not by editing an engine, unless it is a genuine engine bug or a new house rule.
3. Every build that ships an answer runs its verifier.
4. The Claude Project "Math, Grade 9, 10, 11, 12" holds decisions and standing instructions; this repo holds code, data and tutoring worksheets.

## Status

Updated 11 Oct 2026 (SAT bank, 11-session plan). Tutoring materials live in this repo alongside the engines. `docs/MIGRATION.md` still describes the engine migration plan.

## Presentations (Prezi style, from 4 Oct 2026)

All presentations use the Prezi-style design of the Lesson 6-5 Properties of Logarithms deck: a dark journey map of six numbered stations, Morph zoom transitions into a top breadcrumb, light content slides with rounded white cards, and typeset math images. FIKR decks keep the 60-minute structure (Diagnose 6, Targeted Instruction 18, Practice 12, Production 12, Mastery Gate 6, Smart Production 6). Mawhiba activity decks are student-run and not FIKR.

Engine: engines/prezi/ (engine.js builds a deck from one lesson config; build.sh renders the math, builds, injects Morph, validates and makes a contact sheet; BRIEF.md is the authoring brief). Lesson configs: builders/lessons/prezi/cfg/ with figures in builders/lessons/prezi/figs/. Finished Week 6 decks (pptx and PDF): presentations/week-06/; Week 7 decks and Wayground kick-offs: presentations/week-07/.

To add a lesson: write builders/lessons/prezi/cfg/ID.json (see _example_L2-4_abridged.json and BRIEF.md), run validate_cfg.py, then build.sh ID. Objectives, vocabulary and standards are quoted verbatim; never invent essential questions or practices.

## Standing rule: Mawhiba deliverables

For every Mawhiba (Grade 9) task, deliver only two files: the PowerPoint (.pptx, maximum 8 slides) and the activity worksheet (PDF, maximum 3 pages). No pre-session decks, sheets, notes PDFs, plans or other extras unless asked. A weekly session is 40 minutes. The thinking approaches below apply.

## Quality and efficiency (working lessons, 11 Oct 2026)

- Correct first time: verify every answer by script before it goes into a worksheet or bank; never trust a hand-computed key.
- No repeated tricks or questions: screen every new SAT item with `sat-bank/verified-item-bank/generators/dedupe.py` (shingle similarity plus an archetype check) before adding it, and drop repeats at the source.
- Reuse, do not rebuild: sessions and worksheets come from the existing builders (`sat-math/11-session-plan/session-01-builder/`); change the item data, not the layout code.
- Token-light: read only the section or file needed (grep or targeted reads), keep banks and plans as compact tables or CSV, and send finished files once rather than drafts.
- Keep memory, project docs and this README updated together at the end of a work block, with counts (bank size, session numbers) that match.
- Pushing from the cloud session is blocked: update the repo by uploading through Chrome. Deleting files is done by the owner on GitHub, not by the session.

## Standing rule: thinking approaches in all materials (from 19 Oct 2026)

Applies to every future task: Mawhiba, Grade 10 and Grade 11 core decks and route PDFs, pre-session materials, SAT sessions and worksheets, and any new lesson package. Build these four approaches into the content, but NEVER print the words critical, creative, fluency or original (as skill labels) in a slide, speaker note or PDF. Mathematical uses of "original equation" are avoided too: write "starting equation". Quoted standards are the only exception.

| Approach | How it shows up (labels the students see) |
|---|---|
| Compare and judge | Side-by-side route cards with a plus and a minus each; a "Judge the claim" card with TRUE / FALSE / SOMETIMES and a "Check the assumption" callout; students must give a counterexample for FALSE. |
| Ask What if...? | A gold "What if...?" strip on key example slides, on the production slide and in the Smart Production step; students predict first, then test. Answers and routing go in the speaker notes. |
| Many ideas fast | Multi-card grids (six short cards) in the Practice and route sheets; one concept, many quick tasks. Practice / Apply / Investigate with a "Done when" line (no tier names). |
| Spotlight | A gold "Spotlight" card for a shortcut, an insight or the student's own idea ("An idea that is my own" on the route sheet). |

Size limits: Mawhiba 8 slides and 3 PDF pages; core (Grade 10 and 11) 12 to 15 slides and a 3-page "Choose Your Route" PDF (page 1 Practice cards, working box and Find the error; page 2 Apply, Investigate and Spotlight; page 3 compare routes, judge claims, What if...? and Done when). Pre-session and SAT materials keep their existing page limits and use the same four approaches where they fit; SAT stays in authentic international style (no Saudi contexts).

Build notes: the compare slide, What if...? strips and `hideStd` option are in the cloud workspace engine `fikr_pptx/prezi/engine2.js` (engine.js plus these blocks; configs use `compare`, `blocks[].whatif`/`whatifM`, `production.whatif`); route PDFs come from `core8/build_core8.py` and `core9/build_core9.py`. Verify every answer by script and check the slide and PDF text for the banned words before delivering. Weeks 8 core and Mawhiba, and Lessons 2-5 and 6-6, were rebuilt this way and replaced in place on Drive.


## Standing rule: Classroom Materials and Drive classwork (10 Nov 2026)

Do not create, upload or attach the Wayground kick-off activity to Google Drive or Google Classroom. Each Algebra II lesson Material in Classroom carries three attachments: the presentation pptx, the Choose Your Route PDF, and one proper YouTube video (short, about 4 to 6 minutes, clear, from a reputable channel, on that lesson topic; pick it from the Classroom YouTube search, which shows duration and views). Description: "Welcome to Algebra II Lesson X-Y: name. Use the attached materials to work through this lesson. Learn: Follow the Lesson X-Y presentation and watch the video. Practice: Complete the Choose Your Route activity, then check your work." The Drive Classwork folders hold only the presentation and the Choose Your Route PDF.


## Standing request: weekly homework (HW) on Schoology
- One native Schoology Assessment per core lesson, titled "L3-7 Transformations of Polynomials: Homework Quiz". 12 items x 1 pt (100 pts), category HomeWork, auto-gradable only (MC, true/false, fill-in-blank), 2-3 graph/diagram questions per quiz, no "auto-marked" or AI wording.
- Due the Saturday after the lesson week at 11:59 pm. Submissions = Enable. Create in every section of the grade (Gr10: G10A and G10C; Gr11: G11B), then link each in the Fikr weekly plan Post-class.
- Fast method: the quiz locks once Submissions is Enabled, so create with Submissions=Disable, load questions through the Schoology iapi2 endpoints, and Enable last.
  - POST /iapi2/test-quiz/{quizId}/questions (MC type 2, true/false type 1, fill-in type 5 with {{response}}); GET /iapi2/test-quiz/{versionId}/components; DELETE .../components/{id}.
  - Headers: Content-Type, Accept, X-Requested-With, X-Csrf-Token, X-Csrf-Key (capture by hooking XMLHttpRequest; never print values). Pace requests ~500 ms; retry on 429.
  - LaTeX wrapped as <span class="learnosity-math">\(...\)</span>; graphs drawn on an in-page canvas and embedded as base64 PNG in the stimulus.
  - Copy to another section: create an empty assessment there, GET the source components, POST each definition, compare for equality.
- Worked example, Week 12 (15-19 Nov 2026): L3-7 and L4-1 (G10A, G10C), L10-1 and L10-2 (G11B), all due Sat 21 Nov 2026.

## Standing request: complete the Fikr weekly plan
- Portal: portal.fikr.edu.sa > Weekly Plan > use the next-week arrow (deep links redirect home).
- Pre-class = the Schoology "Week N presession" deck link for that section (same link for every session of the lesson). Post-class = the lesson's HW quiz link. Click outside the box so the link turns into a hyperlink. Note off days. No weekly exam entry unless asked.


## Presentations: animated style (from 16 Nov 2026)

The Grade 11 Lesson 10-1 Introduction to Vectors deck (Week 12) was approved as the standing style for core FIKR decks going forward: same slide order as the lesson plan and the Fikr plan, so slide references still match, but built with step-by-step animation.

- Look: light page, white rounded cards, dark-green formula banners, gold "What if...?" and "Notice" strips, a dark teal title card with an animated diagram, a dark journey-map slide with numbered stations, Morph transitions after the title, and a dark recap slide. Palette teal 17A199, orange E8762C, navy 1F3864, dark green 0E4F4C, gold F0B323; Cambria titles, Calibri body; logos top left and right; standards codes, motto and "Mr Malek Thiab - n" in the footer.
- Animation: the opening slide and the closing check-offs play by themselves; everything else builds on click, content first and the graph card with the first click; diagrams are separate transparent layers revealed step by step; speaker notes keep the worked solutions, misconceptions and routing, plus an ANIMATION CUES line per slide.
- Rotating arrows (direction angle, angle between vectors) are built from still frames, one picture per angle appearing as the previous one disappears (about 60 ms apart). Do NOT use the PowerPoint Spin effect or embedded video autoplay: they do not work in Keynote, which is the viewer in use. Reveal, fade, wipe and Morph builds are fine. In static views the stacked frames look like a fan; that is expected.
- Math is typeset with LaTeX (xelatex snippets rendered to transparent PNG at 300 dpi); diagrams are matplotlib layers on identical canvases so they stack exactly. Build order: math.py, figs.py, frames.py, build.js (pptxgenjs, objectName tags such as c2_fade@900_name for click 2, d1100_fr3o12_vec for automatic frame 3 of 12), animate.py (injects timing and Morph), then validate and a LibreOffice render to inspect.
- Reference deck: Lesson 10-1 Introduction to Vectors (Grade 11, Week 12). Applies to new decks and to recolours; the AP Precalculus rule (12 slides, no exam slide) and the Mawhiba rule (8 slides) still apply.


## Standing request: End of Term guided practice on Schoology (17 Dec 2026)
- One quiz per section titled "End of Term: Guided Practice", exactly 50 questions (50 points), category Formative Assesment. Grade 10: Chapter 3 lessons 3-2 to 3-7 and Chapter 4 lessons 4-1 to 4-5. Grade 11: 6-3, 6-4, 9-1 to 9-4, 10-1 to 10-5. No calculator.
- Design (final, after the first hinted version was rejected): per lesson, a solved-example text block that covers more than one skill, with the steps shown, then plain unhinted questions on the same ideas that the student applies alone. The first item after an example is a real question, never a hint. A short mixed-review block and a closing text block end the quiz.
- Item types are mixed (MC, true/false, one- and two-blank fill-in, matching, ordering), graphs where the exam reads graphs, feedback on every wrong option. Every key is verified by code.
- Settings: 3 attempts (Highest Score); flag, eliminate, highlight and notepad on; calculator off; "view results after an attempt" off and Automatically Publish Grades off, so students never see scores; Submissions Enabled; published. The copy for a second section is made with Actions > Copy to Course.
- Method: the quiz can be rebuilt while live. DELETE /iapi2/test-quiz/{quizId}/components/{id} for every component, then POST questions (type 1 true/false, 2 MC, 3 ordering, 4 matching, 5 fill-in) and text blocks (POST /iapi2/test-quiz/{quizId}/components with ref_type 3). The text block metadata.definition MUST be a JSON string ({"content": html} stringified); an object saves empty and the editor shows Items: 0. Keep {{response}} outside math spans. Pace posts about 420 ms apart and retry on 429. Graphs are canvas JPEGs at quality 0.72.
- Student email (no cc, Gmail signature, real hyperlink to the quiz title, no raw LaTeX) tells them why it matters and how to use the 3 attempts; the teacher sends it himself.

## Weekly plan, revision week (Week 16, 20-24 Dec 2026)
- Revision lessons are spread over the sessions that exist (Thursday off). Fill only the Classwork cells; no Pre-class, Post-class, HW or Quiz. When the portal changes the sessions, re-read the textareas and fill any empty cell; split the revision content over the sessions each section actually has (10A had two, 10C four, 11B three).
## Session notes 28 Dec 2026

Universal rules merged (instructions + Math Project Guide + README/HOUSE-RULES); Grade 11 Term 2 is PreCalculus, Lesson 5.1 Unit Circle sample set built; AP Precalculus Unit 1 Study Guide built (13 pp); blueprint corrected to May 2027 format 42 MCQ/105 min + 4 FRQ/70 min per AP Central (repo figure was right). Detail: `docs/SESSION-NOTES-2026-12-28.md`.
