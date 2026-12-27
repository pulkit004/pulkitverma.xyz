---
part: 5
title: Why can a chatbot lose track of something you said early on?
topic: The context window
posted: 2026-11-30
image: part-5.png
alt: Hand-drawn sketch of a context window drawn as a desk holding five message cards, messages 2 to 6, with message 6 marked new. Message 1, which said 'my budget is 12k', has dropped off the desk. A chat app may drop the oldest first, so the model can't see it when you ask 'what was my budget?'. Note: a bigger desk is still a limit, and more cards can mean worse recall, called context rot.
---
AI from zero, part 5: why can a chatbot lose track of something you said early in a long chat?

Because it only sees what fits on its desk. Part 4 was about putting examples in your prompt. Everything you put there, and everything the model writes back, shares one space called the context window.

Anthropic's docs define the context window as all the text a model can look at when it writes a response, including the response itself. That's separate from what the model learned in training. Think of it as working memory for this one conversation, measured in tokens, the pieces from part 2.

The space is fixed. Current Claude models hold 200,000 or 1 million tokens, depending on the model. When a long chat runs past that, the same docs say chat apps such as Claude's can drop the oldest messages first. So a detail from your first message can quietly leave the window. The model didn't forget it. It just isn't there anymore.

There's a quieter limit too. The docs say accuracy and recall get worse as the token count grows. They call it context rot.

Try it with index cards. Say your desk fits five. Write one card per message and lay them in a row. When card six arrives, card one goes back in the box. Now answer a question about card one using only the desk.

Coming up in AI from zero: why models make things up, and what actually reduces it.

#AIforBeginners #LearnAI #MachineLearning
