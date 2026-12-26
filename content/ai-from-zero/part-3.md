---
part: 3
title: Why does the same question get a different answer each time?
topic: Why answers vary
posted: 2026-11-28
image: part-3.png
alt: Hand-drawn sketch: the prompt 'My first language was ___' feeds a weighted die. Python has 3 faces, JavaScript 2, Rust 1. At temperature 1, five example rolls give Python, JavaScript, Python, Rust, Python. At temperature 0 there is no roll and the answer is always Python.
---
AI from zero, part 3: why does the same question get a different answer each time?

Because the model rolls a die. Part 2 showed that a model reads and writes tokens. At each step it doesn't pick one fixed next token. It gives every possible token a probability, then draws one at random, weighted by those probabilities. That draw is called sampling.

A setting called temperature changes the weights before the draw. Low temperature makes the likely tokens even more likely, so answers repeat more. High temperature evens the odds, so rarer tokens get picked more often. The Hugging Face transformers library describes temperature 0 as moving all the probability onto the single most likely token. No die at all.

So a different answer isn't the model changing its mind. Each answer is a fresh set of rolls, and one different token early on sends the rest of the sentence somewhere new, because, as part 1 showed, each new token is picked after reading the ones before it.

Try it with a real die. Finish the sentence "My first language was ___". Give Python faces 1 to 3, JavaScript 4 and 5, Rust 6. Roll five times and write down the answers. That's sampling. Now skip the die and always write Python. That's temperature 0.

Coming up in AI from zero: prompts, and why showing an example often beats explaining.

#AIforBeginners #LearnAI #MachineLearning
