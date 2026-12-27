---
part: 22
title: Same task, ten cents one way and two and a half cents another. Why?
topic: Cost and latency
posted: 2026-12-17
image: part-22.png
alt: Hand-drawn kitchen sketch: a red 'no cache' box remakes the stock from scratch every table, about 10 cents for 10 calls; a green 'one pot (cache)' box makes one costly write then many cheap ladles, about 2.5 cents for the same 10 calls, roughly 75% cheaper with a 5,000 token system prompt and a 1 hour cache. A dashed blue box notes that batch requests that can wait go in a slower, cheaper queue.
---
AI from zero, part 22: why does the same AI task cost ten cents one way and two and a half cents another, when the question never changed?

Because what changes is how the request is sent, not what it asks. Part 21 covered tool errors an agent can use; this one makes the same system cheaper to run.

A model costs money and time on every call, scaling with tokens, the small pieces of text it reads (part 2). Three things cut cost without cutting quality: caching a repeated prefix, a system prompt or a big document, once instead of every call; batching requests that can wait, sent together at a lower price; and picking the smallest model that still does the job, since a simple-task model costs far less per token than a hard-reasoning one.

Picture a kitchen remaking soup stock from scratch for every table, instead of one pot ladled out all night. The pot is the cache: one costly write, many cheap reads.

Try this. Simulate ten calls reusing one five thousand token system prompt. By Anthropic's published pricing for Claude Sonnet 5.5, those calls cost about ten cents uncached, about two and a half cents cached for an hour, roughly seventy five percent less. The first cached call costs more, since the cache write itself costs extra; the next nine pay that back.

Coming up in AI from zero: observability, tracing one failed run end to end to find where it broke.

#AIforBeginners #LearnAI #MachineLearning
