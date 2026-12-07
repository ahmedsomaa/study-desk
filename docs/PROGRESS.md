# Progress

The record that survives a new session, a new browser or a new machine. Read this first, then the file it points at.

Last updated: 7 December 2026 (night): AIE.27–AIE.43 written; all three AI roads are fully written.

## Start here

1. This file — what exists, what is done, what is next.
2. `site/index.html` — home: continue, pace, one bar for all lessons, then a card per road; `site/about.html` explains the site. `site/curriculum/index.html` — four paths (AI, Backend & Systems, Frontend & Design, Business) and their 13 roads. Paths run in parallel; only named prerequisites block a lesson.
3. `docs/lessons.md` — the contract every lesson follows.
4. `RESOURCES.md` — where the facts come from. Nothing gets written before a source is opened.

## State

| Path | Road | File | Lessons | Written | Blocks on |
| --- | --- | --- | --- | --- | --- |
| AI | FND Foundations | `site/curriculum/fnd-ai-foundations.html` | 21 | 21 (FND.01–FND.21) | nothing |
| AI | AGT Agentic workflow for development | `site/curriculum/agt-agentic-workflow.html` | 45 | 45 (AGT.01–AGT.45) | nothing; links FND.08–FND.11 |
| AI | AIE Building AI-powered apps | `site/curriculum/aie-ai-engineering.html` | 43 | 43 (AIE.01–AIE.43) | FND.08–FND.11 |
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

277 lessons planned across 4 paths and 13 roads, 109 written. A written lesson is linked from its road page; there is no separate lessons index.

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
| FND.12 A neuron | `site/lessons/fnd/FND.12-a-neuron.html` | weighted sum; activation; one unit is dumb | nothing | 2026-12-07 |
| FND.13 Gradient descent | `site/lessons/fnd/FND.13-gradient-descent.html` | loss; step size; why smaller steps win | FND.12 | 2026-12-07 |
| FND.14 Backpropagation | `site/lessons/fnd/FND.14-backpropagation.html` | chain rule; gradients flow back; why deep networks train at all | FND.13 | 2026-12-07 |
| FND.17 Pretraining to alignment | `site/lessons/fnd/FND.17-pretraining-to-alignment.html` | next-token pretraining; instruction tuning; preference tuning | FND.16 | 2026-12-07 |
| FND.18 Small vs large models | `site/lessons/fnd/FND.18-small-vs-large-models.html` | capability vs cost; distillation; pick per task | FND.06 | 2026-12-07 |
| FND.19 Multimodal models | `site/lessons/fnd/FND.19-multimodal-models.html` | images and audio as tokens; shared space; where it still fails | FND.09 | 2026-12-07 |
| FND.20 Open vs closed models | `site/lessons/fnd/FND.20-open-vs-closed-models.html` | weights; hosting; what "open" does not mean | FND.06 | 2026-12-07 |
| AGT.01 Agent, agentic, and the agent loop | `site/lessons/agt/AGT.01-agent-agentic-and-the-agent-loop.html` | workflow vs agent; agentic systems; tools in a loop | nothing | 2026-12-07 |
| AGT.02 Tools: what a model can call, and how | `site/lessons/agt/AGT.02-tools-what-a-model-can-call.html` | function calling; client and server tools; tool_result | AGT.01 | 2026-12-07 |
| AGT.03 Claude Code: what it is and its parts | `site/lessons/agt/AGT.03-claude-code-what-it-is-and.html` | gather, act, verify; five kinds of built-in tools; context window; subagents | AGT.02 | 2026-12-07 |
| AGT.04 Rules, skills, tools, MCP, hooks: side by side | `site/lessons/agt/AGT.04-rules-skills-tools-mcp-hooks-side.html` | CLAUDE.md; skills; MCP; hooks; subagents | AGT.03 | 2026-12-07 |
| AGT.05 Plugins and mods for Claude Code | `site/lessons/agt/AGT.05-plugins-and-mods-for-claude-code.html` | plugin.json; skills, agents, hooks, MCP in one bundle; mods | AGT.04 | 2026-12-07 |
| AGT.06 One loop, written down | `site/lessons/agt/AGT.06-one-loop-written-down.html` | explore; plan; implement; verify; review; PR | nothing | 2026-12-07 |
| AGT.07 Plan before edits | `site/lessons/agt/AGT.07-plan-before-edits.html` | plan mode; a short written plan; approval | nothing | 2026-12-07 |
| AGT.08 The verify step you can't skip | `site/lessons/agt/AGT.08-the-verify-step-you-cant-skip.html` | tests; types; lint; build; screenshots | nothing | 2026-12-07 |
| AGT.09 Agent reviews agent | `site/lessons/agt/AGT.09-agent-reviews-agent.html` | second reviewer; checklist; human reviews both | nothing | 2026-12-07 |
| AGT.10 The PR step | `site/lessons/agt/AGT.10-the-pr-step.html` | agent drafts; you own the wording; you merge | nothing | 2026-12-07 |
| AGT.11 When to stop the agent | `site/lessons/agt/AGT.11-when-to-stop-the-agent.html` | loops; drift; do it yourself | nothing | 2026-12-07 |
| FND.15 Attention | `site/lessons/fnd/FND.15-attention.html` | queries, keys, values; attention weights; context changes meaning | FND.09 | 2026-12-07 |
| FND.21 Reading a benchmark | `site/lessons/fnd/FND.21-reading-a-benchmark.html` | what a score measures; contamination; your own eval | FND.07 | 2026-12-07 |
| AGT.12 The context window and what fills it | `site/lessons/agt/AGT.12-the-context-window-and-what-fills.html` | context window; compaction; prompt caching | AGT.03 | 2026-12-07 |
| AGT.13 Permission modes and plan mode | `site/lessons/agt/AGT.13-permission-modes-and-plan-mode.html` | permission modes; plan first; auto mode | AGT.03 | 2026-12-07 |
| AGT.14 Sessions, checkpoints and rewind | `site/lessons/agt/AGT.14-sessions-checkpoints-and-rewind.html` | resume a session; checkpoints; undo an edit | nothing | 2026-12-07 |
| AGT.15 Custom subagents | `site/lessons/agt/AGT.15-custom-subagents.html` | agent definitions; own context; own tools | AGT.12 | 2026-12-07 |
| AGT.16 Run it without you: headless and GitHub Actions | `site/lessons/agt/AGT.16-run-it-without-you-headless-and.html` | claude -p; CI; GitHub Actions | nothing | 2026-12-07 |
| AGT.17 Make it yours: output styles, status line, keys | `site/lessons/agt/AGT.17-make-it-yours-output-styles-status.html` | output styles; status line; keybindings | nothing | 2026-12-07 |
| AGT.18 opencode: what it is | `site/lessons/agt/AGT.18-opencode-what-it-is.html` | open source agent; terminal, desktop, web; build and plan agents | nothing | 2026-12-07 |
| AGT.19 opencode reads your CLAUDE.md | `site/lessons/agt/AGT.19-opencode-reads-your-claude-md.html` | AGENTS.md; CLAUDE.md fallback; one rule file for both | AGT.18, AGT.37 | 2026-12-07 |
| AGT.20 opencode with free and cheap models | `site/lessons/agt/AGT.20-opencode-with-free-and-cheap-models.html` | same rules file; other providers; what changes | nothing | 2026-12-07 |
| AGT.21 Codex: what it is and where it runs | `site/lessons/agt/AGT.21-codex-what-it-is-and-where.html` | CLI; IDE extension; cloud and app | nothing | 2026-12-07 |
| AGT.22 Codex: AGENTS.md and its config file | `site/lessons/agt/AGT.22-codex-agents-md-and-its-config.html` | AGENTS.md; config file; permissions | AGT.21, AGT.37 | 2026-12-07 |
| AGT.24 Master and subagents | `site/lessons/agt/AGT.24-master-and-subagents.html` | non-overlapping scopes; one owner per file; diff and verdict back | AIE.28 | 2026-12-07 |
| AGT.25 Own branch, own worktree | `site/lessons/agt/AGT.25-own-branch-own-worktree.html` | git worktree; one branch per agent; merge back | nothing | 2026-12-07 |
| AGT.26 herdr: what it is and why | `site/lessons/agt/AGT.26-herdr-what-it-is-and-why.html` | agents in panes; working, blocked, idle; detach without stopping; herdr-core | nothing | 2026-12-07 |
| AGT.27 herdr: spaces, tabs and panes | `site/lessons/agt/AGT.27-herdr-spaces-tabs-and-panes.html` | a space per repo; a tab per task; the sidebar; agent states | nothing | 2026-12-07 |
| AGT.28 herdr: detach, reattach, restore | `site/lessons/agt/AGT.28-herdr-detach-reattach-restore.html` | prefix+q; the background server; what survives a restart | nothing | 2026-12-07 |
| AGT.29 herdr: agents that drive herdr | `site/lessons/agt/AGT.29-herdr-agents-that-drive-herdr.html` | CLI wrappers; socket API; agent wait; herdr agent wait reviewer --until done --until blocked | AGT.24 | 2026-12-07 |
| AGT.30 herdr: config, keys and themes | `site/lessons/agt/AGT.30-herdr-config-keys-and-themes.html` | config.toml; prefix ctrl+b; custom commands; themes; ~/.config/herdr/config.toml | nothing | 2026-12-07 |
| AGT.31 herdr: write a plugin | `site/lessons/agt/AGT.31-herdr-write-a-plugin.html` | herdr-plugin.toml; actions and panes; trust | nothing | 2026-12-07 |
| AGT.23 Build: one task, three agents | `site/lessons/agt/AGT.23-build-one-task-three-agents.html` | same task; compare output; compare cost | AGT.19, AGT.22 | 2026-12-07 |
| AGT.32 Model tiers | `site/lessons/agt/AGT.32-model-tiers.html` | strong model for planning; cheap model for mechanics; free where it is enough | nothing | 2026-12-07 |
| AGT.43 When not to use an agent | `site/lessons/agt/AGT.43-when-not-to-use-an-agent.html` | unclear problem; high risk; tiny task; no way to verify | nothing | 2026-12-07 |
| AGT.44 One real task a month | `site/lessons/agt/AGT.44-one-real-task-a-month.html` | end to end; the whole loop; notes | AGT.06 | 2026-12-07 |
| AGT.45 One failure a month | `site/lessons/agt/AGT.45-one-failure-a-month.html` | what broke; what fixed it; new rule | nothing | 2026-12-07 |
| AGT.33 Plan the message budget | `site/lessons/agt/AGT.33-plan-the-message-budget.html` | plan limits; messages per task; when to stop | nothing | 2026-12-07 |
| AGT.34 The second-opinion pass | `site/lessons/agt/AGT.34-the-second-opinion-pass.html` | free reviewer; cross-review; disagreements | nothing | 2026-12-07 |
| AGT.35 Cheap context | `site/lessons/agt/AGT.35-cheap-context.html` | targeted reads; grep before reading; no repo dumps | AIE.29 | 2026-12-07 |
| AGT.36 Measure cost per task | `site/lessons/agt/AGT.36-measure-cost-per-task.html` | time; messages; where it goes | nothing | 2026-12-07 |
| AGT.37 AGENTS.md and CLAUDE.md | `site/lessons/agt/AGT.37-agents-md-and-claude-md.html` | rules file read first; AGENTS.md vs CLAUDE.md; @import; concrete lines only | AGT.04, AGT.19 | 2026-12-07 |
| AGT.38 Skills for work you repeat | `site/lessons/agt/AGT.38-skills-for-work-you-repeat.html` | SKILL.md; frontmatter; description trigger; disable-model-invocation; $ARGUMENTS | AGT.04 | 2026-12-07 |
| AGT.39 Hooks and slash commands that block | `site/lessons/agt/AGT.39-hooks-and-slash-commands-that-block.html` | PreToolUse; exit 2; onFailure block; fail closed; UserPromptExpansion | AGT.04, AGT.38 | 2026-12-07 |
| AGT.40 MCP servers you actually use | `site/lessons/agt/AGT.40-mcp-servers-you-actually-use.html` | MCP transport; scope; .mcp.json; least capability; local/project/user | AGT.04, AIE.08 | 2026-12-07 |
| AGT.41 Permissions and sandboxing | `site/lessons/agt/AGT.41-permissions-and-sandboxing.html` | deny rule; sandbox; strict sandbox mode; deny before allow | AGT.13, AIE.11, AGT.39 | 2026-12-07 |
| AGT.42 Debugging an agent | `site/lessons/agt/AGT.42-debugging-an-agent.html` | triage; evidence; reproduction; wrong context, loop, invented API, silent failure | AGT.11, AGT.12 | 2026-12-07 |
| AIE.01 The model API | `site/lessons/aie/AIE.01-the-model-api.html` | Messages API; roles; system prompt; stateless; key on server | FND.10 | 2026-12-07 |
| AIE.02 The prompt as an interface | `site/lessons/aie/AIE.02-the-prompt-as-an-interface.html` | prompt contract; role/task/constraints/examples/unsure-case; XML tags | AIE.01 | 2026-12-07 |
| AIE.03 Structured output | `site/lessons/aie/AIE.03-structured-output.html` | JSON schema; output_config.format; validate; retry max_tokens; refusal not retried | AIE.01 | 2026-12-07 |
| AIE.04 Streaming | `site/lessons/aie/AIE.04-streaming.html` | SSE stream; TTFT; deltas; cancel; cumulative usage | AIE.01 | 2026-12-07 |
| AIE.05 Tool calling | `site/lessons/aie/AIE.05-tool-calling.html` | tool schema; tool_use; tool_result; your code executes | AIE.03 | 2026-12-07 |
| AIE.06 Tool failure | `site/lessons/aie/AIE.06-tool-failure.html` | is_error; transient vs invalid; retry cap; narrow tools | AIE.05 | 2026-12-07 |
| AIE.07 Designing tools an agent can use | `site/lessons/aie/AIE.07-designing-tools-an-agent-can-use.html` | fewer task-shaped tools; namespacing; meaningful context | AIE.05 | 2026-12-07 |
| AIE.08 MCP | `site/lessons/aie/AIE.08-mcp.html` | host/client/server; tools/resources/prompts; when plain tool enough | AIE.05 | 2026-12-07 |
| AIE.09 WebMCP: tools a web page offers | `site/lessons/aie/AIE.09-webmcp-tools-a-web-page-offers.html` | document.modelContext.registerTool; in-page tools; draft status | AIE.08 | 2026-12-07 |
| AIE.10 A2A: agents talking to agents | `site/lessons/aie/AIE.10-a2a-agents-talking-to-agents.html` | agent-to-agent; Agent Card; opaque; MCP vs A2A | AIE.08 | 2026-12-07 |
| AIE.11 Permissions and approvals | `site/lessons/aie/AIE.11-permissions-and-approvals.html` | allow/ask/deny; read vs write; approval before damage; sandbox | AIE.05 | 2026-12-07 |
| AIE.12 What RAG is, and why it exists | `site/lessons/aie/AIE.12-what-rag-is-and-why-it.html` | parametric vs non-parametric memory; retrieve then generate; provenance | FND.09 | 2026-12-07 |
| AIE.13 Chunking | `site/lessons/aie/AIE.13-chunking.html` | chunk; overlap; structure-aware splitting | FND.09 | 2026-12-07 |
| AIE.14 Vector search | `site/lessons/aie/AIE.14-vector-search.html` | embedding similarity; top-k; exact-match weakness | AIE.13 | 2026-12-07 |
| AIE.15 Vector databases: Postgres first | `site/lessons/aie/AIE.15-vector-databases-postgres-first.html` | pgvector; exact vs approximate search; measure before migrating | AIE.14 | 2026-12-07 |
| AIE.16 Hybrid search | `site/lessons/aie/AIE.16-hybrid-search.html` | keyword/BM25 plus vector; fusion; exact-term plus meaning | AIE.14 | 2026-12-07 |
| AIE.17 Reranking | `site/lessons/aie/AIE.17-reranking.html` | candidate set; reranker scores relevance; latency/cost tradeoff | AIE.14 | 2026-12-07 |
| AIE.18 Citations and grounded answers | `site/lessons/aie/AIE.18-citations-and-grounded-answers.html` | grounded answer; citation/provenance; refuse when unsupported | AIE.14 | 2026-12-07 |
| AIE.27 The agent loop | `site/lessons/aie/AIE.27-the-agent-loop.html` | while loop keyed on stop_reason; message list is the state; your own max-iterations stop | AIE.05, AIE.01; links AGT.01 | 2026-12-07 |
| AIE.28 Master and subagents | `site/lessons/aie/AIE.28-master-and-subagents.html` | orchestrator-workers; brief = objective, output format, tools, boundaries; one owner per output; merge and review in the lead; ~15× tokens | AIE.27; links AGT.24 | 2026-12-07 |
| AIE.29 Context engineering | `site/lessons/aie/AIE.29-context-engineering.html` | context rot; smallest high-signal set; select just in time, compress (tool-result clearing, compaction), remember in notes | AIE.27, FND.10; links AGT.12, AGT.35 | 2026-12-07 |
| AIE.30 Streaming UI | `site/lessons/aie/AIE.30-streaming-ui.html` | four states (submitted, streaming, ready, error); reserve space, controls never below the growing edge; stop aborts; regenerate replaces | AIE.04 | 2026-12-07 |
| AIE.31 Honest UI | `site/lessons/aie/AIE.31-honest-ui.html` | calibrated trust; show partial/failed; sources; contextual warnings, first-person uncertainty, categorical confidence; approve costly actions | AIE.19; uses AIE.18, AIE.11, AIE.30 | 2026-12-07 |
| AIE.32 Raw call or a library? | `site/lessons/aie/AIE.32-raw-call-or-a-library.html` | what a library adds, hides, ties; lock-in both ways; build raw once, then choose; keep the raw view | AIE.05, AIE.27 | 2026-12-07 |
| AIE.33 Vercel AI SDK | `site/lessons/aie/AIE.33-vercel-ai-sdk.html` | Core streamText (suppresses errors; onError), UI useChat (status, parts), ToolLoopAgent (default isStepCount(20)); docs as of 2026-12-07 | AIE.04, AIE.30; uses AIE.27, AIE.32 | 2026-12-07 |
| AIE.34 TanStack AI | `site/lessons/aie/AIE.34-tanstack-ai.html` | chat() + adapter, useChat; AG-UI vs UI Message Stream decides; API map; vendor comparison lags (stepCountIs→isStepCount) | AIE.33 | 2026-12-07 |
| AIE.35 LangChain agents | `site/lessons/aie/AIE.35-langchain-agents.html` | Agent = Model + Harness; createAgent; middleware per concern (retry, human-in-the-loop, PII); read result.messages; LangChain vs LangGraph vs Deep Agents | AIE.27; uses AIE.32 | 2026-12-07 |
| AIE.36 LangGraph | `site/lessons/aie/AIE.36-langgraph.html` | state, nodes, edges; the AIE.27 loop as a graph; checkpointer + thread_id to resume; MemorySaver is RAM-only; stores; when to use | AIE.35, AIE.27 | 2026-12-07 |
| AIE.37 LangSmith | `site/lessons/aie/AIE.37-langsmith.html` | run, trace, thread, trajectory; offline vs online evals; wire to AI SDK v7 (registerTelemetry); redact inputs/outputs; bad trace → dataset | AIE.19, AIE.22; uses AIE.33 | 2026-12-07 |
| AIE.38 Claude Agent SDK | `site/lessons/aie/AIE.38-claude-agent-sdk.html` | Claude Code as a library; vs CLI, Client SDK, Managed Agents; query(); maxTurns/maxBudgetUsd default unlimited; permission modes; result subtypes | AIE.27; links AGT.03, AGT.13 | 2026-12-07 |
| AIE.39 Build: ask the docs | `site/lessons/aie/AIE.39-build-ask-the-docs.html` | build brief: index (embedMany), Nest endpoint (embed, cosineSimilarity, streamText, pipeUIMessageStreamToResponse, onEnd usage), useChat client; done = eval set + cost per question + README | AIE.18, AIE.33; uses AIE.13–16, AIE.19, AIE.20, AIE.30 | 2026-12-07 |
| AIE.40 Build: a study agent | `site/lessons/aie/AIE.40-build-a-study-agent.html` | build brief: six-node LangGraph graph, interrupt() + Command({resume}), node restarts on resume so no side effect above interrupt, durable checkpointer, LangSmith trace; done list | AIE.11, AIE.36, AIE.37 | 2026-12-07 |
| AIE.41 Build: an MCP server for Study Desk | `site/lessons/aie/AIE.41-build-an-mcp-server-for-study-desk.html` | build brief: three read-only tools (whats_next, lesson_checks, due_checks from exported review.json); McpServer + registerTool + serveStdio; never stdout; Inspector both eras; claude mcp add; done = test + real session | AIE.08, AIE.38; uses AIE.07, AIE.11 | 2026-12-07 |
| AIE.42 The AI Engineer | `site/lessons/aie/AIE.42-the-ai-engineer.html` | Latent Space 2023: shift right, API line (permeable), engineers not researchers, product-specific evals are the AI Engineer's, fire-ready-aim; essay's numbers flagged as its own; timeline stop | none | 2026-12-07 |
| AIE.43 The Forward Deployed Engineer | `site/lessons/aie/AIE.43-the-forward-deployed-engineer.html` | FDE definition (Pragmatic Engineer), Palantir Delta, one customer many capabilities, a16z operationalize the model; vs consultant; maps the work to AIE lessons; PE 2026 update as caveat; timeline stop | AIE.41; builds on AIE.42 | 2026-12-07 |
## Terms already defined

A lesson may use these without defining them again — link back instead. When a lesson defines a new term, add it here.

| Term | Defined in | One-line meaning |
| --- | --- | --- |
| imitation game | FND.01 | Turing's three-player guessing game; a machine takes one player's seat and the interrogator guesses from typed answers |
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
| agent loop | AGT.01 (idea), AIE.27 (code) | call the model, run the tools it asks for, send results back, until it stops |
| stop_reason | AIE.27 | why a response ended; `"tool_use"` means run tools and go round again |
| stopping condition | AIE.27 | your own rule, such as max iterations, that ends the loop |
| orchestrator-workers | AIE.28 | a lead LLM splits a task, delegates to workers, combines results |
| subagent | AGT.15 (Claude Code), AIE.28 (your app) | a worker agent with its own prompt, tools and context window |
| brief | AIE.28 | objective, output format, tools and sources, task boundaries |
| context engineering | AIE.29 | choosing each turn the smallest set of tokens that does the job |
| context rot | AIE.29 | recall from the context drops as the context grows |
| raw call | AIE.32 | calling the provider API yourself and writing loop, retries, parsing |
| lock-in | AIE.32 | how much code you must change to switch away |
| AI SDK Core / UI / ToolLoopAgent | AIE.33 | the AI SDK's layers for streaming, chat state and the agent loop |
| adapter / wire protocol / AG-UI | AIE.34 | provider link; the stream format between server and UI; TanStack AI's open protocol |
| harness / middleware | AIE.35 | everything around the model loop; one concern per middleware |
| state / node / edge / checkpointer / thread | AIE.36 | LangGraph's shared data, steps, routing, saved state, and run id |
| run / thread / trajectory | AIE.37 | LangSmith's unit of work; a session's traces; the session as flat messages |
| offline / online eval | AIE.37 | before deploy, against reference outputs / on production runs, no references |
| Agent SDK / query() / ResultMessage | AIE.38 | Claude Code as a library; its loop entry point; the final message with how the run ended |
| cost per question | AIE.39 | embedding + model tokens for one question × current provider prices |
| interrupt() / Command({ resume }) | AIE.40 | LangGraph pause that saves state; the call that continues it with the same thread id |
| stdio transport / inputSchema | AIE.41 | server as a child process speaking JSON-RPC on stdin/stdout; a tool's typed arguments |
| AI Engineer / API line / foundation model | AIE.42 | builds products on model APIs; the boundary with ML research and engineering; large pretrained model offered by labs |
| FDE / Delta / implementation | AIE.43 | engineer embedded with customers and core product; Palantir's name for it; fitting a product into one customer's systems |
| calibrated trust | AIE.31 | the reader knows when to rely on the AI and when to check |
| partial result | AIE.31 | an answer built while a step failed; label it |
| layout shift / CLS | AIE.30 | an element moving without being asked; web.dev's measure, good ≤ 0.1 |
| compaction | AGT.12 (Claude Code), AIE.29 (your app) | summarise near the limit and restart the window from the summary |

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

AI roads are fully written: FND 21/21, AGT 45/45, AIE 43/43 (7 December 2026).

1. Rewrite FND.04–FND.11 to the current lesson format (map, key terms, warm-up, inline checks). Checked 7 December 2026: none of the eight has a warm-up or inline check yet.
2. Read AIE.27–AIE.43 in a browser once: render, checks, quiz, done tick. Not done yet.
3. Optional second-opinion review of AIE.32–AIE.38 (fast-moving libraries) against their sources.
4. Then the next road. No lesson is written before its source is open.

## Changelog

- 2026-12-07 — curriculum moved from Markdown to HTML with progress ticks; paths made parallel with named per-lesson prerequisites; `PROGRESS.md` started; lesson FND.04 written.
- 2026-12-07 — path 05 added (33 YC Startup School talks); Goal 5 and a progress table added to `GOALS.md`; `RESOURCES.md` maps every 05 lesson to its video; lessons FND.09–FND.11 written with quizzes, done controls and figures.

## Paused drafts

AGT is fully written (45/45) as of 2026-12-07. The AGT.37–AGT.41 drafts in `logs/drafts/` were reviewed against their sources and copied to `site/lessons/agt/`; they remain in `logs/drafts/` as the drafting record.

AIE Part 1 (AIE.01–AIE.04) written 2026-12-07 from `logs/drafts/aie/` after source/format checks; draft copies remain in `logs/drafts/aie/` as record.
AIE Part 2 (AIE.05–AIE.11) written 2026-12-07. AIE.06-11 used notes in `logs/2026-12-07-aie-06-11-handoff.md`; AIE.09 uses `document.modelContext` (road tag fixed).
AIE Part 3 (AIE.12–AIE.18) written 2026-12-07. AIE.12-14 partial handoff in `logs/2026-12-07-aie-12-14-partial-handoff.md`; AIE.15-18 completed this pass (pgvector, hybrid search, reranking, citations).

AIE Part 4 (partial, 2026-12-07): AIE.19–AIE.23,AIE.25 written and wired from opened OpenAI/Anthropic docs (evals, latency optimization, prompt caching, rate limits, production/safety best practices). AIE.24 (OWASP Top 10 for LLM apps) left unwritten because OWASP source not opened this pass. Draft copies saved in `logs/drafts/aie/`.

AIE Part 5 start (2026-12-07): AIE.24 and AIE.26 written/wired from OWASP 2025 LLM Top 10 sources (project page + official 2_0_vulns markdown). Drafts in `logs/drafts/aie/`. Handoffs: `logs/2026-12-07-aie-24-handoff.md`, `logs/2026-12-07-aie-24-26-handoff.md`.

AIE Parts 5–9 (2026-12-07): AIE.27–AIE.43 written one at a time in the main session from opened sources. Handoff: `logs/2026-12-07-aie-27-43-handoff.md`. AIE is fully written (43/43).
