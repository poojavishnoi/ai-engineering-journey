// Week 1, Lesson 3: embeddings. Turning words into numbers so similar words are close.
// Run it with:  npx tsx weeks/week-01/04-embeddings.ts
//
// The problem: to our tiny AI, "chai" and "coffee" were two unrelated Map keys.
// The fix: give every word a list of numbers (an "embedding", also called a "vector").
// Words with similar meaning should get similar lists.

// ---------------------------------------------------------------------------
// PART A: embeddings made by hand
// Each number answers a question about the word, from 0 (no) to 1 (yes):
//                        [is a drink, is food, is a time of day, is hot]
const handMade: Record<string, number[]> = {
  chai:    [1, 0, 0, 1],
  coffee:  [1, 0, 0, 1],
  maggi:   [0, 1, 0, 1],
  poha:    [0, 1, 0, 0.5],
  morning: [0, 0, 1, 0],
  night:   [0, 0, 1, 0],
};

// How alike are two vectors? Returns a number from 0 (nothing in common) to 1 (pointing the same way).
// Example: similarity([1, 0], [1, 0]) -> 1      similarity([1, 0], [0, 1]) -> 0
function similarity(a: number[], b: number[]): number {
  let dotProduct = 0;
  let sumSquaresA = 0;   // for the size of a
  let sumSquaresB = 0;
  for(let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    sumSquaresA += a[i] * a[i];
    sumSquaresB += b[i] * b[i];
  }
  if (sumSquaresA === 0 || sumSquaresB === 0) return 0;
  return dotProduct / (Math.sqrt(sumSquaresA) * Math.sqrt(sumSquaresB));
}

// ---------------------------------------------------------------------------
// PART B: embeddings LEARNED from the sentences (no hand labels!)
// Idea: "you know a word by the company it keeps".
// A word's vector = how often each other word appears right next to it.

const sentences = [
  "i drink chai in the morning",
  "i drink chai at night",
  "i drink coffee at work",
  "i eat maggi when it rains",
  "i eat maggi at night",
  "i eat poha in the morning",
];

function learnEmbeddings(): Record<string, number[]> {
  const vocab = [...new Set(sentences.flatMap((s) => s.split(" ")))];

  const vectors: Record<string, number[]> = {};
  for (const w of vocab) vectors[w] = Array(vocab.length).fill(0);
  for (const s of sentences) {
    const words = s.split(" ");
    for (let i = 0; i < words.length; i++) {
      const left = words[i - 1];
      const right = words[i + 1];
      if (left) vectors[words[i]][vocab.indexOf(left)] += 1;
      if (right) vectors[words[i]][vocab.indexOf(right)] += 1;
    }
  }
  return vectors;
}

// Print the closest words to `word`, best first.
function closest(vectors: Record<string, number[]>, word: string) {
  const scores = Object.keys(vectors)
    .filter((w) => w !== word)
    .map((w) => [w, similarity(vectors[word], vectors[w])] as const)
    .sort((x, y) => y[1] - x[1])
    .slice(0, 4)
    .map(([w, s]) => `${w} ${s.toFixed(2)}`);
  console.log(`  ${word.padEnd(8)} -> ${scores.join(" | ")}`);
}

console.log("PART A (hand-made):");
for (const w of ["chai", "maggi", "morning"]) closest(handMade, w);

const learned = learnEmbeddings();
console.log("\nPART B (learned from sentences):");
for (const w of ["chai", "maggi", "night"]) closest(learned, w);
