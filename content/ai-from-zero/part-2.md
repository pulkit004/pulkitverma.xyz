---
part: 2
title: A chatbot doesn't read words. It reads tokens.
topic: Tokens
posted: 2026-11-27
image: part-2.png
alt: Hand-drawn sketch: the word 'encoding' splits into two tokens, 'encod' and 'ing', tiktoken's own example. Below, the pencil exercise: low, low+er, low+est, new+est, wid+est, with 'low' starting three words and 'est' ending three. Footnote: your bill counts tokens, not words.
---
AI from zero, part 2: a chatbot doesn't read words. It reads tokens.

Part 1 said a chatbot guesses the next word, then added that real models guess small pieces of words. Those pieces are called tokens.

A token is a chunk of text the model treats as one unit. A tokenizer is built so that common pieces stay whole and rarer words get split. OpenAI's tiktoken docs give an example: "encoding" often becomes "encod" and "ing", because "ing" shows up in so many words.

It shows up on your bill too. Anthropic's docs say billing follows token counts, and that its newer Claude models produce roughly 30 percent more tokens for the same text than earlier ones. Different models cut the same text differently.

Try it with a pencil again. Take low, lower, lowest, newest, widest. "low" starts three of them and "est" ends three. A tokenizer would likely keep those chunks as pieces of their own.

Coming up in AI from zero: why the same prompt can give a different answer each time.

#AIforBeginners #LearnAI #MachineLearning
