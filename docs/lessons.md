# Lessons

One HTML file per lesson. The index in `site/curriculum/` says what to learn; the lesson pages live in `site/lessons/`. The cross-session record is `PROGRESS.md`.

## Rules for a lesson

- **One, two or three concepts.** Never four. If the draft needs four, split it.
- **500–900 words.** Five to eight minutes. If it is longer, it is two lessons.
- **One promise** at the top: what the reader can explain afterwards.
- **One analogy** where the idea is abstract. Say where the analogy breaks.
- **One example** — a code block, a small figure, or a worked case. Not three.
- **One thing to try** at the end. Small enough to do in ten minutes.
- **One takeaway** — a sentence worth remembering.
- **One quiz** — three questions with explained answers, scored in the browser.
- **One done control** — a checkbox that writes to the same progress key the curriculum reads.
- **Why → What → How.** Open each concept with why it matters, then what it is (plain idea, then analogy), then how it works (mechanism plus example). See `AGENTS.md`, Writing style.
- **Timeline entry (FND and AIE only).** Each lesson in the two AI paths adds its moment to the shared timeline: where the idea came from and when, with a source. The history lessons FND.01–FND.03 open the timeline; later lessons extend it up to today. The timeline page is built after a wireframe is picked in `.wf/`.
- Plain language, like a tech blog or a book chapter. No hype. Second person. Short paragraphs.
- Every technical claim traces to a source in `RESOURCES.md`. Link it under **Sources** at the bottom. If the source does not say it, cut it; an analogy is allowed to explain a sourced idea, not to add a fact.

## The lesson format

The order of a lesson (header, map, key terms, warm-up, Why + check, What + check, How + check, caveat, try it, remember this, timeline, review, done) and the rules for checks live in `AGENTS.md`, "Lesson format". The research behind it is in `RESOURCES.md`, "How the lessons teach". This file covers the markup.

## Lessons complete each other

This path gets written over many sessions, so a lesson must know what came before it.

- **Open with `Before this:`** — the lesson it assumes, linked. Write `none` only for a true starting point.
- **Define a term once.** The first lesson that needs it defines it and the term goes in `PROGRESS.md`. Later lessons link back instead of re-teaching.
- **Close with prev and next.** Next is a link when the file exists, plain text ending in `(planned)` when it does not. Never ship a dead link.
- **No reused analogy** unless the lesson is deliberately calling back to the earlier one, and says so.
- **Prerequisites come from the curriculum**, not from taste. A lesson only depends on what its `after …` line says.

Before starting a new lesson, read `PROGRESS.md`: the register says which concepts are already taught and which are assumed.

## File and class rules

- Path: `site/lessons/<folder>/<id>-<slug>.html`, for example `site/lessons/fnd/FND.04-next-token-not-thinking.html`.
- The id matches the curriculum exactly.
- Shared CSS only: `../../style.css`. No inline styles, no `<style>` blocks, no new colours.
- No framework and no build step. Pages must open from disk.
- Plain browser JavaScript is allowed through the shared `site/lessons/app.js` for the quiz and the done checkbox. Do not add another script unless the lesson genuinely needs it.
- One `<h1>` per page. Heading levels in order.
- Real `<html lang="en">`, real page `<title>`, no text baked into images.
- `<body data-lesson="00.NN" data-path="aistudy:progress:<path page>.html">` so `app.js` knows which keys to read and write.

## Page shape

One page = one lesson = one `<article>`. Each step of the format in `AGENTS.md` is one `<section>` with its own `<h2>`. Sources for every rule here are in `RESOURCES.md`, "Reference docs", row "HTML structure".

```html
<body data-lesson="FND.08" data-path="aistudy:progress:fnd-ai-foundations.html">
  <header class="site-header">
    <p class="site-title"><a href="../../index.html">Study Desk</a></p>
    <nav class="site-nav" aria-label="Site">…</nav>
  </header>

  <main class="wrapper">
    <nav class="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="../../curriculum/index.html">Paths</a></li>
        <li><a href="../../curriculum/fnd-ai-foundations.html">FND</a></li>
        <li><a href="FND.08-tokens.html" aria-current="page">FND.08</a></li>
      </ol>
    </nav>

    <article>
      <header>
        <p class="lesson-meta">AI foundations · Lesson FND.08 · about 5 min · 3 checks</p>
        <h1>Tokens</h1>
        <p class="subtitle">The one promise of the lesson.</p>
        <p class="lesson-meta">Before this: <a href="FND.04-next-token-not-thinking.html">FND.04</a></p>
      </header>

      <section aria-labelledby="map">
        <h2 id="map">In this lesson</h2>
        <dl class="map"><dt>Why</dt><dd>…</dd><dt>What</dt><dd>…</dd><dt>How</dt><dd>…</dd></dl>
      </section>

      <section aria-labelledby="terms">
        <h2 id="terms">Key terms</h2>
        <dl><dt>token</dt><dd>…</dd><dt><a href="FND.04-next-token-not-thinking.html">next-token prediction</a></dt><dd>from FND.04</dd></dl>
      </section>

      <section aria-labelledby="warm-up">
        <h2 id="warm-up">Warm-up</h2>
        <!-- one check, same markup as below -->
      </section>

      <section aria-labelledby="why">
        <h2 id="why">Why: …</h2>
        <p>…</p>
        <form class="check" data-check="FND.08-1">
          <fieldset>
            <legend>Your turn. The question.</legend>
            <label>Your answer <input name="answer" autocomplete="off" /></label>
            <button type="submit">Check</button>
          </fieldset>
          <output class="check__msg"></output>
          <details><summary>Show the answer</summary><p>Answer, and why.</p></details>
        </form>
      </section>

      <section aria-labelledby="what">…figure next to the words it explains…</section>
      <section aria-labelledby="how">…</section>

      <div class="warning"><p><strong>Where it stops being true.</strong> …</p></div>
      <section class="try" aria-labelledby="try"><h2 id="try">Try it</h2>…</section>
      <p class="takeaway"><strong>Remember this:</strong> …</p>
      <section aria-labelledby="timeline"><h2 id="timeline">On the timeline</h2>…</section>
      <section aria-labelledby="review"><h2 id="review">Review tomorrow</h2>…</section>
      <div class="done" data-done>…</div>

      <footer>
        <p class="lesson-meta">Sources: …</p>
        <nav class="lesson-footer" aria-label="Lesson">
          <a href="FND.07-why-it-hallucinates.html" rel="prev">← FND.07</a>
          <a href="FND.09-embeddings.html" rel="next">FND.09 →</a>
        </nav>
      </footer>
    </article>
  </main>
  <script src="../app.js"></script>
</body>
```

Rules:

- **Landmarks:** one `<header>`, one `<main>`, and every `<nav>` labelled (`Site`, `Breadcrumb`, `Lesson`), because a page can have several.
- **Headings:** one `<h1>`, the lesson title, inside the article's `<header>`. Every `<section>` starts with an `<h2>`; anything below it is `<h3>`. Never skip a level going down.
- **`<section>` only with a heading.** A box that is only for styling is a `<div>` (the warning, the done box).
- **Breadcrumb:** an ordered list inside `<nav aria-label="Breadcrumb">`; the current lesson's link has `aria-current="page"`.
- **Checks:** a `<form>` with a `<fieldset>` and a `<legend>` holding the question, a labelled `<input>` (typed answer, not radio, unless the answer cannot be typed), and an `<output>` for the feedback, which browsers announce as a status. Until `app.js` grades typed answers, the answer sits in a `<details>`, closed.
- **Terms and the map** are description lists, `<dl>`.
- **Figures** sit inside the section they explain, right after the paragraph that names them.
- **Prev and next** use `rel="prev"` and `rel="next"`, inside a labelled `<nav>`.

Callouts: `note` (blue) for an analogy or aside, `warning` (amber) for a common mistake or a limit. A `figure` with an inline SVG follows the Figures rules below.

## Quiz and done markup

The shared `app.js` expects this shape. Copy it from `FND.04` or `FND.11` rather than inventing a new one.

```html
<div class="quiz" data-quiz>
  <h2>Check yourself</h2>
  <p class="quiz__intro">Three questions. Nothing is sent anywhere.</p>

  <fieldset class="quiz__q" data-answer="b">
    <legend class="quiz__prompt">1. The question?</legend>
    <label><input type="radio" name="q-00.NN-1" value="a" /> Wrong answer</label>
    <label><input type="radio" name="q-00.NN-1" value="b" /> Right answer</label>
    <label><input type="radio" name="q-00.NN-1" value="c" /> Wrong answer</label>
    <p class="quiz__why" hidden><strong>Why:</strong> the explanation.</p>
  </fieldset>

  <button type="button" class="quiz__check">Check answers</button>
  <p class="quiz__score" data-quiz-score role="status" aria-live="polite"></p>
</div>

<div class="done" data-done>
  <p class="done__title">Mark this lesson done</p>
  <label class="done__label">
    <input type="checkbox" class="done__check" />
    <span>I can explain this lesson out loud, without the page.</span>
  </label>
  <p class="done__state" data-done-state>Not marked yet.</p>
</div>
```

Quiz score and attempts are stored under `aistudy:quiz:<lessonId>`. The done tick is stored in the path key from `<body data-path>`, which is the same key the curriculum progress bar reads. Both work from `file://`; if storage is blocked, the page still shows the questions and explains that it cannot save.

## Figures

Two kinds. Pick the lower one that does the job.

1. **Wireframe (default).** Greyscale. Ink `#15171C` for the main outline, body grey `#4A4F5A` for labels, muted `#8A8F99` for secondary lines, `#F2F3EF` for a dim fill, white background. Colour only when it carries meaning:
   - **Highlight:** one accent for the one thing the figure is about, blue `#2A55E5` or orange `#F27A30`, not both.
   - **Diff or before/after:** green `#3A9A4A` for added or right, red `#B83F45` for removed or wrong, both from the `DESIGN.md` palette. Pair the colour with a sign or a word (`+`, `−`, "before", "after"), never colour alone.
2. **High fidelity.** When the figure shows a real interface or a real result, use the full `DESIGN.md` image palette, including the per-post accent.

Never: gradients, shadows, photos, dark mode or decorative colour.

Every SVG needs `role="img"` and an `aria-label` that says what the figure shows, plus a visible `figcaption`. Do not put text in an image that is not also in the caption or the surrounding prose.

## Design

The page follows [`DESIGN.md`](DESIGN.md): Gentium Book Plus for body and headings, Monaco for mono, `#333` text, `#455d8d` links, `#ccc` hairlines, one 60em column, white background, no dark mode.

One deliberate difference: a lesson keeps its title as a real `<h1>` instead of hiding it inside an illustration. Lessons are navigated by heading and they need it for screen readers. If a lesson gets a header illustration, the illustration is decorative (`alt=""`) and sits above the title.

## Naming the next lesson

Only link a lesson that exists. For a planned lesson, write "Next: FND.05 Model vs program (planned)" as plain text. Dead links are worse than no links.
