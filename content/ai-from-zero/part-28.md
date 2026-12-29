---
part: 28
title: Why should every AI app need its own version of the same tool connection?
topic: MCP
posted: 2026-12-29
image: part-28.png
alt: Hand-drawn sketch titled 'MCP: build the plug once'. A chat app, a code editor and your agent all connect to one calendar MCP server, which offers tools for actions, resources to read and prompt templates. Like one USB-C port instead of a drawer of chargers. What a server returns is still data, not commands.
---
AI from zero, part 28: you connected a tool to one AI app. Why should the next app need its own version of the same connection?

With a shared standard, it doesn't. Part 27 was about choosing how to fix wrong answers. This one is about connecting a model to tools and data once, instead of once per app.

The Model Context Protocol, MCP, is an open-source standard for connecting AI applications to outside systems. Its docs list what an app can reach through it: data sources like files and databases, tools like search engines and calculators, and workflows like specialized prompts.

It has two sides. An MCP server wraps one system, such as your calendar or a database, and offers three kinds of things: tools the model can call, resources it can read, and prompts that serve as reusable templates. An MCP client, built into an AI app, connects to servers. The docs name Claude, ChatGPT, Visual Studio Code and Cursor among the apps that support it, so one server can work in all of them.

Picture the drawer of chargers people kept before phones shared a port. Every new phone meant a new cable. With one shared port, the charger you already own works with the next device. The MCP docs use the same picture: a USB-C port for AI applications.

A server also gives a model new reach, so parts 24 and 25 still apply. Treat what a server returns as data, not commands, and connect only the servers a task needs.

Try this. Pick one app you use every day, like a calendar or a notes app. Write down what an AI assistant would need from it, in two lists: things to read, and actions to take. The first list is your resources and the second is your tools: the outline of an MCP server. Then mark which actions should wait for your yes first.

Build the connection once, and every app that speaks the standard can use it.

Coming up in AI from zero: putting the pieces together in one small agent you'd trust with real work.

#AIforBeginners #LearnAI #MachineLearning
