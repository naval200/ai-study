---
title: Vizuara — The Attention Family, lectures 1–11
type: video
url: https://www.youtube.com/watch?v=QgnOoQsPc0o
author: Vizuara
date_read: 2026-12-07
for_day: 4
---

# Vizuara — The Attention Family, lectures 1–11

## Why I read it

A deviation from the plan in the week of 30 Nov. Lectures 1–9 done in depth by 7 Dec. Lectures 10 (RoPE, ALiBi, long context) and 11 (KV cache) finished on 7–8 Dec. The playlist now has 12 videos; lecture 12 is not watched. They cover the Learn for Days 4, 5, 10 and 13, and part of Day 16. They do not replace any Build.

## Lectures

| # | Topic | Plan day it covers |
|---|---|---|
| 1 | Taxonomy: 7 categories, 8 modules; how to read model cards | – |
| 2 | Seq2seq RNN: one context vector is a bottleneck | – |
| 3 | Bahdanau additive attention: score → softmax → weighted sum | 4 |
| 4 | Luong dot product; scaled dot product, q·k/√d; softmax saturation | 4, 5 |
| 5 | Simplified self-attention (q = k = v = x) | 4 |
| 6 | Trainable Wq, Wk, Wv; variance scaling by √d; PyTorch | 4, 5 |
| 7 | Causal mask (triu, masked_fill −inf); attention dropout, 1/(1−p) | 4 |
| 8 | Multi-head attention: reshape, .transpose(1, 2), shapes end to end | 5 |
| 9 | Positions: learned, sinusoidal, Shaw relative, T5 bias | 6 |
| 10 | RoPE, ALiBi; PI, NTK-aware, YaRN | 10 |
| 11 | KV cache: prefill vs decode, Llama 2 7B cache size, bandwidth, fragmentation | 10, 13, 16 |

## Key ideas (my words)
- (fill in after the Day 4 check)

## Q&A (answered after reading)
The Day 4 shape check and the Day 10 KV-cache check take the place of Q&A here.

## Open questions
- ALiBi, PI, NTK and YaRN: parked until a plan item needs long context.
