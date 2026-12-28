import type { GrammarTemplate } from './grammarTemplates';

/** Fill-in-the-blank templates with answer options. These are fixed and are not built from uploaded text. */
export const FILL_TEMPLATES: readonly GrammarTemplate[] = [
  { id: 'fb-1', topicId: 'grammar-present-simple', prompt: 'Every morning, my mother ___ breakfast for the family.', answer: 'makes', distractors: ['make', 'making', 'made'], explanation: 'A daily routine with my mother (she) takes -s: makes.' },
  { id: 'fb-2', topicId: 'grammar-present-continuous', prompt: 'Be quiet! The baby ___ now.', answer: 'is sleeping', distractors: ['sleeps', 'slept', 'sleep'], explanation: 'An action happening now uses is + verb-ing.' },
  { id: 'fb-3', topicId: 'grammar-past-simple', prompt: 'We ___ a great film at the cinema last Friday.', answer: 'watched', distractors: ['watch', 'watches', 'watching'], explanation: 'Last Friday needs the past simple: watched.' },
  { id: 'fb-4', topicId: 'grammar-future-simple', prompt: 'I think our team ___ win the game tomorrow.', answer: 'will', distractors: ['did', 'was', 'is'], explanation: 'A prediction with think uses will + base verb.' },
  { id: 'fb-5', topicId: 'grammar-articles', prompt: 'There is ___ orange in my lunch box.', answer: 'an', distractors: ['a', 'the', 'no article'], explanation: 'Orange starts with a vowel sound, so use an.' },
  { id: 'fb-6', topicId: 'grammar-prepositions', prompt: 'The cat is hiding ___ the bed.', answer: 'under', distractors: ['on', 'at', 'from'], explanation: 'Under describes a position below something.' },
  { id: 'fb-7', topicId: 'grammar-modal-verbs', prompt: 'You ___ be late for the exam. It starts at nine.', answer: 'must not', distractors: ['may', 'could', 'can'], explanation: 'Must not shows a strong rule against being late.' },
  { id: 'fb-8', topicId: 'grammar-comparatives-superlatives', prompt: 'Yesterday was ___ than today.', answer: 'colder', distractors: ['cold', 'coldest', 'more cold'], explanation: 'Short adjectives take -er before than: colder.' },
  { id: 'fb-9', topicId: 'vocab-everyday', prompt: 'I ___ the bus at 7:30 every morning to get to work.', answer: 'take', distractors: ['takes', 'taking', 'taken'], explanation: 'Take a bus is a common everyday phrase. With I, use take.' },
  { id: 'fb-10', topicId: 'vocab-school', prompt: 'Please write your name at the top of the ___ before you start the test.', answer: 'paper', distractors: ['library', 'playground', 'canteen'], explanation: 'You write your name on the paper or test sheet.' },
];
