import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ENV_LOCAL_PATH = path.join(ROOT, '.env.local');
const OUT_DIR = path.join(ROOT, 'src', 'assets', 'story');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const vars = {};
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq === -1) continue;
    vars[t.slice(0, eq).trim()] = t.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
  }
  return vars;
}

const env = loadEnvFile(ENV_LOCAL_PATH);
const GEMINI_KEY = process.env.GEMINI_API_KEY || env.GEMINI_API_KEY;
const OPENAI_KEY = process.env.OPENAI_API_KEY || env.OPENAI_API_KEY;

const CHARACTER_GUIDE =
  'Warm Studio Ghibli / Japanese anime cartoon illustration, bright sunny lighting, soft painterly backgrounds, expressive big anime eyes. ' +
  'Consistent Singapore Primary 1 students: Kai (7-year-old boy, neat black hair, white polo uniform, navy shorts, green backpack) and ' +
  'Mei Ling (7-year-old girl, twin pigtails with yellow star hair clip, white blouse with royal-blue school pinafore, pink backpack), ' +
  'plus cute tiny purple-and-gold cartoon owl/Merlion buddy with glasses and yellow scarf.';

const SLIDE_PROMPTS = [
  {
    file: 'story_1.png',
    prompt: `${CHARACTER_GUIDE} Scene: Sunny Singapore HDB void deck walkway with red-and-yellow checkered tiles, cream pillars with teal lower paint, colourful striped awning, potted plants, elevator lobby in back. Kai, Mei Ling, and the cute mascot walk happily past glowing translucent pastel bubbles numbered 1, 2, 3, 4.`
  },
  {
    file: 'story_2.png',
    prompt: `${CHARACTER_GUIDE} Scene: Inside a bright modern Singapore HDB lift lobby. Kai, Mei Ling, and the mascot look at a glowing elevator floor panel showing numbers 1, 2, 3, a glowing golden question mark ?, and 5 going upward.`
  },
  {
    file: 'story_3.png',
    prompt: `${CHARACTER_GUIDE} Scene: Sunny elevated Singapore MRT train platform. A colourful red-and-white SMRT train arrives with big friendly glowing carriage numbers 2, 4, 6, 8, and ? while Kai, Mei Ling, and the mascot cheer.`
  },
  {
    file: 'story_4.png',
    prompt: `${CHARACTER_GUIDE} Scene: Cheerful sunny Singapore hawker fruit stall with a kind smiling Auntie and wooden crates of golden mangoes grouped in 5s with tags 5, 10, 15, ?, 25 while Kai, Mei Ling, and the mascot count together.`
  },
  {
    file: 'story_5.png',
    prompt: `${CHARACTER_GUIDE} Scene: Iconic Singapore Toa Payoh mosaic Dragon Playground with golden sand pit. Mei Ling slides happily down past glowing numbers counting backward 10, 9, 8, 7, ? while Kai and the mascot wave.`
  },
  {
    file: 'story_6.png',
    prompt: `${CHARACTER_GUIDE} Scene: Magical starry twilight at Singapore Gardens by the Bay Supertrees glowing purple and pink with golden star-lantern bundles numbered 10, 20, 30, 40, ? while Kai, Mei Ling, and the mascot look up in wonder.`
  },
  {
    file: 'story_7.png',
    prompt: `${CHARACTER_GUIDE} Scene: Sunny entrance gate of Sunshine Primary School in Singapore. Kai and Mei Ling tap glowing golden bridge tiles numbered 3, 5, 7, 9 to unlock the school gate while the mascot cheers.`
  },
  {
    file: 'story_8.png',
    prompt: `${CHARACTER_GUIDE} Scene: Joyful celebration in the sunny Singapore primary schoolyard with colourful fireworks over Marina Bay skyline as Kai, Mei Ling, the mascot, and a friendly green cartoon dragon celebrate together.`
  }
];

async function generateWithGemini(prompt) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${GEMINI_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instances: [{ prompt }],
        parameters: { sampleCount: 1, aspectRatio: '16:10' }
      })
    }
  );
  if (!res.ok) throw new Error(`Gemini HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const b64 = data?.predictions?.[0]?.bytesBase64Encoded;
  if (!b64) throw new Error('No image bytes returned by Gemini Imagen');
  return Buffer.from(b64, 'base64');
}

async function generateWithOpenAI(prompt) {
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-image-1',
      prompt,
      size: '1536x1024'
    })
  });
  if (!res.ok) throw new Error(`OpenAI HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const b64 = data?.data?.[0]?.b64_json;
  if (!b64) throw new Error('No image bytes returned by OpenAI');
  return Buffer.from(b64, 'base64');
}

async function main() {
  if (!GEMINI_KEY && !OPENAI_KEY) {
    console.error('Missing GEMINI_API_KEY or OPENAI_API_KEY in .env.local');
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const item of SLIDE_PROMPTS) {
    const outPath = path.join(OUT_DIR, item.file);
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 10000) {
      console.log(`Cached: ${item.file}`);
      continue;
    }
    const buf = GEMINI_KEY
      ? await generateWithGemini(item.prompt)
      : await generateWithOpenAI(item.prompt);
    fs.writeFileSync(outPath, buf);
    console.log(`Generated: ${item.file} (${buf.length} bytes)`);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
