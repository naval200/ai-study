---
curriculum: AI Study Plan — Days 1–47
plan: curriculum/plan.md
start: 2026-12-18
end: 2027-02-16
days: 47
timezone: Asia/Kolkata
hours_target_per_week: 30-35
scope_cut_after_missed: 2
exit_test: curriculum/exit-test.md
exit_test_pass: 7
default_depth: explain
post_formats: linkedin, x, instagram-carousel, youtube-community
checkpoints: 47, 77, 107
goal_cooldown_days: 7
max_swaps_per_week: 2
progress_js: progress.js
report_page: true
sync: auto           # auto | ask | off — save and publish after each log
sync_include: projects, report.html, report-data.js, scripts, package.json
remote: origin
pages_url: https://naval200.github.io/ai-study/
---

# AI Study Plan

## Goal

Get hired as a remote LLM / AI engineer by building measured, public portfolio projects. Agents come first: a tool-calling agent with evals is live by Day 38, and applications start on Day 34. (Private constraints: `private.md`, not committed.)

## Learner profile

- Senior product engineer. Strong in Next.js / TypeScript, learning Python ML tooling and Rust.
- Shipped applied LLM work before this plan (Forksome, April 2026): a multi-pass enrichment pipeline (gpt-4o-mini first, gpt-4o on reject), structured outputs, eval → repair passes, rules-first quality gate, RapidFuzz + batched background LLM for ingredient names, stock-first images with AI fallback, Apify crawl with dedup and resume state. FastAPI + MongoDB.
- Gap from that project: no telemetry, logs or traces, and no measured numbers (cost per recipe, pass rates, golden sets). It was a plain Python workflow, not a tool-calling agent.
- Hardware: M1 MacBook, 16 GB RAM → 7–8B models at 4-bit run locally.
- Depth I want by default: **explain** (I can explain it without notes). Concepts on the exit test need **apply**.

## Daily run-sheet (IST)

| Time | Block | What happens |
|---|---|---|
| 07:00–08:30 | Learn (1.5h) | Reading or video, notes in my own words |
| 08:45–10:45 | Build (2h) | Code toward the week's deliverable; commit before stopping |
| 10:45–11:15 | Post + Log (0.5h) | One post (any format — `/study-coach share`); fill the day's Log section |
| 18:00–19:30 | Rust (1.5h) | The day's Rust line. From Day 34: applications and interview practice |
| 21:00–22:00 | Optional | Watch list only. Never replaces a block above |

Since the 2026-10-07 replan, each day holds about 2/3 of the old load. If you finish early, go deeper on the day's topic; do not start the next day.

Sundays are light: one 3-hour block for the write-up and scorecard, plus Rust catch-up only if behind. No new material.

## Pause (from 2026-12-28)

The plan is on hold until the learner catches up. Day 10 holds the calendar, so no new day starts. Catch up in this order: Day 8, Day 9, Day 10, then the older open items. Day 11 starts on 2027-01-11 (moved one time, from 2027-01-04). This date is provisional: move it if the catch-up needs more or less time. This pause is an exception to rule 1.

## Rules

1. Never shift the calendar. A missed day's Build moves to Sunday; its Learn is dropped unless the Build needs it.
2. Time boxes are hard. When a block's time is up, commit and move on; leftovers go to Sunday.
3. Items marked stretch are the first to drop when behind.
4. New books, courses or videos go to `ideas/parking-lot.md` or the optional evening slot, never into a block.
5. Each task must feed this week's deliverable. Two missed days in a row triggers a scope cut, not extra hours.
6. Day 47 is judged against the exit test, not hours logged.
