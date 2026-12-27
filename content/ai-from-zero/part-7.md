---
part: 7
title: How does a computer know "puppy" and "dog" mean nearly the same thing?
topic: Embeddings
posted: 2026-12-02
image: part-7.png
alt: Hand-drawn graph with 'how alive' across and 'how big' up. House and truck sit top left. Cat, dog and puppy cluster bottom right, with dog and puppy marked close and dog to truck marked far. Note: two numbers per word here, picked by hand; a real embedding model gives far more, 1,536 per text in one of OpenAI's.
---
AI from zero, part 7: how does a computer know that "puppy" and "dog" mean nearly the same thing?

It turns each word into a list of numbers and checks how close the lists are. Part 6 ended on a fix for made-up answers: give the model the right text to quote. To find that text, you first need a way to measure meaning. That's what embeddings do.

OpenAI's docs define an embedding as a vector, which is a list of numbers. The distance between two vectors measures how related they are. Small distance, closely related. Large distance, not much.

Think of a map. Two cities that sit close on the map are close in real life, and you can tell without knowing anything else about them. An embedding is a map of meaning. "Puppy" lands near "dog". "Truck" lands far from both.

Try it on graph paper. Draw two axes: how alive across, how big up. Place cat, dog, puppy, truck and house as dots, then measure between them with a ruler. The animals end up in a cluster. That's an embedding with two numbers per word, picked by you. Real ones come from an embedding model. OpenAI's text-embedding-3-small gives 1,536 numbers by default.

Coming up in AI from zero: retrieval, letting the model look things up before it answers.

#AIforBeginners #LearnAI #MachineLearning
