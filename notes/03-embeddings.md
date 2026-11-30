# Embeddings (and cosine similarity)

**Week:** 1  ·  **Date:** 2026-11-23 (started), 2026-12-01 (finished)  ·  **Code:** [`04-embeddings.ts`](../weeks/week-01/04-embeddings.ts)

## 🤔 What problem does this solve?
To my tiny AI, "chai" and "coffee" were just two different keys in a Map, with no connection. It couldn't know they're both drinks, so nothing it learned about chai could help with coffee.
An **embedding** fixes this: every word gets a **list of numbers** (a vector), and words with similar meaning get similar lists. Then a computer can *measure* how close two words are.

## 💡 How it works, in my own words
**Two ways to make the lists:**
- **By hand (Part A):** each number answers a question like `[is a drink, is food, is a time of day, is hot]`. It's easy to understand, but nobody can hand-label millions of words.
- **Learned (Part B):** a word's list = **how often each other word appears right next to it**. "You know a word by the company it keeps." Nobody labels anything.

**Measuring "close" = cosine similarity** (I wrote `similarity()`):
1. **Common:** multiply item by item and add (the dot product). Only things *both* lists have add to the score.
2. **Size of each list:** square each number, add them up, take the square root.
3. **Score = common ÷ (sizeA × sizeB).** It's always between 0 (nothing in common) and 1 (same pattern).
4. If a list is all zeros, return 0 (otherwise it's 0 ÷ 0 = NaN, which breaks sorting).

**Why divide by the sizes (my words):** so big numbers don't win just because a word appears more often. Without it, "i" scored 6.00 and was the "closest" word to chai and maggi, only because it's in every sentence.

## 🔗 What it's like in things I already know
- **Exam marks:** 45/50 and 90/100 are the same performance. Divide by the total and compare percentages. Cosine does the same: it compares the *pattern*, not the amount.
- **Café orders:** Karan orders 10 chai + 10 maggi for his office, Shreya orders 1 + 1. Their taste is the same, only the amounts differ, so the score is 1.
- **My LinkedIn posts:** kurti search (#06), ads (#07) and Spotify (#10) all use this idea. Songs are close because they appear in the same playlists, just as words are close because they appear next to the same words.

## 🧪 What I predicted vs. what happened
| Prediction | Result |
|---|---|
| Closest to chai: **coffee** | ✅ coffee 0.87 |
| Closest to night: **work** | ✅ work **1.00**, a perfect match |
| Night and work close? **Yes, both come after "at"** | ✅ that's exactly the reason |

- **First version (dot product only):** "i" scored 6.00 for chai, scores went above 1, and poha (1.50) beat chai for maggi. That was the "big numbers win" problem in real output.
- **Surprise:** `maggi -> i 0.58`, tied with poha, because both sit next to "eat". Sharing neighbours *is* similarity to this method.

## ⚠️ Where it breaks
- **It only knows where words appear, never what they mean.** Night = work (1.00) because both follow "at". The score is confident and the meaning is wrong. It's the same "likely, not true" lesson as hallucination in Lesson 1.
- **Tiny data makes it easy to fool.** With 6 sentences, coincidences dominate. Real models learn from billions of sentences, where the coincidences cancel out.
- **One list per word:** "bank" (river) and "bank" (money) share a single list here. Real models fix this with *context*, which is what attention does (the next lesson).
- Real embeddings have hundreds or thousands of numbers, learned by a neural network rather than raw neighbour counts. The idea is the same, and so is the cosine.

## ❓ Still confused about
- How a real model *learns* its numbers (training), instead of just counting neighbours.
- How attention lets "maggi" from far back in a sentence change what comes next.
