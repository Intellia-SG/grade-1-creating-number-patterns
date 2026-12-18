/* =========================================================================
   EDUCATIONAL CONTENT & LOGIC FOR GRADE 1 NUMBER PATTERNS
   Theme: The Magical Number Pattern Adventure
   ========================================================================= */

export const STAGES = [
  { num: '01', key: 'wonder', label: 'Wonder', icon: '🔍', desc: 'Spot the Mystery', color: 'wonder' },
  { num: '02', key: 'story', label: 'Story', icon: '📖', desc: 'Mei Ling’s Quest', color: 'story' },
  { num: '03', key: 'explore', label: 'Explore', icon: '🧪', desc: 'Hands-on Lab', color: 'explore' },
  { num: '04', key: 'learn', label: 'Learn', icon: '📘', desc: '8 Pattern Rules', color: 'learn' },
  { num: '05', key: 'practice', label: 'Practice', icon: '🎮', desc: '10 Worlds · 100 Qs', color: 'practice' },
  { num: '06', key: 'challenge', label: 'Challenge', icon: '🏆', desc: 'Pattern Puzzles', color: 'challenge' },
  { num: '07', key: 'celebration', label: 'Celebrate', icon: '🎉', desc: 'Badges & Stars', color: 'celebration' },
];

// Stage 1: Wonder Mysteries
export const WONDER_MYSTERIES = [
  {
    id: 'w1',
    title: 'Mystery 1: Glowing Stepping Stones',
    subtitle: 'Look at how the glowing dots grow by 1 each time!',
    question: 'What number comes next on the mystery stone?',
    sequence: [1, 2, 3, 4],
    answer: 5,
    options: [5, 6, 8, 3],
    visualType: 'blocks',
    color: '#c084fc',
    clue: 'Count the blocks under each number: 1, 2, 3, 4... add 1 more block!',
    curiosityQuestion: 'Notice how each tower is 1 block taller than the one before it!'
  },
  {
    id: 'w2',
    title: 'Mystery 2: Jumping Star Trail',
    subtitle: 'Merli hops over 2 stars at a time!',
    question: 'Can you predict what number comes next?',
    sequence: [2, 4, 6, 8],
    answer: 10,
    options: [9, 10, 12, 7],
    visualType: 'stars',
    color: '#38bdf8',
    clue: 'Look! 2 → 4 → 6 → 8. Each jump adds +2 more stars!',
    curiosityQuestion: 'Why did we skip 3, 5, and 7? Because we are counting in pairs (+2)!'
  },
  {
    id: 'w3',
    title: 'Mystery 3: Magic Mango Baskets',
    subtitle: 'Each basket holds 5 sweet mangoes!',
    question: 'How many mangoes are in the next basket?',
    sequence: [5, 10, 15],
    answer: 20,
    options: [16, 18, 20, 25],
    visualType: 'fruits',
    color: '#facc15',
    clue: '5, 10, 15... add 5 more mangoes to 15!',
    curiosityQuestion: 'Number patterns help us count fast without counting one by one!'
  }
];

// Stage 2: Story Slides (Singapore Primary 1 Cartoon Adventure)
export const STORY_SLIDES = [
  {
    id: 1,
    scene: 'void_deck',
    locationLabel: 'SG HDB Void Deck & School Walk',
    modelData: { seq: [1, 2, 3, 4], step: '+1', note: 'Each floating bubble grows by +1!' },
    title: 'Morning at the HDB Void Deck!',
    body: 'Meet Mei Ling, a Primary 1 student in Singapore! One sunny morning, she meets Merli, a tiny glowing Merlion sprite. Oh no! A playful Number Dragon sneezed and scrambled the magical number patterns all around the neighbourhood!',
    quote: 'Every number pattern follows a secret rule!',
    bubble: 'Alamak! Let’s help Mei Ling fix the number patterns on her way to school!',
    interactive: null
  },
  {
    id: 2,
    scene: 'hdb_lift',
    locationLabel: 'SG HDB Lift Lobby',
    modelData: { seq: [1, 2, 3, 4, 5], step: '+1', missingIdx: 3, note: 'Counting forward adds +1 each floor!' },
    title: 'Mystery 1: The HDB Lift Buttons',
    body: 'Mei Ling steps into the HDB lift, but one floor button lost its glow! Look at the numbers going up: 1, 2, 3, __, 5. Each floor goes up by +1.',
    quote: 'Counting forward adds 1 (+1) each step!',
    bubble: 'Tap the missing floor number to make the HDB lift light up!',
    interactive: {
      prompt: 'Tap the missing floor: 1, 2, 3, ?, 5',
      sequence: [1, 2, 3, null, 5],
      options: [4, 6, 2],
      answer: 4,
      successText: 'Ding! Floor 4 lights up! +1 forward: 1, 2, 3, 4, 5!'
    }
  },
  {
    id: 3,
    scene: 'mrt_train',
    locationLabel: 'SG SMRT Pattern Station',
    modelData: { seq: [2, 4, 6, 8, 10], step: '+2', missingIdx: 4, note: 'Skip counting by 2s jumps +2 per carriage!' },
    title: 'Mystery 2: The MRT Pattern Train',
    body: 'At the MRT station, the train doors have glowing carriage numbers: 2, 4, 6, 8, __. Merli hops +2 between each carriage!',
    quote: 'Skip counting by 2s jumps +2 every time!',
    bubble: 'Which number goes on the last MRT carriage?',
    interactive: {
      prompt: 'Extend the train: 2, 4, 6, 8, ?',
      sequence: [2, 4, 6, 8, null],
      options: [9, 10, 12],
      answer: 10,
      successText: 'Choo-choo! 2, 4, 6, 8, 10! Next stop: Market Station!'
    }
  },
  {
    id: 4,
    scene: 'hawker_mangoes',
    locationLabel: 'SG Neighbourhood Hawker Market',
    modelData: { seq: [5, 10, 15, 20, 25], step: '+5', missingIdx: 3, note: 'Each mango tray adds +5 golden mangoes!' },
    title: 'Mystery 3: Auntie Lim’s Mango Stall',
    body: 'At the hawker market, Auntie Lim packs golden mangoes in trays of 5: 5, 10, 15, __, 25. One tray label fell off!',
    quote: 'Skip counting by 5s adds +5 for every group!',
    bubble: 'Count by 5s with Mei Ling to help Auntie Lim!',
    interactive: {
      prompt: 'Find the missing tray: 5, 10, 15, ?, 25',
      sequence: [5, 10, 15, null, 25],
      options: [18, 20, 22],
      answer: 20,
      successText: 'Shiok! 5, 10, 15, 20, 25 mangoes! Auntie Lim gives Mei Ling a big smile!'
    }
  },
  {
    id: 5,
    scene: 'dragon_playground',
    locationLabel: 'SG Toa Payoh Dragon Playground',
    modelData: { seq: [10, 9, 8, 7, 6], step: '-1', missingIdx: 4, note: 'Sliding down counts backward by -1!' },
    title: 'Mystery 4: The Dragon Playground Slide',
    body: 'Near school, Mei Ling climbs the famous colourful Dragon Playground! As she slides down the steps, the numbers go BACKWARD: 10, 9, 8, 7, __.',
    quote: 'Counting backward subtracts 1 (-1) each step!',
    bubble: 'Weee! Which number is at the bottom of the slide?',
    interactive: {
      prompt: 'Slide down: 10, 9, 8, 7, ?',
      sequence: [10, 9, 8, 7, null],
      options: [5, 6, 8],
      answer: 6,
      successText: 'Safe landing on step 6! 10, 9, 8, 7, 6!'
    }
  },
  {
    id: 6,
    scene: 'supertrees',
    locationLabel: 'SG Gardens by the Bay',
    modelData: { seq: [10, 20, 30, 40, 50], step: '+10', missingIdx: 4, note: 'Supertree bundles jump by +10 each tree!' },
    title: 'Mystery 5: Glowing Supertree Lanterns',
    body: 'Look over the skyline! The magical Supertrees light up in bundles of 10 stars: 10, 20, 30, 40, __. One tree needs its star power to shine!',
    quote: 'Skip counting by 10s adds +10 each jump!',
    bubble: 'Extend the lantern pattern so all Supertrees sparkle!',
    interactive: {
      prompt: 'Extend by 10s: 10, 20, 30, 40, ?',
      sequence: [10, 20, 30, 40, null],
      options: [45, 50, 60],
      answer: 50,
      successText: 'Whoa! 10, 20, 30, 40, 50! The sky sparkles bright gold!'
    }
  },
  {
    id: 7,
    scene: 'school_gate',
    locationLabel: 'SG Sunshine Primary School Gate',
    modelData: { seq: [3, 5, 7, 9], step: '+2', note: 'Pick a Start number and repeat one Rule!' },
    title: 'Mystery 6: Create the School Gate Code!',
    body: 'At Sunshine Primary School’s gate, Mei Ling sees a pattern lock! To open the gate, she must CREATE her own number pattern using a Start Number and a Rule!',
    quote: 'You can create ANY pattern by picking a Start and repeating one Rule!',
    bubble: 'Pick a rule below to build Mei Ling’s magic gate bridge!',
    interactive: {
      type: 'create_gate',
      prompt: 'Choose a Rule starting at 3 to unlock the gate!',
      start: 3,
      rules: [
        { label: '+1 (Count Forward)', step: 1, preview: [3, 4, 5, 6] },
        { label: '+2 (Skip by 2s)', step: 2, preview: [3, 5, 7, 9] },
        { label: '+5 (Skip by 5s)', step: 5, preview: [3, 8, 13, 18] },
      ]
    }
  },
  {
    id: 8,
    scene: 'celebration_school',
    locationLabel: 'SG Schoolyard & Marina Bay',
    modelData: { seq: [2, 4, 6, 8, 10], step: '+2', note: 'All Singapore number patterns shine in harmony!' },
    title: 'The Pattern Hero of Singapore!',
    body: 'Click! The school gate opens! The friendly Number Dragon cheers because every lift, MRT train, mango stall, and Supertree is back in harmony. Now it is YOUR turn to explore all the number pattern tools!',
    quote: 'Look, Spot the Rule, Extend, and Create!',
    bubble: 'Awesome reading! Let’s jump into the Explore Lab next!',
    interactive: null
  }
];

// Stage 4: 8 Core Learning Concepts
export const LEARN_CONCEPTS = [
  {
    id: 'c1',
    num: 1,
    title: 'Understanding Number Patterns',
    icon: '✨',
    badge: 'What is a Pattern?',
    explanation: 'A number pattern is a list of numbers that follows the SAME rule every single step — like adding or taking away the same amount each time!',
    ruleTag: 'Same rule every step',
    visualSequence: [2, 4, 6, 8],
    stepLabel: '+2',
    exampleTip: 'Look between the numbers: 2 (+2)→ 4 (+2)→ 6 (+2)→ 8. Because +2 repeats every time, it is a pattern!',
    check: {
      question: 'Which list is a real number pattern that follows one rule?',
      options: ['1, 3, 5, 7', '1, 5, 2, 9', '4, 4, 9, 1'],
      answer: 0,
      hint: 'Check the jump between every neighbour! 1 → 3 → 5 → 7 adds +2 every time.'
    }
  },
  {
    id: 'c2',
    num: 2,
    title: 'Counting Forward',
    icon: '⬆️',
    badge: 'Rule: +1',
    explanation: 'When we count forward, each number gets 1 BIGGER (+1). Imagine climbing up stairs one step at a time!',
    ruleTag: '+1 each step',
    visualSequence: [4, 5, 6, 7, 8],
    stepLabel: '+1',
    exampleTip: '4, 5, 6, 7, 8... We add 1 block to each tower as we climb up!',
    check: {
      question: 'Count forward by 1: 11, 12, 13, __',
      options: ['12', '14', '15'],
      answer: 1,
      hint: '13 + 1 = 14!'
    }
  },
  {
    id: 'c3',
    num: 3,
    title: 'Counting Backward',
    icon: '⬇️',
    badge: 'Rule: -1',
    explanation: 'When we count backward, each number gets 1 SMALLER (-1). Think of a rocket countdown: 5, 4, 3, 2, 1, blast off!',
    ruleTag: '-1 each step',
    visualSequence: [10, 9, 8, 7, 6],
    stepLabel: '-1',
    exampleTip: '10, 9, 8, 7, 6... One block disappears on every step down!',
    check: {
      question: 'Count backward by 1: 15, 14, 13, __',
      options: ['12', '14', '11'],
      answer: 0,
      hint: 'Take away 1 from 13: 13 - 1 = 12!'
    }
  },
  {
    id: 'c4',
    num: 4,
    title: 'Skip Counting by 2s',
    icon: '👟',
    badge: 'Rule: +2',
    explanation: 'Skip counting by 2s means jumping over one number and adding 2 each time — just like counting pairs of shoes!',
    ruleTag: '+2 each jump',
    visualSequence: [2, 4, 6, 8, 10],
    stepLabel: '+2',
    exampleTip: 'Say the pairs aloud: 2, 4, 6, 8, 10! Every step adds a pair of 2.',
    check: {
      question: 'Skip count by 2s: 6, 8, 10, __',
      options: ['11', '12', '14'],
      answer: 1,
      hint: 'Add 2 more to 10: 10 + 2 = 12!'
    }
  },
  {
    id: 'c5',
    num: 5,
    title: 'Skip Counting by 5s',
    icon: '🖐️',
    badge: 'Rule: +5',
    explanation: 'Skip counting by 5s adds 5 each jump — like counting high-fives (5 fingers on each hand)! Notice how the ones digit always ends in 5 or 0!',
    ruleTag: '+5 each jump',
    visualSequence: [5, 10, 15, 20, 25],
    stepLabel: '+5',
    exampleTip: '5, 10, 15, 20, 25... Look at the endings: 5, 0, 5, 0, 5!',
    check: {
      question: 'Skip count by 5s: 15, 20, 25, __',
      options: ['26', '30', '35'],
      answer: 1,
      hint: 'Add 5 to 25: 25 + 5 = 30!'
    }
  },
  {
    id: 'c6',
    num: 6,
    title: 'Skip Counting by 10s',
    icon: '🔟',
    badge: 'Rule: +10',
    explanation: 'Skip counting by 10s adds one whole ten-stick (+10) each step! The tens digit grows by 1 while the ones digit stays 0 (or stays the same)!',
    ruleTag: '+10 each jump',
    visualSequence: [10, 20, 30, 40, 50],
    stepLabel: '+10',
    exampleTip: '10, 20, 30, 40, 50... 1 ten, 2 tens, 3 tens, 4 tens, 5 tens!',
    check: {
      question: 'Skip count by 10s: 20, 30, 40, __',
      options: ['41', '50', '60'],
      answer: 1,
      hint: '4 tens + 1 ten = 5 tens = 50!'
    }
  },
  {
    id: 'c7',
    num: 7,
    title: 'Extending Number Patterns',
    icon: '🚂',
    badge: 'Find Rule → Extend',
    explanation: 'To extend ANY number pattern, follow 2 magic steps: First, find the rule between two neighbours. Second, use that same rule to find the next numbers!',
    ruleTag: 'Spot & Continue',
    visualSequence: [3, 6, 9, 12, 15],
    stepLabel: '+3',
    exampleTip: 'From 3 to 6 is +3. From 6 to 9 is +3. So 12 + 3 = 15!',
    check: {
      question: 'Find the rule and extend: 12, 10, 8, __',
      options: ['6', '7', '10'],
      answer: 0,
      hint: 'The numbers go down by 2 (-2) each time! 8 - 2 = 6.'
    }
  },
  {
    id: 'c8',
    num: 8,
    title: 'Creating Simple Number Patterns',
    icon: '🎨',
    badge: 'You Be the Creator!',
    explanation: 'Creating a pattern is easy! Step 1: Pick any START number. Step 2: Pick ONE rule (like +2, +5, or -1) and repeat it to build your own sequence!',
    ruleTag: 'Start + Repeat Rule',
    visualSequence: [1, 3, 5, 7, 9],
    stepLabel: '+2',
    isCreatorDemo: true,
    exampleTip: 'Try the live Pattern Builder below! Pick a start number and a rule to watch your own pattern appear!',
    check: {
      question: 'If you START at 4 and use the rule "+2", what are your first 4 numbers?',
      options: ['4, 6, 8, 10', '4, 5, 6, 7', '4, 8, 12, 16'],
      answer: 0,
      hint: 'Start at 4: 4+2=6, 6+2=8, 8+2=10 → 4, 6, 8, 10!'
    }
  }
];

// Stage 5: 6 Interactive Practice Activities
export const PRACTICE_ACTIVITIES = [
  {
    id: 'missing',
    num: 1,
    title: 'Find the Missing Number',
    icon: '🕵️',
    badge: 'Detective',
    desc: 'Spot the rule and fill in the missing mystery box!',
    rounds: [
      { sequence: [3, 4, null, 6, 7], answer: 5, options: [5, 2, 8, 9], rule: '+1', hint: 'Counting forward by 1! After 4 comes 5.' },
      { sequence: [2, 4, null, 8, 10], answer: 6, options: [5, 6, 7, 12], rule: '+2', hint: 'Skip counting by 2s! 4 + 2 = 6.' },
      { sequence: [10, 15, null, 25, 30], answer: 20, options: [16, 18, 20, 22], rule: '+5', hint: 'Skip counting by 5s! 15 + 5 = 20.' },
      { sequence: [12, 11, null, 9, 8], answer: 10, options: [10, 13, 7, 6], rule: '-1', hint: 'Counting backward by 1! 11 - 1 = 10.' },
    ]
  },
  {
    id: 'next',
    num: 2,
    title: 'What Comes Next?',
    icon: '🔮',
    badge: 'Predictor',
    desc: 'Look at the pattern blocks and predict the next number!',
    rounds: [
      { sequence: [6, 7, 8, 9], answer: 10, options: [10, 11, 8, 12], rule: '+1', hint: 'Add 1 more to 9!' },
      { sequence: [4, 6, 8, 10], answer: 12, options: [11, 12, 14, 13], rule: '+2', hint: 'Skip by 2s: 10 + 2 = 12.' },
      { sequence: [20, 30, 40, 50], answer: 60, options: [55, 60, 70, 51], rule: '+10', hint: 'Skip by 10s: 50 + 10 = 60.' },
      { sequence: [14, 12, 10, 8], answer: 6, options: [7, 6, 4, 9], rule: '-2', hint: 'Going down by 2! 8 - 2 = 6.' },
    ]
  },
  {
    id: 'train',
    num: 3,
    title: 'Complete the Number Train',
    icon: '🚂',
    badge: 'Train Builder',
    desc: 'Place the right number cards onto the 2 empty train carriages!',
    rounds: [
      {
        title: 'Train 1: Skip by 2s',
        rule: '+2',
        carriages: [2, null, 6, null, 10],
        missingIndices: [1, 3],
        expected: [4, 8],
        bank: [3, 4, 7, 8, 9],
        hint: 'Add 2 to each train car: 2 → 4 → 6 → 8 → 10.'
      },
      {
        title: 'Train 2: Skip by 5s',
        rule: '+5',
        carriages: [5, 10, null, 20, null],
        missingIndices: [2, 4],
        expected: [15, 25],
        bank: [12, 15, 22, 25, 30],
        hint: 'Count by 5s: 5, 10, 15, 20, 25!'
      },
      {
        title: 'Train 3: Countdown Express (-1)',
        rule: '-1',
        carriages: [15, null, 13, null, 11],
        missingIndices: [1, 3],
        expected: [14, 12],
        bank: [16, 14, 12, 10, 9],
        hint: 'Count backward by 1: 15, 14, 13, 12, 11!'
      }
    ]
  },
  {
    id: 'continue',
    num: 4,
    title: 'Continue the Pattern',
    icon: '🌈',
    badge: 'Extender',
    desc: 'Fill in the next TWO numbers to keep the magic bridge going!',
    rounds: [
      {
        given: [1, 3, 5],
        expected: [7, 9],
        rule: '+2',
        bank: [6, 7, 8, 9, 10],
        hint: 'Rule is +2! 5 + 2 = 7, and 7 + 2 = 9.'
      },
      {
        given: [10, 20, 30],
        expected: [40, 50],
        rule: '+10',
        bank: [35, 40, 45, 50, 60],
        hint: 'Rule is +10! 30 + 10 = 40, and 40 + 10 = 50.'
      },
      {
        given: [25, 20, 15],
        expected: [10, 5],
        rule: '-5',
        bank: [12, 10, 8, 5, 0],
        hint: 'Rule is -5 (backward by 5s)! 15 - 5 = 10, and 10 - 5 = 5.'
      }
    ]
  },
  {
    id: 'arrange',
    num: 5,
    title: 'Arrange Numbers in Order',
    icon: '🧩',
    badge: 'Organizer',
    desc: 'Tap the scrambled number tiles in the right pattern order!',
    rounds: [
      {
        direction: 'Smallest → Largest (+2)',
        scrambled: [8, 2, 6, 4],
        expected: [2, 4, 6, 8],
        hint: 'Start with the smallest (2) and go up by 2s: 2, 4, 6, 8.'
      },
      {
        direction: 'Smallest → Largest (+5)',
        scrambled: [20, 5, 15, 10],
        expected: [5, 10, 15, 20],
        hint: 'Start with 5 and count by 5s: 5, 10, 15, 20.'
      },
      {
        direction: 'Largest → Smallest (-1)',
        scrambled: [7, 10, 8, 9],
        expected: [10, 9, 8, 7],
        hint: 'Count backward from the biggest (10): 10, 9, 8, 7.'
      }
    ]
  },
  {
    id: 'create',
    num: 6,
    title: 'Create Your Own Pattern',
    icon: '🎨',
    badge: 'Creator',
    desc: 'Build 2 of your very own number patterns! Pick numbers or choose a Start & Rule!',
    missions: [
      {
        id: 'm1',
        prompt: 'Mission 1: Create any GROWING number pattern with 4 numbers (numbers get bigger by the same amount each step)!',
        requirement: 'growing',
      },
      {
        id: 'm2',
        prompt: 'Mission 2: Create a SKIP-COUNTING (+2, +5, or +10) OR BACKWARD (-1, -2, -5) pattern with 4 numbers!',
        requirement: 'skip_or_back',
      }
    ]
  }
];

// Stage 6: 8 Progressive Pattern-Solving Challenges
export const CHALLENGE_QUESTIONS = [
  {
    id: 'ch1',
    level: 'Level 1 · Warm-Up',
    type: 'mcq',
    category: 'Missing Number Puzzle',
    prompt: 'Find the missing number in this path: 3, 6, 9, ?, 15',
    sequence: [3, 6, 9, null, 15],
    options: ['11', '12', '13', '10'],
    correctIndex: 1,
    hint: 'Check the jump: 3 → 6 is +3, 6 → 9 is +3. So 9 + 3 = 12!',
    explanation: 'The rule is +3! 3, 6, 9, 12, 15.'
  },
  {
    id: 'ch2',
    level: 'Level 1 · Warm-Up',
    type: 'mcq',
    category: 'Number Sequence Challenge',
    prompt: 'Mei Ling counts backward from 20 by 2s: 20, 18, 16, 14, ?',
    sequence: [20, 18, 16, 14, null],
    options: ['13', '12', '10', '15'],
    correctIndex: 1,
    hint: 'Each step goes down by 2 (-2). What is 14 - 2?',
    explanation: '14 - 2 = 12! Counting backward by 2s: 20, 18, 16, 14, 12.'
  },
  {
    id: 'ch3',
    level: 'Level 2 · Tricky Mystery',
    type: 'mcq',
    category: 'Spot the Mistake!',
    prompt: 'One number broke the pattern! Which number does NOT belong? 5, 10, 15, 18, 25',
    sequence: [5, 10, 15, 18, 25],
    options: ['10', '15', '18', '25'],
    correctIndex: 2,
    hint: 'The pattern is counting by 5s (5, 10, 15, 20, 25). Which number is wrong?',
    explanation: '18 broke the +5 pattern! It should be 20.'
  },
  {
    id: 'ch4',
    level: 'Level 2 · Tricky Mystery',
    type: 'multi_fill',
    category: 'Continue-the-Pattern Game',
    prompt: 'Continue the skip-counting pattern by filling the next 2 numbers: 12, 14, 16, __, __',
    given: [12, 14, 16],
    expected: [18, 20],
    bank: [17, 18, 19, 20, 22],
    hint: 'The numbers grow by +2! 16 + 2 = 18, and 18 + 2 = 20.',
    explanation: '12, 14, 16, 18, 20! (+2 each jump)'
  },
  {
    id: 'ch5',
    level: 'Level 2 · Tricky Mystery',
    type: 'multi_fill',
    category: 'Missing Number Puzzle',
    prompt: 'Two lantern numbers blew away! Fill both missing numbers: 10, __, 30, __, 50',
    template: [10, null, 30, null, 50],
    expected: [20, 40],
    bank: [15, 20, 25, 40, 45],
    hint: 'This pattern skips by 10s! 10, 20, 30, 40, 50.',
    explanation: 'Skipping by 10s gives 10, 20, 30, 40, 50!'
  },
  {
    id: 'ch6',
    level: 'Level 3 · Pattern Master',
    type: 'multi_fill',
    category: 'Continue-the-Pattern Game',
    prompt: 'Count backward by 5s to finish the bridge: 35, 30, 25, __, __',
    given: [35, 30, 25],
    expected: [20, 15],
    bank: [22, 20, 18, 15, 10],
    hint: 'Take away 5 each time (-5)! 25 - 5 = 20, and 20 - 5 = 15.',
    explanation: 'Backward by 5s: 35, 30, 25, 20, 15!'
  },
  {
    id: 'ch7',
    level: 'Level 3 · Pattern Master',
    type: 'create_challenge',
    category: 'Create-Your-Own Challenge',
    prompt: 'Build a 4-number pattern that STARTS at 4 and skips FORWARD by 2s (+2)!',
    constraint: { start: 4, step: 2, length: 4 },
    numberChoices: [2, 4, 5, 6, 7, 8, 9, 10, 12],
    hint: 'Start with 4, then add 2 each time: 4 → 6 → 8 → 10!',
    explanation: 'Awesome creation! 4, 6, 8, 10 starts at 4 and follows the +2 rule!'
  },
  {
    id: 'ch8',
    level: 'Boss Challenge · Grand Finale',
    type: 'create_challenge',
    category: 'Create-Your-Own Challenge',
    prompt: 'Final Boss: Build a 4-number pattern that STARTS at 25 and counts BACKWARD by 5s (-5)!',
    constraint: { start: 25, step: -5, length: 4 },
    numberChoices: [5, 10, 12, 15, 18, 20, 22, 25, 30],
    hint: 'Start with 25 and subtract 5 each step: 25 → 20 → 15 → 10!',
    explanation: 'Grand Master! 25, 20, 15, 10 counts backward by 5s!'
  }
];

/**
 * Validates any student-created array of numbers to determine whether
 * it forms a valid constant-step arithmetic pattern.
 */
export function analyzeNumberPattern(numbers) {
  if (!Array.isArray(numbers) || numbers.length < 3 || numbers.some(n => n === null || n === undefined || Number.isNaN(Number(n)))) {
    return { valid: false, reason: 'Pick numbers for every empty box first!' };
  }
  const nums = numbers.map(Number);
  const step = nums[1] - nums[0];
  if (step === 0) {
    return { valid: false, reason: 'Try changing the numbers each step (like +1, +2, +5, or -1) instead of keeping them all the same!' };
  }
  for (let i = 2; i < nums.length; i++) {
    if (nums[i] - nums[i - 1] !== step) {
      const diff = nums[i] - nums[i - 1];
      return {
        valid: false,
        reason: `Almost! From ${nums[0]} to ${nums[1]} is ${step > 0 ? `+${step}` : step}, but from ${nums[i - 1]} to ${nums[i]} is ${diff > 0 ? `+${diff}` : diff}. Make every jump the same!`
      };
    }
  }
  const direction = step > 0 ? 'growing (forward)' : 'shrinking (backward)';
  const ruleText = step > 0 ? `+${step}` : `${step}`;
  return {
    valid: true,
    step,
    start: nums[0],
    direction,
    ruleText,
    message: `Amazing! You created a ${direction} pattern starting at ${nums[0]} with rule ${ruleText} (${nums.join(', ')})!`
  };
}
