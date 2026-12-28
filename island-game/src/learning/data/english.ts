import type { LearningTopic } from '../types';

/** English topics: complete lessons and five-question quizzes. */
export const ENGLISH_TOPICS: LearningTopic[] = [
  {
    id: 'english-vocabulary',
    subjectId: 'english',
    title: 'Vocabulary in Context',
    description: 'Use context clues, word parts and synonyms to work out word meanings.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    lesson: {
      title: 'Vocabulary in Context',
      explanation:
        'You do not need a dictionary to understand every new word. Context clues and word parts help you make a smart guess about what a word means while you read.',
      objectives: [
        'Use nearby words and sentences as context clues.',
        'Recognize common prefixes and suffixes that change meaning.',
        'Choose precise words and synonyms that fit the sentence.',
      ],
      sections: [
        {
          heading: 'Using context clues',
          paragraphs: [
            'Context clues are the words, phrases and sentences around an unfamiliar word. They can give a definition, an example, a contrast or a cause-and-effect hint.',
            'Read the whole sentence: "The trail was narrow, so only one hiker could pass at a time." The result "only one hiker could pass" tells you that narrow means not wide.',
          ],
        },
        {
          heading: 'Word parts',
          paragraphs: [
            'Many English words are built from prefixes, roots and suffixes. A prefix comes at the start: pre- means before, un- means not, and re- means again. A suffix comes at the end: -ful means full of, and -less means without.',
            'If you know that pre- means before, you can work out that a preview is a look before the main event, and a pregame meeting happens before the game.',
          ],
        },
        {
          heading: 'Choosing precise words',
          paragraphs: [
            'A synonym is a word with a similar meaning, but synonyms often differ in strength or tone. Rapid and fast both mean quick, while rapid often sounds more formal or more intense.',
            'A generous person is willing to share and help others. Matching a word to the situation helps you understand both the word and the writer\'s meaning.',
          ],
        },
      ],
      examples: [
        {
          title: 'Context clue for a new word',
          problem: 'Read: "The generous student shared her notes with the whole class." What does generous mean here?',
          solution: 'Sharing notes with the whole class is a helpful, giving action. Generous means willing to share and help others.',
        },
        {
          title: 'Prefix power',
          problem: 'What does the word preview mean?',
          solution: 'The prefix pre- means before. A preview is a chance to see something before it is shown to everyone.',
        },
      ],
      keyConcepts: [
        'Context clues are nearby words that help explain an unfamiliar word.',
        'Prefixes go at the start of words; suffixes go at the end.',
        'Synonyms have similar meanings but can differ in strength or tone.',
        'Test your guessed meaning by reading the whole sentence again.',
      ],
    },
    quiz: [
      {
        id: 'english-vocab-q1',
        topicId: 'english-vocabulary',
        type: 'multiple-choice',
        text: 'Read: "The trail was narrow, so only one hiker could pass at a time." What does "narrow" mean?',
        choices: ['Wide', 'Long', 'Not wide', 'Steep'],
        answer: 2,
        explanation: 'Only one hiker could pass at a time, so the trail was not wide. Narrow means not wide.',
        difficulty: 'easy',
      },
      {
        id: 'english-vocab-q2',
        topicId: 'english-vocabulary',
        type: 'multiple-choice',
        text: 'What does the prefix "pre-" mean in the word "preview"?',
        choices: ['After', 'Before', 'Against', 'Again'],
        answer: 1,
        explanation: 'The prefix pre- means before. A preview lets you see something before others do.',
        difficulty: 'medium',
      },
      {
        id: 'english-vocab-q3',
        topicId: 'english-vocabulary',
        type: 'true-false',
        text: 'A context clue is a word or phrase nearby that helps you work out the meaning of an unfamiliar word.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'Context clues are the nearby words and sentences that help you understand an unfamiliar word.',
        difficulty: 'medium',
      },
      {
        id: 'english-vocab-q4',
        topicId: 'english-vocabulary',
        type: 'multiple-choice',
        text: 'Which word is the best synonym for "rapid"?',
        choices: ['Slow', 'Fast', 'Quiet', 'Large'],
        answer: 1,
        explanation: 'Rapid means very quick, so fast is the closest synonym.',
        difficulty: 'easy',
      },
      {
        id: 'english-vocab-q5',
        topicId: 'english-vocabulary',
        type: 'multiple-choice',
        text: 'Read: "The generous student shared her notes with the whole class." What does "generous" mean?',
        choices: ['Willing to share and help others', 'Careless with time', 'Angry about a test', 'Afraid of school'],
        answer: 0,
        explanation: 'The student shared her notes with everyone, which shows generosity: being willing to share and help others.',
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'english-grammar',
    subjectId: 'english',
    title: 'Grammar and Sentences',
    description: 'Build complete sentences and fix fragments, run-ons and comma mistakes.',
    difficulty: 'medium',
    estimatedMinutes: 10,
    lesson: {
      title: 'Grammar and Sentences',
      explanation:
        'A clear sentence tells the reader who or what is doing something and what is happening. Grammar helps your ideas arrive clearly and correctly.',
      objectives: [
        'Identify the subject and predicate of a sentence.',
        'Recognize and fix sentence fragments and run-on sentences.',
        'Use commas correctly in lists and around extra information.',
      ],
      sections: [
        {
          heading: 'Complete sentences',
          paragraphs: [
            'Every complete sentence needs a subject and a predicate. The subject tells who or what the sentence is about. The predicate tells what the subject is or does.',
            'In "The dog barks at the mail carrier," the complete subject is "The dog" and the complete predicate is "barks at the mail carrier." Together they express a complete thought.',
          ],
        },
        {
          heading: 'Fragments and run-ons',
          paragraphs: [
            'A sentence fragment is missing a subject, a predicate or a complete thought. "Because it was raining." and "Running down the hill." are fragments because they do not stand alone.',
            'A run-on sentence joins two independent clauses without the right punctuation or connector. "I was tired I went to bed early" is a run-on. Fix it with a period, a semicolon or a comma plus a conjunction: "I was tired, so I went to bed early."',
          ],
        },
        {
          heading: 'Commas',
          paragraphs: [
            'Commas separate items in a list, join two complete ideas with a conjunction, and set off extra information that could be removed.',
            'In "My sister, a good cook, made dinner," the words "a good cook" are extra information about "my sister." Put a comma on both sides so the sentence stays clear.',
          ],
        },
      ],
      examples: [
        {
          title: 'Finding the subject and predicate',
          problem: 'Find the subject and predicate in "The red boat floats on the lake."',
          solution: 'The complete subject is "The red boat." The complete predicate is "floats on the lake." The sentence is complete.',
        },
        {
          title: 'Fixing a run-on',
          problem: 'Fix: "I was tired I went to bed early."',
          solution: 'Add a comma and a connecting word: "I was tired, so I went to bed early." Or use two sentences with a period.',
        },
      ],
      keyConcepts: [
        'A complete sentence has a subject, a predicate and a complete thought.',
        'A fragment is missing a necessary part of a sentence.',
        'A run-on joins two complete ideas without the right punctuation or connector.',
        'Use commas for lists, joining ideas with a conjunction, and extra information.',
      ],
    },
    quiz: [
      {
        id: 'english-grammar-q1',
        topicId: 'english-grammar',
        type: 'multiple-choice',
        text: 'Which sentence has a complete subject and a complete predicate?',
        choices: [
          'Because it was raining.',
          'Running down the hill.',
          'The dog barks at the mail carrier.',
          'The big red ball.',
        ],
        answer: 2,
        explanation: 'The dog barks at the mail carrier has a subject (The dog) and a predicate (barks at the mail carrier). The other options are fragments.',
        difficulty: 'easy',
      },
      {
        id: 'english-grammar-q2',
        topicId: 'english-grammar',
        type: 'true-false',
        text: 'A sentence fragment is a group of words that is missing a subject, a predicate, or a complete thought.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'A fragment cannot stand alone because it is missing a subject, a predicate or a complete thought.',
        difficulty: 'medium',
      },
      {
        id: 'english-grammar-q3',
        topicId: 'english-grammar',
        type: 'multiple-choice',
        text: 'Which sentence is a run-on sentence?',
        choices: [
          'I was tired, so I went to bed early.',
          'I was tired I went to bed early.',
          'After dinner, we walked home.',
          'She read a book.',
        ],
        answer: 1,
        explanation: 'I was tired I went to bed early joins two complete ideas with no punctuation or connecting word, so it is a run-on.',
        difficulty: 'medium',
      },
      {
        id: 'english-grammar-q4',
        topicId: 'english-grammar',
        type: 'multiple-choice',
        text: 'Which sentence uses commas correctly?',
        choices: [
          'My sister a good cook made dinner.',
          'My sister, a good cook, made dinner.',
          'My sister a good cook, made dinner.',
          'My sister, a good cook made dinner.',
        ],
        answer: 1,
        explanation: 'The extra information "a good cook" needs a comma on both sides: My sister, a good cook, made dinner.',
        difficulty: 'medium',
      },
      {
        id: 'english-grammar-q5',
        topicId: 'english-grammar',
        type: 'multiple-choice',
        text: 'Which punctuation correctly joins two independent clauses?',
        choices: [
          'I like tea, but my sister likes coffee.',
          'I like tea but, my sister likes coffee.',
          'I like tea but my sister, likes coffee.',
          'I like tea but my sister likes coffee,',
        ],
        answer: 0,
        explanation: 'A comma comes before the conjunction that joins two complete ideas: I like tea, but my sister likes coffee.',
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'english-reading',
    subjectId: 'english',
    title: 'Reading Comprehension',
    description: 'Find the main idea, support inferences with evidence and follow the sequence of a text.',
    difficulty: 'medium',
    estimatedMinutes: 12,
    lesson: {
      title: 'Reading Comprehension',
      explanation:
        'Reading comprehension is more than reading every word. Good readers find the main idea, notice how ideas are connected and use evidence to support their thinking.',
      objectives: [
        'Identify the main idea and supporting details.',
        'Make inferences that are supported by evidence from the text.',
        'Recognize sequence and how one event leads to another.',
      ],
      sections: [
        {
          heading: 'Main idea and details',
          paragraphs: [
            'The main idea is the most important point the writer wants you to understand. Supporting details are facts, examples or reasons that explain or prove the main idea.',
            'Ask yourself: what is this paragraph mostly about? A single sentence can give the main idea, but sometimes you must put several details together to state it in your own words.',
          ],
        },
        {
          heading: 'Inferences and evidence',
          paragraphs: [
            'An inference is a conclusion you reach by combining what the text says with what you already know. It is more than a guess because the text must support it.',
            'If a character stands under an umbrella and looks at dark clouds, you can infer that it is probably raining or about to rain. The umbrella and clouds are evidence for that conclusion.',
          ],
        },
        {
          heading: 'Sequence and structure',
          paragraphs: [
            'The order in which events happen is called the sequence. Words such as first, then, after and finally signal the order.',
            'Authors also compare ideas, show cause and effect, or state a problem and solution. Recognizing these patterns helps you follow the text and remember it better.',
          ],
        },
      ],
      examples: [
        {
          title: 'Main idea practice',
          problem: 'Read: "Bees do more than make honey. They carry pollen from flower to flower, which helps many plants produce fruit and seeds." What is the main idea?',
          solution: 'Bees help plants reproduce by carrying pollen. The honey detail is secondary; the paragraph focuses on pollination.',
        },
        {
          title: 'Inference from evidence',
          problem: 'A character\'s hands shake before a speech and they forget where to stand. What can you infer?',
          solution: 'The character is likely nervous. Shaking hands and forgetting where to stand are evidence for that inference.',
        },
      ],
      keyConcepts: [
        'The main idea is the most important point of a text.',
        'Supporting details explain or prove the main idea.',
        'An inference is a conclusion supported by evidence from the text.',
        'Sequence words show the order of events.',
      ],
    },
    quiz: [
      {
        id: 'english-reading-q1',
        topicId: 'english-reading',
        type: 'multiple-choice',
        text: 'What is the main idea of a text?',
        choices: [
          'The first sentence only',
          'A list of every detail',
          'The most important point the author wants to share',
          'The name of the author',
        ],
        answer: 2,
        explanation: 'The main idea is the most important point the author wants you to understand. Details support it.',
        difficulty: 'easy',
      },
      {
        id: 'english-reading-q2',
        topicId: 'english-reading',
        type: 'multiple-choice',
        text: 'A character stands under an umbrella and looks at dark clouds. What can you infer?',
        choices: ['It is probably raining or about to rain', 'It is a sunny day', 'The character is at the beach', 'The character is sleeping'],
        answer: 0,
        explanation: 'An umbrella and dark clouds are evidence that rain is likely.',
        difficulty: 'medium',
      },
      {
        id: 'english-reading-q3',
        topicId: 'english-reading',
        type: 'true-false',
        text: 'An inference should be supported by details or evidence from the text.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'An inference is more than a guess. It must be supported by clues or evidence in the text.',
        difficulty: 'medium',
      },
      {
        id: 'english-reading-q4',
        topicId: 'english-reading',
        type: 'multiple-choice',
        text: 'Which detail best supports the idea that a character is nervous?',
        choices: [
          'Their hands shake before the speech and they forget where to stand.',
          'They wear a blue shirt.',
          'They live near the school.',
          'They have a dog.',
        ],
        answer: 0,
        explanation: 'Shaking hands and forgetting where to stand are signs of nervousness. The other details do not show how the character feels.',
        difficulty: 'medium',
      },
      {
        id: 'english-reading-q5',
        topicId: 'english-reading',
        type: 'true-false',
        text: 'The order of events in a story is called the sequence.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'Sequence is the order in which events happen. Words such as first, then and finally signal sequence.',
        difficulty: 'easy',
      },
    ],
  },
];
