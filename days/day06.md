---
day: 6
date: 2026-12-23
week: 1
title: Build the GPT
type: core
hours: 0
---

# Day 6 · Wed 23 Dec — Build the GPT

## Plan
- [x] **Build:** a full GPT (embeddings, blocks, LayerNorm, residuals).
- [x] **Check:** compare your GPT with the Colab notebook from the Day 5 SLM video (link in its YouTube description). Write yours first, then diff.
- [x] **Build:** train it on Tiny Shakespeare on MPS. Hold out 10% and print the validation loss.
- [ ] **Rust:** rustlings 86–90.
- [x] **Post:** "I trained a GPT on my MacBook. Here's what it wrote."

## Done when
- [x] validation loss below about 2.0 and the samples look like play dialogue.

## Log
- **Done:** A full GPT (10.7M parameters, character level) in `projects/w1-gpt/gpt/simple-gpt.ipynb`, compared with the Colab notebook. Training on Tiny Shakespeare on MPS, with 10% held out.
- **Blocked:** Rustlings 86–90 is still open.
- **Tomorrow's first task:** Day 8: read the Claude tool use overview. Then start `llm.py`.

## Notes

Note 2026-12-07: Raschka ch. 4 moved to Day 5. Use the Learn block for the GPT build.

Note 2026-12-23: Agents-first replan. The GPT build has a fixed limit: it ends on Day 7, with the best loss that you have.

Note 2026-12-25: The coach measured the saved checkpoints on the full held-out 10%. Validation loss: 4.19 at step 0, then 2.29 in the checkpoint from 00:55 (about step 250 of 5,000). The next checkpoints gave 2.005, then 1.862 at 00:59 (training loss 1.714). The sample has character names and dialogue lines, but many words are not real. The run was still in progress.
