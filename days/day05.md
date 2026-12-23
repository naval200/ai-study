---
day: 5
date: 2026-12-09
week: 1
title: GPT (start)
type: core
hours: 0
---

# Day 5 · Wed 9 Dec — GPT (start)

## Plan
- [-] **Learn:** Paper: Attention Is All You Need, section 3 only.
- [x] **Learn:** Raj Dandekar (Vizuara), Build a Small Language Model (SLM) From Scratch — https://www.youtube.com/watch?v=pOFcwcwtv3k (replaces Karpathy, Let's build GPT)
- [x] **Learn:** Raschka ch. 4, Implementing a GPT Model from Scratch. (moved from Day 6)
- [-] **Rust:** Comprehensive Rust Day 2 morning. (moved to Day 11)
- [ ] **Post:** "Q, K, V explained with a library-search analogy."

## Done when
- [ ] you can draw the GPT block from memory (embeddings → N × [LayerNorm, attention, residual, LayerNorm, MLP, residual] → logits) and give the tensor shape at each arrow.

## Log
- **Done:** Learn: the Vizuara SLM-from-scratch video and Raschka ch. 4.
- **Blocked:** Nothing reported. Rust, the Post and the GPT-block drawing are still open.
- **Tomorrow's first task:** Day 6: draw the GPT block with the shape at each arrow. Then start the GPT build.

## Notes

Note 2026-12-07: AIAYN section 3 dropped: Vizuara, The Attention Family lectures 4, 6 and 8 cover it. The multi-head Build moved to Day 4. Raschka ch. 4 moved here from Day 6, so Day 6 has the full time for the GPT build.

Note 2026-12-08: Karpathy, Let's build GPT replaced by the Vizuara SLM-from-scratch video. It covers the whole pipeline (dataset → tokenize → input-target pairs → architecture → pre-training → inference), and has a Colab notebook used as the Day 6 reference.

Note 2026-12-23: Logged from the progress page. The drawing item stays open until a check from memory.
