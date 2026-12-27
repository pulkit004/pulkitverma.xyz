---
part: 1
title: Where does a chatbot's answer actually come from?
topic: Next-word guessing
posted: 2026-11-25
---
AI from zero, part 1: where does a chatbot's answer actually come from?

It doesn't search anything or check a database. It reads your message and guesses the next word. Then it reads everything again, including the word it just guessed, and guesses the one after that. It repeats until the answer is done. (Real models guess small pieces of words called tokens, but "next word" is close enough for now.)

You already know this trick. Your phone keyboard suggests the next word while you type. A chatbot is the same idea with far more text behind it.

That's also why it can sound completely sure and still be wrong. It picks what sounds likely, not what it has checked is true.

Try it with a pencil. Write "the cat sat on the mat. the dog sat on the rug." Now list every word that follows "the": cat, mat, dog, rug. Do that for every word and you've built a tiny language model.

Coming up in AI from zero: tokens, the small pieces of text a model really reads.

#AIforBeginners #LearnAI #MachineLearning
