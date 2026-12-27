---
part: 26
title: Why does a model sometimes pause before it answers?
topic: Thinking and effort
posted: 2026-12-27
image: part-26.png
alt: Hand-drawn sketch titled 'Thinking: pause only when it pays'. From a test in the docs at default effort: a question about a capital city barely thinks, 0 to 6 thinking tokens; a pricing problem with two options thinks first, 90 to 163 thinking tokens. Effort sets how readily it thinks: low, medium, high, xhigh, max. Every thinking token is paid as output, seen or not.
source: Anthropic docs: Extended thinking, Adaptive thinking, Effort and Thinking pages | 2026-12-25
source: Anthropic news: Claude Opus 5.6 announcement, Dec 21, 2026 | 2026-12-25
---
AI from zero, part 26: ask a model for a capital city and it answers at once. Give it a pricing puzzle and it pauses first. What happens in that pause?

It thinks. Part 25 was about limiting what a tricked agent can touch. This one is about how much work a model does before it answers.

Thinking means the model works through steps before its final answer: it breaks the problem down, tries an approach, checks it. You usually see a short summary or nothing at all. Those steps are still real tokens, and Anthropic's docs say you pay for all of them as output, whether you see them or not.

Extended thinking was the first version: you set a fixed thinking budget on every request. The docs now call that legacy. Newer models use adaptive thinking, where the model decides each time whether a request needs reasoning and how much. On Anthropic's newest models, released Dec 21, thinking is always on, and you steer it with an effort level from low to max. In one test in the docs, a question about a capital city took 0 to 6 thinking tokens, and a pricing problem with two options took 90 to 163.

Their rule of thumb: thinking adds time, so use it when it will clearly improve the answer, usually on problems with several steps. Lookups, rewrites and small talk don't need it.

Picture a cashier. "What does this cost?" gets read off the tag. "Should my coupon go before or after the discount?" gets a minute with a calculator. A calculator for every price check would drive you mad, and a guess on the coupon question would cost you money.

Try this. Ask any chat model the docs' example: a $120 jacket is 25% off, you have a $15 coupon, and sales tax is 8%. Which should the store apply first for the lowest total, and what do you pay? Ask once ending with "Answer directly without deliberating," and once ending with "Please think hard before responding." Check both against the math: discount first comes to $81.00, coupon first to $85.05. Note which answer is right and how long each took.

Spend thinking where a wrong answer costs more than a few seconds of waiting.

Coming up in AI from zero: prompting, retrieval or fine-tuning, and how to choose between them.

#AIforBeginners #LearnAI #MachineLearning
