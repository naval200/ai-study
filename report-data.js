window.STUDY_REPORT = {
 "generated": "2027-01-01",
 "posts": 0,
 "concepts": [
  {
   "slug": "backprop-gradient-accumulation",
   "title": "Backprop and gradient accumulation",
   "level": "explain",
   "target": "explain",
   "last": "solid",
   "lastChecked": "2026-10-07",
   "next": "2026-10-10",
   "misses": [
    {
     "note": "Says `+=` is for many training samples. Real reason: fan-out sums path gradients. Fixed on 2026-10-07.",
     "count": 1,
     "last": "2026-10-05"
    }
   ],
   "group": "reliable",
   "overdue": true
  },
  {
   "slug": "cross-entropy-nll",
   "title": "Cross-entropy and negative log likelihood",
   "level": "aware",
   "target": "explain",
   "last": "fragile",
   "lastChecked": "2026-10-07",
   "next": "2026-10-08",
   "misses": [
    {
     "note": "Sure of a negative loss value. Loss from -log(p) is positive.",
     "count": 1,
     "last": "2026-10-07"
    }
   ],
   "group": "fragile",
   "overdue": true
  },
  {
   "slug": "eval-repair-loop",
   "title": "Eval → repair loops and rules-first gates",
   "level": "aware",
   "target": "explain",
   "last": "",
   "lastChecked": "",
   "next": "2026-10-11",
   "misses": [],
   "group": "untested",
   "overdue": true
  },
  {
   "slug": "fuzzy-entity-resolution",
   "title": "Layered entity resolution (alias → fuzzy → LLM)",
   "level": "aware",
   "target": "explain",
   "last": "",
   "lastChecked": "",
   "next": "2026-10-18",
   "misses": [],
   "group": "untested",
   "overdue": true
  },
  {
   "slug": "kv-cache-memory-math",
   "title": "KV cache: prefill, decode and memory math",
   "level": "aware",
   "target": "apply",
   "last": "",
   "lastChecked": "",
   "next": "2026-12-13",
   "misses": [],
   "group": "untested",
   "overdue": true
  },
  {
   "slug": "llm-cascade-routing",
   "title": "Model cascades and routing",
   "level": "aware",
   "target": "explain",
   "last": "",
   "lastChecked": "",
   "next": "2026-10-11",
   "misses": [],
   "group": "untested",
   "overdue": true
  },
  {
   "slug": "multi-head-attention-shapes",
   "title": "Multi-head attention tensor shapes",
   "level": "aware",
   "target": "apply",
   "last": "",
   "lastChecked": "",
   "next": "2026-12-07",
   "misses": [],
   "group": "untested",
   "overdue": true
  },
  {
   "slug": "rope-positional-encoding",
   "title": "RoPE and positional encodings",
   "level": "aware",
   "target": "explain",
   "last": "",
   "lastChecked": "",
   "next": "2026-12-13",
   "misses": [],
   "group": "untested",
   "overdue": true
  },
  {
   "slug": "scaled-dot-product-scaling",
   "title": "Scaled dot product: why divide by √d",
   "level": "aware",
   "target": "explain",
   "last": "",
   "lastChecked": "",
   "next": "2026-12-07",
   "misses": [],
   "group": "untested",
   "overdue": true
  },
  {
   "slug": "self-attention-and-causal-mask",
   "title": "self attention and causal mask",
   "level": "explain",
   "target": "explain",
   "last": "fragile",
   "lastChecked": "2026-10-26",
   "next": "2026-10-27",
   "misses": [
    {
     "note": "Said the attention score matrix is vocab-sized and not tied to input length. Real shape: seq_len × seq_len per head. Vocab size is the output logits. Mask idea (no peeking at future tokens in training) was right.",
     "count": 2,
     "last": "2026-10-26"
    }
   ],
   "group": "fragile",
   "overdue": true
  },
  {
   "slug": "structured-outputs",
   "title": "Structured outputs and tool schemas",
   "level": "aware",
   "target": "explain",
   "last": "",
   "lastChecked": "",
   "next": "2026-10-12",
   "misses": [],
   "group": "untested",
   "overdue": true
  }
 ],
 "weeks": [
  {
   "week": 1,
   "title": "LLM fundamentals and the agent loop",
   "goal": "By Day 14 you have a GPT you wrote yourself, pretrained GPT-2 weights in your own code, a fine-tuned classifier, one LLM client with logs, and a tool registry.",
   "start": "2026-10-05",
   "end": "2027-01-14",
   "dayFrom": 1,
   "dayTo": 14,
   "state": "current",
   "days": 14,
   "daysDone": 4,
   "daysLogged": 10,
   "items": 71,
   "itemsDone": 30,
   "hours": null,
   "posts": 1,
   "commits": 59,
   "review": null
  },
  {
   "week": 2,
   "title": "Agent loop, and the end of the Raschka book",
   "goal": "By Day 18 you finish the Raschka book, with a model that you fine-tuned to follow instructions. By Day 21 you have a tool-calling agent without a framework: schema validation, retries, a step budget, stop rules, traces and a small MCP server. From Day 19 the agent track runs every day.",
   "start": "2027-01-15",
   "end": "2027-01-21",
   "dayFrom": 15,
   "dayTo": 21,
   "state": "upcoming",
   "days": 7,
   "daysDone": 0,
   "daysLogged": 1,
   "items": 32,
   "itemsDone": 1,
   "hours": null,
   "posts": null,
   "commits": null,
   "review": null
  },
  {
   "week": 3,
   "title": "Search as an agent tool",
   "goal": "By Day 28 your agent answers finance questions with a measured hybrid search tool over FiQA (57,638 finance forum posts, 648 test queries), cites its sources and leaves a trace for each run. Everything runs on the M1; Qdrant runs in Docker.",
   "start": "2027-01-22",
   "end": "2027-01-28",
   "dayFrom": 22,
   "dayTo": 28,
   "state": "upcoming",
   "days": 7,
   "daysDone": 0,
   "daysLogged": 0,
   "items": 32,
   "itemsDone": 0,
   "hours": null,
   "posts": null,
   "commits": null,
   "review": null
  },
  {
   "week": 4,
   "title": "Agent evals and first applications",
   "goal": "By Day 35 you can say, with your own numbers, how often your agent succeeds, how reliable it is over repeated runs, and what breaks it. Your profile shows these numbers, and the first applications are sent.",
   "start": "2027-01-29",
   "end": "2027-02-04",
   "dayFrom": 29,
   "dayTo": 35,
   "state": "upcoming",
   "days": 7,
   "daysDone": 0,
   "daysLogged": 0,
   "items": 29,
   "itemsDone": 0,
   "hours": null,
   "posts": null,
   "commits": null,
   "review": null
  },
  {
   "week": 5,
   "title": "Ship, then depth",
   "goal": "By Day 38 the agent is live with an eval page (Portfolio #1). Then the KV cache, tokenizers and local inference fill the last model topics. Applications continue.",
   "start": "2027-02-05",
   "end": "2027-02-16",
   "dayFrom": 36,
   "dayTo": 47,
   "state": "upcoming",
   "days": 12,
   "daysDone": 0,
   "daysLogged": 0,
   "items": 46,
   "itemsDone": 0,
   "hours": null,
   "posts": null,
   "commits": null,
   "review": null
  }
 ]
};
