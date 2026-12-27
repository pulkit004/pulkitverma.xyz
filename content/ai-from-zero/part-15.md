---
part: 15
title: You ask for JSON. Why does your code still crash reading it?
topic: Structured outputs
posted: 2026-12-10
image: part-15.png
alt: Hand-drawn comparison: a red free-text box labelled 'describe your issue' lets the model write prose, missing fields and wrong types, while a green box of fixed checkboxes (a schema) makes some bad answers impossible, though a few boxes are missing. Below, for example, 10 fake model calls: a plain JSON parser crashes on about 3 and lets about 3 through in the wrong shape; extract, validate and retry once gives about 9 in 10 valid.
---
AI from zero, part 15: you ask a model to return JSON. Why does your code still crash reading it?

Because "please return JSON" is a request, not a constraint. The model can still wrap it in a sentence, or drop a field.

Part 14 covered what goes into the context window. This part is about what comes back out.

Structured outputs constrain a model's response at generation time, so it can only produce tokens matching a schema you give it, a description of the fields and types you expect. Anthropic's docs call the result "always valid," "type safe," and "reliable." The guarantee has edges: no recursive schemas, no numeric minimums, limited regex. Some client library helpers drop an unsupported constraint from what the model sees, then check the reply for it.

Think of a free text box labeled "describe your issue" next to fixed checkboxes. The checkboxes make some bad answers impossible to submit. A missing checkbox is still your problem to catch.

Try this. Write a fake model function returning clean JSON 4 times in 10, JSON wrapped in a sentence 3 times, and a missing or wrong-typed field the rest. A plain JSON parser crashes on about 3 calls in 10 and quietly accepts the wrong shape on 3 more. Extract the JSON block, validate it, retry once on failure: about 9 in 10 come back valid.

Coming up in AI from zero: chunking, and why grabbing the top few matches quietly fails.

#AIforBeginners #LearnAI #MachineLearning
