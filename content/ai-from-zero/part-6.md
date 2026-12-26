---
part: 6
title: Why does a chatbot make things up?
topic: Why models make things up
posted: 2026-12-01
image: part-6.png
alt: Hand-drawn sketch: the question 'What did I eat on 3 March 2019?' scored two ways. With +1 right and 0 blank, the answer is a guess, 'Pasta'. With +1 right and -1 wrong, the answer is 'I don't know'. What helps: let it say I don't know, quote the source first, name the source of every claim. Footnote: part 3's die still rolls, the likely token wins, true or not.
---
AI from zero, part 6: why does a chatbot make things up?

Partly because guessing gets rewarded. Part 5 showed that a model only sees what fits in its context window. When the answer isn't there, and isn't something it learned well, it still has to pick a next token. Part 3's die still rolls, and the likely-sounding token wins, true or not. A confident answer that's made up is called a hallucination.

A 2025 paper published by OpenAI, "Why Language Models Hallucinate", argues that training and evaluation reward guessing over admitting uncertainty. Its comparison is a multiple-choice test. Leave a question blank and you get zero. Guess and you might score. A model graded only on accuracy learns the same lesson.

What reduces it? Anthropic's guide on hallucinations lists a few basics: tell the model it's allowed to say "I don't know", ask it to pull exact quotes from the source before answering, and ask it to show where each claim came from. The guide says plainly that these cut hallucinations down without removing them.

Try it with a pop quiz. Write five questions, two that nobody could answer, like "what did I eat on 3 March 2019?" Score a friend one point per right answer and zero for a blank. Then run it again with minus one for a wrong answer. Count the guesses in each round.

Coming up in AI from zero: embeddings, turning meaning into numbers.

#AIforBeginners #LearnAI #MachineLearning
