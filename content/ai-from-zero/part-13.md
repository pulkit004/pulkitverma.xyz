---
part: 13
title: Once your prompt reaches a model, what else is happening?
topic: Pieces of a real AI app
posted: 2026-12-08
image: part-13.png
alt: Hand-drawn sketch: your code calls the model, drawn as a usually reliable vendor on the phone. Three dashed red arrows lead to what can go wrong: it reads the order back wrong (malformed JSON), puts you on hold (rate limit), or drops the line mid-sentence (a hang). A yellow note says HTTP 200 means 'it worked' but says nothing about what's inside, leading to the fix: short timeout, retry, parse before you trust it.
---
AI from zero, part 13: once your prompt reaches a model and an answer comes back, what else is actually happening?

Quite a lot. Calling the model's API, the web service your code sends prompts to, is a small slice of a real system.

Part 12 built a small question-answering tool from parts 7 and 8. This part covers everything around that one call: checking the input, building the prompt, the network request, rate limits (caps on how much you can send per minute), parsing the reply, retrying on failure, and logging what happened.

An HTTP 200 response, the usual "it worked" signal, says nothing about whether the content inside is usable. Anthropic's docs on structured outputs warn that without that feature, Claude can return malformed JSON, text in a structured format that fails to parse. A successful call and a correct answer are different things, and your code has to handle the gap.

Think of a vendor on the phone who is usually reliable but sometimes reads your order back wrong, puts you on hold, or drops the line mid-sentence. A good plan covers all three.

Try this. Write a fake function returning valid JSON most of the time, broken JSON sometimes, and a hang rarely. Write a second version with a short timeout and a retry. Run each ten times and count the crashes in each.

Coming up in AI from zero: context engineering, what goes into the window and what stays out.

#AIforBeginners #LearnAI #MachineLearning
