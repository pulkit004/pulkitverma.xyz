---
part: 9
title: What do people actually mean when they say an AI agent?
topic: What an agent is
posted: 2026-12-04
image: part-9.png
alt: Hand-drawn flowchart of an agent loop: you ask something that needs two facts, a friend goes on hold and checks the binder, then decides 'one more check, or answer now?'. 'One more check' loops back up to the binder; 'answer now' leads to the friend answering.
---
AI from zero, part 9: what do people actually mean when they say an AI agent?

An agent is a model wired into a loop with a set of tools. The model itself is the same kind you have met in every earlier part.

Part 8 showed a model pulling in the right pages before it answers. An agent goes further. On every turn it makes one choice: call a tool for more information, or stop and answer. If it calls a tool, your code runs it and hands back the result. The model reads the updated picture and chooses again, maybe many times, before it decides it has enough.

So the agent behaviour comes from the loop and the tools, with the model deciding when to stop.

Picture a research assistant on a phone call who cannot look anything up alone. Each time they need a fact, they put you on hold, check a binder, and come back. Then they decide: one more check, or answer now. That hold-and-check pattern, repeated until they are satisfied, is the loop.

Try this. Ask a friend something needing two lookups, like how many days until a cousin's birthday and what weekday that lands on. Each time they need a fact, they say "hold on" and you feed them a made-up number. Count the holds before they answer.

Coming up in AI from zero: tool use, how a model actually does things in the world.

#AIforBeginners #LearnAI #MachineLearning
