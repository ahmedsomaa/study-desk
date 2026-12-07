# Progress

The record that survives a new session, a new browser or a new machine. Read this first, then the file it points at.

Last updated: 7 December 2026 (evening).

## Start here

1. This file — what exists, what is done, what is next.
2. `site/index.html` — home: continue, pace, one bar for all lessons, then a card per road; `site/about.html` explains the site. `site/curriculum/index.html` — four paths (AI, Backend & Systems, Frontend & Design, Business) and their 13 roads. Paths run in parallel; only named prerequisites block a lesson.
3. `docs/lessons.md` — the contract every lesson follows.
4. `RESOURCES.md` — where the facts come from. Nothing gets written before a source is opened.

## State

| Path | Road | File | Lessons | Written | Blocks on |
| --- | --- | --- | --- | --- | --- |
| AI | FND Foundations | `site/curriculum/fnd-ai-foundations.html` | 21 | 11 (FND.01–FND.11) | nothing |
| AI | AGT Agentic workflow for development | `site/curriculum/agt-agentic-workflow.html` | 34 | 0 | nothing; links FND.08–FND.11 |
| AI | AIE Building AI-powered apps | `site/curriculum/aie-ai-engineering.html` | 37 | 0 | FND.08–FND.11 |
| Backend & Systems | BKE Backend concepts, from noob to expert | `site/curriculum/bke-backend.html` | 10 | 0 | nothing |
| Backend & Systems | NJS Node.js, Bun and Nest.js | `site/curriculum/njs-node-bun-nest.html` | 17 | 0 | BKE.02 |
| Backend & Systems | DBS Database internals | `site/curriculum/dbs-databases.html` | 15 | 0 | nothing |
| Backend & Systems | SYS System design | `site/curriculum/sys-system-design.html` | 24 | 0 | a running app and Postgres |
| Frontend & Design | PRF Frontend performance | `site/curriculum/prf-frontend-performance.html` | 20 | 0 | HTML, CSS, JS, one page |
| Frontend & Design | UXD UX design, from zero to hero | `site/curriculum/uxd-ux-design.html` | 18 | 0 | nothing |
| Frontend & Design | DSE Design engineering principles | `site/curriculum/dse-design-engineering.html` | 13 | 0 | CSS, one React component |
| Frontend & Design | DSY Design systems | `site/curriculum/dsy-design-systems.html` | 6 | 0 | DSE.11 |
| Frontend & Design | MOT Animation with Motion | `site/curriculum/mot-motion.html` | 12 | 0 | CSS |
| Business | BIZ Startup School | `site/curriculum/biz-startup.html` | 33 | 0 | a product or an idea you can test |

260 lessons planned across 4 paths and 13 roads, 11 written. A written lesson is linked from its road page; there is no separate lessons index.

## Lesson register

One row per written lesson. This is how the next session knows where the story stopped.

| Lesson | File | Concepts taught | Assumes the reader knows | Date |
| --- | --- | --- | --- | --- |
| FND.01 Where it started | `site/lessons/fnd/FND.01-where-it-started.html` | imitation game; the name AI and the Dartmouth bet | nothing | 2026-12-07 |
| FND.02 From rules to learning | `site/lessons/fnd/FND.02-from-rules-to-learning.html` | child machine; perceptron learns by correction; the 1969 setback | imitation game (FND.01) | 2026-12-07 |
| FND.03 The road to language models | `site/lessons/fnd/FND.03-the-road-to-language-models.html` | language model; n-grams and the curse of dimensionality; word vectors; Transformer; few-shot | perceptron (FND.02) | 2026-12-07 |
| FND.04 Next token, not thinking | `site/lessons/fnd/FND.04-next-token-not-thinking.html` | next-token prediction; continuing vs answering; confidence is style | what a prompt is; that an LLM answers in text | 2026-12-07 |
| FND.05 Model vs program | `site/lessons/fnd/FND.05-model-vs-program.html` | weights as data; behaviour from training; why there is no rule list | next-token prediction (FND.04) | 2026-12-07 |
| FND.06 Training vs inference | `site/lessons/fnd/FND.06-training-vs-inference.html` | training changes weights; inference only reads them; why the first token costs more | weights (FND.05) | 2026-12-07 |
| FND.07 Why it hallucinates | `site/lessons/fnd/FND.07-why-it-hallucinates.html` | a plausible continuation is not a checked fact; confidence is style; retrieval is not proof | next-token prediction (FND.04); training vs inference (FND.06) | 2026-12-07 |
| FND.08 Tokens | `site/lessons/fnd/FND.08-tokens.html` | tokenizer; tokens are not words; token count drives cost and the window | next-token prediction (FND.04) | 2026-12-07 |
| FND.09 Embeddings | `site/lessons/fnd/FND.09-embeddings.html` | ids are arbitrary; a learned vector per token; near means similar use, not same meaning | tokens (FND.08) | 2026-12-07 |
| FND.10 The context window | `site/lessons/fnd/FND.10-context-window.html` | the desk is rebuilt per request; input and output share one budget; position affects use | tokens (FND.08); training vs inference (FND.06) | 2026-12-07 |
| FND.11 Sampling | `site/lessons/fnd/FND.11-sampling.html` | logits and softmax; temperature reshapes; top-p trims; same prompt can differ | next-token prediction (FND.04) | 2026-12-07 |

## Terms already defined

A lesson may use these without defining them again — link back instead. When a lesson defines a new term, add it here.

| Term | Defined in | One-line meaning |
| --- | --- | --- |
| imitation game | FND.01 | Turing's test: can an interrogator tell the machine from a person by typed questions |
| artificial intelligence | FND.01 | the 1955 Dartmouth proposal's name for the field |
| child machine | FND.02 | Turing's idea: a simple program you teach instead of program |
| perceptron | FND.02 | single-layer network that sorts into two groups and adjusts itself when wrong |
| language model | FND.03 | a model of how likely a sequence of words is |
| n-gram | FND.03 | a short run of n words; older models counted these |
| word vector | FND.03 (named), FND.09 (taught) | learned numbers per word; similar words sit close |
| token | FND.04 (named), FND.08 (taught) | the unit a model reads and writes; not a word, not a letter |
| next-token prediction | FND.04 | the model scores the token likely to follow, then repeats |
| weights | FND.05 | the learned numbers that shape behaviour; there is no rule list |
| training | FND.06 | changing the weights by showing the model examples |
| inference | FND.06 | using fixed weights to answer; it does not learn from your chat |
| hallucination | FND.07 | a fluent continuation that is not checked against the world |
| tokenizer | FND.08 | the rule that turns text into token ids and back |
| embedding | FND.09 | a learned vector for a token, placed so similar use is nearby |
| context window | FND.10 | the desk the model can see; rebuilt on every request |
| logits | FND.11 | the raw scores for every token before softmax |
| softmax | FND.11 | turns logits into probabilities that add to 1 |
| temperature | FND.11 | reshapes the distribution before sampling; high is flatter |
| top-p | FND.11 | keeps the smallest set of tokens whose probability adds to p |
| sampling | FND.04 (named), FND.11 (taught) | picking one token from the scores |

## How the next lesson gets written

1. Pick a lesson id from a path. Check its `after …` line — if the prerequisite lesson is not written, write that one first, or say why it can be skipped.
2. Open a real source in `RESOURCES.md`. No writing from memory. If no source fits, say so instead of inventing one.
3. Follow the shape in `docs/lessons.md`: one promise, one to three concepts, one example, one analogy (say where it breaks), one thing to try, one takeaway. 500–900 words.
4. Link back, not sideways: the lesson opens with `Before this:` pointing at the prerequisite it actually uses, and ends with the next written or planned lesson.
5. Update four places, in this order:
   - `site/lessons/<path>/<id>-<slug>.html` — the lesson itself, with `Before this` and the footer next link.
   - The path page: link the title and add `is-written` to its row.
   - `site/curriculum/written.js`: add one line, in road order, so home and the paths index can offer it as the next lesson.
   - The path page's next link, if it hard-codes one.
   - This file — the register, the terms bank, the state table, and the date.
6. Tick nothing in `PROGRESS.md`. Ticks belong to the reader, in the browser. This file records what was **written**.

## Conventions that keep lessons from repeating each other

- **One term, one home.** First definition wins. Every later use links to it.
- **No re-teaching.** If a concept is in the terms bank, a lesson may spend one clause on it, not a section.
- **Prerequisites are named, never implied.** "You remember attention" is not allowed; a link is.
- **Analogies are per-lesson, not per-path.** Do not reuse the parrot for a second lesson unless the lesson is deliberately calling back to FND.04.
- **Forward references are allowed, dead links are not.** "Sampling is FND.11" is plain text until FND.11 exists.

## Done vs written

- **Written** = the HTML file exists and opens from disk.
- **Done** = the reader ticked it and can explain it out loud. Only the reader can mark this.
- The progress bar on each path page counts ticks in that browser. The table on `site/curriculum/index.html` counts the same keys for every path. This file cannot see them, so if the counts matter, say them out loud: "FND.04 to FND.07 done".
- The quiz on a lesson page stores its best score and attempt count under `aistudy:quiz:<lessonId>`. A quiz score is not a tick. You can score 3/3 and still not be able to explain it.

## Next

Done 7 December 2026: V3 design in `site/style.css`; `site/index.html` (home, reviews first) and `site/timeline.html`; nav is Paths · Timeline, title "Study Desk" links home; the lessons index is gone, lessons are reached from their path; `app.js` has typed checks that gate the next part and a next-day review on the home page; FND.01–FND.03 written in the lesson C format; AIE Parts 6–7 (libraries, builds) and the AGT path added.

1. Rewrite FND.04–FND.11 to the lesson C format (map, key terms, warm-up, inline checks), each adding its timeline entry.
2. Then the lesson below.

`FND.12 A neuron` — weighted sum, activation, and why one unit is dumb. Source to open first: the Deep Learning book, chapter 6, and 3Blue1Brown's neural network series. Write nothing that is not in one of those.

After path FND: `AIE.01` needs FND.08–FND.11, which now exist. Path BIZ lessons are written last, each from its linked talk, with quotes.

## Changelog

- 2026-12-07 — curriculum moved from Markdown to HTML with progress ticks; paths made parallel with named per-lesson prerequisites; `PROGRESS.md` started; lesson FND.04 written.
- 2026-12-07 — path 05 added (33 YC Startup School talks); Goal 5 and a progress table added to `GOALS.md`; `RESOURCES.md` maps every 05 lesson to its video; lessons FND.09–FND.11 written with quizzes, done controls and figures.
