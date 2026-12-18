import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAudioManifest } from '../src/data/audioManifest.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ENV_LOCAL_PATH = path.join(ROOT, '.env.local');
const AUDIO_DIR = path.join(ROOT, 'public', 'assets', 'audio');
const AUDIO_MAP_PATH = path.join(ROOT, 'src', 'audioMap.js');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const vars = {};
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const k = trimmed.slice(0, eqIdx).trim();
    const v = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    vars[k] = v;
  }
  return vars;
}

const envVars = loadEnvFile(ENV_LOCAL_PATH);
const API_KEY = process.env.ELEVENLABS_API_KEY || envVars.ELEVENLABS_API_KEY || envVars.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || envVars.ELEVENLABS_VOICE_ID || envVars.VITE_ELEVENLABS_VOICE_ID || 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = process.env.ELEVENLABS_MODEL_ID || envVars.ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';

if (!API_KEY) {
  console.error('Missing ELEVENLABS_API_KEY / VITE_ELEVENLABS_API_KEY in .env.local');
  process.exit(1);
}

const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

async function loadExistingMap() {
  if (!fs.existsSync(AUDIO_MAP_PATH)) return {};
  try {
    const mod = await import(`file://${AUDIO_MAP_PATH.replace(/\\/g, '/')}?t=${Date.now()}`);
    return mod.AUDIO_MAP || {};
  } catch (e) {
    return {};
  }
}

async function synthesizeToFile(entry, prevMap) {
  const outPath = path.join(AUDIO_DIR, `${entry.key}.mp3`);
  const prevEntry = prevMap[entry.key];
  const textUnchanged = prevEntry && prevEntry.text === entry.text && prevEntry.style === entry.style;

  if (textUnchanged && fs.existsSync(outPath) && fs.statSync(outPath).size > 1000) {
    return { key: entry.key, status: 'cached' };
  }

  const voiceSettings = STYLE_SETTINGS[entry.style] || STYLE_SETTINGS.statement;
  let lastErr = null;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'xi-api-key': API_KEY,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text: entry.text,
          model_id: MODEL_ID,
          voice_settings: voiceSettings,
        }),
      });

      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`HTTP ${res.status}: ${errBody}`);
      }

      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 500) {
        throw new Error(`Suspiciously small audio buffer (${buf.length} bytes)`);
      }
      fs.writeFileSync(outPath, buf);
      return { key: entry.key, status: 'generated', bytes: buf.length };
    } catch (err) {
      lastErr = err;
      await new Promise(r => setTimeout(r, 700 * attempt));
    }
  }
  throw new Error(`Failed ${entry.key}: ${lastErr?.message}`);
}

async function main() {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  const prevMap = await loadExistingMap();
  const manifest = buildAudioManifest();
  console.log(`Manifest total: ${manifest.length} audio tracks (Voice: ${VOICE_ID}, Model: ${MODEL_ID}).`);

  const CONCURRENCY = 3;
  let completed = 0;
  let generatedCount = 0;
  let cachedCount = 0;

  for (let i = 0; i < manifest.length; i += CONCURRENCY) {
    const batch = manifest.slice(i, i + CONCURRENCY);
    const results = await Promise.all(batch.map(entry => synthesizeToFile(entry, prevMap)));
    for (const r of results) {
      completed++;
      if (r.status === 'generated') generatedCount++;
      else cachedCount++;
    }
    if (completed % 30 === 0 || completed === manifest.length) {
      console.log(`Progress: ${completed}/${manifest.length} (generated: ${generatedCount}, cached: ${cachedCount})`);
    }
    await new Promise(r => setTimeout(r, 120));
  }

  const mapObj = {};
  for (const entry of manifest) {
    mapObj[entry.key] = {
      text: entry.text,
      style: entry.style,
      file: `/assets/audio/${entry.key}.mp3`,
    };
  }

  const fileContents = `/* =========================================================================
   AUTO-GENERATED AUDIO MAP (ElevenLabs Alice · Voice ID: ${VOICE_ID})
   Model: ${MODEL_ID} · Total Tracks: ${manifest.length}
   ========================================================================= */
export const AUDIO_MAP = ${JSON.stringify(mapObj, null, 2)};
`;
  fs.writeFileSync(AUDIO_MAP_PATH, fileContents, 'utf8');
  console.log(`Wrote ${AUDIO_MAP_PATH} with ${manifest.length} entries.`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
