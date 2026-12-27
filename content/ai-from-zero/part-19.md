---
part: 19
title: Who grades the model's homework?
topic: Model-graded evals
posted: 2026-12-14
image: part-19.png
alt: Hand-drawn sketch of a toy judge comparing two equally good answers, one short and one long. In trial 1 the short answer is shown first and wins 10 of 10; in trial 2 the long answer is shown first and wins 10 of 10. Caption: only the order changed, whichever answer is read first wins.
---
AI from zero, part 19: who grades the model's homework?

Part 18 said you need a fixed test set before you tweak a prompt. This part is about scoring what that set gives back.

Exact match works for yes or no answers. For a paragraph of free text it falls apart, and a human reading every row doesn't scale. A common fix is an LLM as judge: a second model call reads the answer against a rubric and scores it. A 2023 paper on this method, tested on MT-Bench and Chatbot Arena, found strong judges like GPT-4 agree with human preferences over 80 percent of the time, roughly what two human graders agree with each other. The same paper names the catch: judges can favor longer answers, and most favor whichever one they read first.

Picture a cooking competition judge. They taste and score against a rubric instead of recooking every dish. A judge who always favors the fuller plate, or whichever one lands first, is one you want to catch before trusting their scorecard.

Try this. Write a tiny judging function scoring two equally good answers, one short, one long, with a small bonus for whichever it reads first. Run it ten times short-first, then ten times long-first. The first answer wins all ten times, either way: same two answers, same gap, only the order changed.

Coming up in AI from zero: agent loops, how a model plans, uses tools, and knows when to stop.

#AIforBeginners #LearnAI #MachineLearning
