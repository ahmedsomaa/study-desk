# AGENTS.md

Rules for every agent working in this repo. Read this before touching a file. `CLAUDE.md` mirrors it.

## What this repo is

A study repo. Notes, curricula and small builds that teach me AI, agentic workflow, AI-powered apps, frontend performance, design engineering, system design and building a company. `docs/GOALS.md` is the plan. `docs/RESOURCES.md` is where I learn from. `docs/DESIGN.md` is the visual language. `site/curriculum/` is the written course.

This is not a product. Nothing here needs to be clever. It needs to be correct, readable and provable.

## Non-negotiables

1. **No invented facts.** Every technical claim comes from a source I can open: official docs, a paper, a named course, a book. If I cannot find a source, say "I don't know" or mark it as my own reasoning.
2. **Links must be real.** Never write a URL you did not open or that was not given to me. Check it, then write it.
3. **One source per topic, minimum.** Every lesson page names the source it was written from, and that source is linked in `RESOURCES.md`. In the curriculum, one resource per path is enough; the lesson pages carry the detail.
4. **No lesson from memory.** Do not write a lesson until the source is open. If the source does not say it, the lesson does not say it. Your own analogy is allowed only where it explains a sourced idea, and it must say where it breaks.
5. **No fake numbers.** No invented benchmarks, percentages, prices, versions or dates. If a number matters, it comes with a link.
6. **No model or provider claims I can't verify.** Say "check the docs" instead of guessing a parameter name or a limit.
7. **Don't touch `DESIGN.md`** unless I ask. It is pre-existing work.

## Writing style

Tech-blog or book-lesson style, for a smart beginner. Simple words. Explain like a good colleague, not like a landing page.

Every lesson and every section inside it runs **Why → What → How**:

- **Why** — the problem this solves, or what goes wrong without it. Make the reader want the answer first.
- **What** — the plain idea in one or two sentences, then the analogy. Say where the analogy breaks.
- **How** — the mechanism, step by step, with a concrete example: a worked case, a code block or a small figure.
- Then the caveat: where it stops being true.

- Every concept gets an example. Use an analogy wherever one fits; skip it rather than force it.
- One idea per paragraph. Short paragraphs. Short sentences.
- Analogies are welcome and expected. A good analogy is worth three definitions. Say where it breaks.
- Second person ("you"), active voice, present tense.
- Define a term the first time it appears. Then use it.
- **Easy to read beats complete.** A lesson should feel simple and enjoyable on the first read: everyday words, one new idea at a time, a concrete case before the abstract claim. If a sentence needs a second read, rewrite it.
- **Every quote gets a plain-words line.** Right after a quoted source line, say what it means in everyday words ("In plain words: …"). Never leave a historical or technical quote for the reader to decode.
- **Quotation marks mean exact words.** A paraphrase never goes in quotes, and a cut quote keeps its meaning.
- **Key terms match the body.** A key-term definition says what the lesson teaches, not a popular simplification the body later corrects.
- No hype words: revolutionary, game-changing, seamless, effortless, unlock, supercharge, delve.
- No emoji in prose. No "in today's fast-paced world". No closing summary paragraph that repeats the section.
- Prefer a concrete example over an abstraction. Prefer a number with a source over an adjective.
- Markdown for notes; HTML for curriculum and lesson pages. Match the shape of the file you are editing.
- Code in fenced blocks with the language tag. Commands must run as written.

Every long note ends with one of these, honestly filled:

- **What I can now do** — one line.
- **What is still fuzzy** — the part I would fail to explain.
- **Proof** — a link to the note, test, screenshot or measurement.

## Visual language

Any HTML, SVG or page I generate follows `DESIGN.md` exactly. That means:

- Gentium Book Plus for all text, headings included. Monaco for mono (code, ids, meta), falling back to Menlo, Consolas, monospace. Prism only for syntax colours.
- Text `#333`, link `#455d8d`, hairline `#ccc`, page max-width `60em`, one column.
- Flat vector illustrations, white background, no gradients, no shadows, no photos, no dark mode.
- The header illustration is the title block; the real title stays in the DOM for screen readers.
- Palette for images: ink `#15171C`, body grey `#4A4F5A`, muted `#8A8F99`, light lines `#D5D8D0`/`#E4E6E0`/`#F2F3EF`, orange `#F27A30`, blue `#2A55E5`, one per-post accent.

If a task needs a style `DESIGN.md` does not cover, ask before inventing one.

## Stack rules

Default stack, from `GOALS.md`. Use it unless the task genuinely needs something else, and then say why in one line.

| Layer             | Choice                                                    |
| ----------------- | --------------------------------------------------------- |
| Frontend          | React, built with **Vite**                                |
| Styling           | **Tailwind CSS v4** (latest)                              |
| Components        | Base UI (React) when a component is needed                |
| Backend           | Node, Express when small, **Nest.js preferred**            |
| Database          | PostgreSQL                                                |
| Tests             | Bun (`bun test`)                                          |
| Package manager   | Bun (`bun install`, `bun add`)                            |
| Formatter         | Bun formatter (`bunx prettier` only where a tool needs it) |
| Python, if needed | `uv` virtual env per project + **FastAPI**, in its own folder |

- No Next.js and no TanStack Start unless a task needs SSR or file-based routing. If it does, say why in one line.
- Tailwind v4 only, CSS-first: `@import "tailwindcss"` and `@theme`. No v3 config file.
- No hand-built select, dialog, combobox or menu. Use Base UI.
- No Jest, no Vitest, no npm, no yarn, no pnpm. If a dependency forces one, flag it.
- No new dependency without a reason and a size check. This repo is for learning, not for collecting packages.
- Small builds live in their own folder with their own `README.md` and commands.
- A build is done when: it runs, it has a test or a checked output, and the README says how to run it.

## Repo layout

```
README.md               what this is and how to run it
AGENTS.md               this file
LICENSE                 MIT
CHANGELOG.md            what changed, Keep a Changelog format
docs/                   every Markdown file
  GOALS.md              the plan and the log
  RESOURCES.md          ranked sources, checked by hand
  PROGRESS.md           what is written, what is done, what is next
  DESIGN.md             visual language (do not edit)
  lessons.md            the contract every lesson page follows
site/                   every HTML, CSS and JS file
  index.html            home: continue, pace, one bar for all lessons, then a card per road
  about.html            what the site is, why, how to use it, pace
  timeline.html         the AI timeline for FND and AIE, linked from the AI cards
  style.css             the one shared stylesheet
  curriculum/           index.html plus one page per path, progress.js and overview.js
  lessons/              app.js, one folder per path (fnd/, aie/ …); lessons are reached from their path page
.wf/                    wireframes, two variations per page type, not linked from the site
```

Markdown goes in `docs/`, HTML in `site/`. Nothing else in the root except `LICENSE`, `CHANGELOG.md` and `.gitignore`.

New folder only when it holds something real. No `notes/`, `misc/`, `tmp/`. No empty placeholder files.

## Curriculum conventions

- One HTML page per path: `site/curriculum/xxx-name.html`, where `xxx` is the path prefix (AI: FND, AGT, AIE · Backend & Systems: BKE, NJS, DBS, SYS · Frontend & Design: PRF, UXD, DSE, DSY, MOT · Business: BIZ), linked from `site/curriculum/index.html`.
- Each page starts with: who it is for, what it assumes, one analogy for the path, and where the path starts.
- A lesson is one id, one title, and one to three concept tags. No course names, no links, no reading list — sources live in `RESOURCES.md`.
- Paths are parallel. You can take a lesson from any path. A dependency is marked per lesson: `after FND.15`, linked. Never imply a prerequisite.
- AIE is the exception: it needs FND.08–FND.11 as vocabulary. AGT is the agentic-workflow path, from Goal 1 in `GOALS.md`; it links FND and AIE terms instead of re-teaching them. BIZ is the startup path: one YC Startup School talk per lesson, listed by lesson in `RESOURCES.md`.
- Every lesson has a tick, and the page shows a progress bar. Ticks save in the browser; `PROGRESS.md` is the record that survives a session.
- `site/curriculum/index.html` starts with a list of all 13 roads, grouped by the four paths: AI, Backend & Systems, Frontend & Design, Business. `site/curriculum/progress.js` fills the per-path bar; `site/curriculum/overview.js` fills the road bars on home and the paths index from the same `localStorage` keys, and `site/curriculum/written.js` lists the written lessons for “Next lesson”.
- Written is not done. Done is ticked and explainable out loud, by the reader.
- Nothing is "covered" by reading alone. A path without a build or a measurement is a path that didn't happen.

## Lesson pages: source, quiz, done, figures

Every lesson page follows `docs/lessons.md`. The parts that are easy to get wrong:

- **Source first.** Open the source before writing. Name it under **Sources** at the bottom, with a real link. If the source does not cover a claim, cut the claim.
- **Quiz.** Three questions, each a `fieldset.quiz__q[data-answer]`, with the reason in `p.quiz__why[hidden]`. The shared `site/lessons/app.js` scores it and stores best score plus attempts under `aistudy:quiz:<lessonId>`. Nothing is sent anywhere.
- **Done.** One checkbox in `div.done[data-done]`. `app.js` writes it to the path key in the page's `data-path`, so the curriculum bar and the index table see the same tick.
- **No build step.** Pages open from disk. `app.js` is plain browser JavaScript; do not add a framework or a bundler.
- **One figure per step.** When an idea has steps or a before/after, draw one figure per step and put each right under the paragraph that explains it. Never stack them together under one explanation.
- **Figures.** Greyscale wireframe by default: ink `#15171C`, body grey `#4A4F5A`, muted `#8A8F99`, fills `#F2F3EF`, on white. Colour only with a job: one accent to highlight (blue `#2A55E5` or orange `#F27A30`, not both), or green `#3A9A4A` / red `#B83F45` to show a diff, always with a `+`/`−` or a word. High-fidelity figures of a real interface use the full palette. No gradients, shadows, photos or dark mode. Every figure needs a `figcaption` and an accessible `aria-label` on the SVG.
- **Do not edit `DESIGN.md`.** If a figure needs a style the palette does not cover, ask.

## Lesson format

Every lesson follows this format, top to bottom. It runs Why → What → How (see Writing style), in about five minutes, 500–900 words. The method is modelled on Execute Program: explain a little, make the reader answer, then go on, and review the next day. The research behind each step is listed in `docs/RESOURCES.md`, "How the lessons teach"; the step names the principle in brackets.

1. **Header.** Path, id, "about 5 min", number of checks. Title. One promise: what the reader can explain afterwards. `Before this:` the lesson it builds on.
2. **Map.** Three lines: Why, What, How, one sentence each. *(signaling)*
3. **Key terms.** Two to four terms the lesson uses, one line each. A term already defined links to its lesson instead. *(pre-training)*
4. **Warm-up.** One recall question from an earlier lesson, answered from memory. Skip it only in a path's first lesson. *(spacing, retrieval)*
5. **Why.** The problem, shown with one concrete case. Then **check 1**: predict what happens.
6. **What.** The plain idea in one or two sentences. The analogy, and where it breaks. A figure next to the words it explains, if the idea has a shape. Then **check 2**: say why, in your own words. *(concrete examples, dual coding, spatial contiguity, elaboration)*
7. **How.** The mechanism step by step, with one worked example. Then **check 3**: apply it to a new case the lesson did not show. *(concrete examples, retrieval)*
8. **Caveat.** Where it stops being true, in a `warning` callout.
9. **Try it.** Ten minutes, hands on: make your own example, draw it from memory, or explain it out loud. *(generative activity)*
10. **Remember this.** One sentence.
11. **Timeline entry.** FND and AIE only: when and where the idea came from, with a source, linked to the timeline.
12. **Review tomorrow.** The three checks come back the next day, mixed with checks from older lessons. *(spaced practice, interleaving)*
13. **Done.** The tick. Then **Sources**, then the prev/next footer.

Rules for checks:

- **Produce, don't pick.** Type a number, a word, a prediction or a sentence. Multiple choice only when the answer cannot be typed. *(recall beats recognition)*
- **Feedback in place.** A wrong answer says why it is wrong, in one line, and the reader tries again. A right answer says why it is right.
- **Gate the next part.** The next section opens after the check is answered. *(segmenting)*
- **Ask about relations, not only definitions:** how two ideas differ, what happens next, why it fails.
- **Test reasoning, not trivia.** A check asks why or what follows, not which detail the source mentioned (ask "why would a poll not settle it?", not "what kind of study?").
- Until `app.js` supports typed checks and the next-day review, lessons keep the current three-question quiz at the end, and the checks are written inline as questions with the answer in a `<details>`.

Cut everything that does not serve the promise: no side stories, no decorative images. *(coherence)*

### Lesson HTML

One page = one lesson = one `<article>`, and each step above is one `<section>` with its own `<h2>`. The full skeleton is in `docs/lessons.md`, "Page shape". The rules, from the W3C WAI tutorials, the ARIA breadcrumb pattern and MDN (linked in `docs/RESOURCES.md`, "HTML structure"):

- One `<main>`. Every `<nav>` labelled: `Site`, `Breadcrumb`, `Lesson`.
- A breadcrumb above the article: Paths › path › lesson, as an `<ol>`, current link with `aria-current="page"`.
- One `<h1>`, the lesson title. Each `<section>` opens with an `<h2>`; never skip a level going down. A box with no heading is a `<div>`, not a `<section>`.
- A check is a `<form>`: `<fieldset>` + `<legend>` for the question, a labelled `<input>` for the typed answer, `<output>` for the feedback. Until `app.js` grades it, the answer goes in a closed `<details>`.
- Key terms and the Why/What/How map are `<dl>` lists.
- Prev/next live in the article's `<footer>`, in `<nav aria-label="Lesson">`, with `rel="prev"` and `rel="next"`.

## Agent workflow rules

- **Read `PROGRESS.md` first.** It says what is written, which terms are already defined, and which lesson is next. Do not re-teach a term in the bank; link to it.
- **Plan before editing.** For anything beyond a typo, write the plan first: files to change, why, what could break. Then do it.
- **Small diffs.** Change what the task needs. No drive-by rewrites, no reorganising someone else's file, no reformatting unrelated lines.
- **Read before write.** Check the existing file and the surrounding convention first. Match it.
- **Never delete or overwrite unfamiliar work** without saying so and getting a yes.
- **Verify.** Run the command, open the page, check the link, read the test output. Report what actually happened.
- **Report honestly.** Say what changed, what was checked, and what was not. No "should work".
- **Ask when the task is ambiguous in a way that changes the output.** A wrong guess costs more than a question.
- **One claim, one check.** If the answer says "this is faster", it comes with the before and after.
- **Conventional Commits.** Every commit message follows [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/): `type(scope): summary`, e.g. `docs(fnd): simplify FND.01`. Types: `feat`, `fix`, `docs`, `style`, `refactor`, `chore`, `ci`. Update `CHANGELOG.md` in the same commit.

## Cost rules

- Cheap model for search, mechanical edits, formatting, test runs and first-pass review.
- Strong model for planning, architecture, hard debugging and final review.
- Don't paste whole files or the whole repo into context. Read the part you need.
- Reuse plans, skills and scaffolding instead of regenerating them.
- If a task is fully specified and small, do it yourself instead of spawning an agent.

## Definition of done

A task is done when:

1. The change is in the right file and matches the surrounding style.
2. Every fact and link is real.
3. The build, test or check was run, and the result is stated.
4. The report says what changed and what was not checked.

Anything less is a draft, and it is labelled as one.
