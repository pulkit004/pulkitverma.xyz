---
part: 10
title: When a chatbot "books a table," what is actually happening?
topic: Tool use
posted: 2026-12-05
image: part-10.png
alt: Hand-drawn flowchart of tool use as a restaurant order: you tell the waiter what you want, the waiter writes a slip with dish, spice level and price limit, the kitchen reads only the slip, and the plate comes back without the waiter touching a stove. Caption: the model writes the order, your code runs the kitchen.
---
AI from zero, part 10: when a chatbot "books a table" or "sends an email," what is actually happening?

The model never touches anything itself. It writes down what it wants done, in an exact format, and your code does it.

Part 9 showed an agent choosing, each turn, between answering and calling a tool. This part is about what a tool call is. First your application describes a tool: a name, a plain explanation, and the exact shape of information it needs. When the model decides a tool fits, it does not run it. It outputs a structured request naming the tool and filling in that shape. Your code reads the request, runs the real function (a search, a calculation, sending a message), and sends back the result. The model reads it and carries on.

It is like ordering through a waiter never allowed into the kitchen. You say what you want. The waiter writes an order slip in a fixed format and passes it through the window. The kitchen cooks and hands back the plate. The waiter never touches a stove. The slip does the real work.

Try this. Invent a slip with three fields: dish, spice level, price limit. Have a friend describe what they want in plain language, fill in the slip, and hand it to a second friend playing the kitchen, who only reads the slip.

Coming up in AI from zero: evals, how you find out whether any of this works.

#AIforBeginners #LearnAI #MachineLearning
