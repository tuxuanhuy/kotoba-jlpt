import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("../data/manifest.json", import.meta.url), "utf8"));
const levels = ["N5", "N4", "N3", "N2", "N1"];
const completeVietnameseLevels = new Set(manifest.vietnameseCompleteLevels);

if (completeVietnameseLevels.size !== manifest.vietnameseCompleteLevels.length
  || [...completeVietnameseLevels].some((level) => !levels.includes(level))) {
  throw new Error("The manifest contains an invalid Vietnamese-complete level.");
}

let wordsWithExamples = 0;
let wordsWithFuriganaExamples = 0;

for (const level of levels) {
  const words = JSON.parse(readFileSync(new URL(`../data/${level.toLowerCase()}.json`, import.meta.url), "utf8"));
  if (!Array.isArray(words) || words.length !== manifest.counts[level]) {
    throw new Error(`${level} vocabulary count does not match the manifest.`);
  }

  const examples = [];
  for (const word of words) {
    if (!word.word || !word.reading || !Array.isArray(word.meanings)) {
      throw new Error(`${level} contains a word with invalid required fields.`);
    }

    for (const example of word.examples ?? []) {
      if (!example.ja || !example.en || !Number.isInteger(example.tatoeba_id)) {
        throw new Error(`${level} contains an example with invalid source fields.`);
      }
      if (example.vi !== undefined && (typeof example.vi !== "string" || !example.vi.trim())) {
        throw new Error(`${level} contains an empty or invalid Vietnamese translation.`);
      }
      examples.push(example);
    }
  }

  const translatedCount = examples.filter((example) => example.vi).length;
  const complete = translatedCount === examples.length;
  if (completeVietnameseLevels.has(level) !== complete) {
    throw new Error(`${level} Vietnamese coverage does not match the manifest.`);
  }

  wordsWithExamples += words.filter((word) => word.examples?.length).length;
  wordsWithFuriganaExamples += words.filter((word) => word.examples?.some((example) => example.furigana)).length;
  console.log(`${level}: ${words.length} words; ${translatedCount}/${examples.length} Vietnamese examples`);
}

if (wordsWithExamples !== manifest.wordsWithExamples
  || wordsWithFuriganaExamples !== manifest.wordsWithFuriganaExamples) {
  throw new Error("Example or furigana coverage does not match the manifest.");
}
