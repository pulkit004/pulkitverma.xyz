---
part: 20
title: Your agent is on its eleventh tool call. Will it ever stop?
topic: Agent loops
posted: 2026-12-15
image: part-20.png
alt: Hand-drawn sketch: for example, a stand-in model with an 85% chance each turn of wanting one more step. With no cap, the loop runs 11 rounds and then stops itself; capped at 5 iterations, it is cut off at round 5 while still wanting more. Caption: same decision process, the cap is what stops it on time.
---
AI from zero, part 20: your agent is on its eleventh tool call. Will it ever stop on its own?

Not for certain, and that's the problem. Part 19 was about judging a model's answers. This part is about judging whether the agent should still be running at all.

An agent loop is a plain while-loop your own code drives. While the model's stop_reason reads "tool_use," you run the tool, send the result back, and loop again. It exits on "end_turn," "max_tokens," "stop_sequence," or "refusal." Your code never plans; it only executes.

The model deciding it's done is not a promise it will decide that soon. Anthropic's guidance on building agents warns that the autonomous nature of agents means higher costs and compounding errors, and notes it's common to add a stopping condition, such as a maximum number of iterations, to keep control.

Picture a contractor told to come back when the job's done. They can honestly believe they're not finished far longer than makes sense, and every extra day still costs you. A hard checkpoint sits on top of trusting them.

Try this. Simulate a loop where a stand-in model has an 85 percent chance each turn of wanting one more step. Run it uncapped, then capped at 5. In one seeded run, uncapped, it went 11 rounds before stopping itself. Capped, it stopped at 5, still wanting more.

Coming up in AI from zero: writing tool descriptions and error messages an agent can actually use.

#AIforBeginners #LearnAI #MachineLearning
