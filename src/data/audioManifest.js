import { PRACTICE_WORLDS, WORLD_QUESTIONS } from './practiceWorlds.js';

/**
 * Normalizes math/Singapore strings into natural speech for ElevenLabs Alice.
 */
export function toPronounceableSpeech(text) {
  return String(text)
    .replace(/SMRT/g, 'S M R T')
    .replace(/MRT/g, 'M R T')
    .replace(/HDB/g, 'H D B')
    .replace(/\b2s\b/g, 'twos')
    .replace(/\b5s\b/g, 'fives')
    .replace(/\b10s\b/g, 'tens')
    .replace(/\+(\d+)/g, 'plus $1')
    .replace(/-(\d+)/g, 'minus $1')
    .replace(/__/g, 'blank')
    .replace(/→/g, 'to')
    .replace(/\?/g, 'what comes next')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildAudioManifest() {
  const entries = [];

  // Stage 1: Wonder (3 Mysteries)
  entries.push(
    {
      key: 'wonder_1',
      style: 'question',
      text: 'Mystery 1: Glowing Stepping Stones! Look at the blocks: 1, 2, 3, 4. What number comes next on the mystery stone?'
    },
    {
      key: 'wonder_2',
      style: 'question',
      text: 'Mystery 2: Jumping Star Trail! Merli hops over two stars at a time: 2, 4, 6, 8. Can you predict what number comes next?'
    },
    {
      key: 'wonder_3',
      style: 'question',
      text: 'Mystery 3: Magic Mango Baskets! Each basket holds five sweet mangoes: 5, 10, 15. How many mangoes are in the next basket?'
    }
  );

  // Stage 2: Story (8 Animated Cartoon Slides)
  entries.push(
    {
      key: 'story_1',
      style: 'statement',
      text: 'Meet Mei Ling, a Primary 1 student in Singapore! One sunny morning at the H D B void deck, she meets Merli, a tiny glowing Merlion sprite. Oh no! A playful Number Dragon sneezed and scrambled the magical number patterns all around the neighbourhood!'
    },
    {
      key: 'story_2',
      style: 'question',
      text: 'Mei Ling steps into the H D B lift, but one floor button lost its glow! Look at the numbers going up: 1, 2, 3, blank, 5. Tap the missing floor number to make the lift light up!'
    },
    {
      key: 'story_3',
      style: 'question',
      text: 'At the M R T station, the train doors have glowing carriage numbers: 2, 4, 6, 8, blank. Merli hops plus 2 between each carriage! Which number goes on the last carriage?'
    },
    {
      key: 'story_4',
      style: 'question',
      text: 'At the hawker market, Auntie Lim packs golden mangoes in trays of five: 5, 10, 15, blank, 25. Count by fives with Mei Ling to find the missing tray!'
    },
    {
      key: 'story_5',
      style: 'question',
      text: 'Near school, Mei Ling climbs the colourful Dragon Playground! As she slides down the steps, the numbers go backward: 10, 9, 8, 7, blank. Which number is at the bottom of the slide?'
    },
    {
      key: 'story_6',
      style: 'question',
      text: 'Look over the skyline! The magical Supertrees light up in bundles of ten stars: 10, 20, 30, 40, blank. Extend the lantern pattern by tens so all Supertrees sparkle!'
    },
    {
      key: 'story_7',
      style: 'encouragement',
      text: 'At Sunshine Primary School gate, Mei Ling sees a pattern lock! Pick a rule starting at 3 to create your own magic gate bridge and unlock the gate!'
    },
    {
      key: 'story_8',
      style: 'celebration',
      text: 'Click! The school gate opens! Every lift, train, mango stall, and Supertree is back in harmony. Awesome reading! Now step into the Explore Lab!'
    }
  );

  // Stage 3: Explore / Simulation Guidance (5 Stations)
  entries.push(
    {
      key: 'explore_cards',
      style: 'encouragement',
      text: 'Welcome to Number Cards! Tap any numbers from 1 to 20, or click a quick rule button to watch your number pattern light up!'
    },
    {
      key: 'explore_blocks',
      style: 'encouragement',
      text: 'Here are Colourful Pattern Blocks! Tap the plus or minus buttons under each tower to build growing or shrinking staircases!'
    },
    {
      key: 'explore_toys',
      style: 'encouragement',
      text: 'Welcome to the Fruits and Toys Mat! Pick apples, mangoes, teddy bears, or cars, and group them into neat number patterns!'
    },
    {
      key: 'explore_shapes',
      style: 'encouragement',
      text: 'Welcome to the Stars and Shapes Sky! Adjust the glowing stars and shapes in each group to discover how pictures match numbers!'
    },
    {
      key: 'explore_sequence',
      style: 'encouragement',
      text: 'Meet the Number Hopper! Choose a start number and a jump rule, then tap Hop Next to watch the frog leap across the number path!'
    }
  );

  // Stage 4: Learn Guidance (8 Concepts)
  entries.push(
    {
      key: 'learn_1',
      style: 'statement',
      text: 'Concept 1: Understanding Number Patterns. A number pattern is a list of numbers that follows the same rule every single step, like adding 2 every time!'
    },
    {
      key: 'learn_2',
      style: 'statement',
      text: 'Concept 2: Counting Forward. When we count forward, each number gets 1 bigger, plus 1, just like climbing up stairs one step at a time!'
    },
    {
      key: 'learn_3',
      style: 'statement',
      text: 'Concept 3: Counting Backward. When we count backward, each number gets 1 smaller, minus 1, just like a rocket countdown: 10, 9, 8, 7, 6!'
    },
    {
      key: 'learn_4',
      style: 'emphasis',
      text: 'Concept 4: Skip Counting by Twos. Skip counting by twos means jumping over one number and adding 2 each time: 2, 4, 6, 8, 10!'
    },
    {
      key: 'learn_5',
      style: 'emphasis',
      text: 'Concept 5: Skip Counting by Fives. Skip counting by fives adds 5 each jump, like counting high-fives: 5, 10, 15, 20, 25!'
    },
    {
      key: 'learn_6',
      style: 'emphasis',
      text: 'Concept 6: Skip Counting by Tens. Skip counting by tens adds one whole ten-stick each step: 10, 20, 30, 40, 50!'
    },
    {
      key: 'learn_7',
      style: 'statement',
      text: 'Concept 7: Extending Number Patterns. First, find the rule between two neighbours. Second, use that same rule to find the next numbers!'
    },
    {
      key: 'learn_8',
      style: 'encouragement',
      text: 'Concept 8: Creating Simple Number Patterns. Pick any start number, choose one rule like plus 2 or minus 1, and repeat it to build your very own pattern!'
    }
  );

  // Stage 5: Practice Hub & 10 World Intros
  entries.push({
    key: 'practice_hub',
    style: 'encouragement',
    text: 'Welcome to Practice Worlds! There are 10 fun worlds with 100 pattern questions. Earn 4 out of 10 in each world to unlock the next!'
  });

  PRACTICE_WORLDS.forEach((w, idx) => {
    const cleanType = toPronounceableSpeech(w.typeLabel);
    entries.push({
      key: `world_${idx + 1}_intro`,
      style: 'encouragement',
      text: `World ${idx + 1}: ${w.name}. Let's practice ${cleanType}!`
    });
  });

  // 100 Distinct Practice Questions + 100 Distinct Practice Hints
  WORLD_QUESTIONS.forEach((questions) => {
    questions.forEach((q) => {
      entries.push({
        key: q.audioKey,
        style: 'question',
        text: q.speechPrompt
      });
      entries.push({
        key: q.hintAudioKey,
        style: 'thinking',
        text: q.speechHint
      });
    });
  });

  // Stage 6: 8 Challenges + 8 Challenge Hints
  const challengeSpeech = [
    {
      key: 'challenge_1',
      q: 'Challenge 1. Find the missing number in this path: 3, 6, 9, blank, 15.',
      h: 'Hint: Check the jump! 3 to 6 is plus 3, and 6 to 9 is plus 3. So 9 plus 3 equals 12!'
    },
    {
      key: 'challenge_2',
      q: 'Challenge 2. Mei Ling counts backward from 20 by twos: 20, 18, 16, 14, what comes next?',
      h: 'Hint: Each step goes down by 2. What is 14 minus 2?'
    },
    {
      key: 'challenge_3',
      q: 'Challenge 3. One number broke the pattern! Which number does not belong in: 5, 10, 15, 18, 25?',
      h: 'Hint: The pattern is counting by fives: 5, 10, 15, 20, 25. Which number is wrong?'
    },
    {
      key: 'challenge_4',
      q: 'Challenge 4. Continue the skip counting pattern by filling the next two numbers: 12, 14, 16, blank, blank.',
      h: 'Hint: The numbers grow by plus 2! 16 plus 2 is 18, and 18 plus 2 is 20.'
    },
    {
      key: 'challenge_5',
      q: 'Challenge 5. Two lantern numbers blew away! Fill both missing numbers: 10, blank, 30, blank, 50.',
      h: 'Hint: This pattern skips by tens! 10, 20, 30, 40, 50.'
    },
    {
      key: 'challenge_6',
      q: 'Challenge 6. Count backward by fives to finish the bridge: 35, 30, 25, blank, blank.',
      h: 'Hint: Take away 5 each time! 25 minus 5 is 20, and 20 minus 5 is 15.'
    },
    {
      key: 'challenge_7',
      q: 'Challenge 7. Build a four-number pattern that starts at 4 and skips forward by twos!',
      h: 'Hint: Start with 4, then add 2 each time: 4, 6, 8, 10!'
    },
    {
      key: 'challenge_8',
      q: 'Final Boss Challenge 8. Build a four-number pattern that starts at 25 and counts backward by fives!',
      h: 'Hint: Start with 25 and take away 5 each step: 25, 20, 15, 10!'
    }
  ];

  challengeSpeech.forEach((c, idx) => {
    entries.push({ key: c.key, style: 'question', text: c.q });
    entries.push({ key: `challenge_hint_${idx + 1}`, style: 'thinking', text: c.h });
  });

  // Stage 7: Celebration
  entries.push({
    key: 'celebration_1',
    style: 'celebration',
    text: 'Hooray! Congratulations, Pattern Superstar! You completed all seven stages of The Magical Number Pattern Adventure! Keep spotting and creating number patterns everywhere!'
  });

  return entries;
}
