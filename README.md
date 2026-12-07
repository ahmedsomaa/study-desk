# Study Desk

My own course. Four paths, 13 roads, written one lesson at a time, every claim tied to a source I can open.

## What this is

A private study repo, not a product. It teaches me:

| Path | Prefix | Road |
| --- | --- | --- |
| AI | FND | Foundations |
| AI | AGT | Agentic workflow for development |
| AI | AIE | Building AI-powered apps |
| Backend & Systems | BKE | Backend concepts, from noob to expert |
| Backend & Systems | NJS | Node.js, Bun and Nest.js |
| Backend & Systems | DBS | Database internals |
| Backend & Systems | SYS | System design |
| Frontend & Design | PRF | Frontend performance |
| Frontend & Design | UXD | UX design, from zero to hero |
| Frontend & Design | DSE | Design engineering principles |
| Frontend & Design | DSY | Design systems |
| Frontend & Design | MOT | Animation with Motion |
| Business | BIZ | Startup School |

Four paths, 13 roads. Roads run in parallel. A lesson id is the prefix plus a number, like `FND.04`. The AI track shares a timeline: each lesson adds where its idea came from, so the course reads as a journey from the start of the field to today.

## Layout

```
README.md      this file
LICENSE        MIT
CHANGELOG.md   what changed, Keep a Changelog format
AGENTS.md      rules for any agent working here
docs/          every Markdown file: goals, progress, resources, design, lesson contract
site/          every HTML, CSS and JS file: curriculum, lessons, style.css
.wf/           wireframes, two variations per page type
```

## How to use it

1. Read `docs/PROGRESS.md`. It says what is written and what comes next.
2. Open the home page: continue the next lesson, and watch the overall bar and your pace. Reviews that are due are on the Paths page. The About page explains the method.
3. Read the lesson and answer its checks as you go; the next part opens when you answer. Tick it done when you can explain it out loud without the page.
4. Ticks, answers and quiz scores live in your browser's `localStorage`, and answered checks come back for review the next day. `docs/PROGRESS.md` is the record that survives a new browser.

## Run it

No build step. Either open `site/index.html` straight from disk, or serve the repo root:

```sh
bunx serve .
```

Then open <http://localhost:3000/site/>. Serve the root, not `site/`: the pages link to files in `docs/`.

`file://` and `localhost` keep separate `localStorage`, so ticks made in one do not show in the other.

## License

[MIT](LICENSE).
