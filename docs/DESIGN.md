# alfy.blog: design

What the site at https://alfy.blog uses today, read from its HTML, `css/main.css?v=1.9` and its header images on 2 December 2026. The CSS values below are copied exactly. Where something is a guess (fonts that were turned into outlines inside images), it says so.

## Feel

A quiet, book-like reading page. It uses a serif body font, one muted blue for links and dashed hairlines for dividers. There are no cards, no shadows and no dark mode. The only bold images are the header illustrations at the top of each post.

## Fonts

Two families only, changed for this repo on 7 December 2026. alfy.blog itself uses Gentium Book Basic for text and Playfair Display for titles; this repo uses Gentium Book Plus, the newer family on [Google Fonts](https://fonts.google.com/specimen/Gentium+Book+Plus), for both:

- **Gentium Book Plus** for everything that is text: body, every heading, the site title, the nav.
- **Monaco** for everything that is mono: code, lesson ids, meta lines, dates. Monaco ships with macOS and is not a web font, so the stack falls back to Menlo, Consolas, then the system mono on other machines.

Gentium comes from Google Fonts:

```css
@import url(https://fonts.googleapis.com/css2?family=Gentium+Book+Plus:ital,wght@0,400;0,700;1,400;1,700&display=swap);

--font-text: "Gentium Book Plus", Helvetica, serif;
--font-mono: Monaco, Menlo, Consolas, "Courier New", monospace;
```

| Role                       | Font                                                                        | Where                            |
| -------------------------- | --------------------------------------------------------------------------- | -------------------------------- |
| Body, headings h2–h4       | `--font-text`                                                               | `body`                           |
| Site title, nav, post `h1` | `--font-text`, weight normal                                                | `.title`, `nav ul`, `article h1` |
| Code blocks                | `--font-mono`, `font-size: 0.9em`; Prism theme for syntax colours only      | `pre[class*='language-']`        |
| Inline code                | `--font-mono`, inherits size, `background: #eee`, `color: #3824cc`, `padding: 0.2em 0.4em` | `p code`, `li code`, `td code`   |
| Dates, ids, meta lines     | `--font-mono`                                                               | `.posts span`, `.lesson-meta`    |
| `kbd`                      | `'Helvetica Neue', Helvetica, Arial`, 10px bold, raised key look            | `kbd`                            |

Type scale:

- `body { font-size: 1.2em; line-height: 1.4; }`, which drops to `1em` at `max-width: 768px`
- `.main article h1 { font-size: 2em; }`, centered
- `.subtitle { font-size: 1.2em; font-style: italic; color: #999; }`
- `h2, h3, h4 { margin-block-end: 0.5em; text-wrap: balance; }`; an `h3` right after an `h2` gets no top margin


## Typography hierarchy (agreed and in `site/style.css`, 7 December 2026)

Direction chosen from the polish preview (`.wf/variants.html`): **V3 · Study desk**. Lesson pages get the V1 fixes (34em column, underlined prose links, hairline regions instead of grey boxes, readable quiz colours); path and index pages become a quiet list with a Continue line, linked titles and a faint `#f5f7ff` tint on the next lesson.

One scale for every page, tied to the HTML element that carries the meaning. Pick the element for what the text *is*; the element sets the look. Classes are for the few roles HTML has no element for.

Sizes are in `em` of the body size, so one change at the root rescales everything. Body is `1.2em` (19.2px) on desktop and `1em` (16px) at `max-width: 768px`. Lesson prose sits in a `34em` column (about 65–70 characters a line; count a real line to confirm). Index and path pages keep `60em`.

Headings use Gentium Book Plus, like the body (Tuffy was assessed and declined on 7 December 2026). `--font-heading` stays as one variable, set to `var(--font-text)`.

| Level | Element | Font | Size | Line height | Weight, style | Colour | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Site name | `header > p.site-title` | `--font-heading` | 1.5em | 1.2 | 400 | `#333` | Same on every page, links home. Not a heading: it repeats on every page. |
| Page title | `h1` (one per page) | `--font-heading` | 2.2em | 1.15 | 400 | `#333` | Lesson, path or index title |
| Promise | `header > p.subtitle` | `--font-text` | 1.15em | 1.35 | italic | muted | The one-line promise under the `h1` |
| Section | `h2` (opens every `section`) | `--font-heading` | 1.35em | 1.25 | 700 | `#333` | Why / What / How, Key terms, Try it, Review |
| Subsection | `h3` | `--font-text` | 1.1em | 1.3 | italic 400 | `#333` | A step inside a section |
| Run-in label | `strong` at the start of a `p` | `--font-text` | 1em | inherit | 700 | `#333` | "Analogy.", "Remember this:", "Your turn." |
| Lede | `p.lede` (first paragraph only) | `--font-text` | 1.1em | 1.5 | 400 | `#333` | The opening two or three sentences |
| Body | `p`, `li`, `dd` | `--font-text` | 1em | 1.5 | 400 | `#333` | Running text |
| Term | `dt`, and `dfn` where a term is first defined in prose | `--font-text` | 1em | 1.5 | 700 (`dfn`: italic) | `#333` | Key terms list; the one place a term is defined |
| Question | `legend` in a check | `--font-text` | 1em | 1.4 | 700 | `#333` | The check's question |
| Feedback | `output` | `--font-text` | 0.95em | 1.4 | 400, with `+` / `−` sign | right `#455d8d`, wrong amber (see Colour) | Answer to a check, announced by screen readers |
| Caption | `figcaption` | `--font-text` | 0.9em | 1.4 | 400 | muted | Under every figure |
| Meta | `p.lesson-meta`, with `time` for dates | `--font-mono` | 0.8125em | 1.4 | 400 | muted | Path · id · minutes · checks |
| Id | `code.id` (lesson ids in prose and lists) | `--font-mono` | 0.9em | inherit | 400 | `#333` | `FND.08` |
| Code | `code`, `pre > code`, `kbd`, `samp` | `--font-mono` | 0.9em | 1.45 (`pre`) | 400 | `#333` on `#f7f7f7` (`pre`) | Code, keys, program output |
| Fine print | `small` | `--font-text` | 0.85em | 1.4 | 400 | muted | Storage notes, "ticks live in this browser" |

Rules:

- **One `h1` per page. Every `section` opens with an `h2`. Never skip a level going down.** A box with no heading is a `div`, not a `section`.
- **Emphasis by element, not by class:** `em` for stress, `strong` for importance and run-in labels, `mark` for the one highlighted span a figure or check points at, `abbr title="…"` the first time an abbreviation appears.
- **Diffs in text use `ins` and `del`**, styled with the green/red and `+`/`−` of the figure rules, never colour alone.
- **Quotes:** `blockquote` with a `cite` element for the source; short quotes stay inline in `q`.
- **Numbers:** tabular figures (`font-variant-numeric: tabular-nums`) in tables, counts and progress text, so columns line up.
- **Muted is `#6b6b6b`** (5.33:1 on white, approved 7 December 2026). It is for secondary text only; the page must still make sense without it.

## Colour

| Token                 | Value                                                          | Use                                          |
| --------------------- | -------------------------------------------------------------- | -------------------------------------------- |
| Text                  | `#333`                                                         | `html`, form controls                        |
| Muted                 | `#6b6b6b` (5.33:1 on white). Was `#999` (2.85:1), changed 7 December 2026 for contrast | subtitle, meta, captions, fine print |
| Link                  | `#455d8d`                                                      | `a`, accent border on `.bio`, `.copy-button` |
| Link hover (nav)      | `#961010`                                                      | `nav a:hover`                                |
| Button hover / active | `#32466d` / `#1c5980`                                          | `.copy-button`                               |
| Selection             | `#dfe5f0` (was `#b3d4fc`)                                      | `::selection`                                |
| Wrong answer          | `#8a5a0f` (5.92:1)                                             | quiz feedback, wrong                         |
| Next lesson tint      | `#f5f7ff` (ink 11.8:1, link 6.1:1 on it)                       | `.lesson.is-next` on path pages              |
| Prose link underline  | `1px #b8c2d6`, offset `0.15em`; `currentColor` on hover         | links inside `article` text                  |
| Focus                 | `2px solid #455d8d`, offset `2px`                              | `:focus-visible`                             |
| Inline code           | `#3824cc` on `#eee`                                            |                                              |
| Hairline              | `#ccc` solid                                                   | `hr`, tables, iframes, videos, image frames  |
| Nav rule              | `1px dashed #ddd` top and bottom (was `#eee`)                  | `nav ul`, path-page rows                     |
| Table header          | `#f5f5f5`                                                      | `table th`                                   |
| Note                  | `#f5f8fc` background, `10px solid #358ccb` start border        | `.note`                                      |
| Warning               | `#fbf6ec` background, `10px solid #b07415` start border        | `.warning`                                   |
| Bio                   | `#f1f1f1` background, `4px solid #455d8d` start border, italic | `.bio`                                       |

## Layout

- `.wrapper { max-width: 60em; padding: 0.5em; margin: auto; }`, one column, with no sidebar
- Header, centered: site title "Ahmad Alfy" (Gentium in this repo, links home), an italic grey subtitle "Blog about front-end development and the web", then the nav as an inline list (Blog + RSS icon, About, Contact) between two dashed rules
- Home page: a `ul.posts` list, newest first. Each row is `<span>08 Nov 2026</span> » <a>Title</a>`. The date is monospace and the format is `DD Mon YYYY`
- Footer: one line, "All licensed under Creative Commons CC0"
- Tables: `border-collapse: collapse; width: 100%`, cells `1px solid #ccc`, `padding: 8px 12px`
- Lists: `padding-inline-start: 1em`
- Print: black on white, link URLs printed after the link, no page break inside a `pre`, an `img` or a table row

## Post page

```html
<header class="post-header post-header--illustrated">
  <picture>
    <source
      media="(max-width: 767px)"
      srcset="/images/YYYY/MM/header-<slug>-mobile.svg"
    />
    <img
      src="/images/YYYY/MM/header-<slug>.svg"
      alt=""
      class="post-header__image"
    />
  </picture>
  <h2 class="visually-hidden">Post title</h2>
  <p class="meta visually-hidden">08 Nov 2026</p>
</header>
<div class="post">…</div>
```

- The illustration _is_ the title block. The real title and date are visually hidden for screen readers. The image has `alt=""` because the SVG has its own `role="img"` and an `aria-label` with the title, the API name and the date.
- `.post-header__image { display: block; width: 100%; height: auto; }`, and `.post-header--illustrated { margin-block-end: 1.5em; }`
- Body images sit in `<p class="image-container">`: `1px solid #ccc` frame, `border-radius: 3px`, `padding: 5px`, centered, `margin-bottom: 2em`. They are WebP screenshots with long, descriptive alt text. `.float-right` floats a frame right, and stops floating below 767px.
- `figcaption`: `0.9em`, centered
- Code uses Prism with the plugins line-highlight, line-numbers and autolinker
- Callouts are `.note` (blue) and `.warning` (amber). There are also Mermaid diagrams, `<baseline-status>` widgets and live demos (`.demo-tools`, pill buttons with `border-radius: 999px`)

## Article images

Each post gets three images, all of the same scene:

| File                       | Size              | Use                                                    |
| -------------------------- | ----------------- | ------------------------------------------------------ |
| `header-<slug>.svg`        | 1200 × 630        | desktop header                                         |
| `header-<slug>-mobile.svg` | 1080 × 1350 (4:5) | header at ≤ 767px, re-laid out vertically              |
| `og-<slug>.jpg`            | 1200 × 630        | `og:image` and `twitter:image` (`summary_large_image`) |

Files live in `/images/YYYY/MM/`. Note that the slug in the image name can differ from the post URL (`todo-app` against `to-do-app`).

### Look

A flat vector editorial card, split in two halves:

- **Left, the text:** a small uppercase monospace tag line with letter spacing (e.g. `HTML · JAVASCRIPT`), the title in a heavy book serif in two or three lines, a dark code pill holding the API the post is about (e.g. `document.modelContext`, `appearance: base-select`) with the key part in orange, then the date in a regular serif (`November 8, 2026`).
- **Right, the scene:** a simple wireframe of the UI the post is about (a browser window with three dots, the TodoMVC list, a select menu), drawn with thin dark outlines. It is not a screenshot. A dark code panel usually overlaps the scene to show the call and its result, and a hand-drawn blue arrow links the two.
- White background, lots of empty space, no gradients, no shadows, no photos and no textures.

### Palette (shared by both 2026 headers)

| Colour          | Hex                                                            | Role                                           |
| --------------- | -------------------------------------------------------------- | ---------------------------------------------- |
| Ink             | `#15171C`                                                      | title, outlines, code panels                   |
| Body grey       | `#4A4F5A`                                                      | secondary text                                 |
| Muted grey      | `#8A8F99`                                                      | placeholders, small labels                     |
| Light lines     | `#D5D8D0`, `#E4E6E0`, `#F2F3EF`                                | rules, skeleton lines, the browser bar         |
| White           | `#FFFFFF`                                                      | background                                     |
| Orange          | `#F27A30`                                                      | the highlighted part of the code pill and code |
| Blue            | `#2A55E5`                                                      | arrow, focus/highlight; tinted row `#F5F7FF`   |
| Per-post accent | green `#3A9A4A`, teal `#1A9E8F`, red `#B83F45`, pink `#D9468F` | ticks, states, the app's own brand colour      |

Strokes are `1`, `1.5` or `2` px, and corner radii are `4` or `8`.

### Type inside the images

Text in the SVGs is converted to outlines, so you can't read the font names from the files. By eye: the title looks like a heavy book serif close to the body font's family, the tag line and code look like IBM Plex Mono, and the UI labels look like IBM Plex Sans. **Check these before you reuse them.**

### How they are made

The SVGs carry a C2PA content credentials manifest that names Anthropic Claude as the generator. That means they are drawn as SVG code by a model, not painted by an image model. To make a new one in the same style:

1. Start from the newest header SVG as a template (1200 × 630, with the left text block and the right scene).
2. Change the tag line, the title, the code pill and the date. Then redraw the right half as a wireframe of the post's own UI, plus a code panel showing the key call.
3. Use only the palette above, with one accent colour per post.
4. Make the 1080 × 1350 mobile version: text on top, scene below.
5. Convert all text to outlines. Set `role="img"` and an `aria-label` of the form `Title — api; Month D, YYYY`.
6. Export the desktop SVG to `og-<slug>.jpg` at 1200 × 630.

## Not found

- No dark mode and no `prefers-color-scheme` rules
- No CSS custom properties, except in `.demo-tools` (`--line`, `--surface`, `--accent`, which are set by the demo script)
- Google Analytics (gtag) runs on every page
