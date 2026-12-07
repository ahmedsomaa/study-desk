# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Lessons FND.12 to FND.21 written: the three AI roads are now fully written (FND 21, AGT 45, AIE 43).
- The AGT road written in full: AGT.01 to AGT.45.
- The AIE road written in full: AIE.01 to AIE.43, including the libraries (AI SDK, TanStack AI, LangChain, LangGraph, LangSmith, Claude Agent SDK), three build briefs, and the AI Engineer and Forward Deployed Engineer lessons.
- Timeline stops for AIE lessons; timeline dots now read FND and AIE ticks.
- A favicon on every page.
- `CLAUDE.md`: which model to use for which job.
- GitHub Actions workflow that deploys `site/` to GitHub Pages on every push to `main`.

### Changed

- FND.01 made simpler: the two game steps each get their own greyscale figure under their paragraph, every quote is followed by a plain-words line, the Dartmouth bet is explained and contrasted with Turing's test, check 1 asks why a poll fails instead of naming it, key terms match the body, and Try it runs a real blind game.
- `AGENTS.md`: lesson rules for plain-words quotes, exact quotation marks, key terms that match the body, checks that test reasoning, and one figure per step.
- `AGENTS.md` (and so `CLAUDE.md`): commit messages follow Conventional Commits, with the changelog updated in the same commit.
- FND.01 explains the imitation game in two steps: the original man/woman/interrogator game, then the machine in A's place, with a two-card comparison figure, Turing's own sample exchange, a roles check, and a clearer caveat that passing is not understanding.
- The favicon is now the Duoicons `book-2` icon (MIT) in the site blue, in place of the orange tick.
- The FND and AGT cards no longer show a "written" count.
- Links to `LICENSE`, `AGENTS.md` and `docs/` now point to GitHub, so they work on GitHub Pages.

### Fixed

- AIE.24 is marked written and linked on the AIE road page.

## [0.1.0] - 2026-12-07

### Added

- Four paths and 13 roads, 260 lessons planned: AI (FND, AGT, AIE), Backend & Systems (BKE, NJS, DBS, SYS), Frontend & Design (PRF, UXD, DSE, DSY, MOT) and Business (BIZ).
- Lessons FND.01 to FND.11 written, each with its sources, three checks and a done tick.
- Typed checks inside lessons: the next part opens after you answer, and answered checks come back for review on a later day.
- Home page: continue learning, your pace, one progress bar for all lessons, and a card per road.
- Paths page with a card per road, the reviews that are due, and the order of the paths.
- The AI timeline, reached from the AI cards.
- About page: what the site is, why it exists, how to use it and how the pace works.
- The date of each tick is stored, so the home page can show a pace.
- Docs: goals, progress, resources, design and the lesson contract in `docs/`, plus `AGENTS.md` for agents working in the repo.
- Copyright footer on every page, MIT `LICENSE`, `.gitignore` and this changelog.

[Unreleased]: https://github.com/ahmedsomaa/study-desk/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/ahmedsomaa/study-desk/releases/tag/v0.1.0
