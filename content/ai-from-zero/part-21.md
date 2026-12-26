---
part: 21
title: Your agent keeps calling a tool wrong. Is the model just bad at this?
topic: Tool descriptions
posted: 2026-12-16
image: part-21.png
alt: Hand-drawn sketch: the same broken tool call gets two error messages. A red box says 'Error 400: Bad Request' and the reader guesses and asks for help; a green box says, for example, 'account number must start with C followed by 5 digits, got 10294' and the reader fixes the call on the next try. Caption: same mistake, only the message changed.
---
AI from zero, part 21: you give an agent a tool, and it keeps calling it wrong. Is the model just bad at this?

Part 20 covered the loop that decides when an agent stops. This part covers what the agent sees before it decides what to call.

A tool definition, its name, description, and parameters, is the whole interface a model has to a real system. It never reads your code, only the description. A parameter named "id" leaves it guessing what kind of id, so name parameters so there's only one reading: user_id, not user. Describe the tool the way you'd explain it to a new teammate: what it does, when to use it, when not to, what each parameter means. When a call fails, say what to change. "Error 400: Bad Request" tells a model nothing. "account number must start with C followed by 5 digits, got 10294" gives it something to fix.

Picture a new hire's first week on a help desk, handed a field labeled only "ID." They guess wrong, reasonably. Relabel it "account number, format C plus 5 digits, example C10294," and the guessing stops.

Try this. Write two error messages for one bad tool call, one opaque, one specific. Give a friend the opaque one, ask them to fix the call cold. Then hand them the specific one.

Coming up in AI from zero: cost and latency, caching, batching, and when a smaller model is the better call.

#AIforBeginners #LearnAI #MachineLearning
