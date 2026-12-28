---
day: 17
date: 2027-01-10
week: 2
title: Agent · Errors, retries and traces
type: core
hours: 0
---

# Day 17 · Sun 10 Jan — Agent: Errors, retries and traces

## Plan
- [ ] **Learn:** ReAct paper: abstract, figure 1, section 2.
- [ ] **Build:** return tool errors to the model; add retries with backoff and a timeout for each tool. Reference: Claude docs, Handle tool calls, the `is_error` part (https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls).
- [ ] **Build:** one trace per run: each step, its input, output, tokens, cost and latency, with gen_ai.* names.
- [ ] **Rust:** Comprehensive Rust Day 4 afternoon (Fundamentals done).

## Done when
- [ ] a forced tool failure shows in the trace, and the run recovers or stops cleanly.

## Log
- **Done:**
- **Blocked:**
- **Tomorrow's first task:**

## Notes

Replan 2026-12-25 (two tracks): was Day 12.
