---
part: 11
title: You built something on top of a model. How do you know it works?
topic: Evals
posted: 2026-12-06
image: part-11.png
alt: Hand-drawn comparison: one smooth test drive around the block feels fine but tells you little, while a driving test with parallel parking and a sudden stop uses the same scorecard for every candidate. Below, the exercise: label five reviews, compare with two friends, and the mixed one (great food, slow service) is the likeliest to split you.
---
AI from zero, part 11: you have built something on top of a model. How do you know it actually works?

You stop judging a handful of examples by eye and run a fixed test instead, called an eval.

Part 10 showed a model calling tools through an exact slip format. An eval brings the same strictness to checking results. First you write success criteria specific enough to check: "classifies sentiment correctly" instead of "good answers". Then you build test cases on purpose, including the tricky ones. You score every case automatically wherever you can, by exact match, by a rule written in code, or by another model grading the output, instead of reading a few and deciding it feels right.

Think of a driving test next to a single test drive. One smooth drive around the block tells you little. A real driving test has a fixed set of scenarios, parallel parking, a sudden stop, scored the same way for every candidate.

Try this. Write five short reviews, including one that mixes a compliment and a complaint, like "the food was great but the service was slow." Label each positive or negative. Hand the same five to two friends with no explanation and compare labels. The mixed one is the likeliest to split you. That disagreement is what a real eval is built to catch.

Coming up in AI from zero: your first small project, question answering over your own documents, step by step.

#AIforBeginners #LearnAI #MachineLearning
