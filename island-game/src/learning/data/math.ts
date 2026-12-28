import type { LearningTopic } from '../types';

/** Mathematics topics: complete lessons and five-question quizzes. */
export const MATH_TOPICS: LearningTopic[] = [
  {
    id: 'math-algebra',
    subjectId: 'math',
    title: 'Algebra Basics',
    description: 'Use variables, expressions and like terms to describe patterns and find unknown values.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    lesson: {
      title: 'Algebra Basics',
      explanation:
        'Algebra uses letters and symbols to stand for numbers. It helps us write rules, describe patterns and solve problems when some information is unknown.',
      objectives: [
        'Identify variables, coefficients and constants in an expression.',
        'Translate simple word phrases into algebraic expressions.',
        'Simplify expressions by combining like terms.',
      ],
      sections: [
        {
          heading: 'Variables, coefficients and constants',
          paragraphs: [
            'A variable is a letter, such as x or y, that represents a number we do not know yet or a number that can change. In 5y + 2, the letter y is the variable.',
            'The number that multiplies a variable is called the coefficient. In 5y + 2, the coefficient is 5. A constant is a number on its own, like 2, because its value does not change.',
          ],
        },
        {
          heading: 'Writing and simplifying expressions',
          paragraphs: [
            'An algebraic expression uses numbers, variables and operation signs, but it has no equals sign. The phrase "three times a number x, plus 4" becomes 3x + 4. The phrase "a number n divided by 3" becomes n/3.',
            'Like terms have exactly the same variable part. To simplify 4a + 2a - 3, add the like terms 4a and 2a to get 6a, then keep the constant -3. The result is 6a - 3.',
          ],
        },
        {
          heading: 'Substituting values',
          paragraphs: [
            'When we know the value of a variable, we substitute it into the expression and calculate. For example, if x = 4, then 2x + 5 means 2 × 4 + 5 = 13.',
            'Always follow the order of operations: work inside brackets first, then exponents, then multiply or divide from left to right, and finally add or subtract from left to right.',
          ],
        },
      ],
      examples: [
        {
          title: 'Writing an expression',
          problem: 'Write an expression for "five more than twice a number n".',
          solution: 'Twice n is 2n. Five more means add 5. The expression is 2n + 5.',
        },
        {
          title: 'Simplifying like terms',
          problem: 'Simplify 7m + 3 - 2m.',
          solution: 'Group the like terms: 7m - 2m = 5m. The constant 3 stays. The simplified expression is 5m + 3.',
        },
      ],
      keyConcepts: [
        'A variable is a letter that stands for a number.',
        'A coefficient multiplies a variable; a constant is a number without a variable.',
        'Combine like terms by adding or subtracting their coefficients.',
        'Substitute values carefully and follow the order of operations.',
      ],
    },
    quiz: [
      {
        id: 'math-algebra-q1',
        topicId: 'math-algebra',
        type: 'multiple-choice',
        text: 'Which expression means "three times a number x, plus 4"?',
        choices: ['3(x + 4)', 'x / 3 + 4', '3x + 4', '4x + 3'],
        answer: 2,
        explanation: 'Three times x is 3x, and 4 more gives 3x + 4. The expression 3(x + 4) would multiply the whole sum by 3.',
        difficulty: 'easy',
      },
      {
        id: 'math-algebra-q2',
        topicId: 'math-algebra',
        type: 'true-false',
        text: 'In the expression 5y + 2, the number 5 is called the coefficient of y.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'The coefficient is the number that multiplies the variable. Here 5 multiplies y, so 5 is the coefficient.',
        difficulty: 'easy',
      },
      {
        id: 'math-algebra-q3',
        topicId: 'math-algebra',
        type: 'multiple-choice',
        text: 'Simplify: 4a + 2a - 3.',
        choices: ['6a - 3', '3a', '6a + 3', '8a - 3'],
        answer: 0,
        explanation: '4a and 2a are like terms: 4a + 2a = 6a. The constant -3 cannot combine with 6a, so the answer is 6a - 3.',
        difficulty: 'medium',
      },
      {
        id: 'math-algebra-q4',
        topicId: 'math-algebra',
        type: 'multiple-choice',
        text: 'If x = 4, what is the value of 2x + 5?',
        choices: ['9', '11', '18', '13'],
        answer: 3,
        explanation: 'Substitute x = 4: 2 × 4 + 5 = 8 + 5 = 13.',
        difficulty: 'easy',
      },
      {
        id: 'math-algebra-q5',
        topicId: 'math-algebra',
        type: 'multiple-choice',
        text: 'What is the value of 3 + 4 × 2?',
        choices: ['14', '11', '10', '7'],
        answer: 1,
        explanation: 'Multiply before you add: 4 × 2 = 8, then 3 + 8 = 11.',
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'math-linear-equations',
    subjectId: 'math',
    title: 'Linear Equations',
    description: 'Solve equations with one unknown by keeping both sides balanced.',
    difficulty: 'medium',
    estimatedMinutes: 12,
    prerequisites: ['math-algebra'],
    lesson: {
      title: 'Solving Linear Equations',
      explanation:
        'An equation says that two expressions have the same value. Solving a linear equation means finding the value of the variable that makes the equation true.',
      objectives: [
        'Use inverse operations to isolate a variable.',
        'Solve one-step and two-step linear equations.',
        'Check a solution by substituting it back into the equation.',
      ],
      sections: [
        {
          heading: 'Keeping an equation balanced',
          paragraphs: [
            'Think of an equation as a balanced scale. The equals sign means both sides weigh the same. If you add, subtract, multiply or divide one side by a number, you must do the same to the other side.',
            'The goal is to get the variable alone on one side. We use inverse operations: addition undoes subtraction, and division undoes multiplication.',
          ],
        },
        {
          heading: 'One-step and two-step equations',
          paragraphs: [
            'For x + 7 = 12, subtract 7 from both sides: x = 5. For 3x = 21, divide both sides by 3: x = 7.',
            'For 2x - 5 = 11, first add 5 to both sides to get 2x = 16, then divide by 2 to get x = 8. Undo addition or subtraction before multiplication or division.',
          ],
        },
        {
          heading: 'Checking your answer',
          paragraphs: [
            'After you find a value, substitute it back into the original equation. If both sides are equal, the solution is correct.',
            'Example check: 2(8) - 5 = 16 - 5 = 11, which matches the right side of 2x - 5 = 11.',
          ],
        },
      ],
      examples: [
        {
          title: 'One-step equation',
          problem: 'Solve x + 7 = 12.',
          solution: 'Subtract 7 from both sides: x + 7 - 7 = 12 - 7, so x = 5. Check: 5 + 7 = 12.',
        },
        {
          title: 'Two-step equation',
          problem: 'Solve 2x - 5 = 11.',
          solution: 'Add 5 to both sides: 2x = 16. Divide both sides by 2: x = 8. Check: 2 × 8 - 5 = 11.',
        },
      ],
      keyConcepts: [
        'An equation is balanced; do the same operation to both sides.',
        'Use inverse operations to isolate the variable.',
        'Undo addition or subtraction before multiplication or division.',
        'Substitute the answer back to check it.',
      ],
    },
    quiz: [
      {
        id: 'math-linear-q1',
        topicId: 'math-linear-equations',
        type: 'multiple-choice',
        text: 'Solve: x + 7 = 12.',
        choices: ['19', '5', '7', '12'],
        answer: 1,
        explanation: 'Subtract 7 from both sides: x = 12 - 7 = 5.',
        difficulty: 'easy',
      },
      {
        id: 'math-linear-q2',
        topicId: 'math-linear-equations',
        type: 'multiple-choice',
        text: 'Solve: 3x = 21.',
        choices: ['18', '24', '7', '3'],
        answer: 2,
        explanation: 'Divide both sides by 3: x = 21 ÷ 3 = 7.',
        difficulty: 'easy',
      },
      {
        id: 'math-linear-q3',
        topicId: 'math-linear-equations',
        type: 'true-false',
        text: 'To keep an equation balanced, you must do the same operation to both sides.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'An equation stays true only when both sides change in the same way.',
        difficulty: 'medium',
      },
      {
        id: 'math-linear-q4',
        topicId: 'math-linear-equations',
        type: 'multiple-choice',
        text: 'Solve: 2x - 5 = 11.',
        choices: ['8', '3', '6', '16'],
        answer: 0,
        explanation: 'Add 5 to both sides: 2x = 16. Divide by 2: x = 8.',
        difficulty: 'medium',
      },
      {
        id: 'math-linear-q5',
        topicId: 'math-linear-equations',
        type: 'multiple-choice',
        text: 'Solve: 2(x + 1) = 10.',
        choices: ['5', '4', '6', '9'],
        answer: 1,
        explanation: 'Divide both sides by 2: x + 1 = 5. Subtract 1: x = 4. Expanding also works: 2x + 2 = 10, so x = 4.',
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'math-geometry',
    subjectId: 'math',
    title: 'Angles and Triangles',
    description: 'Classify angles, use complementary and supplementary pairs, and find missing triangle angles.',
    difficulty: 'medium',
    estimatedMinutes: 12,
    lesson: {
      title: 'Angles and Triangles',
      explanation:
        'Angles measure the turn between two rays that meet at a point. Understanding angle types and triangle rules helps you describe shapes and solve geometry problems.',
      objectives: [
        'Classify angles as acute, right, obtuse or straight.',
        'Use the facts that complementary angles add to 90° and supplementary angles add to 180°.',
        'Find a missing angle in a triangle using the 180° rule.',
      ],
      sections: [
        {
          heading: 'Types of angles',
          paragraphs: [
            'An acute angle is smaller than 90°. A right angle is exactly 90°, like the corner of this screen. An obtuse angle is greater than 90° and less than 180°. A straight angle is exactly 180° and forms a straight line.',
            'Two angles are complementary when they add to 90°. Two angles are supplementary when they add to 180°.',
          ],
        },
        {
          heading: 'Angles in a triangle',
          paragraphs: [
            'The three interior angles of any triangle always add to 180°. If two angles are known, subtract their sum from 180° to find the third.',
            'For example, if two angles are 50° and 60°, the third angle is 180° - 50° - 60° = 70°.',
          ],
        },
        {
          heading: 'Classifying triangles',
          paragraphs: [
            'A triangle with all angles less than 90° is acute. A triangle with one right angle is a right triangle. A triangle with one angle greater than 90° is obtuse.',
            'Triangles can also be named by their sides: equilateral (all sides equal), isosceles (two sides equal) and scalene (all sides different).',
          ],
        },
      ],
      examples: [
        {
          title: 'Finding a missing angle',
          problem: 'A triangle has angles of 35° and 75°. What is the third angle?',
          solution: 'The angles add to 180°. 35° + 75° = 110°, so the third angle is 180° - 110° = 70°.',
        },
        {
          title: 'Complementary angles',
          problem: 'One angle is 32°. What angle is complementary to it?',
          solution: 'Complementary angles add to 90°, so the other angle is 90° - 32° = 58°.',
        },
      ],
      keyConcepts: [
        'Acute is less than 90°, right is 90°, obtuse is between 90° and 180°, and straight is 180°.',
        'Complementary angles add to 90°; supplementary angles add to 180°.',
        'The three interior angles of a triangle add to 180°.',
        'Triangles can be classified by angles or by side lengths.',
      ],
    },
    quiz: [
      {
        id: 'math-geometry-q1',
        topicId: 'math-geometry',
        type: 'multiple-choice',
        text: 'What type of angle measures exactly 90°?',
        choices: ['Acute', 'Right', 'Obtuse', 'Straight'],
        answer: 1,
        explanation: 'A right angle is exactly 90°. Acute angles are less than 90° and obtuse angles are between 90° and 180°.',
        difficulty: 'easy',
      },
      {
        id: 'math-geometry-q2',
        topicId: 'math-geometry',
        type: 'multiple-choice',
        text: 'The angles in any triangle add up to ___.',
        choices: ['90°', '180°', '270°', '360°'],
        answer: 1,
        explanation: 'The three interior angles of every triangle add to 180°.',
        difficulty: 'easy',
      },
      {
        id: 'math-geometry-q3',
        topicId: 'math-geometry',
        type: 'true-false',
        text: 'Two angles that add to 90° are called supplementary angles.',
        choices: ['True', 'False'],
        answer: 1,
        explanation: 'Angles that add to 90° are complementary. Supplementary angles add to 180°.',
        difficulty: 'medium',
      },
      {
        id: 'math-geometry-q4',
        topicId: 'math-geometry',
        type: 'multiple-choice',
        text: 'One angle of a triangle is 50° and another is 60°. What is the third angle?',
        choices: ['60°', '70°', '80°', '90°'],
        answer: 1,
        explanation: '50° + 60° = 110°. The third angle is 180° - 110° = 70°.',
        difficulty: 'medium',
      },
      {
        id: 'math-geometry-q5',
        topicId: 'math-geometry',
        type: 'multiple-choice',
        text: 'An angle that is greater than 90° but less than 180° is called ___.',
        choices: ['acute', 'right', 'obtuse', 'straight'],
        answer: 2,
        explanation: 'An obtuse angle is greater than 90° and less than 180°.',
        difficulty: 'easy',
      },
    ],
  },
];
