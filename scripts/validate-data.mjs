import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("../data/manifest.json", import.meta.url), "utf8"));
const levels = ["N5", "N4", "N3", "N2", "N1"];
const completeVietnameseLevels = new Set(manifest.vietnameseCompleteLevels);

function hasText(value) {
  return typeof value === "string"
    && value.trim().length > 0
    && value.trim().toLocaleLowerCase() !== "không rõ nghĩa";
}

function isTranslation(source, translated) {
  if (!hasText(translated)) return false;
  const original = typeof source === "string" ? source.trim() : "";
  const result = translated.trim();
  return original !== result || !/\s/.test(original);
}

function isAlignedTranslation(source, translated) {
  return Array.isArray(translated)
    && translated.length === source.length
    && translated.every((value, index) => isTranslation(source[index], value));
}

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
  const meanings = [];
  const senses = [];
  for (const word of words) {
    if (!word.word || !word.reading || !Array.isArray(word.meanings)) {
      throw new Error(`${level} contains a word with invalid required fields.`);
    }
    if (word.meanings_vi !== undefined
      && (!Array.isArray(word.meanings_vi)
        || word.meanings_vi.length !== word.meanings.length
        || !word.meanings_vi.every((value, index) => isTranslation(word.meanings[index], value)))) {
      throw new Error(`${level} contains invalid or misaligned Vietnamese meanings.`);
    }
    meanings.push(...word.meanings);

    for (const example of word.examples ?? []) {
      if (!example.ja || !example.en || !Number.isInteger(example.tatoeba_id)) {
        throw new Error(`${level} contains an example with invalid source fields.`);
      }
      if (example.vi !== undefined && !isTranslation(example.en, example.vi)) {
        throw new Error(`${level} contains an empty or invalid Vietnamese translation.`);
      }
      examples.push(example);
    }

    for (const sense of word.senses ?? []) {
      if (!Array.isArray(sense.glosses)) {
        throw new Error(`${level} contains a sense with invalid glosses.`);
      }
      if (sense.glosses_vi !== undefined
        && (!Array.isArray(sense.glosses_vi)
          || sense.glosses_vi.length !== sense.glosses.length
          || !sense.glosses_vi.every((value, index) => isTranslation(sense.glosses[index], value)))) {
        throw new Error(`${level} contains invalid or misaligned Vietnamese glosses.`);
      }
      if (sense.note_vi !== undefined && (!sense.note || !isTranslation(sense.note, sense.note_vi))) {
        throw new Error(`${level} contains an empty or invalid Vietnamese note.`);
      }
      senses.push(sense);
    }
  }

  const glosses = senses.flatMap((sense) => sense.glosses);
  const notes = senses.filter((sense) => sense.note);
  const translatedExamples = examples.filter((example) => isTranslation(example.en, example.vi)).length;
  const translatedMeanings = words.reduce((total, word) => total + (word.meanings_vi
    ?.filter((value, index) => isTranslation(word.meanings[index], value)).length ?? 0), 0);
  const translatedGlosses = senses.reduce((total, sense) => total + (sense.glosses_vi
    ?.filter((value, index) => isTranslation(sense.glosses[index], value)).length ?? 0), 0);
  const translatedNotes = notes.filter((sense) => isTranslation(sense.note, sense.note_vi)).length;
  const complete = examples.length > 0
    && examples.every((example) => isTranslation(example.en, example.vi))
    && words.every((word) => isAlignedTranslation(word.meanings, word.meanings_vi)
      && (word.senses ?? []).every((sense) => isAlignedTranslation(sense.glosses, sense.glosses_vi)
        && (!sense.note || isTranslation(sense.note, sense.note_vi))));
  if (completeVietnameseLevels.has(level) !== complete) {
    throw new Error(`${level} Vietnamese coverage does not match the manifest.`);
  }

  wordsWithExamples += words.filter((word) => word.examples?.length).length;
  wordsWithFuriganaExamples += words.filter((word) => word.examples?.some((example) => example.furigana)).length;
  console.log(`${level}: ${words.length} words; examples ${translatedExamples}/${examples.length}; meanings ${translatedMeanings}/${meanings.length}; glosses ${translatedGlosses}/${glosses.length}; notes ${translatedNotes}/${notes.length}`);
}

if (wordsWithExamples !== manifest.wordsWithExamples
  || wordsWithFuriganaExamples !== manifest.wordsWithFuriganaExamples) {
  throw new Error("Example or furigana coverage does not match the manifest.");
}
