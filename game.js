/* Study Island — a study quiz game with a buildable castle island. */
(() => {
'use strict';

/* =========================================================
   1. Study content
   ========================================================= */
const TOPICS = {
  mixed:    { name: 'Mixed',     emoji: '🎲', color: '#b9a4ff', bg: '#efe8ff' },
  math:     { name: 'Math',      emoji: '➗', color: '#ffb27a', bg: '#ffe9d8' },
  science:  { name: 'Science',   emoji: '🔬', color: '#7fdccd', bg: '#ddf7f1' },
  history:  { name: 'History',   emoji: '🏛️', color: '#e6b27c', bg: '#f9ead8' },
  geography:{ name: 'Geography', emoji: '🌍', color: '#8ec9ff', bg: '#e2f1ff' },
  language: { name: 'Language',  emoji: '📚', color: '#ffa3c2', bg: '#ffe6ee' }
};

const QUESTIONS = [
  // Math
  { topic:'math', q:'What is 7 × 8?', choices:['54','56','63','48'], answer:1,
    why:'7 × 8 = 56. A nearby fact helps: 7 × 7 = 49, and 49 + 7 = 56.' },
  { topic:'math', q:'What is 25% of 80?', choices:['15','20','25','30'], answer:1,
    why:'25% means one quarter. 80 ÷ 4 = 20.' },
  { topic:'math', q:'Solve for x:  3x + 6 = 21', choices:['3','5','7','9'], answer:1,
    why:'Subtract 6 from both sides: 3x = 15. Then divide by 3: x = 5.' },
  { topic:'math', q:'A rectangle is 6 cm long and 4 cm wide. What is its area?', choices:['10 cm²','20 cm²','24 cm²','28 cm²'], answer:2,
    why:'Area of a rectangle = length × width = 6 × 4 = 24 cm².' },
  { topic:'math', q:'Which of these numbers is prime?', choices:['21','27','29','33'], answer:2,
    why:'29 has only two factors: 1 and 29. The others can be divided by 3 or 7.' },
  { topic:'math', q:'What is 1/2 + 1/4?', choices:['2/6','3/4','1/6','2/4'], answer:1,
    why:'Change 1/2 to 2/4. Then 2/4 + 1/4 = 3/4.' },
  { topic:'math', q:'A square has a side length of 9 cm. What is its perimeter?', choices:['18 cm','27 cm','36 cm','81 cm'], answer:2,
    why:'Perimeter of a square = 4 × side = 4 × 9 = 36 cm. (81 cm² is its area.)' },
  { topic:'math', q:'What is 12 ÷ 0.5?', choices:['6','12','24','0.24'], answer:2,
    why:'Dividing by 0.5 is the same as multiplying by 2. So 12 ÷ 0.5 = 24.' },
  { topic:'math', q:'The angles inside a triangle always add up to what?', choices:['90°','180°','270°','360°'], answer:1,
    why:'The three angles of any triangle add up to 180°.' },
  { topic:'math', q:'What is the square root of 144?', choices:['10','11','12','14'], answer:2,
    why:'12 × 12 = 144, so √144 = 12.' },
  { topic:'math', q:'What is (-3) × (-5)?', choices:['-15','-8','8','15'], answer:3,
    why:'A negative number times a negative number gives a positive answer: 3 × 5 = 15.' },
  { topic:'math', q:'What is 2³ + 3²?', choices:['12','17','25','35'], answer:1,
    why:'2³ = 8 and 3² = 9. Then 8 + 9 = 17.' },

  // Science
  { topic:'science', q:'What is the chemical formula for water?', choices:['CO₂','H₂O','O₂','NaCl'], answer:1,
    why:'Water is H₂O: two hydrogen atoms and one oxygen atom.' },
  { topic:'science', q:'Which planet is closest to the Sun?', choices:['Venus','Earth','Mercury','Mars'], answer:2,
    why:'Mercury is the closest planet to the Sun.' },
  { topic:'science', q:'Which gas do plants take from the air to make food?', choices:['Oxygen','Carbon dioxide','Nitrogen','Hydrogen'], answer:1,
    why:'In photosynthesis, plants take in carbon dioxide and water, and release oxygen.' },
  { topic:'science', q:'What is the basic unit of life?', choices:['Atom','Cell','Organ','Tissue'], answer:1,
    why:'All living things are made of cells. A cell is the smallest unit that can be called alive.' },
  { topic:'science', q:'Which force pulls objects toward the Earth?', choices:['Magnetism','Friction','Gravity','Electricity'], answer:2,
    why:'Gravity pulls objects toward the center of the Earth.' },
  { topic:'science', q:'Which organ pumps blood around your body?', choices:['Lungs','Heart','Liver','Stomach'], answer:1,
    why:'The heart pumps blood through the blood vessels to the whole body.' },
  { topic:'science', q:'Which state of matter has a fixed volume but no fixed shape?', choices:['Solid','Liquid','Gas','Plasma'], answer:1,
    why:'Liquid particles can slide past each other. So a liquid takes the shape of its container but keeps its volume.' },
  { topic:'science', q:'What is the smallest particle that still has the properties of an element?', choices:['Cell','Atom','Molecule','Crystal'], answer:1,
    why:'An atom is the basic building block of an element. Atoms join to form molecules.' },
  { topic:'science', q:'Energy that comes from the Sun is called what?', choices:['Wind energy','Solar energy','Nuclear energy','Chemical energy'], answer:1,
    why:'Solar energy is energy from sunlight. Plants use it to make food.' },
  { topic:'science', q:'Which of these is a renewable source of energy?', choices:['Coal','Oil','Wind','Natural gas'], answer:2,
    why:'Wind is renewable: nature replaces it and it does not run out. Coal, oil and gas are fossil fuels.' },
  { topic:'science', q:'What is the process plants use to make their own food called?', choices:['Digestion','Photosynthesis','Respiration','Evaporation'], answer:1,
    why:'Photosynthesis uses sunlight, water and carbon dioxide to make sugar and release oxygen.' },

  // History
  { topic:'history', q:'In which year did World War II end?', choices:['1918','1939','1941','1945'], answer:3,
    why:'World War II ended in 1945.' },
  { topic:'history', q:'Who was the first President of the United States?', choices:['Abraham Lincoln','George Washington','Thomas Jefferson','John Adams'], answer:1,
    why:'George Washington became the first U.S. President in 1789.' },
  { topic:'history', q:'Which ancient civilization built the pyramids of Giza?', choices:['Ancient Greeks','Ancient Romans','Ancient Egyptians','Ancient Chinese'], answer:2,
    why:'The pyramids of Giza were built in ancient Egypt as tombs for pharaohs.' },
  { topic:'history', q:'Who was the first person to walk on the Moon?', choices:['Yuri Gagarin','Buzz Aldrin','Neil Armstrong','Michael Collins'], answer:2,
    why:'Neil Armstrong stepped onto the Moon on 20 July 1969.' },
  { topic:'history', q:'The Great Wall was built in which country?', choices:['Japan','India','China','Mongolia'], answer:2,
    why:'The Great Wall of China was built to protect Chinese lands from invaders.' },
  { topic:'history', q:"Who wrote the play 'Romeo and Juliet'?", choices:['Charles Dickens','William Shakespeare','Jane Austen','Mark Twain'], answer:1,
    why:"William Shakespeare wrote 'Romeo and Juliet' in the 1590s." },
  { topic:'history', q:'Julius Caesar was a leader of which ancient civilization?', choices:['Greece','Egypt','Rome','Persia'], answer:2,
    why:'Julius Caesar was a Roman general and statesman.' },
  { topic:'history', q:'In which country did the Industrial Revolution begin?', choices:['France','Great Britain','Germany','The United States'], answer:1,
    why:'The Industrial Revolution began in Great Britain in the 1700s, with new machines and factories.' },
  { topic:'history', q:"Who led India's nonviolent movement for independence?", choices:['Nelson Mandela','Mahatma Gandhi','Martin Luther King Jr.','Jawaharlal Nehru'], answer:1,
    why:'Mahatma Gandhi led India to independence using nonviolent protest.' },
  { topic:'history', q:'In which year did the Berlin Wall fall?', choices:['1961','1979','1989','1991'], answer:2,
    why:'The Berlin Wall fell on 9 November 1989.' },
  { topic:'history', q:'Which explorer reached the Americas in 1492?', choices:['Ferdinand Magellan','Christopher Columbus','James Cook','Vasco da Gama'], answer:1,
    why:'Christopher Columbus sailed from Spain and reached the Americas in 1492.' },

  // Geography
  { topic:'geography', q:'What is the capital of Japan?', choices:['Osaka','Kyoto','Tokyo','Seoul'], answer:2,
    why:'Tokyo is the capital of Japan.' },
  { topic:'geography', q:'Which is the longest river in South America?', choices:['Paraná','Amazon','Orinoco','Magdalena'], answer:1,
    why:'The Amazon is the longest river in South America. It also carries more water than any other river on Earth.' },
  { topic:'geography', q:'Which is the largest ocean on Earth?', choices:['Atlantic','Indian','Pacific','Arctic'], answer:2,
    why:'The Pacific Ocean is the largest and deepest ocean.' },
  { topic:'geography', q:'The Sahara Desert is on which continent?', choices:['Asia','Africa','Australia','South America'], answer:1,
    why:'The Sahara is in northern Africa. It is the largest hot desert in the world.' },
  { topic:'geography', q:'What is the capital of France?', choices:['Lyon','Marseille','Paris','Nice'], answer:2,
    why:'Paris is the capital of France.' },
  { topic:'geography', q:'Which mountain is the highest above sea level?', choices:['K2','Mount Kilimanjaro','Mount Everest','Mont Blanc'], answer:2,
    why:'Mount Everest is about 8,849 meters high. It is the highest peak above sea level.' },
  { topic:'geography', q:'Which is the largest country in the world by land area?', choices:['Canada','China','The United States','Russia'], answer:3,
    why:'Russia is the largest country by land area. Canada is second.' },
  { topic:'geography', q:'Which line divides the Earth into Northern and Southern Hemispheres?', choices:['Prime Meridian','Equator','Tropic of Cancer','Arctic Circle'], answer:1,
    why:'The Equator is at 0° latitude. It divides the Earth into the Northern and Southern Hemispheres.' },
  { topic:'geography', q:'Which country is shaped like a boot?', choices:['Spain','Greece','Italy','Portugal'], answer:2,
    why:"Italy is shaped like a boot, with Sicily at the 'toe'." },
  { topic:'geography', q:'What is the capital of Australia?', choices:['Sydney','Melbourne','Canberra','Perth'], answer:2,
    why:'Canberra is the capital of Australia. Sydney is its largest city.' },
  { topic:'geography', q:'Which is the largest island in the world?', choices:['Madagascar','Greenland','Borneo','New Guinea'], answer:1,
    why:'Greenland is the largest island in the world. Australia is counted as a continent, not an island.' },

  // Language
  { topic:'language', q:"What is the past tense of 'go'?", choices:['goed','gone','went','going'], answer:2,
    why:"'Go' is an irregular verb. Its past tense is 'went'." },
  { topic:'language', q:'Which word is an adjective?', choices:['bright','run','slowly','table'], answer:0,
    why:"'Bright' describes a noun, so it is an adjective. 'Run' is a verb and 'slowly' is an adverb." },
  { topic:'language', q:'Which sentence is correct?', choices:["She don't like coffee.","She doesn't likes coffee.","She doesn't like coffee.","She not like coffee."], answer:2,
    why:"With he, she and it, use 'doesn't' plus the base verb: 'She doesn't like coffee.'" },
  { topic:'language', q:"What is the plural of 'child'?", choices:['childs','childes','children','childrens'], answer:2,
    why:"'Child' has an irregular plural: one child, two children." },
  { topic:'language', q:"Which word is a synonym of 'happy'?", choices:['angry','joyful','tired','quiet'], answer:1,
    why:"A synonym has a similar meaning. 'Joyful' means almost the same as 'happy'." },
  { topic:'language', q:"Which word is the opposite of 'ancient'?", choices:['old','modern','historic','aged'], answer:1,
    why:"'Ancient' means very old. Its opposite is 'modern'." },
  { topic:'language', q:"In the sentence 'The dog runs fast', which word is the verb?", choices:['The','dog','runs','fast'], answer:2,
    why:"'Runs' shows the action, so it is the verb." },
  { topic:'language', q:"Choose the correct word: 'If I ___ richer, I would travel the world.'", choices:['am','was','were','be'], answer:2,
    why:"For unreal or imaginary situations, use 'were': 'If I were richer...'" },
  { topic:'language', q:"Which word correctly fills the gap? '___ going to the park.'", choices:['Their','There',"They're",'Theyre'], answer:2,
    why:"'They're' is short for 'they are'. 'Their' shows possession, and 'there' means a place." },
  { topic:'language', q:'Which punctuation mark ends a question?', choices:['A period (.)','A comma (,)','A question mark (?)','An exclamation mark (!)'], answer:2,
    why:'A question mark (?) goes at the end of a direct question.' },
  { topic:'language', q:"What does the prefix 'pre-' mean?", choices:['after','before','again','not'], answer:1,
    why:"'Pre-' means before, as in 'preview' (see before) or 'prehistoric' (before written history)." },
  { topic:'language', q:'Which word is spelled correctly?', choices:['neccessary','necesary','necessary','necessery'], answer:2,
    why:"The correct spelling is 'necessary': one 'c' and two 's' letters." }
];
QUESTIONS.forEach((q, i) => { q.id = i; });

const LESSONS = {
  mixed: {
    title: 'Study Skills', intro: 'How to learn faster and remember more.',
    points: [
      'Test yourself before you reread. Pulling an answer from memory makes it stick.',
      'Space your practice. Study a little each day and review after 1 day, 3 days and 7 days.',
      'Explain each idea in simple words, out loud or to a friend. If you cannot, review it again.',
      'Sleep and short breaks help your brain store what you learned.',
      'Learn from mistakes. Read the explanation for every wrong answer, then try it again tomorrow.'
    ],
    example: '<b>Try this:</b> after a study run, close the notes and write down 3 things you remember. Then check.'
  },
  math: {
    title: 'Math', intro: 'Math is about patterns and rules. Learn the rule, then practice it.',
    points: [
      'Order of operations: brackets first, then powers, then × and ÷, then + and −.',
      'Fractions need the same denominator before you add or subtract them.',
      "Percent means 'out of 100'. To find 25% of a number, divide it by 4.",
      'Area of a rectangle = length × width. Perimeter of a rectangle = 2 × (length + width).',
      'The angles inside any triangle add up to 180°.'
    ],
    example: '<b>Example:</b> 2 + 3 × 4 = 2 + 12 = 14, not 20. &nbsp;•&nbsp; 1/2 + 1/4 = 2/4 + 1/4 = 3/4.'
  },
  science: {
    title: 'Science', intro: 'Science explains the world by observing, testing and checking.',
    points: [
      'Everything is made of tiny particles called atoms. Atoms join to make molecules.',
      'Plants make food by photosynthesis. They use sunlight, water and carbon dioxide, and release oxygen.',
      'Gravity pulls objects toward each other. On Earth it pulls everything down.',
      'A cell is the smallest living unit of an organism.',
      'A liquid has a fixed volume but no fixed shape. A gas has neither.'
    ],
    example: '<b>Example:</b> Water is H₂O: two hydrogen atoms and one oxygen atom.'
  },
  history: {
    title: 'History', intro: 'History is easier to remember as a story with dates and causes.',
    points: [
      'The pyramids of Giza were built in ancient Egypt as tombs for pharaohs.',
      'World War II ended in 1945.',
      'Neil Armstrong became the first person to walk on the Moon in 1969.',
      'The Industrial Revolution began in Great Britain in the 1700s.',
      'The Berlin Wall fell in 1989.'
    ],
    example: '<b>Memory hook:</b> 1492 = Columbus sails. 1945 = World War II ends. 1969 = Moon landing.'
  },
  geography: {
    title: 'Geography', intro: 'Geography links places, maps and the people who live there.',
    points: [
      'The Equator is at 0° latitude. It divides Earth into the Northern and Southern Hemispheres.',
      'The Pacific is the largest and deepest ocean.',
      'The Amazon is the longest river in South America. It carries more water than any other river.',
      'Mount Everest is the highest mountain above sea level, at about 8,849 meters.',
      'Canberra is the capital of Australia. Sydney is the largest city.'
    ],
    example: '<b>Tip:</b> capital cities are often not the largest city. Australia → Canberra, not Sydney.'
  },
  language: {
    title: 'Language', intro: 'Grammar rules make your English clear and correct.',
    points: [
      'A noun names a person, place or thing. A verb shows an action or a state.',
      'An adjective describes a noun. An adverb describes a verb.',
      'Most past tense verbs end in -ed, but many common verbs are irregular: go → went, see → saw, eat → ate.',
      "Use doesn't with he, she and it. Use don't with I, you, we and they.",
      "Their = belonging to them. There = a place. They're = they are."
    ],
    example: '<b>Example:</b> The bright (adjective) sun shines brightly (adverb).'
  }
};

/* =========================================================
   2. Game data
   ========================================================= */
const OL = '#5a3a2a';
const S = `stroke="${OL}" stroke-width="3" stroke-linejoin="round"`;
const S2 = `stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"`;

const houseArt = (roof, light) => `
  <ellipse cx="0" cy="6" rx="40" ry="11" fill="#2f7a22" opacity=".22"/>
  <rect x="18" y="-72" width="13" height="28" rx="2" fill="#dccbb0" ${S2}/>
  <rect x="-30" y="-42" width="60" height="46" rx="4" fill="#fff3df" ${S}/>
  <polygon points="-39,-40 39,-40 0,-76" fill="${roof}" ${S}/>
  <polygon points="-24,-46 24,-46 0,-69" fill="${light}" opacity=".55"/>
  <rect x="-9" y="-26" width="18" height="28" rx="8" fill="#a9682f" ${S2}/>
  <circle cx="-20" cy="-26" r="5.5" fill="#8fdcff" ${`stroke="${OL}" stroke-width="2.2"`}/>
  <circle cx="20" cy="-26" r="5.5" fill="#8fdcff" ${`stroke="${OL}" stroke-width="2.2"`}/>`;

const ART = {
  old_house: () => houseArt('#ff9b3d', '#ffbd7a'),

  castle: () => `
    <ellipse cx="0" cy="8" rx="98" ry="17" fill="#2f7a22" opacity=".25"/>
    <rect x="-96" y="-98" width="44" height="102" rx="6" fill="#f3ead7" ${S}/>
    <polygon points="-103,-98 -45,-98 -74,-148" fill="#4b8df5" ${S}/>
    <line x1="-74" y1="-146" x2="-74" y2="-166" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
    <polygon points="-74,-166 -50,-159 -74,-152" fill="#ffd23f" ${S2}/>
    <circle cx="-74" cy="-62" r="6" fill="#ffe27a" ${`stroke="${OL}" stroke-width="2.5"`}/>
    <rect x="52" y="-98" width="44" height="102" rx="6" fill="#f3ead7" ${S}/>
    <polygon points="45,-98 103,-98 74,-148" fill="#4b8df5" ${S}/>
    <line x1="74" y1="-146" x2="74" y2="-166" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
    <polygon points="74,-166 98,-159 74,-152" fill="#ffd23f" ${S2}/>
    <circle cx="74" cy="-62" r="6" fill="#ffe27a" ${`stroke="${OL}" stroke-width="2.5"`}/>
    <rect x="-48" y="-126" width="96" height="132" rx="6" fill="#fff7e8" ${S}/>
    <polygon points="-60,-122 60,-122 0,-190" fill="#ef5a52" ${S}/>
    <polygon points="-38,-138 38,-138 0,-184" fill="#ff8078" opacity=".5"/>
    <line x1="0" y1="-188" x2="0" y2="-216" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="0,-216 28,-208 0,-198" fill="#ffd23f" ${S2}/>
    <rect x="-32" y="-102" width="16" height="22" rx="8" fill="#ffe27a" ${`stroke="${OL}" stroke-width="2.5"`}/>
    <rect x="16" y="-102" width="16" height="22" rx="8" fill="#ffe27a" ${`stroke="${OL}" stroke-width="2.5"`}/>
    <rect x="-8" y="-112" width="16" height="18" rx="8" fill="#ffe27a" ${`stroke="${OL}" stroke-width="2.5"`}/>
    <rect x="-58" y="-86" width="38" height="92" rx="6" fill="#fbf3e2" ${S}/>
    <polygon points="-64,-86 -14,-86 -36,-128" fill="#4b8df5" ${S}/>
    <circle cx="-36" cy="-52" r="5.5" fill="#ffe27a" ${`stroke="${OL}" stroke-width="2.5"`}/>
    <rect x="20" y="-86" width="38" height="92" rx="6" fill="#fbf3e2" ${S}/>
    <polygon points="14,-86 64,-86 36,-128" fill="#4b8df5" ${S}/>
    <circle cx="36" cy="-52" r="5.5" fill="#ffe27a" ${`stroke="${OL}" stroke-width="2.5"`}/>
    <rect x="-19" y="-50" width="38" height="56" rx="16" fill="#a9682f" ${S}/>
    <line x1="0" y1="-46" x2="0" y2="6" stroke="${OL}" stroke-width="2.5"/>
    <circle cx="-7" cy="-18" r="2.6" fill="#ffd23f"/>
    <circle cx="7" cy="-18" r="2.6" fill="#ffd23f"/>`,

  fountain: () => `
    <ellipse cx="0" cy="6" rx="44" ry="15" fill="#2f7a22" opacity=".22"/>
    <ellipse cx="0" cy="2" rx="42" ry="16" fill="#e9f4fb" ${S2}/>
    <ellipse cx="0" cy="0" rx="35" ry="12" fill="#59c3f2" ${`stroke="${OL}" stroke-width="2"`}/>
    <ellipse cx="0" cy="0" rx="24" ry="7" fill="#9fe3ff" opacity=".8"/>
    <rect x="-6" y="-28" width="12" height="28" rx="3" fill="#eef3f8" ${S2}/>
    <ellipse cx="0" cy="-28" rx="24" ry="8" fill="#e9f4fb" ${S2}/>
    <ellipse cx="0" cy="-29" rx="17" ry="5" fill="#7fd8ff"/>
    <path d="M0 -30 C-4 -48 -16 -50 -20 -40" fill="none" stroke="#9fe3ff" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 -30 C4 -48 16 -50 20 -40" fill="none" stroke="#9fe3ff" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 -30 L0 -52" stroke="#c9f0ff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="0" cy="-54" r="4" fill="#e8f9ff" stroke="#5ab6e6" stroke-width="2"/>`,

  dock: () => `
    <rect x="-24" y="-4" width="48" height="40" rx="3" fill="#c98a52" ${S}/>
    <line x1="-24" y1="6" x2="24" y2="6" stroke="${OL}" stroke-width="2.2"/>
    <line x1="-24" y1="16" x2="24" y2="16" stroke="${OL}" stroke-width="2.2"/>
    <line x1="-24" y1="26" x2="24" y2="26" stroke="${OL}" stroke-width="2.2"/>
    <rect x="-29" y="-11" width="9" height="18" rx="3" fill="#a86a3a" ${S2}/>
    <rect x="20" y="-11" width="9" height="18" rx="3" fill="#a86a3a" ${S2}/>
    <path d="M36 16 L94 16 L86 32 L46 32 Z" fill="#fff7ea" ${S2}/>
    <path d="M41 22 L89 22" stroke="#ef5a52" stroke-width="4"/>
    <line x1="64" y1="16" x2="64" y2="-18" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
    <polygon points="66,-17 66,10 89,10" fill="#ffffff" ${S2}/>
    <polygon points="62,-13 62,8 46,8" fill="#ffd23f" ${S2}/>`,

  windmill: () => `
    <ellipse cx="0" cy="5" rx="36" ry="11" fill="#2f7a22" opacity=".22"/>
    <polygon points="-23,0 -15,-74 15,-74 23,0" fill="#fff3df" ${S}/>
    <polygon points="-18,-74 18,-74 0,-98" fill="#ef5a52" ${S}/>
    <rect x="-8" y="-24" width="16" height="24" rx="7" fill="#a9682f" ${S2}/>
    <circle cx="0" cy="-50" r="5" fill="#7fd8ff" ${`stroke="${OL}" stroke-width="2.2"`}/>
    ${[18, 108, 198, 288].map(a => `
      <g transform="rotate(${a} 0 -70)">
        <line x1="0" y1="-70" x2="0" y2="-114" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
        <rect x="-7" y="-114" width="14" height="30" rx="2" fill="#ffffff" ${S2}/>
        <rect x="-7" y="-114" width="14" height="9" fill="#ef5a52" ${S2}/>
      </g>`).join('')}
    <circle cx="0" cy="-70" r="6" fill="#ffd23f" ${S2}/>`,

  library: () => `
    <ellipse cx="0" cy="6" rx="48" ry="12" fill="#2f7a22" opacity=".22"/>
    <rect x="-42" y="-44" width="84" height="46" rx="4" fill="#fff3df" ${S}/>
    <polygon points="-50,-42 50,-42 0,-78" fill="#37bfa0" ${S}/>
    <polygon points="-32,-48 32,-48 0,-70" fill="#63dcc0" opacity=".55"/>
    <rect x="-11" y="-62" width="22" height="14" rx="2" fill="#fff" ${`stroke="${OL}" stroke-width="2.2"`}/>
    <line x1="0" y1="-62" x2="0" y2="-48" stroke="${OL}" stroke-width="2"/>
    <rect x="-11" y="-28" width="22" height="30" rx="10" fill="#a9682f" ${S2}/>
    <rect x="-34" y="-32" width="15" height="17" rx="3" fill="#8fdcff" ${`stroke="${OL}" stroke-width="2.2"`}/>
    <rect x="19" y="-32" width="15" height="17" rx="3" fill="#8fdcff" ${`stroke="${OL}" stroke-width="2.2"`}/>`,

  garden: () => {
    const fl = [[-32,'#ff6b8b'],[-16,'#ffd23f'],[0,'#b07cff'],[16,'#ff8a3d'],[32,'#ff6b8b']];
    return `
      <ellipse cx="0" cy="8" rx="46" ry="11" fill="#2f7a22" opacity=".22"/>
      <line x1="-42" y1="-24" x2="42" y2="-24" stroke="#b9773d" stroke-width="4" stroke-linecap="round"/>
      <line x1="-42" y1="-16" x2="42" y2="-16" stroke="#b9773d" stroke-width="4" stroke-linecap="round"/>
      ${[-42,-21,0,21,42].map(x => `<rect x="${x-3.5}" y="-30" width="7" height="24" rx="2" fill="#d99a5b" ${`stroke="${OL}" stroke-width="2.2"`}/>`).join('')}
      <rect x="-46" y="-10" width="92" height="20" rx="9" fill="#8f5a3a" ${S}/>
      <rect x="-40" y="-7" width="80" height="13" rx="6" fill="#a86a43"/>
      ${fl.map(([x,c]) => `<line x1="${x}" y1="-4" x2="${x}" y2="-22" stroke="#2f9e44" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="-26" r="6.5" fill="${c}" ${`stroke="${OL}" stroke-width="2.2"`}/><circle cx="${x}" cy="-26" r="2.4" fill="#fff8d6"/>`).join('')}`;
  },

  lumberyard: () => `
    <ellipse cx="0" cy="6" rx="44" ry="12" fill="#2f7a22" opacity=".22"/>
    <rect x="6" y="-36" width="40" height="40" rx="3" fill="#f8ead2" ${S}/>
    <polygon points="-2,-36 50,-36 24,-64" fill="#d98a4e" ${S}/>
    <rect x="20" y="-22" width="14" height="26" rx="3" fill="#a9682f" ${S2}/>
    <circle cx="-30" cy="-10" r="11" fill="#dba469" ${`stroke="${OL}" stroke-width="2.8"`}/>
    <circle cx="-30" cy="-10" r="4.5" fill="none" stroke="#b9773d" stroke-width="2.2"/>
    <circle cx="-10" cy="-10" r="11" fill="#dba469" ${`stroke="${OL}" stroke-width="2.8"`}/>
    <circle cx="-10" cy="-10" r="4.5" fill="none" stroke="#b9773d" stroke-width="2.2"/>
    <circle cx="-20" cy="-27" r="11" fill="#e8b47c" ${`stroke="${OL}" stroke-width="2.8"`}/>
    <circle cx="-20" cy="-27" r="4.5" fill="none" stroke="#b9773d" stroke-width="2.2"/>`,

  farm: () => {
    const crops = [-40,-27,-14,-1,12,25,38];
    return `
      <ellipse cx="0" cy="8" rx="54" ry="12" fill="#2f7a22" opacity=".22"/>
      <line x1="-52" y1="-30" x2="52" y2="-30" stroke="#b9773d" stroke-width="4" stroke-linecap="round"/>
      <line x1="-52" y1="-22" x2="52" y2="-22" stroke="#b9773d" stroke-width="4" stroke-linecap="round"/>
      ${[-50,-25,0,25,50].map(x => `<rect x="${x-3.5}" y="-38" width="7" height="26" rx="2" fill="#d99a5b" ${`stroke="${OL}" stroke-width="2.2"`}/>`).join('')}
      <rect x="-54" y="-16" width="108" height="24" rx="8" fill="#b9773d" ${S}/>
      <rect x="-48" y="-12" width="96" height="15" rx="5" fill="#cf8d4f"/>
      ${crops.map(x => `<line x1="${x}" y1="-2" x2="${x}" y2="-13" stroke="#2f9e44" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="-15" r="4.5" fill="#5cc85a" ${`stroke="${OL}" stroke-width="1.8"`}/><circle cx="${x}" cy="-21" r="3" fill="#ffd23f" ${`stroke="${OL}" stroke-width="1.6"`}/>`).join('')}`;
  },

  mine: () => `
    <ellipse cx="0" cy="5" rx="44" ry="12" fill="#2f7a22" opacity=".22"/>
    <polygon points="-42,2 -36,-30 -20,-58 4,-66 26,-46 42,-16 44,2" fill="#9aa9bb" ${S}/>
    <polygon points="-20,-58 4,-66 26,-46 4,-34 -18,-40" fill="#bccbdb" opacity=".8"/>
    <rect x="-14" y="-26" width="28" height="28" rx="12" fill="#3a2a25" ${`stroke="${OL}" stroke-width="2.8"`}/>
    <rect x="-19" y="-30" width="38" height="6" rx="2" fill="#b9773d" ${S2}/>
    <rect x="-19" y="-30" width="6" height="32" fill="#b9773d" ${`stroke="${OL}" stroke-width="2.2"`}/>
    <rect x="13" y="-30" width="6" height="32" fill="#b9773d" ${`stroke="${OL}" stroke-width="2.2"`}/>
    <circle cx="28" cy="-18" r="4" fill="#ffd23f" ${`stroke="${OL}" stroke-width="2"`}/>
    <circle cx="21" cy="-45" r="3.4" fill="#ffd23f" ${`stroke="${OL}" stroke-width="2"`}/>
    <polygon points="34,-44 37,-38 34,-32 31,-38" fill="#ffe27a" ${`stroke="${OL}" stroke-width="1.8"`}/>`,

  watchtower: () => `
    <ellipse cx="0" cy="6" rx="28" ry="9" fill="#2f7a22" opacity=".22"/>
    <polygon points="-17,2 -13,-84 13,-84 17,2" fill="#f6ecd9" ${S}/>
    <line x1="-14" y1="-30" x2="14" y2="-30" stroke="#d9c7aa" stroke-width="2.5"/>
    <line x1="-13" y1="-56" x2="13" y2="-56" stroke="#d9c7aa" stroke-width="2.5"/>
    <rect x="-23" y="-104" width="46" height="22" rx="4" fill="#eadfca" ${S}/>
    <polygon points="-27,-102 27,-102 0,-134" fill="#4b8df5" ${S}/>
    <line x1="0" y1="-132" x2="0" y2="-152" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
    <polygon points="0,-152 20,-146 0,-139" fill="#ef5a52" ${S2}/>
    <rect x="-5" y="-64" width="10" height="16" rx="5" fill="#ffe27a" ${`stroke="${OL}" stroke-width="2.2"`}/>`,

  cottage: () => houseArt('#ef5a52', '#ff8078'),

  observatory: () => `
    <ellipse cx="0" cy="7" rx="40" ry="11" fill="#2f7a22" opacity=".22"/>
    <rect x="-26" y="-46" width="52" height="50" rx="4" fill="#ece7fa" ${S}/>
    <path d="M-32 -46 A32 32 0 0 1 32 -46 Z" fill="#9b6ef3" ${S}/>
    <path d="M-19 -55 A22 22 0 0 1 4 -76" fill="none" stroke="#c3a8ff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <g transform="rotate(-28 0 -62)">
      <rect x="-7" y="-92" width="14" height="46" rx="4" fill="#3d4f78" ${`stroke="${OL}" stroke-width="2.8"`}/>
      <rect x="-9.5" y="-97" width="19" height="11" rx="3" fill="#ffd23f" ${S2}/>
    </g>
    <rect x="-8" y="-24" width="16" height="28" rx="8" fill="#5f4b8f" ${S2}/>
    <path d="M-36 -74 L-36 -84 M-41 -79 L-31 -79" stroke="#ffd23f" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="38" cy="-42" r="3" fill="#ffd23f"/>
    <circle cx="-36" cy="-40" r="2.4" fill="#ffd23f"/>`,

  academy: () => `
    <ellipse cx="0" cy="7" rx="42" ry="11" fill="#2f7a22" opacity=".22"/>
    <rect x="-34" y="-42" width="68" height="46" rx="3" fill="#fff1d9" ${S}/>
    <polygon points="-43,-40 43,-40 0,-72" fill="#4b8df5" ${S}/>
    <polygon points="-28,-46 28,-46 0,-66" fill="#7fb2ff" opacity=".5"/>
    <circle cx="0" cy="-53" r="6.5" fill="#fff" ${`stroke="${OL}" stroke-width="2.2"`}/>
    <line x1="0" y1="-53" x2="0" y2="-58" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>
    <line x1="0" y1="-53" x2="3.5" y2="-51" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>
    <rect x="-9" y="-26" width="18" height="30" rx="8" fill="#a9682f" ${S2}/>
    <rect x="-27" y="-34" width="9" height="32" rx="2" fill="#fff" ${`stroke="${OL}" stroke-width="2.2"`}/>
    <rect x="18" y="-34" width="9" height="32" rx="2" fill="#fff" ${`stroke="${OL}" stroke-width="2.2"`}/>
    <circle cx="-13" cy="-24" r="4.5" fill="#8fdcff" ${`stroke="${OL}" stroke-width="2"`}/>
    <circle cx="13" cy="-24" r="4.5" fill="#8fdcff" ${`stroke="${OL}" stroke-width="2"`}/>
    <rect x="-32" y="1" width="64" height="7" rx="3" fill="#e6d6b8" ${S2}/>`
};

const FIXED = [
  { id: 'castle',   x: 450, y: 270, art: ART.castle },
  { id: 'fountain', x: 450, y: 338, art: ART.fountain },
  { id: 'old_house',x: 616, y: 240, art: ART.old_house },
  { id: 'dock',     x: 450, y: 518, art: ART.dock }
];

const BUILDINGS = [
  { id:'windmill',   name:'Windmill',       desc:'Turns grain into flour.',          cost:{coins:60, wood:8},                 x:222, y:190, vb:'-58 -126 116 138', art:ART.windmill },
  { id:'garden',     name:'Flower Garden',  desc:'A bright spot for study breaks.',  cost:{coins:70, wood:6, stone:6},        x:238, y:392, vb:'-56 -44 112 66',   art:ART.garden },
  { id:'cottage',    name:'Sunset Cottage', desc:'A cozy home with a red roof.',     cost:{coins:85, wood:12, stone:4},       x:598, y:136, vb:'-48 -84 96 98',    art:ART.cottage },
  { id:'farm',       name:'Farm',           desc:'Grows food for the whole island.', cost:{coins:90, wood:8, stone:6},        x:642, y:408, vb:'-60 -44 120 72',   art:ART.farm },
  { id:'lumberyard', name:'Lumber Yard',    desc:'Cuts wood for new buildings.',     cost:{coins:100, wood:8, stone:6},       x:342, y:440, vb:'-50 -74 104 92',   art:ART.lumberyard },
  { id:'library',    name:'Library',        desc:'A quiet place to read and review.',cost:{coins:120, wood:10, stone:10, gems:1}, x:178, y:312, vb:'-58 -88 116 104', art:ART.library },
  { id:'mine',       name:'Gold Mine',      desc:'Digs up stone and shiny gold.',    cost:{coins:130, wood:14, stone:8},      x:732, y:308, vb:'-52 -74 104 90',   art:ART.mine },
  { id:'watchtower', name:'Watchtower',     desc:'Keeps the island safe.',           cost:{coins:150, wood:12, stone:14, gems:1}, x:696, y:204, vb:'-42 -160 84 174', art:ART.watchtower },
  { id:'academy',    name:'Academy',        desc:'A school for curious minds.',      cost:{coins:160, wood:12, stone:14, gems:1}, x:312, y:124, vb:'-52 -80 104 96',  art:ART.academy },
  { id:'observatory',name:'Observatory',    desc:'Study the stars after sunset.',    cost:{coins:180, wood:14, stone:16, gems:2}, x:548, y:462, vb:'-56 -104 114 124', art:ART.observatory }
];
const TOTAL_STRUCTURES = FIXED.length + BUILDINGS.length;

const QUESTS = [
  { id:'starter', icon:'📝', name:'Smart Starter', desc:'Answer 4 questions correctly today.', target:4, key:'correct',   reward:{coins:60, wood:2} },
  { id:'fire',    icon:'🔥', name:'On Fire',       desc:'Get 3 correct answers in a row.',      target:3, key:'streakBest',reward:{coins:40, wood:6, stone:2} },
  { id:'builder', icon:'🏗️', name:'Master Builder',desc:'Build 1 new building today.',          target:1, key:'built',    reward:{coins:50, gems:1} }
];
const DAILY = { icon:'📚', name:'Finish 1 study round', desc:'Complete a study run of 5 questions today.', reward:{coins:80, gems:2} };

const RES_META = { coins:['🪙','coins'], wood:['🪵','wood'], stone:['🪨','stone'], gems:['💎','gems'], xp:['⚡','XP'] };

/* =========================================================
   3. Save state
   ========================================================= */
const SAVE_KEY = 'study-island-v1';
const $ = id => document.getElementById(id);

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function freshToday() {
  return { date: todayKey(), correct:0, answered:0, streakBest:0, built:0, rounds:0, questsClaimed:[], dailyClaimed:false };
}
function defaultState() {
  return { level:1, xp:0, totalXp:0, coins:45, wood:6, stone:2, gems:0, built:[], recent:[], today:freshToday(), totalAnswered:0, totalCorrect:0 };
}
function loadState() {
  const base = defaultState();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return base;
    const s = JSON.parse(raw);
    if (!s || typeof s !== 'object') return base;
    const merged = { ...base, ...s };
    merged.built = Array.isArray(merged.built) ? merged.built.filter(id => BUILDINGS.some(b => b.id === id)) : [];
    merged.recent = Array.isArray(merged.recent) ? merged.recent : [];
    merged.today = { ...freshToday(), ...(s.today || {}) };
    if (!Array.isArray(merged.today.questsClaimed)) merged.today.questsClaimed = [];
    if (merged.today.date !== todayKey()) merged.today = freshToday();
    return merged;
  } catch (e) { return base; }
}
let state = loadState();
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} }
function ensureToday() {
  if (state.today.date !== todayKey()) { state.today = freshToday(); return true; }
  return false;
}

const builtCount = () => FIXED.length + state.built.length;
const townBonus = () => builtCount() * 5;
const xpNeed = lvl => 60 + (lvl - 1) * 35;
const fmt = n => Math.round(n).toLocaleString('en-US');
const activeTopic = () => { const q = quiz && quiz.questions && quiz.questions[quiz.index]; return q ? q.topic : null; };
const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
function addRes(reward) {
  ['coins','wood','stone','gems'].forEach(k => { if (reward[k]) state[k] += reward[k]; });
}
function rewardChips(reward) {
  return Object.keys(reward).map(k => `<span class="rchip">${RES_META[k][0]} +${reward[k]}${k === 'xp' ? ' XP' : ''}</span>`).join('');
}

let justBuilt = null;
let modalMode = null;
let quiz = null;
let lessonTopic = 'mixed';

/* =========================================================
   4. XP, toasts, HUD, scene
   ========================================================= */
function addXp(amount) {
  state.xp += amount;
  state.totalXp += amount;
  let ups = 0;
  while (state.xp >= xpNeed(state.level)) {
    state.xp -= xpNeed(state.level);
    state.level += 1;
    ups += 1;
    state.coins += 40;
    state.gems += 1;
  }
  return ups;
}

function toast(text, emoji = '✨') {
  const box = $('toasts');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>${emoji}</span><span>${text}</span>`;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2700);
  while (box.children.length > 3) box.firstChild.remove();
}

function mood() {
  const n = builtCount();
  if (n >= 13) return '🤩';
  if (n >= 10) return '😄';
  if (n >= 7) return '😃';
  if (n >= 5) return '🙂';
  return '😊';
}
function questProgress(q) { return state.today[q.key] || 0; }
function canClaimQuest(q) { return questProgress(q) >= q.target && !state.today.questsClaimed.includes(q.id); }
function canClaimDaily() { return state.today.rounds >= 1 && !state.today.dailyClaimed; }

function renderHUD() {
  if (ensureToday()) save();
  const need = xpNeed(state.level);
  $('levelNum').textContent = state.level;
  $('xpFill').style.width = Math.min(100, (state.xp / need) * 100) + '%';
  $('xpText').textContent = `${state.xp} / ${need} XP`;
  $('resCoins').textContent = fmt(state.coins);
  $('resWood').textContent = fmt(state.wood);
  $('resStone').textContent = fmt(state.stone);
  $('resGems').textContent = fmt(state.gems);
  $('moodFace').textContent = mood();
  $('buildBadge').textContent = `${builtCount()}/${TOTAL_STRUCTURES}`;
  const claimable = QUESTS.filter(canClaimQuest).length;
  const qb = $('questBadge');
  qb.textContent = claimable;
  qb.classList.toggle('hidden', claimable === 0);
  $('dailyDot').classList.toggle('hidden', !canClaimDaily());
}

function renderScene() {
  const items = [];
  FIXED.forEach(f => {
    items.push({ y: f.y, svg: `<g transform="translate(${f.x} ${f.y})"><g class="bld">${f.art()}</g></g>` });
  });
  BUILDINGS.forEach(b => {
    if (state.built.includes(b.id)) {
      items.push({ y: b.y, svg: `<g transform="translate(${b.x} ${b.y})"><g class="bld ${justBuilt === b.id ? 'pop' : ''}">${b.art()}</g></g>` });
    } else {
      items.push({ y: b.y, svg: `<g class="plot" data-id="${b.id}" transform="translate(${b.x} ${b.y - 8})">
        <circle class="plot-ring" r="18" fill="#ffffff" stroke="#ffffff" stroke-width="3.5" stroke-dasharray="7 5"/>
        <text y="1" text-anchor="middle" dominant-baseline="central" font-size="28" font-weight="700" fill="#ffffff" style="font-family:inherit">+</text>
        <title>Build ${b.name} here</title>
      </g>` });
    }
  });
  items.sort((a, b) => a.y - b.y);
  $('structures').innerHTML = items.map(i => i.svg).join('');
  justBuilt = null;
}

function initStatic() {
  // sea waves and sparkles
  const waves = [[300,150],[985,122],[236,548],[1046,536],[574,70],[900,672],[376,684],[150,336],[1124,368],[716,688]];
  let s = waves.map(([x, y]) => `<path d="M${x-28} ${y} q7 -9 14 0 t14 0 t14 0 t14 0" fill="none" stroke="#ffffff" stroke-opacity=".32" stroke-width="5" stroke-linecap="round"/>`).join('');
  [[262,208],[1016,196],[196,470],[1090,452],[486,688],[846,62]].forEach(([x, y]) => {
    s += `<path d="M${x-7} ${y} L${x} ${y-7} L${x+7} ${y} L${x} ${y+7} Z" fill="#ffffff" fill-opacity=".3"/>`;
  });
  $('sea-decor').innerHTML = s;

  const pine = (x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="2" rx="20" ry="6" fill="#2f7a22" opacity=".25"/>
    <rect x="-5" y="-10" width="10" height="14" rx="2" fill="#a9682f" stroke="${OL}" stroke-width="2.5"/>
    <polygon points="-22,-8 22,-8 0,-36" fill="#35a34f" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="-18,-24 18,-24 0,-50" fill="#46b95f" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="-14,-38 14,-38 0,-62" fill="#5ccf70" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
  </g>`;
  const rock = (x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="0" rx="13" ry="8" fill="#cfd8df" stroke="#8d9ba8" stroke-width="2.5"/>
    <ellipse cx="13" cy="4" rx="7" ry="4.5" fill="#bfc9d2" stroke="#8d9ba8" stroke-width="2.2"/>
  </g>`;
  const flowers = [[338,228,'#ffe066'],[346,262,'#ff8fb1'],[522,300,'#ffe066'],[580,330,'#ffffff'],[710,368,'#ff8fb1'],[424,452,'#ffe066'],[280,456,'#c9a7ff'],[506,214,'#ff8fb1']];
  let d = pine(128, 232, 0.9) + pine(772, 252, 0.92);
  [[88, 312, 1], [770, 430, 0.9], [286, 512, 1], [576, 520, 1], [806, 470, 0.85]].forEach(([x, y, sc]) => { d += rock(x, y, sc); });
  flowers.forEach(([x, y, c]) => {
    d += `<g transform="translate(${x} ${y})">
      <line x1="0" y1="0" x2="0" y2="-7" stroke="#3da34e" stroke-width="2" stroke-linecap="round"/>
      <circle cx="0" cy="-9" r="4" fill="${c}" stroke="${OL}" stroke-width="1.6"/>
      <circle cx="0" cy="-9" r="1.5" fill="#fff6cc"/>
    </g>`;
  });
  $('decor').innerHTML = d;
}

/* =========================================================
   5. Modal helpers
   ========================================================= */
const overlay = $('overlay');
const modal = $('modal');

function showOverlay() { overlay.hidden = false; }
function closeModal() {
  overlay.hidden = true;
  modalMode = null;
  quiz = null;
  modal.innerHTML = '';
}

/* =========================================================
   6. Quiz
   ========================================================= */
function openQuiz() {
  ensureToday();
  modalMode = 'quiz';
  quiz = { screen: 'start' };
  renderQuiz();
  showOverlay();
}

function pickQuestions(topic) {
  let pool = topic === 'mixed' ? QUESTIONS.slice() : QUESTIONS.filter(q => q.topic === topic);
  const unused = pool.filter(q => !state.recent.includes(q.id));
  const used = pool.filter(q => state.recent.includes(q.id));
  shuffle(unused); shuffle(used);
  const picked = unused.concat(used).slice(0, Math.min(5, pool.length));
  state.recent = state.recent.concat(picked.map(q => q.id)).slice(-18);
  return picked;
}
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function startRound(topic) {
  if (!TOPICS[topic]) topic = 'mixed';
  ensureToday();
  modalMode = 'quiz';
  quiz = {
    screen: 'play', topic,
    questions: pickQuestions(topic),
    index: 0, correct: 0, streak: 0, bestStreak: 0,
    locked: false, finished: false,
    earned: { coins: 0, wood: 0, stone: 0, gems: 0, xp: 0 },
    answers: []
  };
  save();
  renderHUD();
  renderQuiz();
  showOverlay();
}

function renderQuiz() {
  modal.className = 'modal modal-quiz';
  if (!quiz || quiz.screen === 'start') return renderQuizStart();
  if (quiz.finished) return renderResult();
  renderQuestion();
}

function renderQuizStart() {
  const counts = {};
  QUESTIONS.forEach(q => { counts[q.topic] = (counts[q.topic] || 0) + 1; });
  const cards = ['mixed','math','science','history','geography','language'].map(t => {
    const info = TOPICS[t];
    const n = t === 'mixed' ? QUESTIONS.length : counts[t];
    const sub = t === 'mixed' ? `${n} questions from every subject` : `${n} questions`;
    return `<button class="topic-card ${t === 'mixed' ? 'mixed' : ''}" data-action="start-topic" data-topic="${t}">
      <span class="tc-emoji" style="background:${info.bg}">${info.emoji}</span>
      <span><span class="tc-name">${t === 'mixed' ? 'Mixed Challenge' : info.name}</span><br><span class="tc-sub">${sub}</span></span>
    </button>`;
  }).join('');
  modal.innerHTML = `
    <button class="modal-x" data-action="close-modal" aria-label="Close">✕</button>
    <div class="m-body">
      <div class="m-head">
        <h2>📚 Study Run</h2>
        <p class="m-sub">Pick a subject and answer 5 questions. Correct answers earn coins, wood and XP for your island.</p>
      </div>
      <div class="topic-grid">${cards}</div>
      <div class="quiz-foot"><span class="quiz-hint">💡 A streak of correct answers pays more coins. Your town bonus is +${townBonus()}% right now.</span></div>
    </div>`;
}

function renderQuestion() {
  const q = quiz.questions[quiz.index];
  const info = TOPICS[q.topic];
  const total = quiz.questions.length;
  const progress = quiz.questions.map((_, i) => {
    const a = quiz.answers[i];
    let cls = '';
    if (a) cls = a.ok ? 'ok' : 'bad';
    else if (i === quiz.index) cls = 'cur';
    return `<span class="qp ${cls}"></span>`;
  }).join('');
  const keys = ['A','B','C','D'];
  const choices = q.choices.map((c, i) => {
    let cls = '';
    if (quiz.locked) {
      if (i === q.answer) cls = 'correct';
      else if (quiz.answers[quiz.index] && quiz.answers[quiz.index].chosen === i) cls = 'wrong';
      else cls = 'dim';
    }
    return `<button class="choice ${cls}" data-action="quiz-answer" data-choice="${i}" ${quiz.locked ? 'disabled' : ''}>
      <span class="key">${keys[i]}</span><span>${c}</span>
    </button>`;
  }).join('');
  const last = quiz.answers[quiz.index];
  const feedback = quiz.locked ? `
    <div class="feedback ${last.ok ? 'ok' : 'bad'}">
      <div class="fb-title">${last.ok ? '✅ Correct!' : '❌ Not quite. The answer is “' + q.choices[q.answer] + '”.'}</div>
      <div class="fb-why">${q.why}</div>
    </div>` : '';
  modal.innerHTML = `
    <button class="modal-x" data-action="close-modal" aria-label="Close">✕</button>
    <div class="m-body">
      <div class="quiz-top">
        <span class="chip" style="background:${info.bg}">${info.emoji} ${info.name}</span>
        <span class="chip">Question ${quiz.index + 1} / ${total}</span>
        <span class="chip gold">🪙 +${quiz.earned.coins} this run</span>
      </div>
      <div class="quiz-progress">${progress}</div>
      <div class="q-topic">${info.emoji} ${info.name}</div>
      <div class="q-text">${q.q}</div>
      <div class="choices">${choices}</div>
      ${feedback}
      <div class="quiz-foot">
        <span class="quiz-hint">${quiz.locked ? '' : 'Pick an answer. Keys 1–4 work too.'}</span>
        ${quiz.locked ? `<button class="act act-blue" data-action="quiz-next">${quiz.index + 1 === total ? 'See results →' : 'Next question →'}</button>` : '<span></span>'}
      </div>
    </div>`;
}

function answerQuiz(choice) {
  if (!quiz || quiz.screen !== 'play' || quiz.locked || quiz.finished) return;
  const q = quiz.questions[quiz.index];
  if (choice < 0 || choice >= q.choices.length) return;
  const ok = choice === q.answer;
  quiz.locked = true;
  quiz.answers[quiz.index] = { q, chosen: choice, ok };
  state.today.answered += 1;
  state.totalAnswered += 1;

  if (ok) {
    quiz.correct += 1;
    quiz.streak += 1;
    quiz.bestStreak = Math.max(quiz.bestStreak, quiz.streak);
    state.today.correct += 1;
    state.totalCorrect += 1;
    state.today.streakBest = Math.max(state.today.streakBest, quiz.streak);
    const streakBonus = Math.min(3, quiz.streak - 1) * 5;
    const coins = Math.round((15 + streakBonus) * (1 + townBonus() / 100));
    const stone = quiz.correct % 2 === 0 ? 1 : 0;
    const gain = { coins, wood: 1, stone, gems: 0, xp: 10 };
    addRes(gain);
    quiz.earned.coins += coins;
    quiz.earned.wood += 1;
    quiz.earned.stone += stone;
    quiz.earned.xp += 10;
    const ups = addXp(10);
    if (ups > 0) {
      toast(`Level up! You are now Level ${state.level}`, '🎉');
      toast('Level reward: +40 coins and +1 gem', '🎁');
    }
  } else {
    quiz.streak = 0;
  }
  save();
  renderHUD();
  renderQuestion();
}

function nextQuiz() {
  if (!quiz || !quiz.locked) return;
  if (quiz.index + 1 < quiz.questions.length) {
    quiz.index += 1;
    quiz.locked = false;
    renderQuestion();
  } else {
    finishRound();
  }
}

function finishRound() {
  if (quiz.finished) return;
  quiz.finished = true;
  state.today.rounds += 1;
  let gems = 0;
  if (quiz.correct === 5) gems = 2;
  else if (quiz.correct === 4) gems = 1;
  if (gems > 0) {
    state.gems += gems;
    quiz.earned.gems += gems;
  }
  save();
  renderHUD();
  renderQuiz();
}

function renderResult() {
  const c = quiz.correct;
  const total = quiz.questions.length;
  const emoji = c === total ? '🏆' : c >= 4 ? '🎉' : c >= 3 ? '😄' : c >= 2 ? '🙂' : '💪';
  const title = c === total ? 'Perfect run!' : c >= 4 ? 'Great job!' : c >= 3 ? 'Good work!' : c >= 2 ? 'Nice try!' : 'Keep practicing!';
  const stars = '⭐'.repeat(c) + '☆'.repeat(total - c);
  const wrong = quiz.answers.filter(a => a && !a.ok);
  const review = wrong.length ? `
    <div class="review">
      <h3>📝 Review your mistakes</h3>
      ${wrong.map(a => `<div class="review-item">
        <div class="rq">${a.q.q}</div>
        <div class="ra">Answer: ${a.q.choices[a.q.answer]}</div>
        <div class="rw">${a.q.why}</div>
      </div>`).join('')}
    </div>` : '';
  modal.innerHTML = `
    <button class="modal-x" data-action="close-modal" aria-label="Close">✕</button>
    <div class="m-body">
      <div class="result">
        <div class="result-emoji">${emoji}</div>
        <h2>${title}</h2>
        <div class="stars">${stars}</div>
        <div class="res-score">${c} / ${total} correct</div>
        <div class="reward-row">
          <span class="reward">🪙 +${quiz.earned.coins}</span>
          <span class="reward">🪵 +${quiz.earned.wood}</span>
          <span class="reward">🪨 +${quiz.earned.stone}</span>
          <span class="reward">💎 +${quiz.earned.gems}</span>
          <span class="reward">⚡ +${quiz.earned.xp} XP</span>
        </div>
        <div class="res-note">Coins include your town bonus of +${townBonus()}% from ${builtCount()} buildings.</div>
        ${review}
        <div class="result-btns">
          <button class="act act-orange" data-action="result-again">Play again</button>
          <button class="act act-green" data-action="result-back">Back to island</button>
        </div>
      </div>
    </div>`;
}

/* =========================================================
   7. Lessons
   ========================================================= */
function openLessons(topic) {
  lessonTopic = topic || 'mixed';
  modalMode = 'lesson';
  renderLesson();
  showOverlay();
}
function renderLesson() {
  modal.className = 'modal modal-lesson';
  const order = ['mixed','math','science','history','geography','language'];
  const tabs = order.map(t => `
    <button class="ltab ${t === lessonTopic ? 'active' : ''}" data-action="lesson-tab" data-topic="${t}">
      <span class="lt-emoji">${TOPICS[t].emoji}</span><span>${t === 'mixed' ? 'Study Skills' : TOPICS[t].name}</span>
    </button>`).join('');
  const L = LESSONS[lessonTopic];
  modal.innerHTML = `
    <button class="modal-x" data-action="close-modal" aria-label="Close">✕</button>
    <div class="m-body">
      <div class="m-head">
        <h2>📖 Lessons</h2>
        <p class="m-sub">Read the key ideas, then practice them in a study run.</p>
      </div>
      <div class="lesson-wrap">
        <div class="ltabs">${tabs}</div>
        <div class="lcontent">
          <h3>${TOPICS[lessonTopic].emoji} ${L.title}</h3>
          <p class="l-intro">${L.intro}</p>
          <ul class="lpoints">${L.points.map(p => `<li>${p}</li>`).join('')}</ul>
          <div class="lexample">${L.example}</div>
          <div class="lesson-foot">
            <button class="act act-green" data-action="practice-topic" data-topic="${lessonTopic}">
              Practice ${lessonTopic === 'mixed' ? 'Mixed' : TOPICS[lessonTopic].name} →
            </button>
          </div>
        </div>
      </div>
    </div>`;
}

/* =========================================================
   8. Build
   ========================================================= */
function costChip(key, n, checkAfford) {
  const lack = checkAfford && state[key] < n;
  return `<span class="cost-chip ${lack ? 'lack' : ''}">${RES_META[key][0]} ${n}</span>`;
}
function costChips(cost, checkAfford) {
  return Object.keys(cost).map(k => costChip(k, cost[k], checkAfford)).join('');
}
function canAfford(cost) { return Object.keys(cost).every(k => state[k] >= cost[k]); }

function openBuild(focusId) {
  ensureToday();
  modalMode = 'build';
  renderBuildModal(focusId || null, false);
  showOverlay();
}
function renderBuildModal(focusId, keepScroll) {
  modal.className = 'modal modal-build';
  const prevBody = modal.querySelector('.m-body');
  const st = keepScroll && prevBody ? prevBody.scrollTop : 0;
  const allBuilt = state.built.length === BUILDINGS.length;
  const cards = BUILDINGS.map(b => {
    const isBuilt = state.built.includes(b.id);
    const afford = canAfford(b.cost);
    return `<div class="b-card ${isBuilt ? 'is-built' : ''} ${focusId === b.id ? 'focus' : ''}" data-card="${b.id}">
      <div class="b-icon"><svg viewBox="${b.vb}" aria-hidden="true">${b.art()}</svg></div>
      <div class="b-info">
        <div class="b-name">${b.name}</div>
        <div class="b-desc">${b.desc}</div>
        <div class="b-cost">${costChips(b.cost, !isBuilt)}</div>
      </div>
      ${isBuilt
        ? `<div class="b-done">Built ✓</div>`
        : `<button class="act act-green b-btn" data-action="build" data-id="${b.id}" ${afford ? '' : 'disabled'}>${afford ? 'Build' : 'Need more'}</button>`}
    </div>`;
  }).join('');
  const wallet = costChips({ coins: state.coins, wood: state.wood, stone: state.stone, gems: state.gems }, false);
  modal.innerHTML = `
    <button class="modal-x" data-action="close-modal" aria-label="Close">✕</button>
    <div class="m-body">
      <div class="m-head">
        <h2>🔨 Build your island</h2>
        <p class="m-sub">Spend your resources to add buildings. Each building gives <b>+5% coins</b> on future quiz answers. Town bonus: <b>+${townBonus()}%</b>.</p>
      </div>
      <div class="build-grid">${cards}</div>
      <div class="build-foot">
        ${allBuilt ? '🎉 Your island is complete! Keep studying to climb the league.' : 'Your resources:'} ${allBuilt ? '' : wallet}
      </div>
    </div>`;
  const body = modal.querySelector('.m-body');
  if (keepScroll) body.scrollTop = st;
  if (focusId && !allBuilt) {
    const card = modal.querySelector(`.b-card[data-card="${focusId}"]`);
    if (card) card.scrollIntoView({ block: 'nearest' });
  }
}

function build(id) {
  const b = BUILDINGS.find(x => x.id === id);
  if (!b || state.built.includes(id)) return;
  ensureToday();
  if (!canAfford(b.cost)) { toast('Not enough resources for that building', '😅'); return; }
  Object.keys(b.cost).forEach(k => { state[k] -= b.cost[k]; });
  state.built.push(id);
  state.today.built += 1;
  justBuilt = id;
  const ups = addXp(25);
  save();
  renderHUD();
  renderScene();
  if (modalMode === 'build') renderBuildModal(id, true);
  toast(`${b.name} built! +25 XP`, '🏗️');
  if (ups > 0) {
    toast(`Level up! You are now Level ${state.level}`, '🎉');
    toast('Level reward: +40 coins and +1 gem', '🎁');
  }
  if (state.built.length === BUILDINGS.length) toast('Your island is complete!', '🏰');
}

/* =========================================================
   9. Quests, Daily, League, Guide
   ========================================================= */
function openQuests() {
  ensureToday();
  modalMode = 'quest';
  renderQuests();
  showOverlay();
}
function renderQuests() {
  modal.className = 'modal modal-quest';
  const items = QUESTS.map(q => {
    const prog = Math.min(questProgress(q), q.target);
    const pct = Math.round((prog / q.target) * 100);
    const claimed = state.today.questsClaimed.includes(q.id);
    const claimable = canClaimQuest(q);
    const action = claimed
      ? '<span class="claimed">Claimed ✓</span>'
      : claimable
        ? `<button class="act act-green" data-action="claim-quest" data-id="${q.id}">Claim</button>`
        : '<span class="locked">In progress</span>';
    return `<div class="quest ${claimed || claimable ? 'done' : ''}">
      <div class="quest-ico">${q.icon}</div>
      <div class="quest-main">
        <div class="quest-name">${q.name}</div>
        <div class="quest-desc">${q.desc}</div>
        <div class="pbar"><div class="pfill" style="width:${pct}%"></div></div>
        <div class="quest-meta"><span class="q-prog">${prog} / ${q.target}</span><span class="q-reward">${rewardChips(q.reward)}</span></div>
      </div>
      <div class="quest-act">${action}</div>
    </div>`;
  }).join('');
  modal.innerHTML = `
    <button class="modal-x" data-action="close-modal" aria-label="Close">✕</button>
    <div class="m-body">
      <div class="m-head">
        <h2>📜 Quests</h2>
        <p class="m-sub">New quests arrive every day. Finish them to earn bonus rewards.</p>
      </div>
      <div class="quest-list">${items}</div>
    </div>`;
}
function claimQuest(id) {
  ensureToday();
  const q = QUESTS.find(x => x.id === id);
  if (!q || !canClaimQuest(q)) return;
  state.today.questsClaimed.push(id);
  addRes(q.reward);
  save();
  renderHUD();
  renderQuests();
  toast(`Quest reward: ${rewardText(q.reward)}`, '🎁');
}
function rewardText(r) {
  return Object.keys(r).map(k => `+${r[k]} ${RES_META[k][0]}`).join('  ');
}

function openDaily() {
  ensureToday();
  modalMode = 'daily';
  renderDaily();
  showOverlay();
}
function renderDaily() {
  modal.className = 'modal modal-daily';
  const rounds = Math.min(state.today.rounds, 1);
  const claimed = state.today.dailyClaimed;
  const claimable = canClaimDaily();
  const action = claimed
    ? '<span class="claimed">Claimed today ✓ Come back tomorrow!</span>'
    : claimable
      ? '<button class="act act-green" data-action="claim-daily">Claim reward</button>'
      : '<span class="locked">Finish a study round to unlock</span>';
  modal.innerHTML = `
    <button class="modal-x" data-action="close-modal" aria-label="Close">✕</button>
    <div class="m-body">
      <div class="m-head">
        <h2>✅ Daily Goal</h2>
        <p class="m-sub">A new goal and reward every day. Keep your study streak alive!</p>
      </div>
      <div class="daily-card">
        <div class="daily-ico">${DAILY.icon}</div>
        <div><div class="daily-title">${DAILY.name}</div><div class="daily-desc">${DAILY.desc}</div></div>
      </div>
      <div class="pbar big"><div class="pfill" style="width:${rounds * 100}%"></div></div>
      <div class="daily-row"><span class="q-prog">${rounds} / 1 round</span><span class="q-reward">${rewardChips(DAILY.reward)}</span></div>
      <div class="daily-act">${action}</div>
    </div>`;
}
function claimDaily() {
  ensureToday();
  if (!canClaimDaily()) return;
  state.today.dailyClaimed = true;
  addRes(DAILY.reward);
  save();
  renderHUD();
  renderDaily();
  toast(`Daily reward: ${rewardText(DAILY.reward)}`, '🎁');
}

function openLeague() {
  modalMode = 'league';
  renderLeague();
  showOverlay();
}
function renderLeague() {
  modal.className = 'modal modal-league';
  const rows = [
    { name:'Amina', xp:1420, emoji:'🦊', me:false },
    { name:'Luca',  xp:1080, emoji:'🐼', me:false },
    { name:'Mei',   xp:860,  emoji:'🐯', me:false },
    { name:'Omar',  xp:610,  emoji:'🐸', me:false },
    { name:'Sofia', xp:330,  emoji:'🐰', me:false },
    { name:'You',   xp:state.totalXp, emoji:mood(), me:true }
  ].sort((a, b) => b.xp - a.xp);
  const medals = ['🥇','🥈','🥉'];
  const myRank = rows.findIndex(r => r.me) + 1;
  modal.innerHTML = `
    <button class="modal-x" data-action="close-modal" aria-label="Close">✕</button>
    <div class="m-body">
      <div class="m-head">
        <h2>🏆 Study League</h2>
        <p class="m-sub">You are in <b>${myRank}${myRank === 1 ? 'st' : myRank === 2 ? 'nd' : myRank === 3 ? 'rd' : 'th'} place</b> with <b>${fmt(state.totalXp)} XP</b>. Earn XP by answering questions and building.</p>
      </div>
      <div class="league-list">
        ${rows.map((r, i) => `<div class="league-row ${r.me ? 'me' : ''}">
          <span class="lr-rank">${i < 3 ? medals[i] : i + 1}</span>
          <span class="lr-ava">${r.emoji}</span>
          <span class="lr-name">${r.name}</span>
          <span class="lr-xp">${fmt(r.xp)} XP</span>
        </div>`).join('')}
      </div>
    </div>`;
}

function openGuide() {
  modalMode = 'guide';
  renderGuide();
  showOverlay();
}
function renderGuide() {
  modal.className = 'modal modal-guide';
  const steps = [
    ['📚', '<b>Start a study run.</b> Pick a subject and answer 5 questions.'],
    ['🪙', '<b>Earn resources.</b> Each correct answer gives coins, wood and XP. A streak pays more coins. Every 2 correct answers also gives 1 stone. A perfect run gives 2 gems.'],
    ['🔨', '<b>Build your island.</b> Open Build and spend resources on new buildings. Each building gives +5% coins on future answers.'],
    ['🏰', '<b>Level up.</b> XP raises your level. Each new level gives +40 coins and +1 gem.'],
    ['📜', '<b>Finish quests and the daily goal.</b> Claim the bonus rewards on the Quest and Daily cards.'],
    ['📖', '<b>Use Lesson first.</b> Read the key ideas, then press Practice to try that subject.'],
    ['💾', '<b>Your progress saves on this device.</b> Quest progress resets each day.']
  ];
  modal.innerHTML = `
    <button class="modal-x" data-action="close-modal" aria-label="Close">✕</button>
    <div class="m-body">
      <div class="m-head">
        <h2>❓ How to play</h2>
        <p class="m-sub">Study, earn, build, and grow your castle town.</p>
      </div>
      <div class="guide-list">
        ${steps.map(([ico, text]) => `<div class="guide-step"><span class="g-ico">${ico}</span><span>${text}</span></div>`).join('')}
      </div>
    </div>`;
}

/* =========================================================
   10. Wiring
   ========================================================= */
$('startBtn').addEventListener('click', openQuiz);
$('gameBtn').addEventListener('click', openQuiz);
$('lessonBtn').addEventListener('click', () => openLessons(lessonTopic));
$('leagueBtn').addEventListener('click', openLeague);
$('questBtn').addEventListener('click', openQuests);
$('dailyBtn').addEventListener('click', openDaily);
$('buildBtn').addEventListener('click', () => openBuild(null));
$('guideBtn').addEventListener('click', openGuide);

$('structures').addEventListener('click', e => {
  const plot = e.target.closest('.plot');
  if (plot) openBuild(plot.dataset.id);
});

overlay.addEventListener('click', e => {
  if (e.target === overlay) closeModal();
});

modal.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  switch (action) {
    case 'close-modal': closeModal(); break;
    case 'start-topic': startRound(el.dataset.topic); break;
    case 'quiz-answer':
      if (!quiz || quiz.locked) break;
      answerQuiz(Number(el.dataset.choice));
      break;
    case 'quiz-next': nextQuiz(); break;
    case 'result-again': if (quiz) startRound(quiz.topic); break;
    case 'result-back': closeModal(); break;
    case 'lesson-tab': lessonTopic = el.dataset.topic; renderLesson(); break;
    case 'practice-topic': startRound(el.dataset.topic); break;
    case 'build': build(el.dataset.id); break;
    case 'claim-quest': claimQuest(el.dataset.id); break;
    case 'claim-daily': claimDaily(); break;
  }
});

document.addEventListener('keydown', e => {
  if (overlay.hidden) return;
  if (e.key === 'Escape') { closeModal(); return; }
  if (modalMode === 'quiz' && quiz && quiz.screen === 'play' && !quiz.finished) {
    const k = e.key.toLowerCase();
    if (!quiz.locked) {
      const idx = '1234'.indexOf(k) >= 0 ? Number(k) - 1 : 'abcd'.indexOf(k);
      if (idx >= 0) { e.preventDefault(); answerQuiz(idx); }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); nextQuiz();
    }
  }
});

/* =========================================================
   11. Boot + responsive stage scaling
   ========================================================= */
function fitStage() {
  const stage = $('stage');
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = `scale(${scale})`;
}

window.addEventListener('resize', fitStage);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (ensureToday()) { save(); renderHUD(); } } });

initStatic();
renderScene();
renderHUD();
fitStage();
save();
})();
