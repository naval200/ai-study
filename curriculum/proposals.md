# Plan change proposals

Things that might deserve a place in the plan. Decided at the next weekly review or checkpoint, never mid-block.
`status`: waiting · applied · parked · rejected.

| Date | Proposal | Serves goal? | Would replace | Decide at | Status |
|---|---|---|---|---|---|
| 2026-10-06 | Week 2: measure Forksome. Run one enrichment pass on 20 recipes through llm.py; report cost per recipe, repair rate, and mini-vs-4o escalation rate in the Day 19 cost notebook | Yes: turns shipped work into a measured portfolio item | Day 19 stretch (speculative decoding) | Day 7 review | parked — learner may not return to Forksome; no plan item depends on it |
| 2026-10-06 | Days 48–61: add OpenTelemetry tracing to the agent runtime from day one (not only a trace log) | Yes: observability is the Forksome gap | Days 118–124 shrink to the CI regression suite + one dashboard | Day 47 checkpoint | waiting |
| 2026-10-06 | Days 48–61: skim Building Effective Agents for the agent part only; Forksome already covers the workflow patterns (chain, route, evaluator-optimizer) | Yes | ~2h of Learn goes to the ReAct paper and tool-error handling | Day 47 checkpoint | waiting |
| 2026-10-06 | Days 76–89: treat resume state and dedup as refresher; spend the time on the Postgres event log and idempotency keys | Yes | ~1 day of refresher | Day 77 checkpoint | waiting |
| 2026-10-06 | Day 45: list Forksome on /projects as prior work (5th entry), as-is from the existing write-up; no new work on Forksome | Optional: real shipped product | none | Day 44 review | waiting |
| 2026-12-23 | RLHF Book course (https://rlhfbook.com/course), selected lectures: 0–2, 5, 6, 11 on Days 16–20 and 22, with one Build: SFT, then DPO, on a small model, plus a small tool-call loop. Lecture 12 (evals) on Day 37. Skip the other lectures | Yes: post-training skill and a link to agents. The course page lists no exercises, so the Build is ours | Rented-GPU benchmarks, cost notebook and router (Days 16–20, 22). Also edit the Day 32 router step, blog post #2 and the exit-test items on break-even. Days 69–75 fine-tuning then goes to agent work | When the learner approves; earliest start Day 16, after the GPT and KV-cache Builds | waiting |
