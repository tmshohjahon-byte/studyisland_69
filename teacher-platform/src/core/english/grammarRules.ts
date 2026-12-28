/** English grammar rules, stored separately from the templates and the UI. */

export interface GrammarRule {
  topicId: string;
  title: string;
  rule: string;
  commonMistake: string;
}

export const GRAMMAR_RULES: readonly GrammarRule[] = [
  {
    topicId: 'grammar-present-simple',
    title: 'Present Simple',
    rule: 'Use the base verb for I, you, we and they. Add -s or -es for he, she and it. Use do / does for questions and negatives.',
    commonMistake: 'Do not forget the -s for he, she and it: "She plays", not "She play".',
  },
  {
    topicId: 'grammar-present-continuous',
    title: 'Present Continuous',
    rule: 'Use am / is / are + verb-ing for actions happening now or around now.',
    commonMistake: 'Do not drop "be": say "He is reading", not "He reading".',
  },
  {
    topicId: 'grammar-past-simple',
    title: 'Past Simple',
    rule: 'Use the past form of the verb for finished actions. Regular verbs add -ed. Questions and negatives use did + base verb.',
    commonMistake: 'After did, use the base verb: "Did you go?", not "Did you went?".',
  },
  {
    topicId: 'grammar-future-simple',
    title: 'Future Simple',
    rule: 'Use will + base verb for predictions, promises and quick decisions. Use shall mainly with I and we in questions.',
    commonMistake: 'Do not add -s or -ed to the verb after will: "She will come", not "She will comes".',
  },
  {
    topicId: 'grammar-articles',
    title: 'Articles',
    rule: 'Use a before a consonant sound and an before a vowel sound. Use the for a specific thing. Do not use an article with most general plural or uncountable nouns.',
    commonMistake: 'Choose the article by sound, not spelling: "an hour", "a university".',
  },
  {
    topicId: 'grammar-prepositions',
    title: 'Prepositions',
    rule: 'Use in for months, years and long periods; on for days and dates; at for clock times and exact points. Use in for enclosed spaces, on for surfaces and at for a point.',
    commonMistake: 'Use "on Monday", "in July", "at 7 o\'clock". Do not swap them.',
  },
  {
    topicId: 'grammar-modal-verbs',
    title: 'Modal Verbs',
    rule: 'Use a modal (can, could, should, must, may) + base verb with no -s and no to. They show ability, advice, obligation, permission or possibility.',
    commonMistake: 'Never add -s or to after a modal: "She can swim", not "She cans swim" or "She can to swim".',
  },
  {
    topicId: 'grammar-comparatives-superlatives',
    title: 'Comparatives and Superlatives',
    rule: 'Short adjectives take -er / -est. Longer adjectives use more / most. Use than after a comparative. Use the before a superlative.',
    commonMistake: 'Do not use both -er and more: say "easier", not "more easier".',
  },
];

export const GRAMMAR_RULE_BY_TOPIC: Readonly<Record<string, GrammarRule>> = Object.fromEntries(
  GRAMMAR_RULES.map((rule) => [rule.topicId, rule]),
);
