import { ENGLISH_TOPIC_BY_ID } from './topics';
import type { EnglishQuestionInput } from './types';

/** Deterministic vocabulary generator. No AI: it only uses the teacher's word pairs. */

export interface VocabularyPair {
  english: string;
  uzbek: string;
}

export interface VocabularyParseResult {
  pairs: VocabularyPair[];
  ignoredLines: string[];
  errors: string[];
}

const SEPARATOR = /\s*(?:—|–| - | -- |:|=|\t|\|)\s*/;

/** Reads lines like "Achieve — Erishmoq". Also accepts -, : or = as the separator. */
export function parseVocabularyPairs(text: string): VocabularyParseResult {
  const pairs: VocabularyPair[] = [];
  const ignoredLines: string[] = [];
  const errors: string[] = [];
  const seenEnglish = new Set<string>();
  const seenUzbek = new Set<string>();
  const lines = text.split(/\r?\n/);
  lines.forEach((rawLine, lineIndex) => {
    const line = rawLine.trim();
    if (!line) return;
    const parts = line.split(SEPARATOR, 2).map((part) => part.trim());
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      ignoredLines.push(line);
      return;
    }
    const [english, uzbek] = parts as [string, string];
    if (!/[A-Za-z]/.test(english) || !/[A-Za-z\u0400-\u04FF]/.test(uzbek)) {
      ignoredLines.push(line);
      errors.push(`Line ${lineIndex + 1}: use "English word — Uzbek translation".`);
      return;
    }
    if (english.length > 80 || uzbek.length > 80) {
      ignoredLines.push(line);
      errors.push(`Line ${lineIndex + 1}: a word or translation is longer than 80 characters.`);
      return;
    }
    const englishKey = english.toLowerCase();
    const uzbekKey = uzbek.toLowerCase();
    if (seenEnglish.has(englishKey) || seenUzbek.has(uzbekKey)) {
      ignoredLines.push(line);
      errors.push(`Line ${lineIndex + 1}: "${line}" repeats a word that is already in the list.`);
      return;
    }
    seenEnglish.add(englishKey);
    seenUzbek.add(uzbekKey);
    pairs.push({ english, uzbek });
  });
  return { pairs, ignoredLines, errors };
}

function makeRng(seed?: number): () => number {
  if (seed === undefined) return Math.random;
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function pickDistractors(correct: string, pool: readonly string[], rng: () => number, count: number): string[] {
  const correctKey = correct.toLowerCase();
  const unique: string[] = [];
  const seen = new Set<string>([correctKey]);
  for (const item of shuffleWithRng(pool, rng)) {
    const key = item.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
    if (unique.length === count) break;
  }
  return unique;
}

export interface VocabularyGenerationResult {
  questions: EnglishQuestionInput[];
  errors: string[];
  ignoredLines: string[];
  pairCount: number;
}

const MIN_VOCAB_PAIRS = 4;
const CHOICE_COUNT = 4;

/**
 * Builds two multiple-choice questions per pair: English → Uzbek and Uzbek → English.
 * At least 4 pairs are required so every question has 3 different wrong options.
 */
export function generateVocabularyQuestions(
  text: string,
  topicId = 'vocab-everyday',
  options: { seed?: number } = {},
): VocabularyGenerationResult {
  const parsed = parseVocabularyPairs(text);
  const errors = [...parsed.errors];
  const topic = ENGLISH_TOPIC_BY_ID[topicId];
  if (!topic || topic.categoryId !== 'vocabulary') {
    errors.push('Choose a vocabulary topic for the generated questions.');
  }
  if (parsed.pairs.length < MIN_VOCAB_PAIRS) {
    errors.push(
      `Add at least ${MIN_VOCAB_PAIRS} word pairs. You added ${parsed.pairs.length}. Fewer pairs cannot make 4 different answer options.`,
    );
    return { questions: [], errors, ignoredLines: parsed.ignoredLines, pairCount: parsed.pairs.length };
  }
  const rng = makeRng(options.seed);
  const difficulty = topic?.difficulty ?? 'easy';
  const englishPool = parsed.pairs.map((pair) => pair.english);
  const uzbekPool = parsed.pairs.map((pair) => pair.uzbek);
  const questions: EnglishQuestionInput[] = [];

  parsed.pairs.forEach((pair, index) => {
    const directions: Array<{ id: string; text: string; correct: string; pool: string[]; explanation: string }> = [
      {
        id: `vocab-${index + 1}-en-uz`,
        text: `What does "${pair.english}" mean in Uzbek?`,
        correct: pair.uzbek,
        pool: uzbekPool,
        explanation: `"${pair.english}" means "${pair.uzbek}" in Uzbek.`,
      },
      {
        id: `vocab-${index + 1}-uz-en`,
        text: `Which English word means "${pair.uzbek}"?`,
        correct: pair.english,
        pool: englishPool,
        explanation: `"${pair.uzbek}" means "${pair.english}" in English.`,
      },
    ];
    for (const direction of directions) {
      const wrong = pickDistractors(direction.correct, direction.pool, rng, CHOICE_COUNT - 1);
      if (wrong.length < CHOICE_COUNT - 1) {
        errors.push(`Could not build 4 different options for "${direction.correct}". Check for duplicate translations.`);
        continue;
      }
      const choices = shuffleWithRng([direction.correct, ...wrong], rng);
      const answer = choices.findIndex((choice) => choice.toLowerCase() === direction.correct.toLowerCase());
      if (answer < 0 || !choices.includes(direction.correct)) {
        errors.push(`Could not place the correct answer for "${direction.correct}".`);
        continue;
      }
      if (new Set(choices.map((choice) => choice.toLowerCase())).size !== choices.length) {
        errors.push(`Options for "${direction.correct}" are not different.`);
        continue;
      }
      questions.push({
        id: direction.id,
        type: 'multiple-choice',
        text: direction.text,
        choices,
        answer,
        explanation: direction.explanation,
        difficulty,
        topicId: topicId,
      });
    }
  });

  return { questions, errors, ignoredLines: parsed.ignoredLines, pairCount: parsed.pairs.length };
}
