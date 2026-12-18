/* =========================================================================
   10 PRACTICE WORLDS x 10 UNIQUE QUESTIONS = 100 GRADE 1 PATTERN QUESTIONS
   Covers all 6 Practice Activity Types:
   1. Find the Missing Number
   2. What Comes Next?
   3. Complete the Number Train
   4. Continue the Pattern
   5. Arrange Numbers in the Correct Order
   6. Create Your Own Number Pattern
   ========================================================================= */

export const PRACTICE_WORLDS = [
  { id: 0, num: 1, name: 'Stepping Stone Path', icon: '🪨', range: 'Q1–10', typeLabel: 'Counting Forward (+1)', activityType: 'missing_next', difficulty: 1 },
  { id: 1, num: 2, name: 'Rocket Countdown', icon: '🚀', range: 'Q11–20', typeLabel: 'Counting Backward (-1)', activityType: 'missing_next', difficulty: 1 },
  { id: 2, num: 3, name: 'SMRT Pattern Train', icon: '🚂', range: 'Q21–30', typeLabel: 'Complete the Number Train', activityType: 'train', difficulty: 2 },
  { id: 3, num: 4, name: 'Mango Market', icon: '🥭', range: 'Q31–40', typeLabel: 'Skip Counting by 2s (+2)', activityType: 'missing_next', difficulty: 2 },
  { id: 4, num: 5, name: 'High-Five Garden', icon: '🖐️', range: 'Q41–50', typeLabel: 'Skip Counting by 5s (+5)', activityType: 'missing_next', difficulty: 2 },
  { id: 5, num: 6, name: 'Supertree Tens', icon: '🌴', range: 'Q51–60', typeLabel: 'Skip Counting by 10s (+10)', activityType: 'missing_next', difficulty: 2 },
  { id: 6, num: 7, name: 'Rainbow Bridge', icon: '🌈', range: 'Q61–70', typeLabel: 'Continue the Pattern (+2)', activityType: 'continue', difficulty: 3 },
  { id: 7, num: 8, name: 'Tile Sorter Studio', icon: '🧩', range: 'Q71–80', typeLabel: 'Arrange in Order', activityType: 'arrange', difficulty: 3 },
  { id: 8, num: 9, name: 'Dragon Slide Back', icon: '🐉', range: 'Q81–90', typeLabel: 'Backward Skip (-2, -5, -10)', activityType: 'missing_next', difficulty: 3 },
  { id: 9, num: 10, name: 'Pattern Creator Castle', icon: '🎨', range: 'Q91–100', typeLabel: 'Create Your Own Pattern', activityType: 'create', difficulty: 4 },
];

function speakSeq(arr) {
  return arr.map(v => (v === null ? 'blank' : String(v))).join(', ');
}

function makeChoices(answer, offsets) {
  const set = new Set([answer]);
  for (const off of offsets) {
    const cand = answer + off;
    if (cand >= 0 && cand <= 100 && !set.has(cand)) set.add(cand);
    if (set.size === 4) break;
  }
  let bump = 1;
  while (set.size < 4) {
    const cand = answer + bump;
    if (!set.has(cand)) set.add(cand);
    bump++;
  }
  // Deterministic rotation so correct option isn't always first
  const arr = Array.from(set);
  const shift = answer % 4;
  return [...arr.slice(shift), ...arr.slice(0, shift)];
}

function makeBank(expectedNums, stepAbs) {
  const set = new Set(expectedNums);
  const candidates = [
    expectedNums[0] - stepAbs,
    expectedNums[0] + 1,
    expectedNums[1] - 1,
    expectedNums[1] + stepAbs,
    expectedNums[0] + 2,
    expectedNums[1] + 2,
  ];
  for (const c of candidates) {
    if (c >= 0 && c <= 100 && !set.has(c)) set.add(c);
    if (set.size === 5) break;
  }
  let k = 1;
  while (set.size < 5) {
    if (!set.has(k)) set.add(k);
    k++;
  }
  return Array.from(set).sort((a, b) => a - b);
}

function buildWorldQuestions() {
  const all = [];

  // WORLD 1: Counting Forward (+1) — Q1..Q10 (alternating Find Missing & What Comes Next)
  const w1Starts = [1, 3, 5, 7, 10, 12, 15, 18, 21, 25];
  all.push(
    w1Starts.map((start, idx) => {
      const qNum = idx + 1;
      const isMissing = idx % 2 === 0;
      const full = [0, 1, 2, 3, 4].map(i => start + i);
      const answer = isMissing ? full[2] : full[4];
      const sequence = isMissing ? [full[0], full[1], null, full[3], full[4]] : full.slice(0, 4);
      const options = makeChoices(answer, [2, -1, 3, 4]);
      return {
        id: `w1_q${qNum}`,
        worldIndex: 0,
        qIndex: idx,
        mode: isMissing ? 'missing' : 'next',
        ruleLabel: '+1',
        sequence,
        answer,
        options,
        prompt: isMissing
          ? `Find the missing number: ${sequence.map(v => (v === null ? '?' : v)).join(', ')}`
          : `What comes next? ${sequence.join(', ')}, ?`,
        speechPrompt: isMissing
          ? `Question ${qNum}. Find the missing number in the pattern: ${speakSeq(sequence)}.`
          : `Question ${qNum}. Count forward by one. What comes next after ${speakSeq(sequence)}?`,
        hint: `Count forward by 1! ${isMissing ? `${full[1]} + 1 = ${answer}` : `${full[3]} + 1 = ${answer}`}.`,
        speechHint: isMissing
          ? `Hint: Look between ${full[1]} and ${full[3]}! ${full[1]} plus 1 equals ${answer}.`
          : `Hint: Keep counting forward by one! After ${full[3]}, add 1 to get ${answer}.`,
        audioKey: `pq_1_${qNum}`,
        hintAudioKey: `ph_1_${qNum}`,
      };
    })
  );

  // WORLD 2: Counting Backward (-1) — Q11..Q20
  const w2Starts = [8, 10, 12, 15, 18, 20, 24, 29, 35, 42];
  all.push(
    w2Starts.map((start, idx) => {
      const qNum = idx + 1;
      const isMissing = idx % 2 === 0;
      const full = [0, 1, 2, 3, 4].map(i => start - i);
      const answer = isMissing ? full[2] : full[4];
      const sequence = isMissing ? [full[0], full[1], null, full[3], full[4]] : full.slice(0, 4);
      const options = makeChoices(answer, [1, -2, 2, -3]);
      return {
        id: `w2_q${qNum}`,
        worldIndex: 1,
        qIndex: idx,
        mode: isMissing ? 'missing' : 'next',
        ruleLabel: '-1',
        sequence,
        answer,
        options,
        prompt: isMissing
          ? `Countdown mystery: ${sequence.map(v => (v === null ? '?' : v)).join(', ')}`
          : `Count backward — what comes next? ${sequence.join(', ')}, ?`,
        speechPrompt: isMissing
          ? `Question ${qNum}. Count backward by one to find the missing number: ${speakSeq(sequence)}.`
          : `Question ${qNum}. Count backward by one. What comes next after ${speakSeq(sequence)}?`,
        hint: `Count backward by 1! ${isMissing ? `${full[1]} - 1 = ${answer}` : `${full[3]} - 1 = ${answer}`}.`,
        speechHint: isMissing
          ? `Hint: Look between ${full[1]} and ${full[3]}! ${full[1]} minus 1 equals ${answer}.`
          : `Hint: Keep counting backward by one! After ${full[3]}, subtract 1 to get ${answer}.`,
        audioKey: `pq_2_${qNum}`,
        hintAudioKey: `ph_2_${qNum}`,
      };
    })
  );

  // WORLD 3: Complete the Number Train (2 missing carriages) — Q21..Q30
  const w3Configs = [
    { start: 1, step: 1, blanks: [1, 3], label: '+1' },
    { start: 6, step: 1, blanks: [2, 4], label: '+1' },
    { start: 2, step: 2, blanks: [1, 3], label: '+2' },
    { start: 4, step: 2, blanks: [2, 4], label: '+2' },
    { start: 5, step: 5, blanks: [1, 3], label: '+5' },
    { start: 10, step: 5, blanks: [2, 4], label: '+5' },
    { start: 10, step: 10, blanks: [1, 3], label: '+10' },
    { start: 20, step: 10, blanks: [2, 4], label: '+10' },
    { start: 15, step: -1, blanks: [1, 3], label: '-1' },
    { start: 22, step: -2, blanks: [2, 4], label: '-2' },
  ];
  all.push(
    w3Configs.map((cfg, idx) => {
      const qNum = idx + 1;
      const full = [0, 1, 2, 3, 4].map(i => cfg.start + i * cfg.step);
      const carriages = full.map((v, i) => (cfg.blanks.includes(i) ? null : v));
      const expected = cfg.blanks.map(i => full[i]);
      const bank = makeBank(expected, Math.abs(cfg.step));
      const stepSpeech = cfg.step > 0 ? `add ${cfg.step}` : `take away ${Math.abs(cfg.step)}`;
      return {
        id: `w3_q${qNum}`,
        worldIndex: 2,
        qIndex: idx,
        mode: 'train',
        ruleLabel: cfg.label,
        carriages,
        expected,
        bank,
        prompt: `Complete the Number Train (${cfg.label}): ${carriages.map(v => (v === null ? '?' : v)).join(' - ')}`,
        speechPrompt: `Question ${qNum}. Complete the S M R T number train! Fill the two empty carriages: ${speakSeq(carriages)}.`,
        hint: `Follow the train rule (${cfg.label}): ${full.join(' → ')}.`,
        speechHint: `Hint: The train rule is ${stepSpeech} on every carriage. Together the train reads ${full.join(', ')}.`,
        audioKey: `pq_3_${qNum}`,
        hintAudioKey: `ph_3_${qNum}`,
      };
    })
  );

  // WORLD 4: Skip Counting by 2s (+2) — Q31..Q40
  const w4Starts = [2, 4, 6, 8, 10, 1, 3, 5, 12, 16];
  all.push(
    w4Starts.map((start, idx) => {
      const qNum = idx + 1;
      const isMissing = idx % 2 === 0;
      const full = [0, 1, 2, 3, 4].map(i => start + i * 2);
      const answer = isMissing ? full[2] : full[4];
      const sequence = isMissing ? [full[0], full[1], null, full[3], full[4]] : full.slice(0, 4);
      const options = makeChoices(answer, [1, -1, 4, -2]);
      return {
        id: `w4_q${qNum}`,
        worldIndex: 3,
        qIndex: idx,
        mode: isMissing ? 'missing' : 'next',
        ruleLabel: '+2',
        sequence,
        answer,
        options,
        prompt: isMissing
          ? `Skip count by 2s! Fill the missing number: ${sequence.map(v => (v === null ? '?' : v)).join(', ')}`
          : `Skip count by 2s! What comes next? ${sequence.join(', ')}, ?`,
        speechPrompt: isMissing
          ? `Question ${qNum}. Skip count by twos to find the missing number: ${speakSeq(sequence)}.`
          : `Question ${qNum}. Skip count by twos! What comes next after ${speakSeq(sequence)}?`,
        hint: `Add 2 each jump! ${isMissing ? `${full[1]} + 2 = ${answer}` : `${full[3]} + 2 = ${answer}`}.`,
        speechHint: isMissing
          ? `Hint: Fill the middle gap by jumping two! ${full[1]} plus 2 equals ${answer}.`
          : `Hint: Keep jumping forward by twos! After ${full[3]}, add 2 to get ${answer}.`,
        audioKey: `pq_4_${qNum}`,
        hintAudioKey: `ph_4_${qNum}`,
      };
    })
  );

  // WORLD 5: Skip Counting by 5s (+5) — Q41..Q50
  const w5Starts = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
  all.push(
    w5Starts.map((start, idx) => {
      const qNum = idx + 1;
      const isMissing = idx % 2 === 0;
      const full = [0, 1, 2, 3, 4].map(i => start + i * 5);
      const answer = isMissing ? full[2] : full[4];
      const sequence = isMissing ? [full[0], full[1], null, full[3], full[4]] : full.slice(0, 4);
      const options = makeChoices(answer, [2, -5, 10, 1]);
      return {
        id: `w5_q${qNum}`,
        worldIndex: 4,
        qIndex: idx,
        mode: isMissing ? 'missing' : 'next',
        ruleLabel: '+5',
        sequence,
        answer,
        options,
        prompt: isMissing
          ? `Skip count by 5s! Find the missing number: ${sequence.map(v => (v === null ? '?' : v)).join(', ')}`
          : `Skip count by 5s! What comes next? ${sequence.join(', ')}, ?`,
        speechPrompt: isMissing
          ? `Question ${qNum}. Skip count by fives to find the missing number: ${speakSeq(sequence)}.`
          : `Question ${qNum}. Skip count by fives! What comes next after ${speakSeq(sequence)}?`,
        hint: `Add 5 each jump! ${isMissing ? `${full[1]} + 5 = ${answer}` : `${full[3]} + 5 = ${answer}`}.`,
        speechHint: `Hint: Add five each step! ${isMissing ? `${full[1]} plus 5 equals ${answer}` : `${full[3]} plus 5 equals ${answer}`}.`,
        audioKey: `pq_5_${qNum}`,
        hintAudioKey: `ph_5_${qNum}`,
      };
    })
  );

  // WORLD 6: Skip Counting by 10s (+10) — Q51..Q60
  const w6Starts = [10, 20, 30, 40, 50, 5, 15, 25, 35, 12];
  all.push(
    w6Starts.map((start, idx) => {
      const qNum = idx + 1;
      const isMissing = idx % 2 === 0;
      const full = [0, 1, 2, 3, 4].map(i => start + i * 10);
      const answer = isMissing ? full[2] : full[4];
      const sequence = isMissing ? [full[0], full[1], null, full[3], full[4]] : full.slice(0, 4);
      const options = makeChoices(answer, [5, -10, 20, 2]);
      return {
        id: `w6_q${qNum}`,
        worldIndex: 5,
        qIndex: idx,
        mode: isMissing ? 'missing' : 'next',
        ruleLabel: '+10',
        sequence,
        answer,
        options,
        prompt: isMissing
          ? `Skip count by 10s! Fill the blank: ${sequence.map(v => (v === null ? '?' : v)).join(', ')}`
          : `Skip count by 10s! What comes next? ${sequence.join(', ')}, ?`,
        speechPrompt: isMissing
          ? `Question ${qNum}. Skip count by tens to find the missing number: ${speakSeq(sequence)}.`
          : `Question ${qNum}. Skip count by tens! What comes next after ${speakSeq(sequence)}?`,
        hint: `Add 10 each jump! ${isMissing ? `${full[1]} + 10 = ${answer}` : `${full[3]} + 10 = ${answer}`}.`,
        speechHint: `Hint: Add ten each jump! ${isMissing ? `${full[1]} plus 10 equals ${answer}` : `${full[3]} plus 10 equals ${answer}`}.`,
        audioKey: `pq_6_${qNum}`,
        hintAudioKey: `ph_6_${qNum}`,
      };
    })
  );

  // WORLD 7: Continue the Pattern (fill next 2 numbers) — Q61..Q70
  const w7Configs = [
    { start: 1, step: 1, label: '+1' },
    { start: 12, step: 1, label: '+1' },
    { start: 2, step: 2, label: '+2' },
    { start: 8, step: 2, label: '+2' },
    { start: 3, step: 2, label: '+2' },
    { start: 5, step: 5, label: '+5' },
    { start: 20, step: 5, label: '+5' },
    { start: 10, step: 10, label: '+10' },
    { start: 25, step: -5, label: '-5' },
    { start: 16, step: -2, label: '-2' },
  ];
  all.push(
    w7Configs.map((cfg, idx) => {
      const qNum = idx + 1;
      const given = [0, 1, 2].map(i => cfg.start + i * cfg.step);
      const expected = [3, 4].map(i => cfg.start + i * cfg.step);
      const bank = makeBank(expected, Math.abs(cfg.step));
      const stepWords = cfg.step > 0 ? `add ${cfg.step}` : `take away ${Math.abs(cfg.step)}`;
      return {
        id: `w7_q${qNum}`,
        worldIndex: 6,
        qIndex: idx,
        mode: 'continue',
        ruleLabel: cfg.label,
        given,
        expected,
        bank,
        prompt: `Continue the pattern (${cfg.label}): ${given.join(', ')}, __, __`,
        speechPrompt: `Question ${qNum}. Continue the pattern by picking the next two numbers after ${given.join(', ')}.`,
        hint: `The rule is ${cfg.label}! Next are ${expected[0]} and ${expected[1]}.`,
        speechHint: `Hint: Keep using the rule ${stepWords}! After ${given[2]} come ${expected[0]} and ${expected[1]}.`,
        audioKey: `pq_7_${qNum}`,
        hintAudioKey: `ph_7_${qNum}`,
      };
    })
  );

  // WORLD 8: Arrange Numbers in Correct Order — Q71..Q80
  const w8Configs = [
    { expected: [1, 2, 3, 4], dir: 'Smallest to Largest (+1)' },
    { expected: [6, 7, 8, 9], dir: 'Smallest to Largest (+1)' },
    { expected: [2, 4, 6, 8], dir: 'Smallest to Largest (+2)' },
    { expected: [10, 12, 14, 16], dir: 'Smallest to Largest (+2)' },
    { expected: [5, 10, 15, 20], dir: 'Smallest to Largest (+5)' },
    { expected: [10, 20, 30, 40], dir: 'Smallest to Largest (+10)' },
    { expected: [10, 9, 8, 7], dir: 'Largest to Smallest (-1)' },
    { expected: [20, 18, 16, 14], dir: 'Largest to Smallest (-2)' },
    { expected: [25, 20, 15, 10], dir: 'Largest to Smallest (-5)' },
    { expected: [50, 40, 30, 20], dir: 'Largest to Smallest (-10)' },
  ];
  all.push(
    w8Configs.map((cfg, idx) => {
      const qNum = idx + 1;
      const scrambled = [cfg.expected[2], cfg.expected[0], cfg.expected[3], cfg.expected[1]];
      const isAsc = cfg.expected[1] > cfg.expected[0];
      return {
        id: `w8_q${qNum}`,
        worldIndex: 7,
        qIndex: idx,
        mode: 'arrange',
        direction: cfg.dir,
        scrambled,
        expected: cfg.expected,
        ruleLabel: isAsc ? 'Ascending' : 'Descending',
        prompt: `Arrange in pattern order (${cfg.dir}): ${scrambled.join(', ')}`,
        speechPrompt: `Question ${qNum}. Arrange these numbers from ${isAsc ? 'smallest to largest' : 'largest to smallest'}: ${scrambled.join(', ')}.`,
        hint: `Order them carefully: ${cfg.expected.join(', ')}.`,
        speechHint: `Hint: Start with ${cfg.expected[0]}. The correct order is ${cfg.expected.join(', ')}.`,
        audioKey: `pq_8_${qNum}`,
        hintAudioKey: `ph_8_${qNum}`,
      };
    })
  );

  // WORLD 9: Backward Skip Counting (-2, -5, -10) — Q81..Q90
  const w9Configs = [
    { start: 14, step: -2, label: '-2' },
    { start: 20, step: -2, label: '-2' },
    { start: 26, step: -2, label: '-2' },
    { start: 30, step: -5, label: '-5' },
    { start: 40, step: -5, label: '-5' },
    { start: 55, step: -5, label: '-5' },
    { start: 60, step: -10, label: '-10' },
    { start: 80, step: -10, label: '-10' },
    { start: 90, step: -10, label: '-10' },
    { start: 45, step: -5, label: '-5' },
  ];
  all.push(
    w9Configs.map((cfg, idx) => {
      const qNum = idx + 1;
      const isMissing = idx % 2 === 0;
      const full = [0, 1, 2, 3, 4].map(i => cfg.start + i * cfg.step);
      const answer = isMissing ? full[2] : full[4];
      const sequence = isMissing ? [full[0], full[1], null, full[3], full[4]] : full.slice(0, 4);
      const options = makeChoices(answer, [2, -2, 5, -5]);
      const absStep = Math.abs(cfg.step);
      return {
        id: `w9_q${qNum}`,
        worldIndex: 8,
        qIndex: idx,
        mode: isMissing ? 'missing' : 'next',
        ruleLabel: cfg.label,
        sequence,
        answer,
        options,
        prompt: isMissing
          ? `Backward skip (${cfg.label})! Find the missing number: ${sequence.map(v => (v === null ? '?' : v)).join(', ')}`
          : `Backward skip (${cfg.label})! What comes next? ${sequence.join(', ')}, ?`,
        speechPrompt: isMissing
          ? `Question ${qNum}. Count backward by ${absStep} to find the missing number: ${speakSeq(sequence)}.`
          : `Question ${qNum}. Count backward by ${absStep}. What comes next after ${speakSeq(sequence)}?`,
        hint: `Subtract ${absStep} each step! ${isMissing ? `${full[1]} - ${absStep} = ${answer}` : `${full[3]} - ${absStep} = ${answer}`}.`,
        speechHint: isMissing
          ? `Hint: Fill the middle gap going down by ${absStep}! ${full[1]} minus ${absStep} equals ${answer}.`
          : `Hint: Keep counting down by ${absStep}! After ${full[3]}, take away ${absStep} to get ${answer}.`,
        audioKey: `pq_9_${qNum}`,
        hintAudioKey: `ph_9_${qNum}`,
      };
    })
  );

  // WORLD 10: Create Your Own Number Pattern — Q91..Q100
  const w10Configs = [
    { start: 1, step: 1, choices: [1, 2, 3, 4, 5, 6, 7, 8], desc: 'Create a 4-number pattern starting at 1 that counts forward by 1 (+1).' },
    { start: 2, step: 2, choices: [1, 2, 3, 4, 5, 6, 8, 10], desc: 'Create a 4-number pattern starting at 2 that skips by 2s (+2).' },
    { start: 3, step: 2, choices: [3, 4, 5, 6, 7, 8, 9, 11], desc: 'Create a 4-number pattern starting at 3 that skips by 2s (+2).' },
    { start: 5, step: 5, choices: [5, 10, 12, 15, 18, 20, 25, 30], desc: 'Create a 4-number pattern starting at 5 that skips by 5s (+5).' },
    { start: 10, step: 10, choices: [10, 15, 20, 25, 30, 35, 40, 50], desc: 'Create a 4-number pattern starting at 10 that skips by 10s (+10).' },
    { start: 10, step: -1, choices: [5, 6, 7, 8, 9, 10, 11, 12], desc: 'Create a 4-number pattern starting at 10 that counts backward by 1 (-1).' },
    { start: 12, step: -2, choices: [4, 6, 8, 10, 12, 14, 15, 16], desc: 'Create a 4-number pattern starting at 12 that counts backward by 2 (-2).' },
    { start: 30, step: -5, choices: [10, 15, 20, 22, 25, 30, 35, 40], desc: 'Create a 4-number pattern starting at 30 that counts backward by 5 (-5).' },
    { start: 6, step: 3, choices: [3, 6, 9, 10, 12, 15, 18, 20], desc: 'Create a 4-number pattern starting at 6 that adds 3 each step (+3).' },
    { start: 40, step: -10, choices: [10, 15, 20, 25, 30, 35, 40, 50], desc: 'Create a 4-number pattern starting at 40 that counts backward by 10 (-10).' },
  ];
  all.push(
    w10Configs.map((cfg, idx) => {
      const qNum = idx + 1;
      const expected = [0, 1, 2, 3].map(i => cfg.start + i * cfg.step);
      const stepWords = cfg.step > 0 ? `adds ${cfg.step}` : `counts backward by ${Math.abs(cfg.step)}`;
      return {
        id: `w10_q${qNum}`,
        worldIndex: 9,
        qIndex: idx,
        mode: 'create',
        ruleLabel: cfg.step > 0 ? `+${cfg.step}` : `${cfg.step}`,
        constraint: { start: cfg.start, step: cfg.step, length: 4 },
        numberChoices: cfg.choices,
        prompt: cfg.desc,
        speechPrompt: `Question ${qNum}. ${cfg.desc.replace(/\(\+?\-?\d+\)/g, '')}`,
        hint: `Start at ${cfg.start} and build: ${expected.join(', ')}.`,
        speechHint: `Hint: Start with ${cfg.start}, then follow the rule that ${stepWords}. Your four numbers are ${expected.join(', ')}.`,
        audioKey: `pq_10_${qNum}`,
        hintAudioKey: `ph_10_${qNum}`,
      };
    })
  );

  return all;
}

export const WORLD_QUESTIONS = buildWorldQuestions();
