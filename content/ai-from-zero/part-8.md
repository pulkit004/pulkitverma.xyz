---
part: 8
title: How do you get a chatbot to answer from your own documents?
topic: Retrieval
posted: 2026-12-03
image: part-8.png
alt: Hand-drawn pipeline: your question, turned into numbers (part 7), pulls the closest chunks of your documents. They go into the context window (part 5) with the instruction 'answer only from these chunks', chunk 1, chunk 2 and your question. Out comes an answer that quotes the chunks (part 6). Footnote: an open-book exam, the wrong page still gives a wrong answer.
---
AI from zero, part 8: how do you get a chatbot to answer from your own documents?

You find the right pages first and put them in the prompt. That's called retrieval-augmented generation, or RAG, and it joins up three earlier parts. Embeddings from part 7 find the pages. The context window from part 5 is where they go. Quoting them is the fix for made-up answers from part 6.

The steps: split your documents into chunks and store an embedding for each one. When a question arrives, embed it too, and pull the few chunks whose numbers sit closest to it. Put those chunks in the prompt with an instruction to answer only from them.

A 2020 paper by Patrick Lewis and colleagues, "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", described the approach. It paired a trained model with a searchable index of Wikipedia that a retriever looked things up in.

It's an open-book exam. The model doesn't need your handbook memorized, just the right page open. Hand it the wrong page and the answer is still wrong.

Try it with index cards. Write ten facts about your college, one per card. Ask a friend a question and let them pick the two cards that look most relevant before answering. Then try again with two random cards.

Coming up in AI from zero: what an AI agent is, a loop that uses tools until it decides it's done.

#AIforBeginners #LearnAI #MachineLearning
