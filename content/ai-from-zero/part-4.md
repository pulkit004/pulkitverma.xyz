---
part: 4
title: Should you explain what you want, or show it?
topic: Showing an example
posted: 2026-11-29
image: part-4.png
alt: Hand-drawn sketch comparing two prompts. Left, an instruction to label a review positive or negative, which could come back as 'Positive', 'positive.' or 'The sentiment is positive.' Right, two labelled example reviews followed by the new one, which comes back as 'positive'. Below: apple -> APPLE, dog -> DOG, cat -> ?, with the note 'no rule written, the examples are the rule'.
---
AI from zero, part 4: should you explain what you want, or show it?

Often, show it. Part 3 explained that a model picks each token with a weighted draw, which is why answers vary. Examples are one of the most reliable ways to make them consistent.

You can tell a model what you want in words: "label each review positive or negative." That's an instruction, and it leaves a lot open. Should the answer say Positive, positive, or "The sentiment is positive"? The model has to guess.

Or you can show it two or three finished examples first, then the new case. The model continues the pattern, exact format included. This is called few-shot prompting. A 2020 paper, "Language Models are Few-Shot Learners", showed GPT-3 doing new tasks from a few examples written into the prompt, with no extra training. Anthropic's prompting guide calls examples one of the most reliable ways to steer format, tone and structure, and suggests three to five.

One catch: the model copies more than you meant. If every example opens with "Great review!", its answers may too. Make your examples differ in the ways that don't matter.

Try it on paper. Write "apple -> APPLE, dog -> DOG, cat ->" and hand it to a friend with no explanation. They'll probably write CAT. You never stated the rule. The examples did.

Coming up in AI from zero: the context window, the model's short-term memory.

#AIforBeginners #LearnAI #MachineLearning
