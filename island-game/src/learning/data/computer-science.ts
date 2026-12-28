import type { LearningTopic } from '../types';

/** Computer Science topics: complete lessons and five-question quizzes. */
export const COMPUTER_SCIENCE_TOPICS: LearningTopic[] = [
  {
    id: 'cs-programming',
    subjectId: 'computer-science',
    title: 'Programming Basics',
    description: 'Learn what algorithms, variables, loops and conditions do in every program.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    lesson: {
      title: 'Programming Basics',
      explanation:
        'A computer program is a list of instructions that tells a computer what to do. Programming is the skill of writing those instructions clearly and correctly.',
      objectives: [
        'Define algorithm, variable, condition and loop.',
        'Recognize the basic building blocks of a program.',
        'Explain why clear steps matter for a computer.',
      ],
      sections: [
        {
          heading: 'Algorithms and sequence',
          paragraphs: [
            'An algorithm is a step-by-step set of instructions for solving a problem or completing a task. A recipe is a familiar example: it lists steps in the right order.',
            'Computers follow instructions in sequence, one after another. If the steps are in the wrong order, the result may be wrong even when every step is correct on its own.',
          ],
        },
        {
          heading: 'Variables and values',
          paragraphs: [
            'A variable is a named box that stores a value. You can store numbers, text or other data in it, and you can change the value later. For example, score = 10 stores 10 in the variable score.',
            'Good variable names describe what they hold, such as playerName or totalScore. This makes programs easier to read and fix.',
          ],
        },
        {
          heading: 'Conditions and loops',
          paragraphs: [
            'An if statement runs a block of code only when a condition is true. If it is raining, take an umbrella. Conditions let programs make decisions.',
            'A loop repeats instructions. A for loop repeats a set number of times, while a while loop repeats as long as a condition stays true. Loops save you from writing the same line many times.',
          ],
        },
      ],
      examples: [
        {
          title: 'An everyday algorithm',
          problem: 'Write the steps to make a sandwich in the correct order.',
          solution: '1. Take two slices of bread. 2. Spread filling on one slice. 3. Place the other slice on top. 4. Cut the sandwich in half.',
        },
        {
          title: 'A condition and a loop',
          problem: 'Describe an algorithm that prints "Good job!" three times.',
          solution: 'Use a loop that repeats three times. Inside the loop, print "Good job!". The loop repeats the same instruction without writing it three separate times.',
        },
      ],
      keyConcepts: [
        'An algorithm is a step-by-step solution.',
        'A variable stores a value under a name.',
        'If statements choose whether code runs.',
        'Loops repeat code to avoid duplication.',
      ],
    },
    quiz: [
      {
        id: 'cs-programming-q1',
        topicId: 'cs-programming',
        type: 'multiple-choice',
        text: 'What is an algorithm?',
        choices: [
          'A step-by-step list of instructions to solve a problem',
          'A type of computer screen',
          'A programming language',
          'A piece of hardware',
        ],
        answer: 0,
        explanation: 'An algorithm is a clear sequence of steps for solving a problem or completing a task.',
        difficulty: 'easy',
      },
      {
        id: 'cs-programming-q2',
        topicId: 'cs-programming',
        type: 'multiple-choice',
        text: 'Which structure repeats a block of code?',
        choices: ['A variable', 'A loop', 'A comment', 'A string'],
        answer: 1,
        explanation: 'A loop repeats instructions, either a set number of times or while a condition is true.',
        difficulty: 'easy',
      },
      {
        id: 'cs-programming-q3',
        topicId: 'cs-programming',
        type: 'true-false',
        text: 'A variable is a named place to store a value that can change.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'A variable has a name and stores a value. The value can be read and changed while the program runs.',
        difficulty: 'easy',
      },
      {
        id: 'cs-programming-q4',
        topicId: 'cs-programming',
        type: 'multiple-choice',
        text: 'Which statement runs code only when a condition is true?',
        choices: ['A loop', 'A variable', 'An if statement', 'A comment'],
        answer: 2,
        explanation: 'An if statement checks a condition and runs its code block only when the condition is true.',
        difficulty: 'medium',
      },
      {
        id: 'cs-programming-q5',
        topicId: 'cs-programming',
        type: 'multiple-choice',
        text: 'What is a bug in a program?',
        choices: ['A helpful comment', 'A mistake that makes the program behave incorrectly', 'A type of loop', 'A saved file'],
        answer: 1,
        explanation: 'A bug is a mistake in code that causes the program to do something different from what was intended.',
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'cs-python',
    subjectId: 'computer-science',
    title: 'Python Basics',
    description: 'Read and write simple Python programs with variables, print and if statements.',
    difficulty: 'easy',
    estimatedMinutes: 12,
    prerequisites: ['cs-programming'],
    lesson: {
      title: 'Python Basics',
      explanation:
        'Python is a popular programming language known for clear, readable code. Small Python programs use variables to store data, print to show results and if statements to make decisions.',
      objectives: [
        'Use print() to display output and variables to store values.',
        'Explain why indentation matters in Python.',
        'Read simple expressions and if statements in Python.',
      ],
      sections: [
        {
          heading: 'Your first Python lines',
          paragraphs: [
            'In Python, print("Hello!") shows the text Hello! on the screen. Text inside quotes is called a string. A variable is created with an equals sign, as in score = 7.',
            'Python uses ** for powers, so 2 ** 3 means 2 to the power of 3, which is 8. Division uses / and multiplication uses *.',
          ],
        },
        {
          heading: 'Making decisions with if',
          paragraphs: [
            'An if statement runs a block of code when a condition is true. In Python, the condition ends with a colon and the next line is indented with spaces.',
            'Indentation tells Python which lines belong inside the if or loop. For example, if score >= 10: print("Great!") runs the print only when the condition is true.',
          ],
        },
        {
          heading: 'Common tasks',
          paragraphs: [
            'input() reads text typed by the user. To do math with that text, convert it with int() for a whole number or float() for a decimal number.',
            'len("island") returns 6 because the word has six letters. Careful counting and clear variable names help prevent small bugs.',
          ],
        },
      ],
      examples: [
        {
          title: 'Four lines of Python',
          problem: 'What does this program show? score = 3; score = score + 2; print(score)',
          solution: 'The variable score starts at 3. Then 2 is added, so score becomes 5. The program prints 5.',
        },
        {
          title: 'An if statement',
          problem: 'When does print("Pass") run? if points >= 60: print("Pass")',
          solution: 'It runs only when points is at least 60. If points is 59 or lower, the indented print line is skipped.',
        },
      ],
      keyConcepts: [
        'print() shows output on the screen.',
        'Variables are assigned with =, as in score = 7.',
        'Indentation groups code inside if statements and loops.',
        '** means power, and len() counts characters in a string.',
      ],
    },
    quiz: [
      {
        id: 'cs-python-q1',
        topicId: 'cs-python',
        type: 'multiple-choice',
        text: 'Which Python statement shows text on the screen?',
        choices: ['print("Hello")', 'echo "Hello"', 'console.log("Hello")', 'show "Hello"'],
        answer: 0,
        explanation: 'Python uses print() to display text. echo, console.log and show are not Python print statements.',
        difficulty: 'easy',
      },
      {
        id: 'cs-python-q2',
        topicId: 'cs-python',
        type: 'true-false',
        text: 'In Python, indentation (spaces at the start of a line) is used to group code inside an if or a loop.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'Python uses indentation to show which lines belong inside an if statement, loop or function.',
        difficulty: 'easy',
      },
      {
        id: 'cs-python-q3',
        topicId: 'cs-python',
        type: 'multiple-choice',
        text: 'What does the expression 2 ** 3 evaluate to in Python?',
        choices: ['6', '8', '9', '5'],
        answer: 1,
        explanation: 'The ** operator means power. 2 ** 3 = 2 × 2 × 2 = 8.',
        difficulty: 'medium',
      },
      {
        id: 'cs-python-q4',
        topicId: 'cs-python',
        type: 'multiple-choice',
        text: 'Which line correctly assigns the number 7 to a variable named score?',
        choices: ['score := 7', 'int score = 7', 'score = 7', '7 = score'],
        answer: 2,
        explanation: 'In Python, the variable name goes on the left of = and the value goes on the right: score = 7.',
        difficulty: 'medium',
      },
      {
        id: 'cs-python-q5',
        topicId: 'cs-python',
        type: 'multiple-choice',
        text: 'What is the result of len("island") in Python?',
        choices: ['6', '5', '7', '"island"'],
        answer: 0,
        explanation: 'len() counts the characters in the string. "island" has 6 letters, so the result is 6.',
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'cs-algorithms',
    subjectId: 'computer-science',
    title: 'Algorithms in Action',
    description: 'Compare linear and binary search and see why sorted data matters.',
    difficulty: 'medium',
    estimatedMinutes: 12,
    prerequisites: ['cs-programming'],
    lesson: {
      title: 'Algorithms in Action',
      explanation:
        'An algorithm is a clear set of steps for solving a problem. Different algorithms can solve the same problem, but one may be much faster than another when the data grows.',
      objectives: [
        'Describe how linear search works.',
        'Explain when binary search can be used and why it is faster.',
        'Recognize that sorting puts data in a useful order.',
      ],
      sections: [
        {
          heading: 'Linear search',
          paragraphs: [
            'Linear search checks items one at a time from the start of a list until it finds the target or reaches the end. It works on any list, sorted or unsorted.',
            'If a list has n items, linear search may need up to n checks. That is fine for small lists, but slow for very large ones.',
          ],
        },
        {
          heading: 'Binary search',
          paragraphs: [
            'Binary search works only on a sorted list. It checks the middle item. If the target is smaller, it searches the left half; if it is larger, it searches the right half. Each check throws away about half of the remaining items.',
            'Because the list halves each time, binary search needs far fewer checks than linear search on large lists. Keeping the list sorted is important: if the order is wrong, the halving logic will not work.',
          ],
        },
        {
          heading: 'Sorting and efficiency',
          paragraphs: [
            'A sorting algorithm rearranges items into order, such as from smallest to largest. Sorted lists are easier to search and easier for people to read.',
            'In computer science, we describe how the work grows as the input grows. An algorithm that needs many more steps for slightly larger inputs will feel slow quickly.',
          ],
        },
      ],
      examples: [
        {
          title: 'Linear search step by step',
          problem: 'Find 7 in the list [3, 9, 7, 1] using linear search.',
          solution: 'Check 3 (no), check 9 (no), check 7 (yes). Linear search stops after 3 checks.',
        },
        {
          title: 'Binary search in a sorted list',
          problem: 'Find 8 in the sorted list [1, 3, 5, 7, 8, 10, 12] using binary search.',
          solution: 'Check the middle item, 7. Since 8 is larger, search the right half [8, 10, 12]. Check 10: 8 is smaller, so check 8. Found in 3 checks.',
        },
      ],
      keyConcepts: [
        'Linear search checks items one by one and works on any list.',
        'Binary search checks the middle and discards half the remaining list each time.',
        'Binary search requires a sorted list.',
        'Sorting puts data in order and makes searching easier.',
      ],
    },
    quiz: [
      {
        id: 'cs-algorithms-q1',
        topicId: 'cs-algorithms',
        type: 'multiple-choice',
        text: 'What does a linear search do?',
        choices: [
          'Checks items one by one from the start until it finds the target',
          'Sorts the list from smallest to largest',
          'Halves the list before every check',
          'Deletes the target from the list',
        ],
        answer: 0,
        explanation: 'Linear search checks each item in turn from the start until it finds the target or reaches the end.',
        difficulty: 'easy',
      },
      {
        id: 'cs-algorithms-q2',
        topicId: 'cs-algorithms',
        type: 'multiple-choice',
        text: 'Which list must be sorted before a binary search can work?',
        choices: ['Any list', 'Only a list with one item', 'A list sorted in order', 'A list of text only'],
        answer: 2,
        explanation: 'Binary search decides which half to keep by comparing with the middle item, so the list must be sorted.',
        difficulty: 'medium',
      },
      {
        id: 'cs-algorithms-q3',
        topicId: 'cs-algorithms',
        type: 'true-false',
        text: 'Binary search usually needs fewer checks than linear search on a large, sorted list.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'Binary search throws away about half of the remaining items with each check, so it needs far fewer checks.',
        difficulty: 'medium',
      },
      {
        id: 'cs-algorithms-q4',
        topicId: 'cs-algorithms',
        type: 'multiple-choice',
        text: 'Which algorithm puts a list of numbers in order from smallest to largest?',
        choices: ['A sorting algorithm', 'A delete operation', 'A variable declaration', 'A print statement'],
        answer: 0,
        explanation: 'A sorting algorithm rearranges items into order, such as smallest to largest.',
        difficulty: 'medium',
      },
      {
        id: 'cs-algorithms-q5',
        topicId: 'cs-algorithms',
        type: 'multiple-choice',
        text: 'What is the main advantage of binary search over linear search on a large sorted list?',
        choices: [
          'It uses fewer comparisons to find the target',
          'It works without comparing values',
          'It sorts the list automatically',
          'It can find any item in zero steps',
        ],
        answer: 0,
        explanation: 'Binary search removes about half of the remaining items at each step, so it usually finds the target with fewer comparisons.',
        difficulty: 'medium',
      },
    ],
  },
];
