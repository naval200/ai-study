# Dashboard — AI Study Plan — Days 1–47

> Generated 2026-12-23 by study-coach. Don't edit by hand — run `/study-coach status`.

## Where you are

- **Day 6 of 47** · Wed 2026-12-23 · Week 1: Build the GPT
- **Overall:** ███░░░░░░░░░░░░░░░░░ 13% (28/210 required items)
- **Pace:** 🔴 **Behind** — 10 item(s) owed across 5 day(s)
- **Streak:** 6 day(s) logged in a row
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

**Build the GPT** — `days/day06.md`

Start with (from Day 5's log): _Day 6: draw the GPT block with the shape at each arrow. Then start the GPT build._

- [ ] **Build:** a full GPT (embeddings, blocks, LayerNorm, residuals).
- [ ] **Check:** compare your GPT with the Colab notebook from the Day 5 SLM video (link in its YouTube description). Write yours first, then diff.
- [ ] **Build:** train it on Tiny Shakespeare on MPS. Hold out 10% and print the validation loss.
- [ ] **Rust:** rustlings 86–90.
- [ ] **Post:** "I trained a GPT on my MacBook. Here's what it wrote."
- [ ] validation loss below about 2.0 and the samples look like play dialogue.

## Catch-up queue (goes to Sunday)

- Day 0 · **Repo:** GitHub monorepo ai-study/ with w1-gpt/, w2-inference/, w3-retrieval/, w4-ask-fiqa/, rust/ (here: …
- Day 0 · **Accounts:** GPU cloud (RunPod or Modal), OpenAI or Anthropic API, Hugging Face — all with spend caps.
- Day 0 · **Budget:** ~$15–25 of rented GPU time (Days 16–18) plus a few dollars of API calls.
- Day 2 · **Post:** "An LLM is a next-token probability table. Here's the smallest one."
- Day 2 · your bigram model samples name-like strings, and you can explain why cross-entropy is the loss.
- Day 3 · **Rust:** Comprehensive Rust Day 1 afternoon.
- Day 4 · **Rust:** rustlings 81–85.
- Day 5 · **Rust:** Comprehensive Rust Day 2 morning.
- Day 5 · **Post:** "Q, K, V explained with a library-search analogy."
- Day 5 · you can draw the GPT block from memory (embeddings → N × [LayerNorm, attention, residual, LayerNorm, MLP, r…

## Weekly scorecard

| Week | Days done | Logged | Items | Hours (target 30-35) | Posts | Commits |
|---|---|---|---|---|---|---|
| 1 | 1/12 | 5 | 24/57 | 0 | 0 | 45 |
| 2 | 0/11 | 0 | 0/47 | 0 | 0 | – |
| 3 | 0/10 | 0 | 0/45 | 0 | 0 | – |
| 4 | 0/14 | 0 | 0/54 | 0 | 0 | – |

## Calendar

✅ done · 🟡 partial · ❌ missed · 👉 today · · upcoming · +N extended

- **Setup:** 🟡 0
- **Week 1:** ✅ 1  🟡 2  🟡 3  🟡 4 +1  🟡 5  👉 6  · 7  · 8  · 9  · 10  · 11  · 14
- **Week 2:** · 12  · 13  · 15  · 16  · 17  · 18  · 19  · 20  · 21  · 22  · 28
- **Week 3:** · 23  · 24  · 25  · 26  · 27  · 29  · 30  · 31  · 32  · 35
- **Week 4:** · 33  · 34  · 36  · 37  · 38  · 39  · 40  · 41  · 42  · 43  · 44  · 45  · 46  · 47

## Courses & books

- `█░░░░░░░░░░░` Comprehensive Rust (Google) — 1/11 parts
- `██████░░░░░░` Karpathy — Neural Networks: Zero to Hero — 2/4 parts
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

- **Day 5** (2026-12-09) — done: Learn: the Vizuara SLM-from-scratch video and Raschka ch. 4. · blocked: Nothing reported. Rust, the Post and the GPT-block drawing are still open.
- **Day 4** (2026-12-07) — done: Shape check before code. Scaled dot-product attention with a causal mask and multi-head attention, both with shape asserts. The causal-mask test passes. Multi-head output matches F.scaled_dot_product_attention within 1e-5. · blocked: Nothing. Rustlings 81–85 is still open.
- **Day 3** (2026-10-21) — done: Learn — Raschka ch. 2. Build — sliding-window dataset, DataLoader and token plus position embedding, in `projects/w1-gpt/text-data/ch02_text_data.ipynb`. The notebook tests pass (sliding window, dataloader, embedding). Rust — rustlings 76–80 (80/94). · blocked: Comprehensive Rust Day 1 afternoon is open.

## Plan changes

- 15 change(s) logged · last: 2026-12-23 — All dates from Day 6 shifted +13 days (Day 6 = Wed 23 Dec; Day 47 = Tue 2 Feb 2027). Days 1–5 unchanged. Roadmap dates shifted +13 days. STUDY.md `start` is now 2026-12-18, `end` is 2027-02-02. Open Day 5 items stay open; no later day pulled forward
- 5 proposal(s) waiting for the next review

## Collected

- Ideas in inbox: 0 · Parking lot: 20 · Articles/papers noted: 2 · Concepts checked: 11 · Misses logged: 3
