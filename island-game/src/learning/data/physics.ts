import type { LearningTopic } from '../types';

/** Physics topics: complete lessons and five-question quizzes. */
export const PHYSICS_TOPICS: LearningTopic[] = [
  {
    id: 'physics-motion',
    subjectId: 'physics',
    title: 'Motion and Speed',
    description: 'Describe motion with distance, time and speed, and solve simple speed problems.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    lesson: {
      title: 'Motion and Speed',
      explanation:
        'Motion is a change in position over time. Speed tells us how fast something moves by comparing the distance travelled with the time it takes.',
      objectives: [
        'Calculate speed from distance and time.',
        'Use correct units for distance, time and speed.',
        'Understand what average speed means when speed changes.',
      ],
      sections: [
        {
          heading: 'Distance, time and speed',
          paragraphs: [
            'Distance is how far an object travels, measured in units such as metres (m) or kilometres (km). Time is how long the motion takes, measured in seconds (s) or hours (h).',
            'Speed is distance divided by time: speed = distance ÷ time. Common units are metres per second (m/s) and kilometres per hour (km/h).',
          ],
        },
        {
          heading: 'Average speed',
          paragraphs: [
            'Objects do not always move at the same speed. A car may slow down for a corner and speed up on a straight road. Average speed uses the total distance and total time for the whole trip.',
            'To find a missing distance, multiply speed by time. To find a missing time, divide distance by speed.',
          ],
        },
        {
          heading: 'Reading motion problems',
          paragraphs: [
            'Start by writing down what is known and what you need to find. Check that units match before you calculate.',
            'If distance is in metres and time is in seconds, your speed will be in m/s. If distance is in kilometres and time is in hours, your speed will be in km/h.',
          ],
        },
      ],
      examples: [
        {
          title: 'Finding speed',
          problem: 'A runner covers 100 m in 20 s. What is the runner\'s average speed?',
          solution: 'Speed = distance ÷ time = 100 m ÷ 20 s = 5 m/s.',
        },
        {
          title: 'Finding distance',
          problem: 'A cyclist rides at 12 km/h for 3 hours. How far does the cyclist travel?',
          solution: 'Distance = speed × time = 12 km/h × 3 h = 36 km.',
        },
      ],
      keyConcepts: [
        'Speed = distance ÷ time.',
        'Distance = speed × time and time = distance ÷ speed.',
        'Average speed uses total distance and total time.',
        'Use matching units such as m/s or km/h.',
      ],
    },
    quiz: [
      {
        id: 'physics-motion-q1',
        topicId: 'physics-motion',
        type: 'multiple-choice',
        text: 'Speed is calculated by dividing ___ by time.',
        choices: ['mass', 'distance', 'force', 'temperature'],
        answer: 1,
        explanation: 'Speed compares distance with time: speed = distance ÷ time.',
        difficulty: 'easy',
      },
      {
        id: 'physics-motion-q2',
        topicId: 'physics-motion',
        type: 'true-false',
        text: 'If a car travels 120 km in 2 hours, its average speed is 60 km/h.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'Speed = distance ÷ time = 120 km ÷ 2 h = 60 km/h.',
        difficulty: 'easy',
      },
      {
        id: 'physics-motion-q3',
        topicId: 'physics-motion',
        type: 'multiple-choice',
        text: 'A runner covers 100 m in 20 s. What is the runner\'s average speed?',
        choices: ['2 m/s', '5 m/s', '20 m/s', '80 m/s'],
        answer: 1,
        explanation: 'Speed = distance ÷ time = 100 m ÷ 20 s = 5 m/s.',
        difficulty: 'medium',
      },
      {
        id: 'physics-motion-q4',
        topicId: 'physics-motion',
        type: 'multiple-choice',
        text: 'Which unit is a unit of speed?',
        choices: ['m/s', 'kg', 'N', 's'],
        answer: 0,
        explanation: 'Metres per second (m/s) is a unit of speed. Kilograms measure mass, newtons measure force and seconds measure time.',
        difficulty: 'easy',
      },
      {
        id: 'physics-motion-q5',
        topicId: 'physics-motion',
        type: 'true-false',
        text: 'Average speed uses total distance and total time, even if the speed changes during the trip.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'Average speed compares the whole distance with the whole time, so changes in speed during the trip are included.',
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'physics-forces',
    subjectId: 'physics',
    title: 'Forces and Newton\'s Laws',
    description: 'Understand pushes, pulls, balanced forces and Newton\'s laws of motion.',
    difficulty: 'medium',
    estimatedMinutes: 12,
    prerequisites: ['physics-motion'],
    lesson: {
      title: 'Forces and Newton\'s Laws',
      explanation:
        'A force is a push or a pull that can change an object\'s motion or shape. Forces explain why objects start moving, stop, slow down or change direction.',
      objectives: [
        'Describe forces using size and direction.',
        'Explain balanced and unbalanced forces.',
        'Apply F = ma and recognize Newton\'s third law.',
      ],
      sections: [
        {
          heading: 'What forces do',
          paragraphs: [
            'Forces are measured in newtons (N). Each force has a size and a direction. Friction opposes motion, gravity pulls objects toward Earth, and a surface pushes up on an object resting on it.',
            'When forces on an object are balanced, their effects cancel. The object stays still or keeps moving at a steady speed in a straight line. When forces are unbalanced, the object\'s motion changes.',
          ],
        },
        {
          heading: 'Newton\'s laws',
          paragraphs: [
            'Newton\'s first law says an object stays at rest or keeps moving at constant velocity unless an unbalanced force acts on it. This tendency is called inertia.',
            'Newton\'s second law links force, mass and acceleration: F = ma. A larger force gives a larger acceleration, and a larger mass needs more force for the same acceleration. Newton\'s third law says every action has an equal and opposite reaction.',
          ],
        },
        {
          heading: 'Solving force problems',
          paragraphs: [
            'To find net force, combine forces in the same direction by adding them and opposite forces by subtracting them. The direction of the larger force is the direction of the net force.',
            'To find net force with F = ma, multiply mass in kilograms by acceleration in m/s². The answer is in newtons.',
          ],
        },
      ],
      examples: [
        {
          title: 'Using F = ma',
          problem: 'A 4 kg cart accelerates at 3 m/s². What is the net force on it?',
          solution: 'F = ma = 4 kg × 3 m/s² = 12 N.',
        },
        {
          title: 'Balanced forces',
          problem: 'A box sits still on a table. Are the forces on it balanced or unbalanced?',
          solution: 'They are balanced. Gravity pulls down and the table pushes up with the same size force, so the box does not move.',
        },
      ],
      keyConcepts: [
        'A force is a push or a pull measured in newtons.',
        'Balanced forces do not change motion; unbalanced forces do.',
        'Newton\'s second law: F = ma.',
        'For every action there is an equal and opposite reaction.',
      ],
    },
    quiz: [
      {
        id: 'physics-forces-q1',
        topicId: 'physics-forces',
        type: 'multiple-choice',
        text: 'What is a force?',
        choices: ['Only a pull', 'A push or a pull', 'A type of energy', 'A measure of time'],
        answer: 1,
        explanation: 'A force is a push or a pull. It can change an object\'s motion or shape.',
        difficulty: 'easy',
      },
      {
        id: 'physics-forces-q2',
        topicId: 'physics-forces',
        type: 'multiple-choice',
        text: 'Newton\'s second law is often written as ___.',
        choices: ['F = ma', 'E = mc²', 'v = d/t', 'P = VI'],
        answer: 0,
        explanation: 'Newton\'s second law says force equals mass times acceleration: F = ma.',
        difficulty: 'medium',
      },
      {
        id: 'physics-forces-q3',
        topicId: 'physics-forces',
        type: 'true-false',
        text: 'If the forces on an object are balanced, the object\'s motion does not change.',
        choices: ['True', 'False'],
        answer: 0,
        explanation: 'Balanced forces cancel, so the object stays at rest or keeps moving at constant velocity.',
        difficulty: 'medium',
      },
      {
        id: 'physics-forces-q4',
        topicId: 'physics-forces',
        type: 'multiple-choice',
        text: 'A 4 kg cart accelerates at 3 m/s². What is the net force?',
        choices: ['7 N', '12 N', '1.33 N', '4 N'],
        answer: 1,
        explanation: 'Use F = ma: 4 kg × 3 m/s² = 12 N.',
        difficulty: 'medium',
      },
      {
        id: 'physics-forces-q5',
        topicId: 'physics-forces',
        type: 'multiple-choice',
        text: 'Which force pulls objects toward Earth?',
        choices: ['Magnetism', 'Gravity', 'Friction', 'Tension'],
        answer: 1,
        explanation: 'Gravity is the force that pulls objects toward Earth.',
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'physics-energy',
    subjectId: 'physics',
    title: 'Energy and Conservation',
    description: 'Explore kinetic and potential energy and how energy changes from one form to another.',
    difficulty: 'medium',
    estimatedMinutes: 12,
    lesson: {
      title: 'Energy and Conservation',
      explanation:
        'Energy is the ability to do work or cause change. It comes in many forms, and it can move from one object to another or change from one form to another.',
      objectives: [
        'Describe kinetic and potential energy.',
        'Identify common forms of energy and energy transfers.',
        'Explain the law of conservation of energy.',
      ],
      sections: [
        {
          heading: 'Kinetic and potential energy',
          paragraphs: [
            'Kinetic energy is the energy of motion. Anything that is moving has kinetic energy, and a faster or heavier object has more of it.',
            'Potential energy is stored energy due to position or condition. A book on a high shelf and a stretched spring both have potential energy. When the book falls or the spring is released, that stored energy can become kinetic energy.',
          ],
        },
        {
          heading: 'Forms and transfers',
          paragraphs: [
            'Energy can appear as light, heat, sound, electrical, chemical, nuclear, kinetic or potential energy. A flashlight changes chemical energy from its battery into light and heat. A moving bicycle uses chemical energy from food to gain kinetic energy.',
            'Energy is not used up; it changes form. Some energy often spreads out as heat and sound, which is less useful for doing work.',
          ],
        },
        {
          heading: 'Conservation of energy',
          paragraphs: [
            'The law of conservation of energy says energy cannot be created or destroyed, only transferred or transformed. The total energy in a closed system stays the same.',
            'For a falling ball, potential energy decreases as kinetic energy increases. If some energy goes into air resistance and sound, the ball gains slightly less kinetic energy than the potential energy it lost.',
          ],
        },
      ],
      examples: [
        {
          title: 'Energy change on a hill',
          problem: 'A ball rolls down a hill and speeds up. What happens to its potential and kinetic energy?',
          solution: 'Its height decreases, so potential energy decreases. Its speed increases, so kinetic energy increases.',
        },
        {
          title: 'Flashlight transfer',
          problem: 'What energy change happens in a flashlight?',
          solution: 'Chemical energy stored in the battery changes mainly into light energy and heat energy.',
        },
      ],
      keyConcepts: [
        'Kinetic energy is the energy of motion.',
        'Potential energy is stored energy from position or condition.',
        'Energy changes form but is not created or destroyed.',
        'Some energy spreads out as heat and sound.',
      ],
    },
    quiz: [
      {
        id: 'physics-energy-q1',
        topicId: 'physics-energy',
        type: 'multiple-choice',
        text: 'Energy stored in a stretched spring is an example of ___ energy.',
        choices: ['kinetic', 'potential', 'sound', 'chemical'],
        answer: 1,
        explanation: 'A stretched spring stores energy because of its condition, so it has elastic potential energy.',
        difficulty: 'easy',
      },
      {
        id: 'physics-energy-q2',
        topicId: 'physics-energy',
        type: 'multiple-choice',
        text: 'Which object has kinetic energy?',
        choices: ['A book on a shelf', 'A moving bicycle', 'A cold rock', 'An empty box'],
        answer: 1,
        explanation: 'Kinetic energy is the energy of motion. Only the moving bicycle has kinetic energy.',
        difficulty: 'easy',
      },
      {
        id: 'physics-energy-q3',
        topicId: 'physics-energy',
        type: 'true-false',
        text: 'Energy can be created from nothing.',
        choices: ['True', 'False'],
        answer: 1,
        explanation: 'The law of conservation of energy says energy cannot be created or destroyed. It only changes form or moves between objects.',
        difficulty: 'medium',
      },
      {
        id: 'physics-energy-q4',
        topicId: 'physics-energy',
        type: 'multiple-choice',
        text: 'A ball rolls down a hill and speeds up. What happens to its potential and kinetic energy?',
        choices: [
          'Both increase',
          'Potential decreases and kinetic increases',
          'Both decrease',
          'Potential increases and kinetic decreases',
        ],
        answer: 1,
        explanation: 'The ball loses height, so potential energy decreases. It speeds up, so kinetic energy increases.',
        difficulty: 'medium',
      },
      {
        id: 'physics-energy-q5',
        topicId: 'physics-energy',
        type: 'multiple-choice',
        text: 'In a flashlight, chemical energy in the battery changes mainly into ___ energy.',
        choices: ['light and heat', 'sound and light', 'motion and wood', 'nuclear and light'],
        answer: 0,
        explanation: 'A flashlight turns chemical energy from the battery mainly into light, with some heat.',
        difficulty: 'medium',
      },
    ],
  },
];
