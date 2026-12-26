---
part: 17
title: You search by meaning and still miss the exact error code. Why?
topic: Hybrid search and reranking
posted: 2026-12-12
image: part-17.png
alt: Hand-drawn sketch: for example, the query 'fix error TS-999' and two documents, steps for TS-999 and steps for TS-410. Meaning search sees 'an error code' and could pick the wrong one; keyword search, like Ctrl+F for 'TS-999', matches only the right one. Hybrid search combines both ranked lists and the TS-999 document wins.
---
AI from zero, part 17: you search by meaning and still miss the one document with the exact error code in it. What happened?

Vector search catches meaning, not exact strings. Part 16 showed naive chunking losing the fact that explains a chunk. This is about losing the right chunk entirely.

Embeddings (part 7) match synonyms and paraphrase well, but an exact string can slip past them. Search for "TS-999" and an embedding model might return pages about error codes in general and miss the one with that code. Keyword search (BM25) does the opposite: it looks for the exact text, so it finds the "TS-999" page, but has no idea "the aforementioned malfunction" means the same thing.

Hybrid search runs both and merges the ranked lists, covering each one's blind spot. Anthropic found embeddings plus BM25 beat embeddings alone. Reranking adds a second pass: a cross-encoder, a model that reads the query and each document as a pair, scores a larger shortlist and keeps the top few.

Picture one colleague judging what a document is about from memory, next to one doing Ctrl+F for the string. Hybrid search asks both and merges them.

Try this. Pick five short notes, one holding a specific code and the rest only describing it in words. Search by meaning, then by the exact code, and compare which note wins each way.

Coming up in AI from zero: why you need a test set before you touch the prompt.

#AIforBeginners #LearnAI #MachineLearning
