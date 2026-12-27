---
part: 27
title: Wrong answers: rewrite the prompt, add retrieval, or fine-tune?
topic: Prompt, retrieval or fine-tuning
posted: 2026-12-28
image: part-27.png
alt: Hand-drawn sketch titled 'Wrong answers: find what's missing'. Unclear instructions lead to prompting, start here. A fact it doesn't have leads to retrieval, add the source. Behavior that won't stay consistent leads to fine-tuning, after prompts fail. Under about 500 pages? Put it all in the prompt instead.
---
AI from zero, part 27: your AI app keeps getting answers wrong. Do you rewrite the prompt, add retrieval, or fine-tune the model?

It depends on what's missing. Part 26 was about how much a model thinks before it answers. This one is about choosing the right fix once you know the answers are wrong.

Each of the three fixes a different problem. Prompting changes the instructions: use it when the model has what it needs but you haven't said clearly what you want. Retrieval adds knowledge the model doesn't have, like your docs or this week's prices, by fetching the relevant pieces and putting them in the prompt. Fine-tuning changes behavior: you train the model on many examples so it does a task the same way every time.

OpenAI's accuracy guide frames these as two separate problems: missing context, which retrieval fixes, and inconsistent behavior, which fine-tuning fixes. It also says "Prompt engineering is typically the best place to start." Anthropic's retrieval write-up adds a shortcut: if your knowledge base is under 200,000 tokens, about 500 pages, you can put all of it in the prompt and skip retrieval.

Picture a new hire getting things wrong. If they misunderstood the task, you explain it better. If they don't have the product manual, you hand it to them. If they know the facts but still file reports in the wrong shape after many reminders, you train them on a stack of good examples. A training course won't help someone who just needed the manual.

Try this. Sort three failures. One: a support bot quotes last year's refund window. Two: it answers correctly but ignores your "under 50 words" rule. Three: it labels tickets into your team's 40 categories, and even with examples in the prompt, its labels drift from how your team labels them. My answers: retrieval for the first, since a fact is missing. Prompting for the second, by stating the rule plainly with an example. Fine-tuning only for the third, and only after better prompts have failed.

Find what's missing first: the instructions, the knowledge, or consistent behavior. Then pick the fix.

Coming up in AI from zero: why every AI app used to build its own plug for the same tools, and the shared standard that changes that.

#AIforBeginners #LearnAI #MachineLearning
