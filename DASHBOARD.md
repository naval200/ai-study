# Dashboard — AI Study Plan — Days 1–47

> Generated 2026-12-25 by study-coach. Don't edit by hand — run `/study-coach status`.

## Where you are

- **Day 8 of 47** · Fri 2026-12-25 · Week 1: Calling models like an engineer (1 of 2)
- **Overall:** ███░░░░░░░░░░░░░░░░░ 17% (36/216 required items)
- **Pace:** 🔴 **Behind** — 10 item(s) owed across 5 day(s)
- **Streak:** 8 day(s) logged in a row
- **Extensions:** 1 taken · 1 extra day(s) (Day 4 +1)
- **Exit test:** 0/9 (pass ≥ 7)
- **Online:** https://naval200.github.io/ai-study/

## Reviews due

- 🔁 Cross-entropy and negative log likelihood — due 2026-10-08 (last: fragile)
- 🔁 Backprop and gradient accumulation — due 2026-10-10 (last: solid)
- 🔁 Eval → repair loops and rules-first gates — due 2026-10-11
- 🔁 Model cascades and routing — due 2026-10-11
- 🔁 Structured outputs and tool schemas — due 2026-10-12
- 🔁 Layered entity resolution (alias → fuzzy → LLM) — due 2026-10-18
- 🔁 self attention and causal mask — due 2026-10-27 (last: fragile)
- 🔁 Multi-head attention tensor shapes — due 2026-12-07
- 🔁 Scaled dot product: why divide by √d — due 2026-12-07
- 🔁 KV cache: prefill, decode and memory math — due 2026-12-13
- 🔁 RoPE and positional encodings — due 2026-12-13
- 👀 Repeat miss: self-attention-and-causal-mask — Said the attention score matrix is vocab-sized and not tied to input length. Real shape: seq_len × seq_len per head. Vocab size is the output logits. Mask idea (no peeking at future tokens in training) was right. (×2)

## Today

**Calling models like an engineer (1 of 2)** — `days/day08.md`

Start with (from Day 7's log): _Day 8: read the Claude tool use overview. Then start `llm.py`._

- [ ] **Learn:** Claude tool use overview.
- [ ] **Learn:** OpenTelemetry semantic conventions for generative AI (the gen_ai.* span attributes).
- [ ] **Learn:** 15-min refresher only: `concepts/structured-outputs.md` (known from Forksome).
- [ ] **Build:** w2-agent/llm.py — one client function with streaming and Pydantic structured output. Point it at an API model and at local Ollama.
- [ ] **Rust:** rustlings 81–85. (moved from Day 4)
- [ ] one function calls both models, and one structured extraction validates against its schema.

## Catch-up queue (goes to Sunday)

- Day 0 · **Repo:** GitHub monorepo ai-study/ with w1-gpt/, w2-inference/, w3-retrieval/, w4-ask-fiqa/, rust/ (here: …
- Day 0 · **Accounts:** GPU cloud (RunPod or Modal), OpenAI or Anthropic API, Hugging Face — all with spend caps.
- Day 0 · **Budget:** ~$15–25 of rented GPU time (Days 16–18) plus a few dollars of API calls.
- Day 2 · **Post:** "An LLM is a next-token probability table. Here's the smallest one."
- Day 2 · your bigram model samples name-like strings, and you can explain why cross-entropy is the loss.
- Day 5 · **Post:** "Q, K, V explained with a library-search analogy."
- Day 5 · you can draw the GPT block from memory (embeddings → N × [LayerNorm, attention, residual, LayerNorm, MLP, r…
- Day 6 · **Rust:** rustlings 86–90.
- Day 6 · validation loss below about 2.0 and the samples look like play dialogue.
- Day 7 · the GPT code, the loss number and one sample are committed.

## Weekly scorecard

| Week | Days done | Logged | Items | Hours (target 30-35) | Posts | Commits |
|---|---|---|---|---|---|---|
| 1 | 3/14 | 7 | 32/73 | 0 | 1 | 49 |
| 2 | 0/7 | 0 | 0/33 | 0 | 0 | – |
| 3 | 0/7 | 0 | 0/29 | 0 | 0 | – |
| 4 | 0/7 | 0 | 0/28 | 0 | 0 | – |
| 5 | 0/12 | 0 | 0/46 | 0 | 0 | – |

## Calendar

✅ done · 🟡 partial · ❌ missed · 👉 today · · upcoming · +N extended

- **Setup:** 🟡 0
- **Week 1:** ✅ 1  🟡 2  ✅ 3  ✅ 4 +1  🟡 5  🟡 6  🟡 7  👉 8  · 9  · 10  · 11  · 12  · 13  · 14
- **Week 2:** · 15  · 16  · 17  · 18  · 19  · 20  · 21
- **Week 3:** · 22  · 23  · 24  · 25  · 26  · 27  · 28
- **Week 4:** · 29  · 30  · 31  · 32  · 33  · 34  · 35
- **Week 5:** · 36  · 37  · 38  · 39  · 40  · 41  · 42  · 43  · 44  · 45  · 46  · 47

## Courses & books

- `█░░░░░░░░░░░` Comprehensive Rust (Google) — 1/11 parts
- `██████░░░░░░` Karpathy — Neural Networks: Zero to Hero — 2/4 parts
- `░░░░░░░░░░░░` RLHF Book course (Nathan Lambert), selected lectures — 0/2 parts
- `██████████░░` rustlings — 80/94 exercises
- `░░░░░░░░░░░░` Build a Reasoning Model (From Scratch) (Raschka) — 0/4 chapters
- `█████████░░░` Build a Large Language Model (From Scratch) (Raschka) — 3/4 chapters
- `░░░░░░░░░░░░` Introduction to Information Retrieval (Manning, Raghavan & Schütze) — 0/2 chapters
- `█████░░░░░░░` LLM Engineer's Handbook (Iusztin & Labonne) — 4/10 chapters

## Concept mastery

| Concept | Level | Target | Last checked | Next review |
|---|---|---|---|---|
| Backprop and gradient accumulation | explain ✅ | explain | 2026-10-07 (solid) | 2026-10-10 |
| Cross-entropy and negative log likelihood | aware ⚠️ | explain | 2026-10-07 (fragile) | 2026-10-08 |
| Eval → repair loops and rules-first gates | aware ⚠️ | explain |  | 2026-10-11 |
| Layered entity resolution (alias → fuzzy → LLM) | aware ⚠️ | explain |  | 2026-10-18 |
| KV cache: prefill, decode and memory math | aware ⚠️ | apply |  | 2026-12-13 |
| Model cascades and routing | aware ⚠️ | explain |  | 2026-10-11 |
| Multi-head attention tensor shapes | aware ⚠️ | apply |  | 2026-12-07 |
| RoPE and positional encodings | aware ⚠️ | explain |  | 2026-12-13 |
| Scaled dot product: why divide by √d | aware ⚠️ | explain |  | 2026-12-07 |
| self attention and causal mask | explain ✅ | explain | 2026-10-26 (fragile) | 2026-10-27 |
| Structured outputs and tool schemas | aware ⚠️ | explain |  | 2026-10-12 |

## Recent log

- **Day 7** (2026-12-24) — done: GPT training run. One LLM API account with a spend cap. Catch-up time. · blocked: Nothing reported.
- **Day 6** (2026-12-23) — done: A full GPT (10.7M parameters, character level) in `projects/w1-gpt/gpt/simple-gpt.ipynb`, compared with the Colab notebook. Training on Tiny Shakespeare on MPS, with 10% held out. · blocked: Rustlings 86–90 is still open.
- **Day 5** (2026-12-09) — done: Learn: the Vizuara SLM-from-scratch video and Raschka ch. 4. · blocked: Nothing reported. Rust, the Post and the GPT-block drawing are still open.

## Plan changes

- 17 change(s) logged · 1 goal change(s) · last: 2026-12-23 — Days 7–47 have a new order; dates and the end date (2 Feb 2027) do not change. Agent loop, traces and MCP (from Days 48–61 and 90–103) → Days 10–13. Hybrid search → Days 15–19. Agent evals → Days 20–28. Deploy and applications → Days 29–35. RLHF Book course: Lectures 11 and 12 core, 1 and 5 optional
- 2 proposal(s) waiting for the next review

## Collected

- Ideas in inbox: 0 · Parking lot: 20 · Articles/papers noted: 2 · Concepts checked: 11 · Misses logged: 3
