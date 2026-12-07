# RESOURCES

The sources I learn from, ranked. Everything here was opened and checked on 7 December 2026. No link in this file is a guess.

Ranking is by **what moves my five goals fastest**, not by fame:

1. Covers a goal I actually have.
2. Free, or cheap enough to keep.
3. Current, and taught by someone who builds the thing.
4. Teaches by building, not by slides.
5. Doesn't drown me. A 500-lesson course that I never finish ranks below a 40-lesson one I will.

---

## Courses and sites, ranked

| #   | Resource                                                                     | Language | Cost            | Covers              |
| --- | ---------------------------------------------------------------------------- | -------- | --------------- | ------------------- |
| 1   | [AI Engineering from Scratch](https://www.aiengineeringfromscratch.com/)     | English  | Free, MIT       | Goal 1, Goal 2      |
| 2   | [AI Hero](https://www.aihero.dev/)                                           | English  | Free + paid     | Goal 2, agents      |
| 3   | [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html)       | English  | Free            | AI foundations      |
| 4   | [web.dev — Learn Performance](https://web.dev/learn/performance)              | English  | Free            | Goal 3              |
| 5   | [Design to Scale](https://designedtoscale.app/)                               | English  | Paid, from $7.99 | Goal 4              |
| 6   | [The System Design Primer](https://github.com/donnemartin/system-design-primer) | English  | Free            | Goal 4              |
| 7   | [web.dev — Learn Design](https://web.dev/learn/design) + [Learn Accessibility](https://web.dev/learn/accessibility) | English | Free | Goal 3 |
| 8   | [Practical Typography](https://practicaltypography.com/)                      | English  | Free online     | Goal 3              |
| 9   | [Refactoring UI](https://www.refactoringui.com/)                              | English  | Paid            | Goal 3              |
| 10  | [Model Context Protocol](https://modelcontextprotocol.io/)                    | English  | Free            | Goal 1, Goal 2      |

### 1. AI Engineering from Scratch

<https://www.aiengineeringfromscratch.com/>

20 phases, 542 lessons, MIT licensed, free. Code in Python, TypeScript, Rust, Julia and Go. Phases run from math and ML, through deep learning and transformers, to LLMs from scratch, LLM engineering, tools and MCP, agent engineering, infrastructure, and capstones.

Why it is first: it is the only free thing I found that covers **both** halves I need — how a model works, and how to put one in a product. It is long, so I use it as a reference spine, not a course to finish. Read the phase I need, skip the rest.

### 2. AI Hero

<https://www.aihero.dev/>

Free lessons, paid workshops and cohorts, TypeScript-first. Has `.md` twins for its pages and a public [`llms.txt`](https://www.aihero.dev/llms.txt), so an agent can read it without scraping HTML.

Why second: it is the closest match to "AI-powered app in TypeScript, done properly" — structured output, tools, agents, evals, streaming. Free lessons are enough to start; pay only when a workshop matches a live problem.

### 3. Neural Networks: Zero to Hero

<https://karpathy.ai/zero-to-hero.html>

Andrej Karpathy's free course. We start with backpropagation and build up to a GPT, in code, from an empty file. Prerequisites: solid Python and intro math.

Why third: this is the cure for hand-waving. After micrograd and makemore, tokens, logits, loss and attention stop being words I repeat. Do this **before** the deeper from-scratch phases of AI Engineering from Scratch; it is the gentler on-ramp.

### 4. web.dev — Learn Performance

<https://web.dev/learn/performance>

Google's own course. Covers the critical rendering path, why performance matters, and how to measure it, with runnable examples.

Why fourth: it is the reference the browsers are written against. Free, short, no personality to filter out. Pairs with [Core Web Vitals](https://web.dev/articles/vitals) and the [web-vitals library](https://github.com/GoogleChrome/web-vitals).

### 5. Design to Scale

<https://designedtoscale.app/>

40 animated lessons in 9 modules: request lifecycle, latency and throughput, capacity, scaling, caching, CDN, SQL vs NoSQL, indexes, replication, sharding, CAP, consensus, queues, pub/sub, reliability, observability, security, CI/CD. Plus worked cases: URL shortener, news feed, chat.

Why fifth: animation is the right medium for data flow, and it is short. Mostly paywalled, but it is the cheapest structured system-design course I found that isn't a 20-hour video dump.

### 6. The System Design Primer

<https://github.com/donnemartin/system-design-primer>

Free, on GitHub, with diagrams, trade-off tables and Anki flashcards. Dated in places, but the vocabulary is still the vocabulary interviewers and architects use.

Why sixth: breadth and a checklist. Use it to find the topic I don't know I don't know, then learn that topic from a better source.

### 7. web.dev — Learn Design and Learn Accessibility

<https://web.dev/learn/design> · <https://web.dev/learn/accessibility>

Two free courses. Design covers macro and micro layouts, responsive type and images. Accessibility covers focus, forms, colour and contrast, ARIA versus HTML.

Why seventh: it is the shortest path from "I can build it" to "it holds up on a phone and with a keyboard". Directly feeds Goal 3.

### 8. Practical Typography

<https://practicaltypography.com/>

Matthew Butterick's book, free to read online. Start with [Typography in ten minutes](https://practicaltypography.com/typography-in-ten-minutes.html) and the [summary of key rules](https://practicaltypography.com/summary-of-key-rules.html).

Why eighth: almost every "this looks cheap" problem is type. This is the tightest set of rules that fixes it, and it is the same taste family as `DESIGN.md`.

### 9. Refactoring UI

<https://www.refactoringui.com/>

Paid book by Adam Wathan and Steve Schoger. Visual rules for spacing, hierarchy, colour and depth, written for developers.

Why ninth: it fills the gap between "I know CSS" and "I know why this looks wrong". Buy once, use forever. Not free, so it ranks below the free essentials.

### 10. Model Context Protocol

<https://modelcontextprotocol.io/>

The open spec for connecting models to tools and data. Read the concepts and the server quickstart, not the whole spec.

Why tenth: it is the actual interface behind "agent uses my tools". Needed for Goal 1 and Goal 2, but only after I understand tool calling itself.

---

## YouTube channels, ranked

| #   | Channel                                            | Language | Best for                          |
| --- | -------------------------------------------------- | -------- | --------------------------------- |
| 1   | [Abu Bakr Soliman](https://www.youtube.com/@bakrianoo) | Arabic   | LLMs and RAG, from scratch        |
| 2   | [Abdallah Hemdan](https://www.youtube.com/@ahemdan)    | Arabic   | Frontend performance, frontend system design |
| 3   | [CodeBreakthrough](https://www.youtube.com/@codebreakthrough) | English | Backend, system design, agentic SWE |
| 4   | [Matt Pocock](https://www.youtube.com/@mattpocockuk)   | English  | TypeScript, agent workflow        |
| 5   | [Andrej Karpathy](https://www.youtube.com/@AndrejKarpathy) | English | Foundations, explained slowly     |
| 6   | [Amr Mohamed](https://www.youtube.com/@amrmohamed2608) | Arabic   | AI engineering, agents, interviews |
| 7   | [Yehia Tech](https://www.youtube.com/@yehiatech)       | Arabic   | General dev, AI tools in practice |

### 1. Abu Bakr Soliman — @bakrianoo

The strongest Arabic AI foundations channel I found. He builds, on camera, in PyTorch.

- [Jabarti LLM](https://www.youtube.com/playlist?list=PLBkZMVocx8pQ) — 11 episodes: intro, dataset, tokenizer, PyTorch 101, embeddings, multi-head attention, KV-cache, transformer block, GPT block.
- [mini-RAG — From notebooks to the PRODUCTION](https://www.youtube.com/playlist?list=PLvLvlVqNQGHCUR2p0b8a0QpVjDUg50wQj) — exactly the gap most tutorials skip.
- [Prompt Engineering](https://www.youtube.com/playlist?list=PLvLvlVqNQGHDNUshQJBWWCIRGgC0PN7VL)
- [Machine Learning — The Bedouin Way](https://www.youtube.com/playlist?list=PLvLvlVqNQGHC3uV0T6TTndqNDDR69tN_1)

Also has videos on Temporal for AI agents and VLM fine-tuning. Use for Goal 1 foundations and the retrieval half of Goal 2.

### 2. Abdallah Hemdan — @ahemdan

Arabic, and unusually close to my actual job: performance and frontend architecture, with numbers.

- [Frontend Performance بالعربي](https://www.youtube.com/playlist?list=PLH_t3aTgqQcAFpAc58kJ4QLIn9y_I9zP1) — critical rendering path, Web Vitals (LCP, CLS, INP), RUM vs synthetic, New Relic, WebPageTest, profiling, bundle splitting, resource hints.
- [Frontend System Design بالعربي](https://www.youtube.com/playlist?list=PLH_t3aTgqQcBsTKTja9VXQCoBrctPbxl2) — RADIO framework, component API design, pagination, icon rendering, data normalization.
- [Engineering in the AI Era](https://www.youtube.com/playlist?list=PLEIOzkXEFQKc) — AI code review, what changes for product engineers.

Use for Goal 3 and the frontend half of Goal 4.

### 3. CodeBreakthrough — @codebreakthrough

English, Caleb Curry. Backend and system design taught as engineering, not interview trivia.

- [System Design](https://www.youtube.com/playlist?list=PL_c9BZzLwBRLSs6x50D5WIH76VCUxJs9E) — the full course.
- [Backend Engineering](https://www.youtube.com/playlist?list=PL_c9BZzLwBRIHUNeoywVJXViXGEsk6PDr) — queues and workers, webhooks, PostgreSQL, Cassandra, DB design, rate limiting, microservices.
- [AI & Agentic Software Engineering](https://www.youtube.com/playlist?list=PLd_VCybLZwbs) — agents applied to real software work.

Use for Goal 4, and for the backend half of Goal 2.

### 4. Matt Pocock — @mattpocockuk

English. TypeScript depth plus the most practical agent-workflow material I found from a working engineer.

Playlists: Blazing Fast Tips, Advanced TypeScript, Designing State Machines, Type Challenges, Webdev News. Recent videos cover skills, shipping a 21,000-line feature with his own `skills` repo, the Home Repo pattern, agents for robust frontend apps, and mutation testing.

Use for Goal 1 (workflow, skills, review) and Goal 3 (TypeScript-level craft).

### 5. Andrej Karpathy — @AndrejKarpathy

English. Long, slow, from-scratch explanations. The channel version of Zero to Hero, plus talks on how LLMs are trained and where they fail.

Use for AI foundations, before any framework.

### 6. Amr Mohamed — @amrmohamed2608

Arabic. [AI Engineering Simplified](https://www.youtube.com/playlist?list=PLEVPFwSgJlaA) starts with Agent vs Sub-agent vs Sub-session — the exact vocabulary of Goal 1. Podcast episodes on agents, benchmarks and scaling. Also Advanced React, SOLID, Design Patterns, Mock Interviews.

Use for Goal 1 model routing and for interview-shaped system thinking.

### 7. Yehia Tech — @yehiatech

Arabic, generalist. Relevant series: [Vibe Coding — AI in Development](https://www.youtube.com/playlist?list=PL8q8h6vqfkSVJkI_nn4LotZ0bWn84r163) and Higgsfield tutorials, plus recent videos on Claude, MAGI-2 and AI agents.

Use for tool news and practical AI-in-editor habits. Not a foundations source.

---

## YC Startup School, one talk per lesson

<https://www.youtube.com/playlist?list=PLQ-uHSnFig5M9fW16o2l35jrfdsxGknNB>

Y Combinator's Startup School playlist, 33 talks. Every lesson in path 05 is one talk. The playlist was opened and each video title below was checked through YouTube's oEmbed endpoint on 7 December 2026.

Path BIZ uses these exact talks, in this order:

| Lesson | Talk | Video |
| --- | --- | --- |
| BIZ.01 | Should You Start A Startup? | <https://www.youtube.com/watch?v=BUE-icVYRFU> |
| BIZ.02 | How to Get and Evaluate Startup Ideas | <https://www.youtube.com/watch?v=Th8JoIan4dg> |
| BIZ.03 | Pick One Idea and Go Deep | <https://www.youtube.com/watch?v=R56RJFZBasQ> |
| BIZ.04 | 10 Habits PhDs Must Unlearn To Build a Startup | <https://www.youtube.com/watch?v=u-8KpXcPYCw> |
| BIZ.05 | How To Talk To Users | <https://www.youtube.com/watch?v=z1iF1c8w5Lg> |
| BIZ.06 | How to Build An MVP | <https://www.youtube.com/watch?v=QRZ_l7cVzzU> |
| BIZ.07 | How To Get The Most Out Of Vibe Coding | <https://www.youtube.com/watch?v=BJjsfNO5JTo> |
| BIZ.08 | How To Build A Company With AI From The Ground Up | <https://www.youtube.com/watch?v=EN7frwQIbKc> |
| BIZ.09 | How to Build an AI-Native Services Company | <https://www.youtube.com/watch?v=gSNFJbgoaHI> |
| BIZ.10 | How To Start A Dev Tools Company | <https://www.youtube.com/watch?v=z1aKRhRnVNk> |
| BIZ.11 | The Best Way To Launch Your Startup | <https://www.youtube.com/watch?v=u36A-YTxiOw> |
| BIZ.12 | This Is How You Should Actually Make Launch Videos | <https://www.youtube.com/watch?v=v12aSIZIXUs> |
| BIZ.13 | Dot Plots: How to Actually See What Your Users Are Doing | <https://www.youtube.com/watch?v=e5-6rEwzxLs> |
| BIZ.14 | How to Get Your First Customers | <https://www.youtube.com/watch?v=hyYCn_kAngI> |
| BIZ.15 | How to Get Your First 10 Customers | <https://www.youtube.com/watch?v=_FBivfgOvuE> |
| BIZ.16 | How To Convert Customers With Cold Emails | <https://www.youtube.com/watch?v=7Kh_fpxP1yY> |
| BIZ.17 | Why You're Getting Zero Replies To Your Cold Emails | <https://www.youtube.com/watch?v=wr6PMD06hP0> |
| BIZ.18 | The Sales Playbook For Founders | <https://www.youtube.com/watch?v=DH7REvnQ1y4> |
| BIZ.19 | Enterprise Sales | <https://www.youtube.com/watch?v=0fKYVl12VTA> |
| BIZ.20 | How To Keep Your Users | <https://www.youtube.com/watch?v=VNxBZ7ka5J0> |
| BIZ.21 | Startup Business Models and Pricing | <https://www.youtube.com/watch?v=oWZbWzAyHAE> |
| BIZ.22 | How To Price For B2B | <https://www.youtube.com/watch?v=4hjiRmgmHiU> |
| BIZ.23 | B2B Startup Metrics | <https://www.youtube.com/watch?v=_mKeVGSqQac> |
| BIZ.24 | Consumer Startup Metrics | <https://www.youtube.com/watch?v=fdD4y4Civp4> |
| BIZ.25 | Setting KPIs and Goals | <https://www.youtube.com/watch?v=6DTK9yDP6p0> |
| BIZ.26 | How To Find A Co-Founder | <https://www.youtube.com/watch?v=Fk9BCr5pLTU> |
| BIZ.27 | Keys To Successful Co-Founder Relationships | <https://www.youtube.com/watch?v=A4SLDQDXdp0> |
| BIZ.28 | Co-Founder Equity Mistakes to Avoid | <https://www.youtube.com/watch?v=DISocTmEwiI> |
| BIZ.29 | The Startup Playbook for Hiring Your First Engineers and AEs | <https://www.youtube.com/watch?v=i_PjjXKNpA4> |
| BIZ.30 | Starting A Company? The Key Terms You Should Know | <https://www.youtube.com/watch?v=wH3TKpALlw4> |
| BIZ.31 | How Startup Fundraising Works | <https://www.youtube.com/watch?v=zBUhQPPS9AY> |
| BIZ.32 | How to Apply And Succeed at Y Combinator | <https://www.youtube.com/watch?v=B5tU2447OK8> |
| BIZ.33 | Tips For Technical Startup Founders | <https://www.youtube.com/watch?v=rP7bpYsfa6Q> |

Why it is here: it is free, it is taught by people who fund and run companies, and each talk is short enough to finish in one sitting. It is a prior from many companies, not a proof about yours. The lesson pages will quote the talk they come from; no lesson will add business advice the talk did not give.

---

## Reference docs, not courses

Kept short on purpose. Look things up here, don't read them end to end.

| Topic                | Source                                                                 |
| -------------------- | ---------------------------------------------------------------------- |
| Web performance      | [MDN Web Performance](https://developer.mozilla.org/en-US/docs/Web/Performance) |
| DevTools             | [Chrome DevTools docs](https://developer.chrome.com/docs/devtools/)     |
| Accessibility        | [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)     |
| Design systems       | [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/)                    |
| Platform UI rules    | [Material 3](https://m3.material.io/) · [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) |
| UX evidence          | [NN/g: wireflows](https://www.nngroup.com/articles/wireflows/) · [icons](https://www.nngroup.com/articles/icon-usability/) · [animation](https://www.nngroup.com/articles/animation-purpose-ux/) |
| AI history (FND.01–03) | [Turing, Computing Machinery and Intelligence, 1950](https://courses.cs.umbc.edu/471/papers/turing.pdf) · [Dartmouth proposal, 1955](https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html) · [Cornell Chronicle on the perceptron, 2019](https://news.cornell.edu/stories/2019/09/professors-perceptron-paved-way-ai-60-years-too-soon) · [Bengio et al. 2003](https://www.jmlr.org/papers/volume3/bengio03a/bengio03a.pdf) · [Mikolov et al. 2013](https://arxiv.org/abs/1301.3781) · [Brown et al. 2020](https://arxiv.org/abs/2005.14165) |
| Neural networks (FND.12–14) | [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course): nodes and hidden layers, activation functions, loss, gradient descent, hyperparameters, backpropagation · [micrograd](https://github.com/karpathy/micrograd) · [Rumelhart, Hinton, Williams 1986](https://www.nature.com/articles/323533a0) |
| Scale, alignment, benchmarks (FND.17–21) | [InstructGPT](https://arxiv.org/abs/2203.02155) · [Constitutional AI](https://arxiv.org/abs/2212.08073) · [Scaling laws](https://arxiv.org/abs/2001.08361) · [Chinchilla](https://arxiv.org/abs/2203.15556) · [Distillation](https://arxiv.org/abs/1503.02531) · [CLIP](https://arxiv.org/abs/2103.00020) · [Claude vision docs](https://platform.claude.com/docs/en/build-with-claude/vision) · [OSI Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition) · [Hugging Face Hub docs](https://huggingface.co/docs/hub/models-downloading) · [MMLU](https://arxiv.org/abs/2009.03300) · [SWE-bench](https://arxiv.org/abs/2310.06770) |
| Transformers         | [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) · [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| LLM APIs             | [Anthropic docs](https://docs.anthropic.com/) · [OpenAI docs](https://platform.openai.com/docs/) |
| Agents in the editor | [Claude Code docs](https://docs.anthropic.com/en/docs/claude-code/overview) · [opencode docs](https://opencode.ai/docs/) |
| AI SDK               | [AI SDK introduction](https://ai-sdk.dev/docs/introduction) (AIE.32, AIE.33) · [Chatbot](https://ai-sdk.dev/docs/ai-sdk-ui/chatbot): status values, stop, regenerate (AIE.30) · [Generating Text](https://ai-sdk.dev/docs/ai-sdk-core/generating-text) · [Agents overview](https://ai-sdk.dev/docs/agents/overview) · [Loop Control](https://ai-sdk.dev/docs/agents/loop-control) (AIE.33) · [Embeddings](https://ai-sdk.dev/docs/ai-sdk-core/embeddings) · [Nest.js](https://ai-sdk.dev/cookbook/api-servers/nest) (AIE.39). Pages serve Markdown when `.md` is added to the URL |
| Honest AI UI (AIE.31) | [Google PAIR, Explainability + Trust](https://pair.withgoogle.com/chapter/explainability-trust/): calibrated trust, confidence displays · [NN/g, AI Hallucinations: What Designers Need to Know](https://www.nngroup.com/articles/ai-hallucinations/) (Feb 2025): contextual warnings, first-person uncertainty, sources, false halo |
| Layout shift (AIE.30) | [web.dev, Cumulative Layout Shift](https://web.dev/articles/cls) · [Optimize CLS](https://web.dev/articles/optimize-cls): good is 0.1 or less; shifts within 500 ms of input are expected |
| TanStack AI          | [TanStack AI overview](https://tanstack.com/ai/latest/docs/getting-started/overview) · [TanStack AI vs Vercel AI SDK](https://tanstack.com/ai/latest/docs/comparison/vercel-ai-sdk), written by TanStack; its AI SDK rows lag the AI SDK 7.0 docs (AIE.34). Pages serve Markdown with `.md` |
| LangChain stack      | [LangChain overview](https://docs.langchain.com/oss/python/langchain/overview) (AIE.35; written from the [JavaScript overview](https://docs.langchain.com/oss/javascript/langchain/overview) and [JavaScript Agents](https://docs.langchain.com/oss/javascript/langchain/agents) pages) · [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) (AIE.36; written from the JavaScript [overview](https://docs.langchain.com/oss/javascript/langgraph/overview), [quickstart](https://docs.langchain.com/oss/javascript/langgraph/quickstart) and [persistence](https://docs.langchain.com/oss/javascript/langgraph/persistence) pages; [interrupts](https://docs.langchain.com/oss/javascript/langgraph/interrupts) for AIE.40) · [LangSmith](https://docs.langchain.com/langsmith/home) (AIE.37; also [Observability concepts](https://docs.langchain.com/langsmith/observability-concepts), [Evaluation concepts](https://docs.langchain.com/langsmith/evaluation-concepts), [Trace Vercel AI SDK agents](https://docs.langchain.com/langsmith/trace-with-vercel-ai-sdk)). Pages serve Markdown with `.md` |
| Agents, defined      | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents): workflows vs agents. The page notes its tooling section has changed since December 2024 (AGT Part 0, AIE.27–AIE.28; "When and how to use frameworks" for AIE.32) |
| Multi-agent (AIE.28) | [Anthropic, How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) (Jun 2025): orchestrator-worker, what a subagent brief needs, token cost |
| Claude Code          | [How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works) · [Extend Claude Code](https://code.claude.com/docs/en/features-overview) · [Plugins overview](https://code.claude.com/docs/en/plugins) (AGT Part 0) |
| Tool use             | [Tool use with Claude](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) (AGT Part 0, AIE Part 2) · [How tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works): the agentic loop and stop reasons (AIE.27) |
| WebMCP               | [webmachinelearning/webmcp](https://github.com/webmachinelearning/webmcp), a draft; check its status before writing |
| RAG                  | [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)](https://arxiv.org/abs/2005.11401) |
| Vector search in Postgres | [pgvector](https://github.com/pgvector/pgvector): exact by default; HNSW and IVFFlat indexes for approximate search (AIE, DBS) |
| Agent SDK            | [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) · [Quickstart](https://code.claude.com/docs/en/agent-sdk/quickstart) · [Agent loop](https://code.claude.com/docs/en/agent-sdk/agent-loop): no turn or budget limit by default (AIE.38) |
| MCP                  | [What is MCP?](https://modelcontextprotocol.io/docs/getting-started/intro) (AIE.08, AIE.41, AGT.38) · [Build an MCP server](https://modelcontextprotocol.io/docs/develop/build-server) · [Understanding MCP servers](https://modelcontextprotocol.io/docs/learn/server-concepts) · Claude Code [MCP](https://code.claude.com/docs/en/mcp) (AIE.41) |
| herdr                | [herdr.dev](https://herdr.dev/) (desktop app) · [README](https://github.com/herdrdev/herdr) · docs: [configuration](https://herdr.dev/tui/docs/configuration/), [keyboard](https://herdr.dev/tui/docs/keyboard/), [socket API](https://herdr.dev/tui/docs/socket-api/), [plugins](https://herdr.dev/tui/docs/plugins/) (AGT.26–AGT.31) |
| Distributed systems  | [Designing Data-Intensive Applications](https://dataintensive.net/) · [AWS Builders' Library](https://aws.amazon.com/builders-library/) · [Martin Fowler](https://martinfowler.com/articles/patterns-of-distributed-systems/) |
| PostgreSQL           | [PostgreSQL docs](https://www.postgresql.org/docs/)                     |
| UX course (UXD)      | [Google UX Design Certificate, YouTube playlist](https://www.youtube.com/playlist?list=PLTZYG7bZ1u6oHnGp4Ib3n0y-CmFQdTW6r), Grow with Google, 47 videos: “how to design mobile apps and responsive websites … the design process from beginning to end” (UXD Parts 0 and 5) |
| UX heuristics (UXD)  | [NN/g, 10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/) (UXD Part 3) |
| Motion (MOT)         | [animations.dev](https://animations.dev/), Emil Kowalski; modules: Animation Theory, CSS animations, Framer Motion (now Motion), Good vs Great animations. Enrolment closed when checked on 7 December 2026 · [web.dev, Learn CSS: Animations](https://web.dev/learn/css/animations) |
| Bun (NJS)            | [Bun docs](https://bun.com/docs): “an all-in-one toolkit … a runtime, package manager, test runner, and bundler”; Node compatibility “an ongoing effort” |
| Motion (MOT)         | [Motion docs](https://motion.dev/docs): React, JavaScript and Vue; React pages for the motion component, layout animation, scroll animations, AnimatePresence |
| Claude Code in depth (AGT Part 2) | [Claude Code docs index](https://code.claude.com/docs/llms.txt): context window, prompt caching, permission modes, sessions, checkpointing, custom subagents, headless, GitHub Actions, output styles, status line, keybindings. One page per lesson, named on the road page |
| Cost and limits (AGT Part 5) | [Manage costs](https://code.claude.com/docs/en/costs.md) · [Model configuration](https://code.claude.com/docs/en/model-config.md) · [Monitoring](https://code.claude.com/docs/en/monitoring-usage.md) · [Choosing a model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) · Help Center: [usage and length limits](https://support.claude.com/en/articles/11647753), [Claude Code with your plan](https://support.claude.com/en/articles/11145838), [usage limit best practices](https://support.claude.com/en/articles/9797557). No limit numbers are published; none are stated |
| opencode (AGT Part 3) | [opencode docs](https://opencode.ai/docs) · [Agents](https://opencode.ai/docs/agents) · [Rules](https://opencode.ai/docs/rules): reads CLAUDE.md where there is no AGENTS.md · [Console models](https://opencode.ai/docs/zen): free-tier models, some “for a limited time” |
| Codex (AGT Part 3) | [ChatGPT Learn: Codex docs](https://learn.chatgpt.com/docs) (developers.openai.com/codex now redirects here) · [Pricing](https://learn.chatgpt.com/docs/pricing): Free plan includes Codex for “quick coding tasks” |
| Tool design (AIE) | [Anthropic, Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) (Sep 2025) |
| A2A (AIE) | [Agent2Agent protocol](https://a2a-protocol.org/latest/): “MCP connects an agent to tools, APIs, and data. A2A connects it to other agents.” |
| LLM security (AIE Part 5) | [OWASP Top 10 for LLM applications, 2025](https://genai.owasp.org/llm-top-10/) |
| Context engineering (AIE) | [Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (Sep 2025): context rot, just-in-time retrieval, compaction, note-taking (AIE.29) |
| AI Engineer (AIE, The job) | [Latent Space, The Rise of the AI Engineer](https://www.latent.space/p/ai-engineer) (Jun 2023) |
| Forward Deployed Engineer (AIE, The job) | [Pragmatic Engineer, What are Forward Deployed Engineers?](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers) (Gergely Orosz, Aug 2025) · [a16z, Why the Forward Deployed Engineer Is the Hottest Job in Startups](https://a16z.com/services-led-growth/) (Joe Schmidt, June 2025) |
| Industry, AI adoption | [Stack Overflow Developer Survey 2025, AI](https://survey.stackoverflow.co/2025/ai): 84% use or plan to use AI tools; 51% of professional developers daily; 46% distrust accuracy vs 33% trust. Used for the order of the paths |
| Backend (BKE, NJS)   | [MDN, Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) · [Node.js, The Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) · [NestJS docs](https://docs.nestjs.com/) |
| Database internals (DBS) | [PostgreSQL docs, Part VII. Internals](https://www.postgresql.org/docs/current/internals.html). Not loaded when tried on 7 December 2026, so not used yet: CMU 15-445 schedule, Use The Index, Luke |
| React build tool     | [Vite guide](https://vite.dev/guide/)                                   |
| Styling              | [Tailwind CSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite) |
| React UI primitives  | [Base UI](https://base-ui.com/)                                         |
| Python env           | [uv docs](https://docs.astral.sh/uv/)                                   |
| HTML structure       | [WAI: page regions](https://www.w3.org/WAI/tutorials/page-structure/regions/) · [WAI: headings](https://www.w3.org/WAI/tutorials/page-structure/headings/) · [APG: breadcrumb](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/) · MDN [`article`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/article), [`section`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section), [`details`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details), [`fieldset`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset), [`output`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/output) |

---

## How the lessons teach

The lesson method is modelled on Execute Program. Read in a browser on 7 December 2026; the site needs JavaScript, so a plain fetch shows only its title. What its own pages say:

- Lessons "mix short explanations with real code examples running live in your browser", and most examples "require you to solve the problem before moving on". There are "no multiple choice or true/false questions". ([FAQ](https://www.executeprogram.com/faq), [Why EP?](https://www.executeprogram.com/why-ep))
- "Most lessons take about 5 minutes", and "each of our lessons is built on concepts from earlier lessons". ([FAQ](https://www.executeprogram.com/faq))
- "Each course is a graph of lessons. You choose the path, starting at the top." ([home](https://www.executeprogram.com/))
- "When you complete an EP lesson, you automatically receive a short review the next day", and reviews "require you to answer questions correctly before moving forward". ([Why EP?](https://www.executeprogram.com/why-ep))
- It suggests stopping for the day, because cramming "doesn't work very well". ([FAQ](https://www.executeprogram.com/faq))
- Taught "from the bottom up: beginning with fundamentals and building up to advanced topics". ([Why EP?](https://www.executeprogram.com/why-ep))

The research behind the lesson format. Each was opened and read on 7 December 2026:

| Source | What the format takes from it |
| --- | --- |
| Dunlosky et al., [Strengthening the Student Toolbox](https://www.aft.org/ae/fall2013/dunlosky), American Educator, 2013 | Practice testing and distributed practice rated "the most effective" of ten techniques. Tests that "require recall from memory" beat tests that "merely ask them to recognize the correct answer". Keep testing "with feedback, until they correctly recall each concept at least once". Interleaving helps "especially in the domain of problem solving". |
| Mayer, [Research-Based Principles for Designing Multimedia Instruction](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf) (PDF) | Coherence: exclude extraneous material. Signaling: cues that "highlight the organization of the essential material". Spatial contiguity: words and graphics "near rather than far from each other". Segmenting: "learner-paced segments rather than as a continuous unit". Pre-training: learn "the names and characteristics of the main concepts" first. Personalization: "conversational style rather than formal style". Generative activity: prompt the reader to summarise, draw, self-test or explain. |
| The Learning Scientists (Weinstein and Smith), [Six Strategies for Effective Learning](http://ctl.wustl.edu/learningcenter/wp-content/uploads/sites/2/2020/11/All-Color-Posters.pdf) (PDF posters), via [WashU](https://ctl.wustl.edu/learningcenter/?p=767) | Spaced practice (review older material too, "1 month ago, 1 week ago, 1 day ago"), retrieval practice ("recall main ideas, how things are related or different"), elaboration (ask how and why, compare two ideas), interleaving ("don't switch too often"), concrete examples ("creating your own relevant examples will be the most helpful"), dual coding (combine words and visuals; "work your way up to drawing what you know from memory"). |

---

## What I skip

- "Top 50 AI tools" videos. They age in a month and teach nothing.
- Interview-only system design channels that draw boxes without numbers.
- Anything that promises an AI app without showing the failure cases.
- Courses that start with a framework before explaining tokens, retrieval or evaluation.

## Adding a resource

Only add after opening it. Then write: link, language, cost, which goal it serves, and one line on why it belongs at that rank. A link with no reason is clutter.
