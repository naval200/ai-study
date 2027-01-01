# AI Study Plan — Days 1–47

Oct 2, 2026 · @Naval

Run-sheet and rules: see `../STUDY.md`. Each weekday is 4 hours of core AI work plus 1.5 hours of Rust. A measured, tool-calling finance agent is live by Day 38. Agent days and concept days alternate until the Raschka book ends on Day 18; Days 1–107 run Mon 5 Oct 2026 to Sat 17 Apr 2027.

## Starting point assumed

- LLM Engineer's Handbook (Iusztin & Labonne): ch. 1–4 already read (your 39%). Chapter 7 is used on Day 29; ch. 8–10 are used in Days 48–61; ch. 5–6 (fine-tuning) wait for month 2.
- Build a Reasoning Model (From Scratch) (Raschka): ch. 2 and appendix C used on Days 11 and 41, appendix E in Days 48–61; ch. 3–8 wait for month 2–3.
- Applied LLM work already shipped (Forksome, April 2026): structured outputs, multi-pass prompt chains, eval → repair, rules before LLM, cheap-model-first cascades, fuzzy matching, batch jobs with resume state. This plan does not re-teach these. It adds what Forksome did not have: logs, traces, measured cost and quality, golden-set evals, and a real tool-calling agent loop.
- Rust: 70 of 96 rustlings done. Comprehensive Rust (Google) not started: its four Fundamentals days plus the Concurrency day fill Days 1–20, then Rust goes into the project.

Setup: `../days/day00.md`.

---

## Week 1 — LLM fundamentals and the agent loop (Days 1–14)

By Day 14 you have a GPT you wrote yourself, pretrained GPT-2 weights in your own code, a fine-tuned classifier, one LLM client with logs, and a tool registry.

Replan 2026-12-25 (two tracks): from Day 8, agent days and concept days alternate. See `changes.md`.

Pause 2026-12-28: Day 10 holds while the learner catches up. Extended on 2027-01-01: it now holds until Sun 10 Jan, and Day 11 starts on Mon 11 Jan. See `changes.md`.

### Day 1 · Mon 5 Oct — Backprop from scratch
- **Learn:** Karpathy, building micrograd (2h25m). Code along; don't just watch.
- **Build:** w1-gpt/micrograd/ — a Value class with autograd, then a tiny MLP trained on a toy dataset.
- **Rust:** rustlings 71–75; Comprehensive Rust Day 1 morning.
- **Post:** "Backprop in 60 seconds: the chain rule, with code."
- **Done when:** loss goes down and you can explain backward() without notes.

### Day 2 · Tue 6 Oct — What a language model predicts
- **Learn:** Karpathy, makemore part 1 (1h57m).
- **Learn:** Raschka ch. 2, Working with Text Data.
- **Build:** a bigram character model.
- **Build:** the sliding-window dataset and embedding layer from ch. 2.
- **Rust:** rustlings 76–80; Comprehensive Rust Day 1 afternoon.
- **Post:** "An LLM is a next-token probability table. Here's the smallest one."
- **Done when:** your bigram model samples name-like strings, and you can explain why cross-entropy is the loss.

### Day 3 · Wed 21 Oct — Finish Day 2: text data and embeddings
- **Learn:** Raschka ch. 2, Working with Text Data.
- **Build:** the sliding-window dataset and embedding layer from ch. 2.
- **Rust:** rustlings 76–80.
- **Rust:** Comprehensive Rust Day 1 afternoon.
- **Done when:** the sliding-window loader yields (input, target) pairs shifted by one token.

### Day 4 · Mon 7 Dec — Attention build (Days 4 and 5 merged)
- **Learn:** Jay Alammar, The Illustrated Transformer.
- **Learn:** Raschka ch. 3, Coding Attention Mechanisms.
- **Check:** attention shapes, 5 minutes, before any code.
- **Build:** scaled dot-product attention with a causal mask, with shape asserts in a test file.
- **Build:** multi-head attention, with shape asserts in the test file.
- **Done when:** the causal-mask test passes, and your multi-head attention matches torch.nn.functional.scaled_dot_product_attention within 1e-5.
- **Rust:** rustlings 81–85.

### Day 5 · Wed 9 Dec — GPT (start)
- **Learn:** Raj Dandekar (Vizuara), Build a Small Language Model (SLM) From Scratch (https://www.youtube.com/watch?v=pOFcwcwtv3k).
- **Learn:** Raschka ch. 4, Implementing a GPT Model from Scratch.
- **Rust:** Comprehensive Rust Day 2 morning.
- **Post:** "Q, K, V explained with a library-search analogy."
- **Done when:** you can draw the GPT block from memory and give the tensor shape at each arrow.

### Day 6 · Wed 23 Dec — Build the GPT
- **Build:** a full GPT (embeddings, blocks, LayerNorm, residuals).
- **Check:** compare it with the Day 5 SLM video's Colab notebook. Write yours first, then diff.
- **Build:** train it on Tiny Shakespeare on MPS. Hold out 10% and print the validation loss.
- **Rust:** rustlings 86–90.
- **Post:** "I trained a GPT on my MacBook. Here's what it wrote."
- **Done when:** validation loss below about 2.0 and the samples look like play dialogue.

### Day 7 · Thu 24 Dec — Finish the GPT (light day)
- **Build (if behind):** finish the Day 6 training run. Stop at the end of the day, with the best validation loss that you have.
- **Accounts:** create one LLM API account with a spend cap (by hand). Use local Ollama until then.
- **Catch-up (if behind):** the dashboard catch-up queue, Builds first.
- **Review (stretch):** the concept reviews that are due.
- **Rust (if behind):** catch-up only if behind.
- **Done when:** the GPT code, the loss number and one sample are committed.

### Day 8 · Fri 25 Dec — Calling models like an engineer (1 of 2)
- **Learn:** Claude tool use overview.
- **Learn:** OpenTelemetry semantic conventions for generative AI (the gen_ai.* span attributes).
- **Learn:** 15-min refresher only: `concepts/structured-outputs.md` (known from Forksome).
- **Build:** w2-agent/llm.py — one client function with streaming and Pydantic structured output. Point it at an API model and at local Ollama.
- **Rust:** rustlings 81–85.
- **Done when:** one function calls both models, and one structured extraction validates against its schema.

### Day 9 · Sat 26 Dec — Concept: Finish Raschka ch. 5 (pretraining)
- **Learn:** Raschka, Build a Large Language Model (From Scratch), ch. 5: finish the chapter (loss, training loop, temperature, top-k, pretrained weights).
- **Build:** load the pretrained GPT-2 weights into a GPT-2-size version of your model, as ch. 5 does.
- **Rust:** rustlings 91–94 (done).
- **Learn (alternative):** a Vizuara lesson on the same topic can replace the chapter reading. Use one of the two, not both. (stretch)
- **Done when:** the model with GPT-2 weights writes a readable paragraph, and you can explain why cross-entropy is its loss.

### Day 10 · Sun 27 Dec — Agent: Calling models (2 of 2): logs
- **Build:** a JSONL log in llm.py: model, tokens in/out, time to first token (TTFT), tokens/sec and cost. Use the gen_ai.* names for the log fields.
- **Rust:** Comprehensive Rust Day 1 afternoon.
- **Post:** "Every LLM call has four numbers: TTFT, tokens/sec, tokens, cost."
- **Done when:** 20 calls are logged with gen_ai.* field names.

### Day 11 · Mon 11 Jan — Concept: Sampling
- **Learn:** Build a Reasoning Model ch. 2, Generating Text with a Pre-trained LLM.
- **Build:** temperature, top-k and top-p sampling, and a sampling comparison table.
- **Rust:** Comprehensive Rust Day 2 morning.
- **Post:** "Temperature, top-k, top-p: same model, three personalities."
- **Apply:** two targeted applications.
- **Learn (alternative):** a Vizuara lesson on the same topic can replace the chapter reading. Use one of the two, not both. (stretch)
- **Done when:** you have a sampling comparison table for your GPT, and you can say what each setting changes.

### Day 12 · Tue 12 Jan — Agent: Tools and the agent loop (1 of 2)
- **Learn:** RLHF Book course, Lecture 11, Tool Use, Function Calling and the Road to Agents: parts 1 and 2 only (https://rlhfbook.com/teach/course/lec11-chap13-tools/). Skip part 3, training for tool use.
- **Build:** a tool registry: name, JSON Schema, function. Validate the arguments before each call. Reference: Claude docs, Define tools (https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools).
- **Build:** two tools: a calculator and a market-data API.
- **Rust:** Comprehensive Rust Day 2 afternoon.
- **Done when:** a bad argument gives a clear tool error, not a crash.

### Day 13 · Wed 13 Jan — Concept: Raschka ch. 6 (fine-tune a classifier)
- **Learn:** Raschka, Build a Large Language Model (From Scratch), ch. 6, Finetuning for Text Classification.
- **Build:** replace the output head and fine-tune on the spam data from the chapter. Print the test accuracy.
- **Rust:** Comprehensive Rust Day 3 morning.
- **Learn (alternative):** a Vizuara lesson on the same topic can replace the chapter reading. Use one of the two, not both. (stretch)
- **Done when:** you have a test accuracy, and you can say which layers you trained and why.

### Day 14 · Thu 14 Jan — Week 1 write-up (light day)
- **Write:** blog post #1, "I built a GPT from scratch on a MacBook", with your loss numbers and samples.
- **Review:** fill the scorecard; add a README to w1-gpt/.
- **Review (stretch):** the concept reviews that are due.
- **Rust (if behind):** catch-up only if behind.
- **Done when:** the post is published.

---

## Week 2 — Agent loop, and the end of the Raschka book (Days 15–21)

By Day 18 you finish the Raschka book, with a model that you fine-tuned to follow instructions. By Day 21 you have a tool-calling agent without a framework: schema validation, retries, a step budget, stop rules, traces and a small MCP server. From Day 19 the agent track runs every day.

### Day 15 · Fri 15 Jan — Agent: Tools and the agent loop (2 of 2)
- **Learn:** Anthropic, Building Effective Agents, the agent part only.
- **Build:** the agent loop without a framework: call the model, run the tools, append the results, repeat.
- **Build:** a step budget and stop rules.
- **Check:** compare your loop with the Claude docs tutorial, Build a tool-using agent (https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent). Do this after your own loop works. (stretch)
- **Rust:** Comprehensive Rust Day 3 afternoon.
- **Post:** "An agent is a while loop. Here is mine."
- **Done when:** the agent answers a question that needs both tools, and it stops at the step budget.

### Day 16 · Sat 16 Jan — Concept: Raschka ch. 7 (instruction fine-tuning, 1 of 2)
- **Learn:** Raschka, Build a Large Language Model (From Scratch), ch. 7, first half: the instruction data, the prompt format, the batches and the loss mask.
- **Build:** the instruction dataset and its data loader, with a shape check.
- **Rust:** Comprehensive Rust Day 4 morning.
- **Learn (alternative):** a Vizuara lesson on the same topic can replace the chapter reading. Use one of the two, not both. (stretch)
- **Done when:** you can say which tokens count in the loss, and why the others do not.

### Day 17 · Sun 17 Jan — Agent: Errors, retries and traces
- **Learn:** ReAct paper: abstract, figure 1, section 2.
- **Build:** return tool errors to the model; add retries with backoff and a timeout for each tool. Reference: Claude docs, Handle tool calls, the `is_error` part (https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls).
- **Build:** one trace per run: each step, its input, output, tokens, cost and latency, with gen_ai.* names.
- **Rust:** Comprehensive Rust Day 4 afternoon (Fundamentals done).
- **Done when:** a forced tool failure shows in the trace, and the run recovers or stops cleanly.

### Day 18 · Mon 18 Jan — Concept: Raschka ch. 7 (instruction fine-tuning, 2 of 2)
- **Learn:** Raschka, Build a Large Language Model (From Scratch), ch. 7, second half: the fine-tuning run and the evaluation of the answers.
- **Build:** fine-tune the smallest model that fits your M1. Compare 10 answers before and after.
- **Rust:** Comprehensive Rust Concurrency, morning (threads, channels, Send/Sync).
- **Learn (stretch):** RLHF Book course, Lecture 2, the instruction fine-tuning part only.
- **Done when:** the book is finished, and one table shows the 10 answers before and after.

### Day 19 · Tue 19 Jan — Agent: MCP server
- **Learn:** the MCP docs: hosts, clients, servers and tools.
- **Build:** expose your two tools through a small MCP server. Connect it to one existing MCP host.
- **Rust:** Comprehensive Rust Concurrency, afternoon (async/await).
- **Post:** "I put my agent tools behind MCP. What changed, and what did not."
- **Done when:** an MCP host lists your tools and calls one.

### Day 20 · Wed 20 Jan — Agent: Lexical search on FiQA
- **Learn:** Introduction to IR ch. 11, the Okapi BM25 section.
- **Build:** w3-retrieval/ — load FiQA and run a BM25 baseline with bm25s.
- **Build:** score the baseline: nDCG@10, Recall@100 and MRR@10 with ranx.
- **Rust:** Tokio tutorial, first three sections.
- **Done when:** baseline numbers are in results.csv.

### Day 21 · Thu 21 Jan — Week 2 write-up (light day)
- **Write:** blog post #2, "A tool-calling agent from scratch, with traces".
- **Review:** fill the scorecard; add a README to w2-agent/.
- **Review (stretch):** the concept reviews that are due.
- **Rust (if behind):** catch-up only if behind.
- **Done when:** the post is published and the repo is public.

---

## Week 3 — Search as an agent tool (Days 22–28)

By Day 28 your agent answers finance questions with a measured hybrid search tool over FiQA (57,638 finance forum posts, 648 test queries), cites its sources and leaves a trace for each run. Everything runs on the M1; Qdrant runs in Docker.

### Day 22 · Fri 22 Jan — Agent: Dense retrieval
- **Learn:** Sentence Transformers docs on semantic search and bi-encoders.
- **Build:** embed the corpus on MPS with one small model (BAAI/bge-small-en-v1.5). Note the embedding time per 1,000 docs.
- **Build:** exact search in NumPy; evaluate.
- **Rust:** a tool-argument validator (serde + JSON Schema), part 1.
- **Post:** "Keyword search vs meaning search: where each one fails."
- **Done when:** dense numbers sit next to BM25 in results.csv, with 10 queries where they disagree.

### Day 23 · Sat 23 Jan — Agent: Qdrant
- **Learn:** Qdrant Hybrid Queries docs.
- **Build:** Qdrant in Docker; one collection with a named dense vector and a sparse BM25 vector (via FastEmbed).
- **Build:** upsert the full corpus; query each vector type separately.
- **Rust:** the validator, part 2.
- **Done when:** both query types return results that you can compare with Days 20 and 22.

### Day 24 · Sun 24 Jan — Agent: Hybrid search
- **Learn:** the original Reciprocal Rank Fusion paper (two pages).
- **Build:** hybrid search using Qdrant prefetch + RRF. Add p50 latency per method.
- **Rust:** the validator: tests and a small CLI.
- **Post:** "Reciprocal Rank Fusion in one formula."
- **Done when:** a results table with BM25, dense and hybrid-RRF (nDCG@10, Recall@100, p50 ms).

### Day 25 · Mon 25 Jan — Agent: Search as an agent tool
- **Build:** a search tool over the hybrid index. The agent answers with numbered citations. Reference: Claude docs, Search results (https://platform.claude.com/docs/en/build-with-claude/search-results).
- **Build:** a "no good source found" reply when the evidence is weak.
- **Rust:** publish the validator.
- **Done when:** 10 sample questions return cited answers that you trust, with a trace for each one.

### Day 26 · Tue 26 Jan — Agent: Read the traces
- **Learn:** Hamel Husain, Your AI Product Needs Evals (the error-analysis parts).
- **Build:** read 30 traces; tag each failure (wrong tool, bad argument, bad retrieval, wrong answer, no stop) and count them.
- **Rust:** start rust/gateway with axum: a health route.
- **Post:** "I read 30 agent traces by hand. Here is what broke."
- **Done when:** a failure taxonomy with counts.

### Day 27 · Wed 27 Jan — Agent: Evals: the task set
- **Learn:** RLHF Book course, Lecture 12, The Evolution of Frontier Model Evaluation (https://rlhfbook.com/teach/course/lec12-chap16-evals/).
- **Build:** w4-agent-evals/ — 40 tasks with a checkable result. Use the Day 26 failure tags to choose them. Hold out 10.
- **Rust:** gateway: a route that forwards to the Python agent and passes the stream through.
- **Done when:** each task has an input, an expected result and a grader type.

### Day 28 · Thu 28 Jan — Week 3 write-up (light day)
- **Write:** blog post #3, "BM25 vs dense vs hybrid as an agent tool: real numbers".
- **Review:** scorecard; README for w3-retrieval/.
- **Rust (if behind):** catch-up only if behind.
- **Done when:** the post is published.

---

## Week 4 — Agent evals and first applications (Days 29–35)

By Day 35 you can say, with your own numbers, how often your agent succeeds, how reliable it is over repeated runs, and what breaks it. Your profile shows these numbers, and the first applications are sent.

### Day 29 · Fri 29 Jan — Agent: Evals: graders
- **Learn:** LLM Engineer's Handbook ch. 7, Evaluating LLMs.
- **Build:** code graders first: final answer, tool choice, arguments, step count.
- **Build:** an LLM judge only where code cannot grade. Compare it with 20 labels that you make by hand. Reference: Claude docs, Define success criteria and build evaluations (https://platform.claude.com/docs/en/test-and-evaluate/develop-tests).
- **Rust:** gateway: a token-bucket rate limit.
- **Done when:** you know the judge agreement with your own labels.

### Day 30 · Sat 30 Jan — Agent: Repeated runs
- **Learn:** τ-bench paper: abstract, and the part on the pass^k metric.
- **Build:** run each task 5 times. Report pass rate, pass@k, pass^k, cost and latency, with an error range.
- **Rust:** gateway records p50/p95 latency per route at /metrics.
- **Post:** "My agent passed once. Did it pass five times?"
- **Done when:** one table shows the average score and the reliability score side by side.

### Day 31 · Sun 31 Jan — Agent: Compare configurations
- **Build:** compare three setups: BM25 or hybrid search, small or large model, with or without retries. Change one thing at a time.
- **Build:** a make eval command that writes eval_report.json.
- **Done when:** one command runs the eval, and the report names each setup.

### Day 32 · Mon 1 Feb — Agent: Failure analysis and one fix
- **Build:** tag all failed runs. Fix the largest failure group. Run the eval again, then run the held-out tasks once.
- **Rust:** gateway README.
- **Post:** "One fix, measured: before and after."
- **Done when:** a before/after number on the held-out tasks, even if the fix did not help.

### Day 33 · Tue 2 Feb — Portfolio and profile
- **Build:** a personal site with /projects and /blog.
- **Build:** GitHub profile README with pinned repos.
- **Build:** a LinkedIn headline and a one-page CV that lead with agents, retrieval and evals, with your numbers.
- **Done when:** site live, profiles and CV updated.

### Day 34 · Wed 3 Feb — Job posts and first applications
- **Research:** read 10 remote agent / LLM engineer job posts at your level. List the skills that you cannot yet show.
- **Apply:** send the first five targeted applications (by hand).
- **Practice:** one agent system-design question, 45 minutes, out loud.
- **Done when:** the gap list is written and five applications are sent.

### Day 35 · Thu 4 Feb — Week 4 write-up (light day)
- **Write:** blog post #4, "How reliable is my agent? 40 tasks, 5 runs each".
- **Review:** scorecard; README for w4-agent-evals/.
- **Rust (if behind):** catch-up only if behind.
- **Review:** score the agent items in `exit-test.md` that you can already show.
- **Done when:** the post is published with the results table.

---

## Week 5 — Ship, then depth (Days 36–47)

By Day 38 the agent is live with an eval page (Portfolio #1). Then the KV cache, tokenizers and local inference fill the last model topics. Applications continue.

### Day 36 · Fri 5 Feb — Agent: UI
- **Build:** a Next.js page: question box, streamed answer, clickable citations.
- **Build:** a trace view: steps, tools, cost and latency for each answer.
- **Done when:** the full flow works locally from question to trace.

### Day 37 · Sat 6 Feb — Agent: Eval page and guardrails
- **Build:** an /evals page that shows eval_report.json as charts.
- **Build:** max-token and cost caps, and input limits.
- **Build:** index into the Qdrant Cloud free tier.
- **Post:** "The page that proves my agent works."
- **Done when:** a run that reaches its cost cap stops with a clear message.

### Day 38 · Sun 7 Feb — Agent: Deploy
- **Build:** the backend on Fly.io or Render; the front end on Vercel; spend caps on every API key.
- **Build:** a README with an architecture diagram, the results table and local setup steps.
- **Rust (stretch):** gateway deployed in front of the backend.
- **Post:** "My finance agent is live. Try to break it."
- **Done when:** the public URL works from your phone.

### Day 39 · Mon 8 Feb — Launch write-up (light day)
- **Catch-up (if behind):** the dashboard catch-up queue, Builds first.
- **Write:** launch post, "A measured finance agent, end to end", and a 3-minute demo video.
- **Rust (if behind):** catch-up only if behind.
- **Decide:** set the order of Days 40–46 from the job-post gap list.
- **Done when:** the write-up and the demo are public.

### Day 40 · Tue 9 Feb — Agent: Research question
- **Read:** three recent papers on agent evaluation. For each one, write the claim, the method and one gap.
- **Write:** a one-page research note: question, hypothesis, baseline, metric, and the evidence that you have from Days 30–32.
- **Done when:** a reader can say what result would prove the hypothesis wrong.

### Day 41 · Wed 10 Feb — Concept: KV cache and a real modern model
- **Learn:** Build a Reasoning Model appendix C (Qwen3 source code), RMSNorm and grouped-query attention parts only. RoPE: find it in the code and match it to Vizuara lecture 10.
- **Build:** add a KV cache to your GPT and measure tokens/sec with and without it.
- **Build:** run the book's from-scratch Qwen3 0.6B on MPS and time it the same way.
- **Post:** "The KV cache made my model N× faster. Here's why."
- **Apply:** two targeted applications.
- **Done when:** you have both speedup numbers and can say why decode time grows without the cache.

### Day 42 · Thu 11 Feb — Catch-up (light day)
- **Catch-up (if behind):** the dashboard catch-up queue, Builds first.
- **Review (stretch):** the concept reviews that are due.
- **Rust (if behind):** catch-up only if behind.

### Day 43 · Fri 12 Feb — Concept: Tokenizers
- **Learn:** Karpathy, Let's build the GPT Tokenizer (2h13m, at 1.5×).
- **Learn:** Play with Tiktokenizer.
- **Build (stretch):** BPE train/encode/decode following minbpe.
- **Apply:** two targeted applications.
- **Done when:** you can explain why one word can become several tokens.

### Day 44 · Sat 13 Feb — Concept: Local inference on the M1
- **Learn:** The quantization section of the llama.cpp README.
- **Learn:** kipply, Transformer Inference Arithmetic, memory-bandwidth section only (20-minute skim).
- **Build:** run one 3B instruct model through Ollama at Q4_K_M and Q8_0, and through MLX LM at 4-bit. Record TTFT, tokens/sec and peak RAM.
- **Build:** point llm.py at Ollama's OpenAI-compatible endpoint.
- **Post:** "My M1 runs a 3B model at X tokens/sec. Here's the memory math."
- **Apply:** two targeted applications.
- **Done when:** a table of at least four configs, and your predicted decode speed (memory bandwidth ÷ model size in bytes) lands within 2× of measured.

### Day 45 · Sun 14 Feb — Close the gap list
- **Build:** the largest item in the Day 34 gap list.
- **Practice:** one agent system-design question and one evals question, out loud.
- **Learn (stretch):** RLHF Book course, Lecture 1 (overview) and Lecture 5 (reasoning models).
- **Apply:** two targeted applications.
- **Done when:** one gap has public evidence.

### Day 46 · Mon 15 Feb — Research note or interview prep
- **Write:** turn the Day 40 note into a two-page proposal with your results, or do two mock interviews. Choose the one that is live.
- **Apply:** two targeted applications.
- **Done when:** the proposal is shareable, or both mock interviews have written feedback.

### Day 47 · Tue 16 Feb — Exit test and next plan
- **Exit test:** run the exit test (`exit-test.md`) and score it honestly.
- **Review:** the parking lot: keep, drop or schedule each item.
- **Plan:** draft Days 48–77 from the roadmap.
- **Done when:** the score is written and Days 48–77 have a draft.

---

## Days 48–129 roadmap

Days 48–129 (Wed 17 Feb to Sun 9 May) cover Weeks 5–16 of your LLM / Agent Engineer plan. The agent loop and the first agent evals are already done in Days 8–38. At each checkpoint (Days 47, 77, 107), expand the next block into daily entries in the same format as Days 1–47. The run-sheet and rules stay the same.

| Day | Date | Checkpoint |
|---|---|---|
| 47 | Tue 16 Feb | Exit test. Finance agent live since Day 38 (Portfolio #1) |
| 61 | Tue 2 Mar | Inference numbers and Ask FiQA answers page (Portfolio #2) |
| 77 | Thu 18 Mar | Plan review; expand Days 78–107 |
| 89 | Tue 30 Mar | Durable agent runtime (Portfolio #3) |
| 107 | Sat 17 Apr | Plan review |
| 117 | Tue 27 Apr | Secure execution environment (Portfolio #4) |
| 129 | Sun 9 May | Capstone: financial research agent |

### Days 48–61 · 17 Feb–2 Mar — Inference economics and deeper retrieval (moved from Days 16–22 and 31–41)
- **Learn:** PagedAttention / vLLM paper, continuous batching, LLM Engineer's Handbook ch. 8–10, RouteLLM sections 1–3, ColBERT sections 1–3, Contextual Retrieval, speculative decoding (skim).
- **Build:** rent one 24 GB GPU for about 3 hours; benchmark at concurrency 1, 4, 16 and 64; a cost notebook with the self-hosting break-even; a router between the local model and an API model.
- **Build:** a cross-encoder reranker in the search tool, measured with make eval; a ColBERT stage compared with it, and an Ask FiQA answers page.
- **Rust:** loadgen, the async load tester.
- **Deliverable (Portfolio #2):** cost, latency and quality numbers for local, GPU and API, used by the live agent.
- **Job track:** five targeted applications a week, plus 2 hours a week of LLM system-design practice.

### Days 62–75 · 3 Mar–16 Mar — Agentic RAG and fine-tuning (your Weeks 5–6, reshaped)
- **Learn:** query rewriting, decomposition, multi-hop retrieval, retrieval confidence, answer verification. Papers: Self-RAG, CRAG, GraphRAG (skim). LLM Engineer's Handbook ch. 5–6 (SFT, preference alignment).
- **Build, Days 62–68:** wire the agent loop into Ask FiQA — plan, search, judge the retrieval, search again, answer, verify. Measure against the Day 31 baseline on multi-hop questions. GraphRAG gets a 3-day experiment and stays only if it beats hybrid on multi-hop.
- **Build, Days 69–75:** LoRA fine-tune of a 0.5–1.5B model (MLX LM on the M1, or a rented GPU) for one narrow job, such as query rewriting or the router classifier. Compare it with the prompted base model and an API model.
- **Rust:** gateway v2 — API keys and per-key budgets.
- **Deliverable:** two posts — "Agentic RAG vs plain RAG on multi-hop finance questions" and "Fine-tuning a 1B model to replace an API call".

### Days 76–89 · 17 Mar–30 Mar — Durable agent runtime (your Weeks 9–10)
- **Learn:** stateless services, session state in Redis, durable state in Postgres, checkpoints, event sourcing, idempotency keys. Designing Data-Intensive Applications (Kleppmann): the chapters on transactions and on stream processing.
- **Build:** each agent run stored as an event log in Postgres, with Redis for hot session state. Add pause, resume, cancel, timeout and retry, with idempotent tool calls. Kill the container mid-run and it resumes.
- **Rust:** a worker that claims runs from Postgres (FOR UPDATE SKIP LOCKED) and enforces timeouts.
- **Deliverable (Portfolio #3):** Durable Agent Runtime, with a demo video of a kill -9 mid-run followed by a clean resume.
- **Note:** this block spans the holidays. Lighter days are fine; the calendar rule still holds.

### Days 90–103 · 31 Mar–13 Apr — MCP and multi-agent (your Weeks 11–12) — the small MCP server from Day 19 is the start
- **Learn:** the MCP specification (hosts, clients, servers; tools, resources, prompts; capability negotiation; auth). Multi-agent patterns: orchestrator-workers, supervisor, evaluator-optimizer.
- **Build:** an MCP server exposing market_data, database, filesystem (read-only), python and search. Connect it to an existing MCP host and to your own runtime. Then build an orchestrator with research, coding and reviewer agents: shared state, isolation, and handling for a stalled agent.
- **Rust:** write the MCP server in Rust with the official SDK, rmcp.

### Days 104–117 · 14 Apr–27 Apr — Sandboxing and agent security (your Weeks 13–14)
- **Learn:** Docker isolation, microVMs (Firecracker), filesystem and network isolation, resource limits, timeouts. E2B docs. OWASP Top 10 for LLM Applications: prompt injection, excessive agency, improper output handling, unbounded consumption.
- **Build:** the python tool runs in a sandbox — Docker first, then E2B for comparison — with no network and CPU, memory and time limits. Add a permission engine with allow/approve/deny policies (READ allow, PYTHON approve, TRANSFER deny). Write a red-team set of 30 prompt-injection and tool-poisoning attacks and report pass rates.
- **Rust:** the permission engine and sandbox runner in Rust, with a policy file and an audit log.
- **Deliverable (Portfolio #4):** Secure Execution Environment plus an attack report. This doubles as your Coding-Agent Safety Evaluator idea.

### Days 118–124 · 28 Apr–4 May — Evaluation and observability (your Week 15)
- **Learn:** Ragas agent metrics (tool-call accuracy, agent goal accuracy); trace-based evaluation; OpenTelemetry basics.
- **Build:** golden datasets for each system; a regression suite in CI; traces with per-step latency, cost, tool accuracy and safety flags; one dashboard across all four portfolio projects.

### Days 125–129 · 5 May–9 May — Capstone: financial research agent (your Week 16)
- **Build:** orchestrator → research agent (MCP + hybrid RAG + reranking), coding agent (sandbox), reviewer agent (evaluator). It runs on Redis + Postgres state, under the permission system, with evals and tracing. Add one crypto/DeFi data source.
- **Deliverable:** a live demo, a 5-minute video and a write-up.

---

## Resource index

| Resource | Type | Days |
|---|---|---|
| Karpathy, Neural Networks: Zero to Hero | Video course (free) | 1, 2, 43 |
| Raschka, Build a Large Language Model (From Scratch) (code) | Book or repo notebooks, ch. 2–7 | 3–6, 9, 13, 16, 18 |
| RLHF Book course (https://rlhfbook.com/course) | Lectures 11, 12; optional 1, 2, 5 | 12, 18, 27, 45 |
| Anthropic, Building Effective Agents; ReAct; τ-bench; MCP docs | Articles, papers and docs | 15, 17, 19, 30 |
| Raschka, Build a Reasoning Model (From Scratch) (code) | Your book: ch. 2, appendix C | 11, 41 |
| Iusztin & Labonne, LLM Engineer's Handbook | Your book: ch. 7, then ch. 8–10 | 29, 48–61 |
| Manning et al., Introduction to Information Retrieval | Book (free), ch. 11 | 20 |
| rustlings, Comprehensive Rust, Tokio tutorial, axum | Rust course + exercises | 1–20, then projects |
| Qdrant docs, FastEmbed, bm25s, ranx | Tools | 20–25 |
| MLX LM, Ollama, llama.cpp | Tools | 44 |
| Your watch list (YC paper club etc.) | Videos | Optional evening slot only |
