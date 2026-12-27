---
part: 23
title: Your agent hands you a wrong number and nothing crashed. Where did it break?
topic: Tracing a failed run
posted: 2026-12-18
image: part-23.png
alt: Hand-drawn trace of one run, for example: four green spans, invoke_agent, lookup_price, apply_discount and final_answer, each marked ok. lookup_price returns 1999 cents ($19.99), a dashed red circle marks apply_discount doing the math as if 1999 were dollars, and the answer reads $1799.1. Caption: the answer looks fine on its own, only reading the trace span by span shows where it went wrong.
---
AI from zero, part 23: your agent hands you a wrong number, and nothing crashed. How do you find out where it broke?

Because the answer alone never tells you. Part 22 was about running a system cheaper; this part is about finding why a run went wrong.

Once a system takes more than one step, a tool call, then a model call, then formatting, the final answer stops showing where a bad result came from. Observability means recording a trace: everything that happened in one run. Each step is a span, with a name, a start and end time, and a status. When the answer is wrong, you walk the trace span by span instead of staring at the output.

Picture a shipment arriving damaged. The receipt only says it arrived damaged. A tracking log timestamping every handoff tells you which leg did the damage. A trace is that log for one run of your program.

Try this. Simulate four spans: start the run, look up a price, apply a discount, give the final answer. Every span reports ok. The price lookup returns 1999, meaning cents, nineteen ninety nine dollars. The discount step runs its math on that number as if it were already dollars. The answer comes out $1799.1, which looks fine on its own. Only the trace, read span by span, catches it.

Coming up in AI from zero: the basic ways a system gets tricked by content it reads, and the basic defenses.

#AIforBeginners #LearnAI #MachineLearning
