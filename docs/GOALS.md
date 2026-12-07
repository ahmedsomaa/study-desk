# GOALS

My study and practice plan. Full-stack developer, 7+ years. Five goals: a cost-effective agentic workflow, AI-powered apps done right, creative design engineering, system design, and building a company. This file is the plan; progress is ticked per path in `site/curriculum/` and recorded in `PROGRESS.md`.

## Progress at a glance

Update the **Written** column when a lesson page lands. **Done** is kept by the reader in the browser, so this table only says what exists.

| Path | Road | Curriculum | Lessons | Written | Done |
| --- | --- | --- | --- | --- | --- |
| AI | FND Foundations | [`site/curriculum/fnd-ai-foundations.html`](../site/curriculum/fnd-ai-foundations.html) | 21 | 21 (FND.01–FND.21) | in the browser |
| AI | AGT Agentic workflow for development | [`site/curriculum/agt-agentic-workflow.html`](../site/curriculum/agt-agentic-workflow.html) | 45 | 39 (AGT.01–AGT.45) | in the browser |
| AI | AIE Building AI-powered apps | [`site/curriculum/aie-ai-engineering.html`](../site/curriculum/aie-ai-engineering.html) | 43 | 0 | in the browser |
| Backend & Systems | BKE Backend concepts, from noob to expert | [`site/curriculum/bke-backend.html`](../site/curriculum/bke-backend.html) | 10 | 0 | in the browser |
| Backend & Systems | NJS Node.js, Bun and Nest.js | [`site/curriculum/njs-node-bun-nest.html`](../site/curriculum/njs-node-bun-nest.html) | 17 | 0 | in the browser |
| Backend & Systems | DBS Database internals | [`site/curriculum/dbs-databases.html`](../site/curriculum/dbs-databases.html) | 15 | 0 | in the browser |
| Backend & Systems | SYS System design | [`site/curriculum/sys-system-design.html`](../site/curriculum/sys-system-design.html) | 24 | 0 | in the browser |
| Frontend & Design | PRF Frontend performance | [`site/curriculum/prf-frontend-performance.html`](../site/curriculum/prf-frontend-performance.html) | 20 | 0 | in the browser |
| Frontend & Design | UXD UX design, from zero to hero | [`site/curriculum/uxd-ux-design.html`](../site/curriculum/uxd-ux-design.html) | 18 | 0 | in the browser |
| Frontend & Design | DSE Design engineering principles | [`site/curriculum/dse-design-engineering.html`](../site/curriculum/dse-design-engineering.html) | 13 | 0 | in the browser |
| Frontend & Design | DSY Design systems | [`site/curriculum/dsy-design-systems.html`](../site/curriculum/dsy-design-systems.html) | 6 | 0 | in the browser |
| Frontend & Design | MOT Animation with Motion | [`site/curriculum/mot-motion.html`](../site/curriculum/mot-motion.html) | 12 | 0 | in the browser |
| Business | BIZ Startup School | [`site/curriculum/biz-startup.html`](../site/curriculum/biz-startup.html) | 33 | 0 | in the browser |

## My setup

- **Main agent:** Claude Code, Pro plan. Two months in, after leaving Cursor. This is where I get good.
- **Extra agents:** free or cheap ones alongside it, such as opencode. Bulk work, second opinions, anything not worth a Pro-plan message.
- **Learned from Cursor:** the editor was the easy part. Workflow, rules and verification are what make an agent useful.
- **Rules for the stack:** one `CLAUDE.md` plus an `AGENTS.md` mirror, so every agent starts with the same facts and constraints.
- **No claim without proof:** tests, types, build, screenshots. "Looks right" is not evidence.

## My stack

The default. Agents must use these unless a task needs something else, and say why.

| Layer             | Choice                                                         |
| ----------------- | -------------------------------------------------------------- |
| Frontend          | React, built with **Vite**                                     |
| Styling           | **Tailwind CSS v4** (latest)                                   |
| Components        | Base UI (React) when a component is needed                     |
| Backend           | Node, Express when small, **Nest.js preferred**                |
| Database          | PostgreSQL                                                     |
| Testing           | Bun (`bun test`)                                               |
| Package manager   | Bun (`bun install`, `bun add`)                                 |
| Formatter         | Bun's formatter (`bunx prettier` where a tool still needs it)   |
| Python, if needed | `uv` virtual env per project, **FastAPI** for the API          |

Rules that follow from this:

- React apps start with Vite (`bun create vite`). No Next.js and no TanStack Start unless the task needs something only they give (SSR, file-based routing), and then say why.
- Styling is Tailwind v4, CSS-first: `@import "tailwindcss"` plus `@theme` in the stylesheet. No v3 `tailwind.config.js` unless a plugin forces it.
- Components come from Base UI when one is needed. Don't hand-build a select, dialog, combobox or menu.
- New Node service: Nest.js first. Express only when Nest is overkill and I can say why.
- Tests in Bun, not Jest or Vitest, unless a dependency forces otherwise.
- Python work stays small and separate: `uv venv`, `uv add`, a `.venv` inside the project folder, FastAPI app, its own container.
- `CLAUDE.md` states this table up front, plus the exact commands for build, test, lint and format.

---

## Goal 1 — A cost-effective agentic workflow

A robust development workflow with a master agent and subagents, using Claude Code and opencode well, across the whole loop: plan → design → build → test → review → PR. And it must be cheap enough to run every day, not just on special tasks.

**Done looks like:** I pick the right agent and model for each step without thinking hard. Planning and hard debugging go to the strong model. Mechanical edits, searches, tests and reviews run cheap or free. I can hand a task to a master agent, watch it split work to subagents with no overlapping edits, and get a reviewed PR back. I know the cost per task in time and messages, and I can show the numbers.

### The workflow itself

- [ ] One loop written down and actually followed: explore → plan → implement → verify → review → PR
- [ ] Plan mode before edits on anything non-trivial; short written plan, then approval
- [ ] Master agent that splits work into subagent tasks with clear, non-overlapping scopes
- [ ] Subagent rules: own files, own branch or worktree, return a diff and a verdict
- [ ] Verify step that cannot be skipped: tests, types, lint, build, screenshots
- [ ] Review step: agent reviews agent, human reviews both; checklist of what to check
- [ ] PR step: agent drafts the body, I own the final wording and the merge
- [ ] When to stop the agent and do it myself

### Cost and model routing

- [ ] Model tiers: what deserves the strong model, what runs on cheap or free
- [ ] Claude Code Pro limits: plan the message budget, not just the task
- [ ] opencode with free or cheap providers, same rules file
- [ ] Second-opinion pass: free agent reviews the strong agent's diff, and the reverse
- [ ] Cheaper context: targeted reads, grep over full files, no dumping the repo
- [ ] Caching and reuse: prompts, plans, skills, generated scaffolding
- [ ] Measured cost per task type, and where the money actually goes
- [ ] When local or free models are good enough, and when they are not

### Rules, skills and tools

- [ ] `CLAUDE.md` / `AGENTS.md`: stack facts, Bun commands, Nest conventions, do-nots, house style
- [ ] Skills for work I repeat: scaffolding, migrations, tests, PR writing, review
- [ ] Slash commands and hooks that block a bad step instead of hoping
- [ ] MCP servers: connect agents to the tools I actually use
- [ ] Permissions and sandboxing: what an agent may touch, what it may never touch
- [ ] Debugging agents: wrong context, loops, hallucinated APIs, silent failures

### Foundations

- [ ] Tokens, context window, sampling, why models invent APIs
- [ ] Prompt shape that holds: role, constraints, examples, output schema, unsure-case
- [ ] Context engineering for long tasks
- [ ] Tool calling under the hood, and why tool schemas and errors matter

### Judgement

- [ ] When NOT to use an agent: unclear problem, high risk, tiny task, no verification
- [ ] One real task per month end to end through the workflow
- [ ] One failure written up per month: what broke, what fixed it

---

## Goal 2 — AI-powered apps, best practice on both sides

AI as part of the product, built and shipped properly. Backend and frontend both.

**Done looks like:** I can pick the right shape for a feature and say why. I can build an LLM API that handles real traffic and a UI that makes AI feel fast and honest. I can prove quality with evals, control cost per request, and roll back a bad model change.

### Backend

- [ ] Choosing a shape: plain prompt vs retrieval vs tool calling vs fine-tune vs classic code
- [ ] Structured output and schema-constrained generation
- [ ] Streaming, timeouts, retries, rate limits, provider fallback
- [ ] Token accounting, cost per request, per-user quotas
- [ ] Caching: prompt, response, embedding; when it pays and when it lies
- [ ] Embeddings, chunking, hybrid search, reranking
- [ ] Vector stores, and how retrieval really fails
- [ ] Multi-tenant isolation, permissions and freshness in retrieval
- [ ] Tools with narrow scope and clear errors; approval before risky actions
- [ ] Memory and state: what to keep, what to throw away
- [ ] Observability: traces, prompt and output logs, replay of a bad run

### Frontend

- [ ] Streaming UI: token streaming, skeletons, stop and regenerate, no layout jump
- [ ] Perceived speed: optimistic UI, progressive reveal, honest progress
- [ ] Handling latency, failures and partial answers without lying to the user
- [ ] Chat, agent and tool-output patterns: what to show, what to hide, what to confirm
- [ ] Rich output: markdown, code, citations, structured cards, safe rendering
- [ ] Cost and rate feedback in the UI; approval flows for expensive actions
- [ ] Accessibility of streaming and live regions
- [ ] Feature flags and graceful degradation when the model provider is down

### Quality

- [ ] Evals built from real usage, not invented examples
- [ ] Regression gate when a prompt or model changes
- [ ] Online checks: hallucination rate, refusal rate, latency, cost

---

## Goal 3 — Creative design engineer

Strong enough on frontend craft that design and engineering stop being separate steps for me.

**Done looks like:** I can build a polished interface that is fast by measurement, and a design system that other people actually use. I know why a page is slow and I fix it with numbers, not guesses.

### Frontend performance

- [ ] Critical rendering path: HTML → CSS → layout → paint, and what blocks what
- [ ] Core Web Vitals: LCP, INP, CLS; what each one really measures
- [ ] Field data vs lab data: CrUX, RUM, Lighthouse, why they disagree
- [ ] Loading strategy: preload, preconnect, priority hints, `fetchpriority`
- [ ] JavaScript cost: bundle size, code splitting, hydration, main-thread work
- [ ] Long tasks, INP and how to find the real culprit
- [ ] Images and fonts: modern formats, `srcset`, `font-display`, CLS from fonts
- [ ] CSS cost: containment, `content-visibility`, selector and layout thrash
- [ ] Caching and delivery: headers, CDN, stale-while-revalidate, compression
- [ ] Metrics budgets in CI, and a regression alert when a budget breaks
- [ ] Measure one real page, fix it, show before and after numbers

### Design systems

- [ ] Tokens: colour, spacing, type, elevation, motion; naming and usage rules
- [ ] Token pipeline: source of truth → CSS variables → React components
- [ ] Component API design: props, variants, states, slots, escape hatches
- [ ] States as first-class: hover, focus, active, disabled, loading, error, empty
- [ ] Accessibility baked in, not bolted on: keyboard, focus, contrast, motion
- [ ] Documentation people read: when to use it, when not to, live examples
- [ ] Versioning, changelog, deprecation and migration of components
- [ ] Adoption: drift audit, hard-coded values, and the plan to remove them
- [ ] Theming: dark mode and multi-brand without a fork
- [ ] One small real system, used by at least one real project

---

## Goal 4 — System design

Design systems that scale, and say why they hold.

**Done looks like:** I can take a vague feature and produce a design with clear boundaries, data flow, storage choices, failure modes and a scaling story. I can estimate load and cost, name what breaks first, and explain the trade-offs out loud.

### Fundamentals

- [ ] Load, throughput, latency, p50 vs p95; back-of-envelope estimates
- [ ] Scaling up vs out; stateless vs stateful; where state lives
- [ ] Caching layers: client, CDN, app, database; invalidation and staleness
- [ ] Load balancing, health checks, graceful shutdown
- [ ] Queues and async work: decoupling, retries, dead letters, idempotency
- [ ] Consistency: strong vs eventual, transactions, outbox pattern
- [ ] Data: SQL vs NoSQL, indexes, partitioning, read replicas, migrations
- [ ] Rate limiting, backpressure, circuit breakers, timeouts and retries done right
- [ ] Observability: logs, metrics, traces, SLOs and error budgets
- [ ] Security basics: authn vs authz, secrets, tenancy, input trust boundaries
- [ ] Deployment: containers, managed services, blue/green and canary, rollback
- [ ] What breaks at 10x, and the plan for it

### Practice

- [ ] Design three systems on paper: a feed, a booking flow, an AI chat product
- [ ] Take one design to a running slice: Postgres, Nest API, queue, cache, metrics
- [ ] Load test it, find the first bottleneck, fix it, show the numbers
- [ ] Break it on purpose: dependency down, duplicate messages, slow query

---

## Goal 5 — Build a company

A startup is a machine that turns conversations into a product people pay for. Most of the work is conversations; the product is the residue. This goal is the business half of the repo: find an idea, test it with users, ship something small, sell it, and learn what the numbers mean.

**Done looks like:** I have picked one idea, talked to users about what they already do, put a small MVP in front of them, watched whether they come back, set a price, and can say whether the thing is a business or not. I know the vocabulary of equity and a round, and I have not confused a launch with a company.

### Decide and test

- [ ] Answer whether to start, and what I give up: BIZ.01
- [ ] Evaluate startup ideas, then pick one and go deep: BIZ.02–BIZ.03
- [ ] Drop the habits that make me research forever instead of shipping: BIZ.04
- [ ] Talk to users about past behaviour, not opinions: BIZ.05
- [ ] Build an MVP small enough to finish and put in front of users: BIZ.06

### Build and launch

- [ ] Use coding agents with review, not blind trust: BIZ.07
- [ ] Choose the shape: product, AI-native service, or dev tool: BIZ.08–BIZ.10
- [ ] Launch, make a launch video, and read a dot plot of who came back: BIZ.11–BIZ.13

### Sell and keep

- [ ] Get the first customers by hand, then the first ten: BIZ.14–BIZ.15
- [ ] Write cold email that gets a reply, and a founder sales call that closes: BIZ.16–BIZ.19
- [ ] Keep users, and know what retention looks like: BIZ.20
- [ ] Pick a business model and a price, then read B2B or consumer metrics and set a weekly KPI: BIZ.21–BIZ.25

### People and money

- [ ] Decide on a co-founder, and avoid the equity mistakes: BIZ.26–BIZ.28
- [ ] Plan the first engineering and sales hires: BIZ.29
- [ ] Learn the key terms, how a round works, and whether YC fits: BIZ.30–BIZ.32
- [ ] Fix the technical-founder habits that block selling: BIZ.33

Every item is one talk in YC Startup School. The talk for each lesson is linked in `RESOURCES.md`; the curriculum is `site/curriculum/biz-startup.html`.

---

## How I work

- Every topic ends in something real: a note, a working build, or a measured result.
- Small builds live in their own folders. This file stays the plan.
- Ticks are honest. A box is ticked when I can explain it and show the work.
- When goals overlap, they share work: an AI chat product can carry Goal 2, 3 and 4 at once.

## Log

| Date       | What moved                                                                    |
| ---------- | ----------------------------------------------------------------------------- |
| 2026-12-07 | Plan written. Claude Code Pro as main agent, free agents alongside. Four goals. |
| 2026-12-07 | Curriculum rebuilt as a book index in HTML: five paths, 105 lessons, progress ticks per path, dependencies named per lesson. Paths run in parallel; only 01 waits on FND.08–FND.11. `PROGRESS.md` added as the cross-session record. Lesson FND.04 written as the pattern. |
| 2026-12-07 | Path 05 added: 33 lessons, one per YC Startup School talk. Goal 5 added, with a progress table at the top of `GOALS.md`. Startup lessons FND.09–FND.11 written. |
