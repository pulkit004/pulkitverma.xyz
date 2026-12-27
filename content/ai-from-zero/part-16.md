---
part: 16
title: The retrieved chunk reads perfectly. Why is the answer still wrong?
topic: Chunking
posted: 2026-12-11
image: part-16.png
alt: Hand-drawn sketch: a green box reading 'Company name. Revenue grew by 3% over the previous quarter.' is cut by a fixed-size split into a grey 'Company name (for example)' piece and a red piece holding only the revenue sentence. Retrieval returns only the red chunk: a number, no company, and nothing crashes.
---
AI from zero, part 16: your retrieval system returns a chunk that reads perfectly. Why is the answer still wrong?

Because the chunk doesn't say what it's about. Part 15 was about trusting a model's output; this part is about the input it never got.

In retrieval (RAG, part 8), a model can't read your whole knowledge base every time, so documents get split into chunks and only the closest few reach the prompt. Naive chunking cuts by a fixed character count. "The company's revenue grew by 3% over the previous quarter" is a complete sentence, but if the cut separates it from the company name above, you keep the number and lose its subject.

Nothing crashes, and it reads as fine prose. Anthropic found that adding a short context note to each chunk before storing it cut top-20 retrieval failures by 35 percent, and by 67 percent once keyword search and reranking were added on top.

Picture cutting a photocopied contract into same-size strips. Search "liability clause" and you can get a strip reading "...shall not be held liable for...", no clue which contract, because the cutter sliced through the header.

Try this. Write three short paragraphs on three companies' revenue growth, join them, and cut the block into fixed 130-character pieces. Does the piece with the number still name its company?

Coming up in AI from zero: hybrid search and reranking, when plain keyword matching still beats a model's sense of meaning.

#AIforBeginners #LearnAI #MachineLearning
