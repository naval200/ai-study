# Dashboard — AI Study Plan — Days 1–47

> Generated 2027-01-01 by study-coach. Don't edit by hand — run `/study-coach status`.

## Where you are

- **Day 10 of 47** · Fri 2027-01-01 · Week 1: Agent · Calling models (2 of 2): logs (extended +7, until 2027-01-03)
- **Overall:** ████░░░░░░░░░░░░░░░░ 20% (43/217 required items)
- **Pace:** 🟠 **Mixed** — 15 item(s) owed from past days, 2 done ahead
- **Streak:** 10 day(s) logged in a row
- **Extensions:** 2 taken · 8 extra day(s) (Day 4 +1, Day 10 +7)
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

**Agent · Calling models (2 of 2): logs** — `days/day10.md`

Start with (from Day 9's log): _Load the pretrained GPT-2 weights into a GPT-2-size version of your model._

- [ ] **Build:** a JSONL log in llm.py: model, tokens in/out, time to first token (TTFT), tokens/sec and cost. Use the gen_ai.* names for the log fields.
- [ ] **Rust:** Comprehensive Rust Day 1 afternoon.
- [ ] **Post:** "Every LLM call has four numbers: TTFT, tokens/sec, tokens, cost."
- [ ] 20 calls are logged with gen_ai.* field names.

## Catch-up queue (goes to Sunday)

- Day 0 · **Repo:** GitHub monorepo ai-study/ with w1-gpt/, w2-inference/, w3-retrieval/, w4-ask-fiqa/, rust/ (here: …
- Day 0 · **Accounts:** GPU cloud (RunPod or Modal), OpenAI or Anthropic API, Hugging Face — all with spend caps.
- Day 0 · **Budget:** ~$15–25 of rented GPU time (Days 16–18) plus a few dollars of API calls.
- Day 2 · **Post:** "An LLM is a next-token probability table. Here's the smallest one."
- Day 2 · your bigram model samples name-like strings, and you can explain why cross-entropy is the loss.
- Day 5 · **Post:** "Q, K, V explained with a library-search analogy."
- Day 5 · you can draw the GPT block from memory (embeddings → N × [LayerNorm, attention, residual, LayerNorm, MLP, r…
- Day 6 · **Rust:** rustlings 86–90.
- Day 8 · **Learn:** OpenTelemetry semantic conventions for generative AI (the gen_ai.* span attributes).
- Day 8 · **Build:** w2-agent/llm.py — one client function with streaming and Pydantic structured output. Point it at…
- Day 8 · **Rust:** rustlings 81–85. (moved from Day 4)
- Day 8 · one function calls both models, and one structured extraction validates against its schema.
- Day 9 · **Build:** load the pretrained GPT-2 weights into a GPT-2-size version of your model, as ch. 5 does.
- Day 9 · **Rust:** rustlings 91–94 (done).
- Day 9 · the model with GPT-2 weights writes a readable paragraph, and you can explain why cross-entropy is its loss.

## Weekly scorecard

| Week | Days done | Logged | Items | Hours (target 30-35) | Posts | Commits |
|---|---|---|---|---|---|---|
| 1 | 4/14 | 10 | 38/71 | 0 | 1 | 57 |
| 2 | 0/7 | 1 | 1/32 | 0 | 0 | – |
| 3 | 0/7 | 0 | 0/32 | 0 | 0 | – |
| 4 | 0/7 | 0 | 0/29 | 0 | 0 | – |
| 5 | 0/12 | 0 | 0/46 | 0 | 0 | – |

## Calendar

✅ done · 🟡 partial · ❌ missed · 👉 today · · upcoming · +N extended

- **Setup:** 🟡 0
- **Week 1:** ✅ 1  🟡 2  ✅ 3  ✅ 4 +1  🟡 5  🟡 6  ✅ 7  🟡 8  🟡 9  👉 10 +7  · 11  · 12  · 13  · 14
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
- `██████████░░` Build a Large Language Model (From Scratch) (Raschka) — 5/6 chapters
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

- **Day 9** (2026-12-26) — done: Learn: Raschka ch. 5, finished. A Vizuara lesson on the same topic. · blocked: Nothing reported. The GPT-2 weights Build and Rust are still open.
- **Day 8** (2026-12-25) — done: Learn: Claude tool use overview (read on 2026-12-29). The structured-outputs refresher. · blocked: Nothing reported. The OpenTelemetry Learn item, the Build and Rust are still open.
- **Day 7** (2026-12-24) — done: GPT training run: 5,000 steps, best validation loss 1.4496. The code, the loss and a sample are committed. Concept reviews. One LLM API account with a spend cap. Catch-up time. · blocked: Nothing reported.

## Plan changes

- 20 change(s) logged · 1 goal change(s) · last: 2026-12-29 — Claude docs pages added as Build references on Days 12 (define tools), 17 (tool errors), 25 (search results with citations) and 29 (evaluations). Day 15 gets one stretch check against the docs tutorial
- 2 proposal(s) waiting for the next review

## Collected

- Ideas in inbox: 0 · Parking lot: 20 · Articles/papers noted: 3 · Concepts checked: 11 · Misses logged: 3
