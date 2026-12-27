---
part: 14
title: Why do answers get worse deep into a long back-and-forth?
topic: Context engineering
posted: 2026-12-09
image: part-14.png
alt: Hand-drawn bar sketch of 15 simulated turns: keeping every raw tool result grows to a tall red bar of 1,215 tokens, keeping only the fact stays a small green box of 15 tokens. A dashed red line marks a 150 token cap; with everything kept the turn 3 fact is lost, with only the facts it is kept.
---
AI from zero, part 14: your prompt reaches the context window every call. So why do answers get worse deep into a long back-and-forth?

Because what's in that window matters as much as whether it fits. Part 13 said a working API call and a correct answer are different things. This part is about managing what's inside the call.

Context engineering is deciding, on every call, which tokens enter the window, in what order, and what gets left out. Anthropic's engineering guide for agents says models draw on a limited "attention budget," and describes "context rot": recall drops as context grows, a gradual slide rather than a cliff at the token limit.

Picture a tight embedded system with a few kilobytes of RAM, not an unlimited disk: you keep what the next step needs and clear the rest. A full RAM buffer crashes loudly. An overloaded context window just answers less reliably, with nothing to warn you.

Try this. Simulate an agent making one noisy tool call a turn for 15 turns, each hiding one fact in filler. Keep every raw result and context grows to 1,215 tokens by turn 15. Keep only the fact each time and it stays at 15 tokens. Cap the window at 150 tokens: the full-history version has already lost the turn 3 fact by then, the pruned one still has it.

Coming up in AI from zero: structured outputs, getting JSON you can trust, and what to do when you don't.

#AIforBeginners #LearnAI #MachineLearning
