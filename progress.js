window.STUDY_PROGRESS = {
 "generated": "2027-01-01",
 "timezone": "Asia/Kolkata",
 "curriculum": "AI Study Plan — Days 1–47",
 "start": "2026-12-18",
 "end": "2027-02-16",
 "dayNum": 15,
 "totalDays": 47,
 "pace": "🟠 Mixed — 15 item(s) owed from past days, 2 done ahead",
 "paceKind": "mixed",
 "streak": 10,
 "missedRun": 0,
 "extensions": {
  "times": 3,
  "days": 15,
  "list": [
   {
    "day": 4,
    "by": 1
   },
   {
    "day": 10,
    "by": 14
   }
  ]
 },
 "overall": {
  "done": 43,
  "total": 217
 },
 "exit": {
  "done": 0,
  "total": 9,
  "pass": 7,
  "items": [
   {
    "text": "The finance agent is live at a public URL, with a trace view and an eval page",
    "state": "todo"
   },
   {
    "text": "Four public repos: w1-gpt, w2-agent, w3-retrieval, w4-agent-evals",
    "state": "todo"
   },
   {
    "text": "Four blog posts published, plus one demo video",
    "state": "todo"
   },
   {
    "text": "At least 15 posts published (any format: LinkedIn, X, carousel, YouTube; logged in `posts/published.md`)",
    "state": "todo"
   },
   {
    "text": "Write a tool-calling agent loop from memory: schema validation, tool errors, step budget, stop rules",
    "state": "todo"
   },
   {
    "text": "State your agent's pass rate and pass^k on the 40 tasks, its largest failure group, and the effect of one fix",
    "state": "todo"
   },
   {
    "text": "State your nDCG@10 for BM25, dense and hybrid, and what each cost in latency",
    "state": "todo"
   },
   {
    "text": "Explain from memory why decode speed is limited by memory bandwidth, and estimate tokens/sec for a 7B model on the M1",
    "state": "todo"
   },
   {
    "text": "Portfolio site live; LinkedIn, GitHub and CV updated; gap list written; at least 15 targeted applications sent",
    "state": "todo"
   }
  ]
 },
 "posts": 0,
 "reviewsDue": [
  {
   "title": "Cross-entropy and negative log likelihood",
   "next": "2026-10-08",
   "outcome": "fragile"
  },
  {
   "title": "Backprop and gradient accumulation",
   "next": "2026-10-10",
   "outcome": "solid"
  },
  {
   "title": "Eval → repair loops and rules-first gates",
   "next": "2026-10-11",
   "outcome": ""
  },
  {
   "title": "Model cascades and routing",
   "next": "2026-10-11",
   "outcome": ""
  },
  {
   "title": "Structured outputs and tool schemas",
   "next": "2026-10-12",
   "outcome": ""
  },
  {
   "title": "Layered entity resolution (alias → fuzzy → LLM)",
   "next": "2026-10-18",
   "outcome": ""
  },
  {
   "title": "self attention and causal mask",
   "next": "2026-10-27",
   "outcome": "fragile"
  },
  {
   "title": "Multi-head attention tensor shapes",
   "next": "2026-12-07",
   "outcome": ""
  },
  {
   "title": "Scaled dot product: why divide by √d",
   "next": "2026-12-07",
   "outcome": ""
  },
  {
   "title": "KV cache: prefill, decode and memory math",
   "next": "2026-12-13",
   "outcome": ""
  },
  {
   "title": "RoPE and positional encodings",
   "next": "2026-12-13",
   "outcome": ""
  }
 ],
 "weeks": {
  "1": {
   "title": "LLM fundamentals and the agent loop",
   "goal": "By Day 14 you have a GPT you wrote yourself, pretrained GPT-2 weights in your own code, a fine-tuned classifier, one LLM client with logs, and a tool registry."
  },
  "2": {
   "title": "Agent loop, and the end of the Raschka book",
   "goal": "By Day 18 you finish the Raschka book, with a model that you fine-tuned to follow instructions. By Day 21 you have a tool-calling agent without a framework: schema validation, retries, a step budget, stop rules, traces and a small MCP server. From Day 19 the agent track runs every day."
  },
  "3": {
   "title": "Search as an agent tool",
   "goal": "By Day 28 your agent answers finance questions with a measured hybrid search tool over FiQA (57,638 finance forum posts, 648 test queries), cites its sources and leaves a trace for each run. Everything runs on the M1; Qdrant runs in Docker."
  },
  "4": {
   "title": "Agent evals and first applications",
   "goal": "By Day 35 you can say, with your own numbers, how often your agent succeeds, how reliable it is over repeated runs, and what breaks it. Your profile shows these numbers, and the first applications are sent."
  },
  "5": {
   "title": "Ship, then depth",
   "goal": "By Day 38 the agent is live with an eval page (Portfolio #1). Then the KV cache, tokenizers and local inference fill the last model topics. Applications continue."
  }
 },
 "weekStats": {
  "1": {
   "posts": 1,
   "commits": 59
  },
  "2": {
   "posts": 0,
   "commits": "–"
  },
  "3": {
   "posts": 0,
   "commits": "–"
  },
  "4": {
   "posts": 0,
   "commits": "–"
  },
  "5": {
   "posts": 0,
   "commits": "–"
  }
 },
 "tracks": [
  {
   "file": "courses/comprehensive-rust.md",
   "title": "Comprehensive Rust (Google)",
   "done": 1,
   "total": 11,
   "unit": "parts"
  },
  {
   "file": "courses/karpathy-zero-to-hero.md",
   "title": "Karpathy — Neural Networks: Zero to Hero",
   "done": 2,
   "total": 4,
   "unit": "parts"
  },
  {
   "file": "courses/rlhf-book-course.md",
   "title": "RLHF Book course (Nathan Lambert), selected lectures",
   "done": 0,
   "total": 2,
   "unit": "parts"
  },
  {
   "file": "courses/rustlings.md",
   "title": "rustlings",
   "done": 80,
   "total": 94,
   "unit": "exercises"
  },
  {
   "file": "books/build-a-reasoning-model.md",
   "title": "Build a Reasoning Model (From Scratch) (Raschka)",
   "done": 0,
   "total": 4,
   "unit": "chapters"
  },
  {
   "file": "books/build-an-llm-from-scratch.md",
   "title": "Build a Large Language Model (From Scratch) (Raschka)",
   "done": 5,
   "total": 6,
   "unit": "chapters"
  },
  {
   "file": "books/intro-to-information-retrieval.md",
   "title": "Introduction to Information Retrieval (Manning, Raghavan & Schütze)",
   "done": 0,
   "total": 2,
   "unit": "chapters"
  },
  {
   "file": "books/llm-engineers-handbook.md",
   "title": "LLM Engineer's Handbook (Iusztin & Labonne)",
   "done": 4,
   "total": 10,
   "unit": "chapters"
  }
 ],
 "days": [
  {
   "day": 0,
   "date": "2026-10-04",
   "until": "2026-10-04",
   "extended": 0,
   "weekday": "Sun",
   "week": 0,
   "title": "Setup (weekend before Day 1, ~3 hrs)",
   "type": "setup",
   "hours": 0,
   "status": "partial",
   "file": "days/day00.md",
   "log": {
    "done": "uv env (Python 3.11.9, torch 2.14.1) with MPS True; Ollama 0.35.1 + qwen2.5:3b answers; Docker 20.10 running; RAM is 16 GB.",
    "blocked": "repo not pushed to GitHub yet; accounts and spend caps still to do (by hand).",
    "next": "open Karpathy's micrograd video and create projects/w1-gpt/micrograd/."
   },
   "items": [
    {
     "text": "**Repo:** GitHub monorepo ai-study/ with w1-gpt/, w2-inference/, w3-retrieval/, w4-ask-fiqa/, rust/ (here: `projects/`).",
     "label": "Repo",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Python:** Python 3.11+ via uv, then PyTorch with MPS. Check `torch.backends.mps.is_available()`.",
     "label": "Python",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Tools:** Ollama and Docker Desktop (for Qdrant in Week 3).",
     "label": "Tools",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Accounts:** GPU cloud (RunPod or Modal), OpenAI or Anthropic API, Hugging Face — all with spend caps.",
     "label": "Accounts",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Budget:** ~$15–25 of rented GPU time (Days 16–18) plus a few dollars of API calls.",
     "label": "Budget",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**RAM check:** find out the M1's RAM and write it into STUDY.md.",
     "label": "RAM check",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "`torch.backends.mps.is_available()` is True and `ollama run` answers a prompt.",
     "label": "Done when",
     "section": "Done when",
     "state": "done",
     "optional": false
    }
   ]
  },
  {
   "day": 1,
   "date": "2026-10-05",
   "until": "2026-10-05",
   "extended": 0,
   "weekday": "Mon",
   "week": 1,
   "title": "Backprop from scratch",
   "type": "core",
   "hours": 0,
   "status": "done",
   "file": "days/day01.md",
   "log": {
    "done": "Learn — micrograd video; worked through it on paper. Build — Value class with autograd and a tiny MLP on a toy dataset. Rust — rustlings 71–75; Comprehensive Rust Day 1 morning.",
    "blocked": "nothing.",
    "next": "run the Day 2 plan. Start with the first item in days/day02.md."
   },
   "items": [
    {
     "text": "**Learn:** Karpathy, building micrograd (2h25m). Code along; don't just watch.",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** w1-gpt/micrograd/ — a Value class with autograd, then a tiny MLP trained on a toy dataset.",
     "label": "Build",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Rust:** rustlings 71–75; Comprehensive Rust Day 1 morning.",
     "label": "Rust",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Post:** \"Backprop in 60 seconds: the chain rule, with code.\"",
     "label": "Post",
     "section": "Plan",
     "state": "dropped",
     "optional": false
    },
    {
     "text": "loss goes down and you can explain backward() without notes.",
     "label": "Done when",
     "section": "Done when",
     "state": "done",
     "optional": false
    }
   ]
  },
  {
   "day": 2,
   "date": "2026-10-06",
   "until": "2026-10-06",
   "extended": 0,
   "weekday": "Tue",
   "week": 1,
   "title": "What a language model predicts",
   "type": "core",
   "hours": 0,
   "status": "partial",
   "file": "days/day02.md",
   "log": {
    "done": "Learn — makemore part 1. Build — bigram character model.",
    "blocked": "Raschka ch. 2 and its Build part (sliding-window dataset, embedding layer) not done yet. Rust (rustlings 76–80, Comprehensive Rust Day 1 afternoon) and Post not done yet.",
    "next": "Day 3 — Raschka ch. 2, then the sliding-window dataset."
   },
   "items": [
    {
     "text": "**Learn:** Karpathy, makemore part 1 (1h57m).",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Learn:** Raschka ch. 2, Working with Text Data.",
     "label": "Learn",
     "section": "Plan",
     "state": "dropped",
     "optional": false
    },
    {
     "text": "**Build:** a bigram character model.",
     "label": "Build",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** the sliding-window dataset and embedding layer from ch. 2.",
     "label": "Build",
     "section": "Plan",
     "state": "dropped",
     "optional": false
    },
    {
     "text": "**Rust:** rustlings 76–80; Comprehensive Rust Day 1 afternoon.",
     "label": "Rust",
     "section": "Plan",
     "state": "dropped",
     "optional": false
    },
    {
     "text": "**Post:** \"An LLM is a next-token probability table. Here's the smallest one.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "your bigram model samples name-like strings, and you can explain why cross-entropy is the loss.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 3,
   "date": "2026-10-21",
   "until": "2026-10-21",
   "extended": 0,
   "weekday": "Wed",
   "week": 1,
   "title": "Finish Day 2: text data and embeddings",
   "type": "core",
   "hours": 0,
   "status": "done",
   "file": "days/day03.md",
   "log": {
    "done": "Learn — Raschka ch. 2. Build — sliding-window dataset, DataLoader and token plus position embedding, in `projects/w1-gpt/text-data/ch02_text_data.ipynb`. The notebook tests pass (sliding window, dataloader, embedding). Rust — rustlings 76–80 (80/94).",
    "blocked": "Comprehensive Rust Day 1 afternoon is open.",
    "next": "Run the self-attention review. Then start Day 4 Build: scaled dot-product attention with a causal mask. Print `scores.shape`."
   },
   "items": [
    {
     "text": "**Learn:** Raschka ch. 2, Working with Text Data.",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** the sliding-window dataset and embedding layer from ch. 2.",
     "label": "Build",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Rust:** rustlings 76–80.",
     "label": "Rust",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Day 1 afternoon. (moved to Day 10)",
     "label": "Rust",
     "section": "Plan",
     "state": "dropped",
     "optional": false
    },
    {
     "text": "the sliding-window loader yields (input, target) pairs shifted by one token.",
     "label": "Done when",
     "section": "Done when",
     "state": "done",
     "optional": false
    }
   ]
  },
  {
   "day": 4,
   "date": "2026-12-07",
   "until": "2026-12-08",
   "extended": 1,
   "weekday": "Mon",
   "week": 1,
   "title": "Attention build (Days 4 and 5 merged)",
   "type": "core",
   "hours": 0,
   "status": "done",
   "file": "days/day04.md",
   "log": {
    "done": "Shape check before code. Scaled dot-product attention with a causal mask and multi-head attention, both with shape asserts. The causal-mask test passes. Multi-head output matches F.scaled_dot_product_attention within 1e-5.",
    "blocked": "Nothing. Rustlings 81–85 is still open.",
    "next": "Day 5: watch the SLM-from-scratch video (Vizuara)."
   },
   "items": [
    {
     "text": "**Learn:** Jay Alammar, The Illustrated Transformer.",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Learn:** Raschka ch. 3, Coding Attention Mechanisms.",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Check:** attention shapes, 5 minutes, before any code (Q, K, V, scores, weights, output; per head).",
     "label": "Check",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** scaled dot-product attention with a causal mask, with shape asserts in a test file.",
     "label": "Build",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** multi-head attention, with shape asserts in the test file. (moved from Day 5)",
     "label": "Build",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Rust:** rustlings 81–85. (moved to Day 8)",
     "label": "Rust",
     "section": "Plan",
     "state": "dropped",
     "optional": false
    },
    {
     "text": "the causal-mask test passes: no weight above the diagonal, and each row sums to 1.",
     "label": "Done when",
     "section": "Done when",
     "state": "done",
     "optional": false
    },
    {
     "text": "your multi-head attention matches torch.nn.functional.scaled_dot_product_attention within 1e-5.",
     "label": "Done when",
     "section": "Done when",
     "state": "done",
     "optional": false
    }
   ]
  },
  {
   "day": 5,
   "date": "2026-12-09",
   "until": "2026-12-09",
   "extended": 0,
   "weekday": "Wed",
   "week": 1,
   "title": "GPT (start)",
   "type": "core",
   "hours": 0,
   "status": "partial",
   "file": "days/day05.md",
   "log": {
    "done": "Learn: the Vizuara SLM-from-scratch video and Raschka ch. 4.",
    "blocked": "Nothing reported. Rust, the Post and the GPT-block drawing are still open.",
    "next": "Day 6: draw the GPT block with the shape at each arrow. Then start the GPT build."
   },
   "items": [
    {
     "text": "**Learn:** Paper: Attention Is All You Need, section 3 only.",
     "label": "Learn",
     "section": "Plan",
     "state": "dropped",
     "optional": false
    },
    {
     "text": "**Learn:** Raj Dandekar (Vizuara), Build a Small Language Model (SLM) From Scratch — https://www.youtube.com/watch?v=pOFcwcwtv3k (replaces Karpathy, Let's build GPT)",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Learn:** Raschka ch. 4, Implementing a GPT Model from Scratch. (moved from Day 6)",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Day 2 morning. (moved to Day 11)",
     "label": "Rust",
     "section": "Plan",
     "state": "dropped",
     "optional": false
    },
    {
     "text": "**Post:** \"Q, K, V explained with a library-search analogy.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "you can draw the GPT block from memory (embeddings → N × [LayerNorm, attention, residual, LayerNorm, MLP, residual] → logits) and give the tensor shape at each arrow.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 6,
   "date": "2026-12-23",
   "until": "2026-12-23",
   "extended": 0,
   "weekday": "Wed",
   "week": 1,
   "title": "Build the GPT",
   "type": "core",
   "hours": 0,
   "status": "partial",
   "file": "days/day06.md",
   "log": {
    "done": "A full GPT (10.7M parameters, character level) in `projects/w1-gpt/gpt/simple-gpt.ipynb`, compared with the Colab notebook. Training on Tiny Shakespeare on MPS, with 10% held out.",
    "blocked": "Rustlings 86–90 is still open.",
    "next": "Day 8: read the Claude tool use overview. Then start `llm.py`."
   },
   "items": [
    {
     "text": "**Build:** a full GPT (embeddings, blocks, LayerNorm, residuals).",
     "label": "Build",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Check:** compare your GPT with the Colab notebook from the Day 5 SLM video (link in its YouTube description). Write yours first, then diff.",
     "label": "Check",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** train it on Tiny Shakespeare on MPS. Hold out 10% and print the validation loss.",
     "label": "Build",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Rust:** rustlings 86–90.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"I trained a GPT on my MacBook. Here's what it wrote.\"",
     "label": "Post",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "validation loss below about 2.0 and the samples look like play dialogue.",
     "label": "Done when",
     "section": "Done when",
     "state": "done",
     "optional": false
    }
   ]
  },
  {
   "day": 7,
   "date": "2026-12-24",
   "until": "2026-12-24",
   "extended": 0,
   "weekday": "Thu",
   "week": 1,
   "title": "Finish the GPT (light day)",
   "type": "light",
   "hours": 0,
   "status": "done",
   "file": "days/day07.md",
   "log": {
    "done": "GPT training run: 5,000 steps, best validation loss 1.4496. The code, the loss and a sample are committed. Concept reviews. One LLM API account with a spend cap. Catch-up time.",
    "blocked": "Nothing reported.",
    "next": "Day 8: read the Claude tool use overview. Then start `llm.py`."
   },
   "items": [
    {
     "text": "**Build (if behind):** finish the Day 6 training run. Stop at the end of the day, with the best validation loss that you have.",
     "label": "Build (if behind)",
     "section": "Plan",
     "state": "done",
     "optional": true
    },
    {
     "text": "**Accounts:** create one LLM API account with a spend cap (by hand). Use local Ollama until then.",
     "label": "Accounts",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Catch-up (if behind):** the dashboard catch-up queue, Builds first.",
     "label": "Catch-up (if behind)",
     "section": "Plan",
     "state": "done",
     "optional": true
    },
    {
     "text": "**Review (stretch):** the concept reviews that are due.",
     "label": "Review (stretch)",
     "section": "Plan",
     "state": "done",
     "optional": true
    },
    {
     "text": "**Rust (if behind):** catch-up only if behind.",
     "label": "Rust (if behind)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "the GPT code, the loss number and one sample are committed.",
     "label": "Done when",
     "section": "Done when",
     "state": "done",
     "optional": false
    }
   ]
  },
  {
   "day": 8,
   "date": "2026-12-25",
   "until": "2026-12-25",
   "extended": 0,
   "weekday": "Fri",
   "week": 1,
   "title": "Calling models like an engineer (1 of 2)",
   "type": "core",
   "hours": 0,
   "status": "partial",
   "file": "days/day08.md",
   "log": {
    "done": "Learn: Claude tool use overview (read on 2026-12-29). The structured-outputs refresher.",
    "blocked": "Nothing reported. The OpenTelemetry Learn item, the Build and Rust are still open.",
    "next": "Start `w2-agent/llm.py`: one client function with streaming."
   },
   "items": [
    {
     "text": "**Learn:** Claude tool use overview.",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Learn:** OpenTelemetry semantic conventions for generative AI (the gen_ai.* span attributes).",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Learn:** 15-min refresher only: `concepts/structured-outputs.md` (known from Forksome).",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** w2-agent/llm.py — one client function with streaming and Pydantic structured output. Point it at an API model and at local Ollama.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** rustlings 81–85. (moved from Day 4)",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "one function calls both models, and one structured extraction validates against its schema.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 9,
   "date": "2026-12-26",
   "until": "2026-12-26",
   "extended": 0,
   "weekday": "Sat",
   "week": 1,
   "title": "Concept · Finish Raschka ch. 5 (pretraining)",
   "type": "core",
   "hours": 0,
   "status": "partial",
   "file": "days/day09.md",
   "log": {
    "done": "Learn: Raschka ch. 5, finished. A Vizuara lesson on the same topic.",
    "blocked": "Nothing reported. The GPT-2 weights Build and Rust are still open.",
    "next": "Load the pretrained GPT-2 weights into a GPT-2-size version of your model."
   },
   "items": [
    {
     "text": "**Learn:** Raschka, Build a Large Language Model (From Scratch), ch. 5: finish the chapter (loss, training loop, temperature, top-k, pretrained weights).",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** load the pretrained GPT-2 weights into a GPT-2-size version of your model, as ch. 5 does.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** rustlings 91–94 (done).",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Learn (alternative):** a Vizuara lesson on the same topic can replace the chapter reading. Use one of the two, not both. (stretch)",
     "label": "Learn (alternative)",
     "section": "Plan",
     "state": "done",
     "optional": true
    },
    {
     "text": "the model with GPT-2 weights writes a readable paragraph, and you can explain why cross-entropy is its loss.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 10,
   "date": "2026-12-27",
   "until": "2027-01-10",
   "extended": 14,
   "weekday": "Sun",
   "week": 1,
   "title": "Agent · Calling models (2 of 2): logs",
   "type": "core",
   "hours": 0,
   "status": "today",
   "file": "days/day10.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Build:** a JSONL log in llm.py: model, tokens in/out, time to first token (TTFT), tokens/sec and cost. Use the gen_ai.* names for the log fields.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Day 1 afternoon.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"Every LLM call has four numbers: TTFT, tokens/sec, tokens, cost.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "20 calls are logged with gen_ai.* field names.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 11,
   "date": "2027-01-11",
   "until": "2027-01-11",
   "extended": 0,
   "weekday": "Mon",
   "week": 1,
   "title": "Concept · Sampling",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day11.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** Build a Reasoning Model ch. 2, Generating Text with a Pre-trained LLM.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** temperature, top-k and top-p sampling, and a sampling comparison table.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Day 2 morning.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"Temperature, top-k, top-p: same model, three personalities.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Apply:** two targeted applications.",
     "label": "Apply",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Learn (alternative):** a Vizuara lesson on the same topic can replace the chapter reading. Use one of the two, not both. (stretch)",
     "label": "Learn (alternative)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "you have a sampling comparison table for your GPT, and you can say what each setting changes.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 12,
   "date": "2027-01-12",
   "until": "2027-01-12",
   "extended": 0,
   "weekday": "Tue",
   "week": 1,
   "title": "Agent · Tools and the agent loop (1 of 2)",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day12.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** RLHF Book course, Lecture 11, Tool Use, Function Calling and the Road to Agents: parts 1 and 2 only (https://rlhfbook.com/teach/course/lec11-chap13-tools/). Skip part 3, training for tool use.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** a tool registry: name, JSON Schema, function. Validate the arguments before each call. Reference: Claude docs, Define tools (https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools).",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** two tools: a calculator and a market-data API.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Day 2 afternoon.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "a bad argument gives a clear tool error, not a crash.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 13,
   "date": "2027-01-13",
   "until": "2027-01-13",
   "extended": 0,
   "weekday": "Wed",
   "week": 1,
   "title": "Concept · Raschka ch. 6 (fine-tune a classifier)",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day13.md",
   "log": {
    "done": "Learn: Raschka ch. 6, read before the scheduled day (logged on 2027-01-01).",
    "blocked": "Nothing reported. Only the reading is done. The Build and Rust are still open.",
    "next": "Replace the output head and fine-tune on the spam data."
   },
   "items": [
    {
     "text": "**Learn:** Raschka, Build a Large Language Model (From Scratch), ch. 6, Finetuning for Text Classification.",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** replace the output head and fine-tune on the spam data from the chapter. Print the test accuracy.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Day 3 morning.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Learn (alternative):** a Vizuara lesson on the same topic can replace the chapter reading. Use one of the two, not both. (stretch)",
     "label": "Learn (alternative)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "you have a test accuracy, and you can say which layers you trained and why.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 14,
   "date": "2027-01-14",
   "until": "2027-01-14",
   "extended": 0,
   "weekday": "Thu",
   "week": 1,
   "title": "Week 1 write-up (light day)",
   "type": "light",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day14.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Write:** blog post #1, \"I built a GPT from scratch on a MacBook\", with your loss numbers and samples.",
     "label": "Write",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Review:** fill the scorecard; add a README to w1-gpt/.",
     "label": "Review",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Review (stretch):** the concept reviews that are due.",
     "label": "Review (stretch)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Rust (if behind):** catch-up only if behind.",
     "label": "Rust (if behind)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "the post is published.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 15,
   "date": "2027-01-15",
   "until": "2027-01-15",
   "extended": 0,
   "weekday": "Fri",
   "week": 2,
   "title": "Agent · Tools and the agent loop (2 of 2)",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day15.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** Anthropic, Building Effective Agents, the agent part only.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** the agent loop without a framework: call the model, run the tools, append the results, repeat.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** a step budget and stop rules.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Check:** compare your loop with the Claude docs tutorial, Build a tool-using agent (https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent). Do this after your own loop works. (stretch)",
     "label": "Check",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Rust:** Comprehensive Rust Day 3 afternoon.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"An agent is a while loop. Here is mine.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "the agent answers a question that needs both tools, and it stops at the step budget.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 16,
   "date": "2027-01-16",
   "until": "2027-01-16",
   "extended": 0,
   "weekday": "Sat",
   "week": 2,
   "title": "Concept · Raschka ch. 7 (instruction fine-tuning, 1 of 2)",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day16.md",
   "log": {
    "done": "Learn: Raschka ch. 7, first half, read before the scheduled day (logged on 2027-01-01).",
    "blocked": "Nothing reported. Only the reading is done. The Build and Rust are still open.",
    "next": "Build the instruction dataset and its data loader, with a shape check."
   },
   "items": [
    {
     "text": "**Learn:** Raschka, Build a Large Language Model (From Scratch), ch. 7, first half: the instruction data, the prompt format, the batches and the loss mask.",
     "label": "Learn",
     "section": "Plan",
     "state": "done",
     "optional": false
    },
    {
     "text": "**Build:** the instruction dataset and its data loader, with a shape check.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Day 4 morning.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Learn (alternative):** a Vizuara lesson on the same topic can replace the chapter reading. Use one of the two, not both. (stretch)",
     "label": "Learn (alternative)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "you can say which tokens count in the loss, and why the others do not.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 17,
   "date": "2027-01-17",
   "until": "2027-01-17",
   "extended": 0,
   "weekday": "Sun",
   "week": 2,
   "title": "Agent · Errors, retries and traces",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day17.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** ReAct paper: abstract, figure 1, section 2.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** return tool errors to the model; add retries with backoff and a timeout for each tool. Reference: Claude docs, Handle tool calls, the `is_error` part (https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls).",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** one trace per run: each step, its input, output, tokens, cost and latency, with gen_ai.* names.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Day 4 afternoon (Fundamentals done).",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "a forced tool failure shows in the trace, and the run recovers or stops cleanly.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 18,
   "date": "2027-01-18",
   "until": "2027-01-18",
   "extended": 0,
   "weekday": "Mon",
   "week": 2,
   "title": "Concept · Raschka ch. 7 (instruction fine-tuning, 2 of 2)",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day18.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** Raschka, Build a Large Language Model (From Scratch), ch. 7, second half: the fine-tuning run and the evaluation of the answers.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** fine-tune the smallest model that fits your M1. Compare 10 answers before and after.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Concurrency, morning (threads, channels, Send/Sync).",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Learn (stretch):** RLHF Book course, Lecture 2, the instruction fine-tuning part only.",
     "label": "Learn (stretch)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "the book is finished, and one table shows the 10 answers before and after.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 19,
   "date": "2027-01-19",
   "until": "2027-01-19",
   "extended": 0,
   "weekday": "Tue",
   "week": 2,
   "title": "Agent · MCP server",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day19.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** the MCP docs: hosts, clients, servers and tools.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** expose your two tools through a small MCP server. Connect it to one existing MCP host.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** Comprehensive Rust Concurrency, afternoon (async/await).",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"I put my agent tools behind MCP. What changed, and what did not.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "an MCP host lists your tools and calls one.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 20,
   "date": "2027-01-20",
   "until": "2027-01-20",
   "extended": 0,
   "weekday": "Wed",
   "week": 2,
   "title": "Agent · Lexical search on FiQA",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day20.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** Introduction to IR ch. 11, the Okapi BM25 section.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** w3-retrieval/ — load FiQA and run a BM25 baseline with bm25s.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** score the baseline: nDCG@10, Recall@100 and MRR@10 with ranx.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** Tokio tutorial, first three sections.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "baseline numbers are in results.csv.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 21,
   "date": "2027-01-21",
   "until": "2027-01-21",
   "extended": 0,
   "weekday": "Thu",
   "week": 2,
   "title": "Week 2 write-up (light day)",
   "type": "light",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day21.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Write:** blog post #2, \"A tool-calling agent from scratch, with traces\".",
     "label": "Write",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Review:** fill the scorecard; add a README to w2-agent/.",
     "label": "Review",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Review (stretch):** the concept reviews that are due.",
     "label": "Review (stretch)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Rust (if behind):** catch-up only if behind.",
     "label": "Rust (if behind)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "the post is published and the repo is public.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 22,
   "date": "2027-01-22",
   "until": "2027-01-22",
   "extended": 0,
   "weekday": "Fri",
   "week": 3,
   "title": "Agent · Dense retrieval",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day22.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** Sentence Transformers docs on semantic search and bi-encoders.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** embed the corpus on MPS with one small model (BAAI/bge-small-en-v1.5). Note the embedding time per 1,000 docs.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** exact search in NumPy; evaluate.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** a tool-argument validator (serde + JSON Schema), part 1.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"Keyword search vs meaning search: where each one fails.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "dense numbers sit next to BM25 in results.csv, with 10 queries where they disagree.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 23,
   "date": "2027-01-23",
   "until": "2027-01-23",
   "extended": 0,
   "weekday": "Sat",
   "week": 3,
   "title": "Agent · Qdrant",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day23.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** Qdrant Hybrid Queries docs.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** Qdrant in Docker; one collection with a named dense vector and a sparse BM25 vector (via FastEmbed).",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** upsert the full corpus; query each vector type separately.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** the validator, part 2.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "both query types return results that you can compare with Days 20 and 22.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 24,
   "date": "2027-01-24",
   "until": "2027-01-24",
   "extended": 0,
   "weekday": "Sun",
   "week": 3,
   "title": "Agent · Hybrid search",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day24.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** the original Reciprocal Rank Fusion paper (two pages).",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** hybrid search using Qdrant prefetch + RRF. Add p50 latency per method.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** the validator: tests and a small CLI.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"Reciprocal Rank Fusion in one formula.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "a results table with BM25, dense and hybrid-RRF (nDCG@10, Recall@100, p50 ms).",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 25,
   "date": "2027-01-25",
   "until": "2027-01-25",
   "extended": 0,
   "weekday": "Mon",
   "week": 3,
   "title": "Agent · Search as an agent tool",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day25.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Build:** a search tool over the hybrid index. The agent answers with numbered citations. Reference: Claude docs, Search results (https://platform.claude.com/docs/en/build-with-claude/search-results).",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** a \"no good source found\" reply when the evidence is weak.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** publish the validator.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "10 sample questions return cited answers that you trust, with a trace for each one.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 26,
   "date": "2027-01-26",
   "until": "2027-01-26",
   "extended": 0,
   "weekday": "Tue",
   "week": 3,
   "title": "Agent · Read the traces",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day26.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** Hamel Husain, Your AI Product Needs Evals (the error-analysis parts).",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** read 30 traces; tag each failure (wrong tool, bad argument, bad retrieval, wrong answer, no stop) and count them.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** start rust/gateway with axum: a health route.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"I read 30 agent traces by hand. Here is what broke.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "a failure taxonomy with counts.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 27,
   "date": "2027-01-27",
   "until": "2027-01-27",
   "extended": 0,
   "weekday": "Wed",
   "week": 3,
   "title": "Agent · Evals: the task set",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day27.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** RLHF Book course, Lecture 12, The Evolution of Frontier Model Evaluation (https://rlhfbook.com/teach/course/lec12-chap16-evals/).",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** w4-agent-evals/ — 40 tasks with a checkable result. Use the Day 26 failure tags to choose them. Hold out 10.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** gateway: a route that forwards to the Python agent and passes the stream through.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "each task has an input, an expected result and a grader type.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 28,
   "date": "2027-01-28",
   "until": "2027-01-28",
   "extended": 0,
   "weekday": "Thu",
   "week": 3,
   "title": "Week 3 write-up (light day)",
   "type": "light",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day28.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Write:** blog post #3, \"BM25 vs dense vs hybrid as an agent tool: real numbers\".",
     "label": "Write",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Review:** scorecard; README for w3-retrieval/.",
     "label": "Review",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust (if behind):** catch-up only if behind.",
     "label": "Rust (if behind)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "the post is published.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 29,
   "date": "2027-01-29",
   "until": "2027-01-29",
   "extended": 0,
   "weekday": "Fri",
   "week": 4,
   "title": "Agent · Evals: graders",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day29.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** LLM Engineer's Handbook ch. 7, Evaluating LLMs.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** code graders first: final answer, tool choice, arguments, step count.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** an LLM judge only where code cannot grade. Compare it with 20 labels that you make by hand. Reference: Claude docs, Define success criteria and build evaluations (https://platform.claude.com/docs/en/test-and-evaluate/develop-tests).",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** gateway: a token-bucket rate limit.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "you know the judge agreement with your own labels.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 30,
   "date": "2027-01-30",
   "until": "2027-01-30",
   "extended": 0,
   "weekday": "Sat",
   "week": 4,
   "title": "Agent · Repeated runs",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day30.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** τ-bench paper: abstract, and the part on the pass^k metric.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** run each task 5 times. Report pass rate, pass@k, pass^k, cost and latency, with an error range.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** gateway records p50/p95 latency per route at /metrics.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"My agent passed once. Did it pass five times?\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "one table shows the average score and the reliability score side by side.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 31,
   "date": "2027-01-31",
   "until": "2027-01-31",
   "extended": 0,
   "weekday": "Sun",
   "week": 4,
   "title": "Agent · Compare configurations",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day31.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Build:** compare three setups: BM25 or hybrid search, small or large model, with or without retries. Change one thing at a time.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** a make eval command that writes eval_report.json.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "one command runs the eval, and the report names each setup.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 32,
   "date": "2027-02-01",
   "until": "2027-02-01",
   "extended": 0,
   "weekday": "Mon",
   "week": 4,
   "title": "Agent · Failure analysis and one fix",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day32.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Build:** tag all failed runs. Fix the largest failure group. Run the eval again, then run the held-out tasks once.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust:** gateway README.",
     "label": "Rust",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"One fix, measured: before and after.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "a before/after number on the held-out tasks, even if the fix did not help.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 33,
   "date": "2027-02-02",
   "until": "2027-02-02",
   "extended": 0,
   "weekday": "Tue",
   "week": 4,
   "title": "Portfolio and profile",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day33.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Build:** a personal site with /projects and /blog.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** GitHub profile README with pinned repos.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** a LinkedIn headline and a one-page CV that lead with agents, retrieval and evals, with your numbers.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "site live, profiles and CV updated.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 34,
   "date": "2027-02-03",
   "until": "2027-02-03",
   "extended": 0,
   "weekday": "Wed",
   "week": 4,
   "title": "Job posts and first applications",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day34.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Research:** read 10 remote agent / LLM engineer job posts at your level. List the skills that you cannot yet show.",
     "label": "Research",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Apply:** send the first five targeted applications (by hand).",
     "label": "Apply",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Practice:** one agent system-design question, 45 minutes, out loud.",
     "label": "Practice",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "the gap list is written and five applications are sent.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 35,
   "date": "2027-02-04",
   "until": "2027-02-04",
   "extended": 0,
   "weekday": "Thu",
   "week": 4,
   "title": "Week 4 write-up (light day)",
   "type": "light",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day35.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Write:** blog post #4, \"How reliable is my agent? 40 tasks, 5 runs each\".",
     "label": "Write",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Review:** scorecard; README for w4-agent-evals/.",
     "label": "Review",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust (if behind):** catch-up only if behind.",
     "label": "Rust (if behind)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Review:** score the agent items in `exit-test.md` that you can already show.",
     "label": "Review",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "the post is published with the results table.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 36,
   "date": "2027-02-05",
   "until": "2027-02-05",
   "extended": 0,
   "weekday": "Fri",
   "week": 5,
   "title": "Agent · UI",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day36.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Build:** a Next.js page: question box, streamed answer, clickable citations.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** a trace view: steps, tools, cost and latency for each answer.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "the full flow works locally from question to trace.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 37,
   "date": "2027-02-06",
   "until": "2027-02-06",
   "extended": 0,
   "weekday": "Sat",
   "week": 5,
   "title": "Agent · Eval page and guardrails",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day37.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Build:** an /evals page that shows eval_report.json as charts.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** max-token and cost caps, and input limits.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** index into the Qdrant Cloud free tier.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"The page that proves my agent works.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "a run that reaches its cost cap stops with a clear message.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 38,
   "date": "2027-02-07",
   "until": "2027-02-07",
   "extended": 0,
   "weekday": "Sun",
   "week": 5,
   "title": "Agent · Deploy",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day38.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Build:** the backend on Fly.io or Render; the front end on Vercel; spend caps on every API key.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** a README with an architecture diagram, the results table and local setup steps.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust (stretch):** gateway deployed in front of the backend.",
     "label": "Rust (stretch)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Post:** \"My finance agent is live. Try to break it.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "the public URL works from your phone.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 39,
   "date": "2027-02-08",
   "until": "2027-02-08",
   "extended": 0,
   "weekday": "Mon",
   "week": 5,
   "title": "Launch write-up (light day)",
   "type": "light",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day39.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Catch-up (if behind):** the dashboard catch-up queue, Builds first.",
     "label": "Catch-up (if behind)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Write:** launch post, \"A measured finance agent, end to end\", and a 3-minute demo video.",
     "label": "Write",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Rust (if behind):** catch-up only if behind.",
     "label": "Rust (if behind)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Decide:** set the order of Days 40–46 from the job-post gap list.",
     "label": "Decide",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "the write-up and the demo are public.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 40,
   "date": "2027-02-09",
   "until": "2027-02-09",
   "extended": 0,
   "weekday": "Tue",
   "week": 5,
   "title": "Agent · Research question",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day40.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Read:** three recent papers on agent evaluation. For each one, write the claim, the method and one gap.",
     "label": "Read",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Write:** a one-page research note: question, hypothesis, baseline, metric, and the evidence that you have from Days 30–32.",
     "label": "Write",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "a reader can say what result would prove the hypothesis wrong.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 41,
   "date": "2027-02-10",
   "until": "2027-02-10",
   "extended": 0,
   "weekday": "Wed",
   "week": 5,
   "title": "Concept · KV cache and a real modern model",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day41.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** Build a Reasoning Model appendix C (Qwen3 source code), RMSNorm and grouped-query attention parts only. RoPE: find it in the code and match it to Vizuara lecture 10.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** add a KV cache to your GPT and measure tokens/sec with and without it.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** run the book's from-scratch Qwen3 0.6B on MPS and time it the same way.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"The KV cache made my model N× faster. Here's why.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Apply:** two targeted applications.",
     "label": "Apply",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "you have both speedup numbers and can say why decode time grows without the cache.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 42,
   "date": "2027-02-11",
   "until": "2027-02-11",
   "extended": 0,
   "weekday": "Thu",
   "week": 5,
   "title": "Catch-up (light day)",
   "type": "light",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day42.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Catch-up (if behind):** the dashboard catch-up queue, Builds first.",
     "label": "Catch-up (if behind)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Review (stretch):** the concept reviews that are due.",
     "label": "Review (stretch)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Rust (if behind):** catch-up only if behind.",
     "label": "Rust (if behind)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    }
   ]
  },
  {
   "day": 43,
   "date": "2027-02-12",
   "until": "2027-02-12",
   "extended": 0,
   "weekday": "Fri",
   "week": 5,
   "title": "Concept · Tokenizers",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day43.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** Karpathy, Let's build the GPT Tokenizer (2h13m, at 1.5×).",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Learn:** Play with Tiktokenizer.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build (stretch):** BPE train/encode/decode following minbpe.",
     "label": "Build (stretch)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Apply:** two targeted applications.",
     "label": "Apply",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "you can explain why one word can become several tokens.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 44,
   "date": "2027-02-13",
   "until": "2027-02-13",
   "extended": 0,
   "weekday": "Sat",
   "week": 5,
   "title": "Concept · Local inference on the M1",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day44.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Learn:** The quantization section of the llama.cpp README.",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Learn:** kipply, Transformer Inference Arithmetic, memory-bandwidth section only (20-minute skim).",
     "label": "Learn",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** run one 3B instruct model through Ollama at Q4_K_M and Q8_0, and through MLX LM at 4-bit. Record TTFT, tokens/sec and peak RAM.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Build:** point llm.py at Ollama's OpenAI-compatible endpoint.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Post:** \"My M1 runs a 3B model at X tokens/sec. Here's the memory math.\"",
     "label": "Post",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Apply:** two targeted applications.",
     "label": "Apply",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "a table of at least four configs, and your predicted decode speed (memory bandwidth ÷ model size in bytes) lands within 2× of measured.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 45,
   "date": "2027-02-14",
   "until": "2027-02-14",
   "extended": 0,
   "weekday": "Sun",
   "week": 5,
   "title": "Close the gap list",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day45.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Build:** the largest item in the Day 34 gap list.",
     "label": "Build",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Practice:** one agent system-design question and one evals question, out loud.",
     "label": "Practice",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Learn (stretch):** RLHF Book course, Lecture 1 (overview) and Lecture 5 (reasoning models).",
     "label": "Learn (stretch)",
     "section": "Plan",
     "state": "todo",
     "optional": true
    },
    {
     "text": "**Apply:** two targeted applications.",
     "label": "Apply",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "one gap has public evidence.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 46,
   "date": "2027-02-15",
   "until": "2027-02-15",
   "extended": 0,
   "weekday": "Mon",
   "week": 5,
   "title": "Research note or interview prep",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day46.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Write:** turn the Day 40 note into a two-page proposal with your results, or do two mock interviews. Choose the one that is live.",
     "label": "Write",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Apply:** two targeted applications.",
     "label": "Apply",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "the proposal is shareable, or both mock interviews have written feedback.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  },
  {
   "day": 47,
   "date": "2027-02-16",
   "until": "2027-02-16",
   "extended": 0,
   "weekday": "Tue",
   "week": 5,
   "title": "Exit test and next plan",
   "type": "core",
   "hours": 0,
   "status": "upcoming",
   "file": "days/day47.md",
   "log": {
    "done": "",
    "blocked": "",
    "next": ""
   },
   "items": [
    {
     "text": "**Exit test:** run the exit test (`exit-test.md`) and score it honestly.",
     "label": "Exit test",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Review:** the parking lot: keep, drop or schedule each item.",
     "label": "Review",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "**Plan:** draft Days 48–77 from the roadmap.",
     "label": "Plan",
     "section": "Plan",
     "state": "todo",
     "optional": false
    },
    {
     "text": "the score is written and Days 48–77 have a draft.",
     "label": "Done when",
     "section": "Done when",
     "state": "todo",
     "optional": false
    }
   ]
  }
 ]
};
