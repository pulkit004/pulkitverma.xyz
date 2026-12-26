---
part: 18
title: You tweak a prompt and five outputs look better. Are they?
topic: Test sets first
posted: 2026-12-13
image: part-18.png
alt: Hand-drawn sketch: for example, 8 labeled support tickets. The ticket 'This is broken, please refund me, I give up' goes to two sorters: v1 says refund, correct, 8 out of 8 on the set; v2's 'please' rule misreads it as a question, 7 out of 8. Caption: v2 looks more careful, the fixed test set is what catches the regression.
---
AI from zero, part 18: you tweak a prompt, skim five outputs, and they look better. Are they actually better?

You can't tell without a fixed way to check. Part 17 showed two retrieval methods covering each other's blind spots. This part is about covering your own.

An eval is a labeled test set plus a grader: a fixed list of inputs, each with a known answer or rubric, scored by exact match, a multiple-choice check, a rule in code, or a second model as judge. Anthropic's own docs describe the cycle as success criteria first, then test cases, before the prompt you'll ship, not after. The same docs say more questions with rougher automatic grading beat fewer questions graded carefully by hand.

It's refactoring code and judging it by rereading the diff, versus running the suite you had. The suite doesn't care how reasonable the new version looks. It only checks whether the cases you know still pass.

Try this. Write eight short support tickets labeled refund, bug or question. Write two rule-based sorters: the second adds a rule treating polite "please" phrasing as a question. Score both against the same eight. The newer rule misreads "this is broken, please refund me, I give up" as a question, and scores worse on the set you already trust.

Coming up in AI from zero: when a model grading another model's answers works, and when it quietly lies.

#AIforBeginners #LearnAI #MachineLearning
