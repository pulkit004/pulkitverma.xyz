---
part: 12
title: Can you actually build something with all this?
topic: Your first project
posted: 2026-12-07
image: part-12.png
alt: Hand-drawn sketch: the question 'find something quickly in a sorted list' points at five example cards. Counting every word, a dashed red arrow lands on the wrong card, stack; with filler crossed out, 'sorted' is left and a green arrow lands on binary search. Only that card's text goes to the model as context, and the answer is built only from it.
---
AI from zero, part 12: can you actually build something with all this?

Yes. A tiny question-answering tool over your own notes, built from parts 7 and 8.

Part 11 said you test what you build instead of judging it by eye. This project is what you test.

The pipeline has four steps. Split your documents into chunks. Turn each chunk into an embedding, a list of numbers that captures its meaning (part 7). When a question comes in, embed it too, and find the chunk whose numbers sit closest to it. Hand the model only that chunk as context and tell it to answer from that alone, which is RAG from part 8.

It's an open-book exam where you first find the right page. A librarian who understands the subject finds it even without your exact words. A lazy librarian just counts shared words, and can hand you the wrong page confidently.

Try this. Write five one-line facts on five cards. Pick a question whose answer sits on only one card, sharing just one key word with it. Count how many words your question shares with each card. The card with the most shared words "wins", often the wrong one, because small words like "a" and "in" pad every score. Cross those out and count again. The right card usually wins once the filler is gone.

Coming up in AI from zero: the pieces of a real AI application, and where each one tends to break.

#AIforBeginners #LearnAI #MachineLearning
