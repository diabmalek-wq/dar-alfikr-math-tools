# Presentation rules — the current FIKR deck standard

[LOGO: Math Dept] | Mr. Malek Thiab | [LOGO: Dar Alfikr]

Applies to all new Algebra II, Grade 10 and Grade 11 core decks. Reference decks: Lesson 10-1 Introduction to Vectors (animated style, approved 16 Nov 2026) and the Week 13 Signature edition decks, Lessons 10-4 and 4-2 (24 Nov 2026).

## Structure
- FIKR 60-minute structure: Diagnose 6, Targeted Instruction 18, Practice 12, Production 12, Mastery Gate 6, Smart Production 6 (scale for 40 minutes).
- Slide order follows the lesson plan and the Fikr weekly plan, so slide references still match. Core decks 12 to 15 slides; Mawhiba 8 slides (activity decks are student-run, not FIKR); AP Precalculus 12 slides with no exam slide.
- Quote objectives, vocabulary and standards verbatim; never invent essential questions or practices.
- Differentiation is Practice, Apply, Investigate with a "Done when" line. No tier names.
- Every slide has speaker notes: worked solutions, misconception warnings, routing cues (for example "if more than 30 percent miss Q1, go to slide N") and an ANIMATION CUES line.
- Footer: standards codes, motto and "Mr Malek Thiab - n". Logos top left and right.

## Look (animated style)
- Light page, white rounded cards, dark-green formula banners, gold "What if...?" and "Notice" strips, dark teal title card with an animated diagram, dark journey-map slide with numbered stations, Morph transitions after the title, dark recap slide.
- Palette: teal 17A199, orange E8762C, navy 1F3864, dark green 0E4F4C, gold F0B323. Cambria titles, Calibri body.
- Math is typeset with LaTeX (xelatex rendered to transparent PNG at 300 dpi). Diagrams are matplotlib layers on identical canvases so they stack exactly.

## Animation
- The opening slide and closing check-offs play by themselves; everything else builds on click, content first, graph card with the first click.
- Allowed: reveal, fade, wipe, Morph. Not allowed: the PowerPoint Spin effect and embedded video autoplay (they do not work in Keynote, the viewer in use). Rotating arrows are built from still frames, one picture per angle, about 60 ms apart.
- Build order: math.py, figs.py, frames.py, build.js (pptxgenjs, objectName tags such as `c2_fade@900_name` for click 2), animate.py (injects timing and Morph), then validate and render with LibreOffice to inspect.

## Signature edition features (use on chosen lessons)
Atmospheric backgrounds (light, dark, cinematic); self-running station timers on Diagnose, Practice, Production and Mastery Gate; an adaptive router slide after Diagnose (continue, Rescue R1, Rescue R2) with live links; hidden rescue slides at the end with worked steps, a Your-turn reveal and buttons back; tap-to-test cards (trigger animations); Morph concept sequences; zoom entrance; a cold open that frames a real Saudi context. Morph needs PowerPoint 2019 or Microsoft 365; triggers and links work only in Slide Show.

## Four thinking approaches (built in, never named)
Compare and judge (route cards, "Judge the claim" with TRUE / FALSE / SOMETIMES and a counterexample), Ask "What if...?", Many ideas fast (six-card grids), Spotlight (shortcut or the student's own idea). Never print the words critical, creative, fluency or original as skill labels in a slide, note or PDF; write "starting equation" instead of "original equation". Quoted standards are the only exception.

## Companion files
- "Choose Your Route" PDF, 3 pages: page 1 Practice cards, working box and Find the error; page 2 Apply, Investigate and Spotlight; page 3 compare routes, judge claims, What if...? and Done when.
- Google Classroom Material per Algebra II lesson carries three attachments: the presentation, the Choose Your Route PDF and one 4 to 6 minute YouTube video from a reputable channel. Do not upload the Wayground kick-off activity to Drive or Classroom.
- Weekly homework: one native Schoology assessment per core lesson, 12 items, 100 points, auto-gradable question types only. Use proper matching or fill-in types: an imported "short answer (old version)" item cannot auto-grade and locks once students submit.

## Checks before delivering
Verify every answer by script; run the validator; render and inspect every slide; search slide and note text for the banned words; zero placeholder strings.
