import { FILL_TEMPLATES } from './fillBlankTemplates';
import { GRAMMAR_RULE_BY_TOPIC } from './grammarRules';
import { ENGLISH_TOPIC_BY_ID } from './topics';
import type { EnglishDifficulty, EnglishQuestionInput } from './types';

/** A grammar template: a prompt with ___ and one correct word plus three wrong options. */
export interface GrammarTemplate {
  id: string;
  topicId: string;
  prompt: string;
  answer: string;
  distractors: [string, string, string];
  explanation: string;
}

/** Deterministic template bank for the 8 grammar topics (4 templates per topic). */
export const GRAMMAR_TEMPLATES: readonly GrammarTemplate[] = [
  // Present Simple
  { id: 'gt-ps-1', topicId: 'grammar-present-simple', prompt: 'She ___ to school by bus every day.', answer: 'goes', distractors: ['go', 'going', 'gone'], explanation: 'With she and a daily routine, add -es: she goes.' },
  { id: 'gt-ps-2', topicId: 'grammar-present-simple', prompt: 'My brother ___ football on Saturdays.', answer: 'plays', distractors: ['play', 'playing', 'played'], explanation: 'He / my brother takes -s in the present simple: plays.' },
  { id: 'gt-ps-3', topicId: 'grammar-present-simple', prompt: 'They ___ not like cold weather.', answer: 'do', distractors: ['does', 'are', 'is'], explanation: 'Use do not with they in the present simple.' },
  { id: 'gt-ps-4', topicId: 'grammar-present-simple', prompt: '___ your father work in a hospital?', answer: 'Does', distractors: ['Do', 'Is', 'Are'], explanation: 'Use does for questions with he / she / it or a singular person.' },
  // Present Continuous
  { id: 'gt-pc-1', topicId: 'grammar-present-continuous', prompt: 'Look! The children ___ in the garden now.', answer: 'are playing', distractors: ['play', 'plays', 'played'], explanation: 'An action happening now uses are + verb-ing.' },
  { id: 'gt-pc-2', topicId: 'grammar-present-continuous', prompt: 'I ___ my homework at the moment.', answer: 'am doing', distractors: ['do', 'does', 'did'], explanation: 'With I and an action now, use am + verb-ing.' },
  { id: 'gt-pc-3', topicId: 'grammar-present-continuous', prompt: 'She ___ a book in her room right now.', answer: 'is reading', distractors: ['reads', 'read', 'reading'], explanation: 'She + is + verb-ing describes what is happening now.' },
  { id: 'gt-pc-4', topicId: 'grammar-present-continuous', prompt: 'We ___ not watching television at the moment.', answer: 'are', distractors: ['is', 'do', 'does'], explanation: 'The negative present continuous for we is are not + verb-ing.' },
  // Past Simple
  { id: 'gt-past-1', topicId: 'grammar-past-simple', prompt: 'Yesterday, we ___ to the science museum.', answer: 'went', distractors: ['go', 'goes', 'going'], explanation: 'Yesterday needs the past simple form: went.' },
  { id: 'gt-past-2', topicId: 'grammar-past-simple', prompt: 'She ___ her homework before dinner last night.', answer: 'finished', distractors: ['finish', 'finishes', 'finishing'], explanation: 'Regular past simple verbs add -ed: finished.' },
  { id: 'gt-past-3', topicId: 'grammar-past-simple', prompt: '___ you see the match on Sunday?', answer: 'Did', distractors: ['Do', 'Does', 'Are'], explanation: 'Past simple questions start with did + base verb.' },
  { id: 'gt-past-4', topicId: 'grammar-past-simple', prompt: 'They ___ not come to the party last week.', answer: 'did', distractors: ['do', 'does', 'were'], explanation: 'The past simple negative is did not + base verb.' },
  // Future Simple
  { id: 'gt-fut-1', topicId: 'grammar-future-simple', prompt: 'Tomorrow, I ___ visit my grandparents.', answer: 'will', distractors: ['am', 'did', 'was'], explanation: 'Use will + base verb for a future plan or prediction.' },
  { id: 'gt-fut-2', topicId: 'grammar-future-simple', prompt: 'She ___ pass the exam because she studied hard.', answer: 'will', distractors: ['is', 'does', 'has'], explanation: 'Will + base verb makes a prediction about the future.' },
  { id: 'gt-fut-3', topicId: 'grammar-future-simple', prompt: 'It is cold. I ___ close the window.', answer: 'will', distractors: ['am', 'did', 'was'], explanation: 'Use will for a quick decision made now.' },
  { id: 'gt-fut-4', topicId: 'grammar-future-simple', prompt: '___ we meet at the library after school?', answer: 'Shall', distractors: ['Do', 'Did', 'Are'], explanation: 'Use shall + base verb to make a suggestion with we.' },
  // Articles
  { id: 'gt-art-1', topicId: 'grammar-articles', prompt: 'I bought ___ apple at the market.', answer: 'an', distractors: ['a', 'the', 'no article'], explanation: 'Apple starts with a vowel sound, so use an.' },
  { id: 'gt-art-2', topicId: 'grammar-articles', prompt: 'She wants to be ___ engineer.', answer: 'an', distractors: ['a', 'the', 'no article'], explanation: 'Engineer starts with a vowel sound, so use an.' },
  { id: 'gt-art-3', topicId: 'grammar-articles', prompt: '___ sun rises in the east.', answer: 'The', distractors: ['A', 'An', 'No article'], explanation: 'There is only one sun, so use the.' },
  { id: 'gt-art-4', topicId: 'grammar-articles', prompt: 'We played ___ basketball after school.', answer: 'no article', distractors: ['a', 'an', 'the'], explanation: 'Sports take no article: play basketball.' },
  // Prepositions
  { id: 'gt-prep-1', topicId: 'grammar-prepositions', prompt: 'The lesson starts ___ 9 o\'clock.', answer: 'at', distractors: ['in', 'on', 'by'], explanation: 'Use at for clock times.' },
  { id: 'gt-prep-2', topicId: 'grammar-prepositions', prompt: 'My birthday is ___ August.', answer: 'in', distractors: ['at', 'on', 'to'], explanation: 'Use in for months.' },
  { id: 'gt-prep-3', topicId: 'grammar-prepositions', prompt: 'We have a test ___ Monday.', answer: 'on', distractors: ['in', 'at', 'by'], explanation: 'Use on for days and dates.' },
  { id: 'gt-prep-4', topicId: 'grammar-prepositions', prompt: 'The keys are ___ the table.', answer: 'on', distractors: ['in', 'at', 'to'], explanation: 'Use on for a surface.' },
  // Modal Verbs
  { id: 'gt-mod-1', topicId: 'grammar-modal-verbs', prompt: 'You ___ wear a helmet when you ride a bike. It is the rule.', answer: 'must', distractors: ['may', 'can', 'could'], explanation: 'Must shows a strong obligation or rule.' },
  { id: 'gt-mod-2', topicId: 'grammar-modal-verbs', prompt: 'My sister ___ play the piano very well.', answer: 'can', distractors: ['cans', 'can to', 'to can'], explanation: 'Can + base verb shows ability. Do not add -s or to.' },
  { id: 'gt-mod-3', topicId: 'grammar-modal-verbs', prompt: 'You look tired. You ___ take a rest.', answer: 'should', distractors: ['must not', 'cannot', 'are'], explanation: 'Should gives advice.' },
  { id: 'gt-mod-4', topicId: 'grammar-modal-verbs', prompt: '___ I open the window, please?', answer: 'May', distractors: ['Must', 'Should', 'Do'], explanation: 'May asks for permission politely.' },
  // Comparatives and Superlatives
  { id: 'gt-comp-1', topicId: 'grammar-comparatives-superlatives', prompt: 'A train is ___ than a bus.', answer: 'faster', distractors: ['fast', 'fastest', 'more fast'], explanation: 'Short adjectives take -er before than: faster.' },
  { id: 'gt-comp-2', topicId: 'grammar-comparatives-superlatives', prompt: 'This is the ___ book in the library.', answer: 'most interesting', distractors: ['more interesting', 'interesting', 'interestingest'], explanation: 'Long adjectives use the most for the superlative.' },
  { id: 'gt-comp-3', topicId: 'grammar-comparatives-superlatives', prompt: 'My bag is ___ than yours.', answer: 'heavier', distractors: ['heavy', 'heaviest', 'more heavy'], explanation: 'Heavy changes y to i and adds -er: heavier.' },
  { id: 'gt-comp-4', topicId: 'grammar-comparatives-superlatives', prompt: 'She is the ___ student in our class.', answer: 'tallest', distractors: ['taller', 'tall', 'most tall'], explanation: 'Short adjectives use the -est for the superlative: the tallest.' },
];

export const GRAMMAR_TEMPLATE_BY_ID: Readonly<Record<string, GrammarTemplate>> = Object.fromEntries(
  GRAMMAR_TEMPLATES.map((template) => [template.id, template]),
);

function makeRng(seed?: number): () => number {
  if (seed === undefined) return Math.random;
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

export function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function buildQuestion(
  template: GrammarTemplate,
  kind: 'grammar' | 'fill',
  rng: () => number,
  index: number,
): EnglishQuestionInput {
  const difficulty: EnglishDifficulty = ENGLISH_TOPIC_BY_ID[template.topicId]?.difficulty ?? 'medium';
  const rule = GRAMMAR_RULE_BY_TOPIC[template.topicId];
  const choices = shuffleWithRng([template.answer, ...template.distractors], rng);
  const answer = choices.findIndex((choice) => choice.toLowerCase() === template.answer.toLowerCase());
  return {
    id: `${kind}-${template.topicId.replace(/^grammar-/, '')}-${index + 1}`,
    type: kind === 'fill' ? 'fill-in-blank' : 'multiple-choice',
    text: template.prompt,
    choices,
    answer,
    explanation: `${template.explanation}${rule ? ` Rule: ${rule.rule}` : ''}`,
    difficulty,
    topicId: template.topicId,
  };
}

export interface GeneratorOptions {
  /** Fixed seed for tests or repeatable class sets. When omitted, options are shuffled randomly. */
  seed?: number;
}

/** Builds grammar questions for one topic or all topics. Every answer index matches its shuffled choices. */
export function generateGrammarQuestions(topicId?: string, options: GeneratorOptions = {}): EnglishQuestionInput[] {
  const rng = makeRng(options.seed);
  const templates = GRAMMAR_TEMPLATES.filter((template) => !topicId || template.topicId === topicId);
  return templates.map((template, index) => buildQuestion(template, 'grammar', rng, index));
}

/** Builds fill-in-the-blank questions from fixed templates only. Never uses uploaded text. */
export function generateFillBlankQuestions(topicId?: string, options: GeneratorOptions = {}): EnglishQuestionInput[] {
  const rng = makeRng(options.seed);
  const templates = FILL_TEMPLATES.filter((template) => !topicId || template.topicId === topicId);
  return templates.map((template, index) => buildQuestion(template, 'fill', rng, index));
}

