@AGENTS.md

## Which model for which job

`AGENTS.md` has the rules. This adds the model to pick in Claude Code. Model ids and prices are from the Claude API reference bundled with Claude Code (models table cached 2026-11-03); check `/model` for what your plan offers.

| Job | Model |
| --- | --- |
| Write a new lesson: open the source, write it, keep every claim sourced | Opus 5.5 (`claude-opus-5-5`) |
| Lessons on fast-moving libraries (AIE.32–AIE.38): write only from the live docs | Opus 5.5 |
| Lessons with thin sources (AIE.42–AIE.43, career pages) | Opus 5.5 |
| Planning, architecture, hard debugging, final review | Opus 5.5 |
| Reshape a written lesson to the current format (FND.04–FND.11) | Sonnet 5.5 (`claude-sonnet-5-5`) |
| Mechanical work: wire a path page, `written.js`, `PROGRESS.md` rows, link checks, word counts, search | Haiku 5.5 (`claude-haiku-5-5`) or a free model in opencode |
| Second-opinion review of a lesson against its source | a free model in opencode (AGT.34) |

- Fable 5.2 is not the default. Use it only when Opus 5.5 has failed the same task twice.
- No subagents unless I ask. Write lessons one at a time, in the main session.
- After each lesson: update `docs/PROGRESS.md` and write or extend the day's handoff in `logs/`.
