---
day: 4
date: 2026-12-07
week: 1
title: Attention build (Days 4 and 5 merged)
type: core
hours: 0
extended: 1
---

# Day 4 · Mon 7 Dec — Attention build (Days 4 and 5 merged)

## Plan
- [x] **Learn:** Jay Alammar, The Illustrated Transformer.
- [x] **Learn:** Raschka ch. 3, Coding Attention Mechanisms.
- [x] **Check:** attention shapes, 5 minutes, before any code (Q, K, V, scores, weights, output; per head).
- [x] **Build:** scaled dot-product attention with a causal mask, with shape asserts in a test file.
- [x] **Build:** multi-head attention, with shape asserts in the test file. (moved from Day 5)
- [-] **Rust:** rustlings 81–85. (moved to Day 8)

## Done when
- [x] the causal-mask test passes: no weight above the diagonal, and each row sums to 1.
- [x] your multi-head attention matches torch.nn.functional.scaled_dot_product_attention within 1e-5.

## Log
- **Done:** Shape check before code. Scaled dot-product attention with a causal mask and multi-head attention, both with shape asserts. The causal-mask test passes. Multi-head output matches F.scaled_dot_product_attention within 1e-5.
- **Blocked:** Nothing. Rustlings 81–85 is still open.
- **Tomorrow's first task:** Day 5: watch the SLM-from-scratch video (Vizuara).

## Notes

Note 2026-12-07: Replan. Day 4 and Day 5 Builds are merged here. The Learn for both days is covered by Vizuara, The Attention Family lectures 1–11 (see `articles/2026-12-07-vizuara-attention-family.md`). Lectures 7–8 give the PyTorch code shape. Write it yourself; do not copy it.

Note 2026-10-26: The learner read the article on 23 Oct. The review on 26 Oct gave a fragile result: the first answer repeated the vocab-size mistake, then the learner corrected it to seq_len × seq_len and described the -inf upper-triangle mask. The Learn item is ticked. The concept stays on the review ladder.

Note 2026-11-25: The learner finished Raschka ch. 3 (read). The learner still needs a visual of the shapes. The first summary had two errors: Wq, Wk and Wv are d_in × d_out, not context_size × d_in, and the attention weights are context_size × context_size. Run `check` on attention shapes after the shape-tracing script.
