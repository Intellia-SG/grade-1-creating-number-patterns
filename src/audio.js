/* =========================================================================
   SINGLE-CHANNEL NON-OVERLAPPING ELEVENLABS AUDIO ENGINE
   - Plays pre-generated ElevenLabs Alice .mp3 files from AUDIO_MAP
   - Guarantees ZERO overlapping narration (always stops prior audio first)
   - Immediately aborts pending/playing audio when user skips/leaves a screen
   ========================================================================= */
import { AUDIO_MAP } from './audioMap.js';

export let audioMuted = false;
let playbackEpoch = 0;
let activeAudio = null;
let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(type = 'tap') {
  if (audioMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const playNote = (freq, startOffset, duration, wave = 'sine', vol = 0.07) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(vol, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (type === 'correct') {
      playNote(523.25, 0, 0.13, 'triangle', 0.09);
      playNote(659.25, 0.09, 0.13, 'triangle', 0.09);
      playNote(783.99, 0.18, 0.22, 'triangle', 0.1);
    } else if (type === 'wrong') {
      playNote(270, 0, 0.13, 'sine', 0.07);
      playNote(215, 0.12, 0.18, 'sine', 0.07);
    } else if (type === 'celebrate') {
      playNote(523.25, 0, 0.13, 'triangle', 0.09);
      playNote(659.25, 0.1, 0.13, 'triangle', 0.09);
      playNote(783.99, 0.2, 0.13, 'triangle', 0.09);
      playNote(1046.5, 0.3, 0.32, 'triangle', 0.11);
    } else if (type === 'locked') {
      playNote(190, 0, 0.1, 'square', 0.04);
    } else {
      playNote(480, 0, 0.06, 'sine', 0.04);
    }
  } catch (e) {
    // Ignore Web Audio errors on restricted browsers
  }
}

export function stopNarration() {
  playbackEpoch++;
  if (activeAudio) {
    try {
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio.src = '';
    } catch (e) {}
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }
}

export function setMuted(m) {
  audioMuted = Boolean(m);
  if (audioMuted) {
    stopNarration();
  }
}

function playAudioFile(fileUrl, epoch) {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || audioMuted || epoch !== playbackEpoch || !fileUrl) {
      return resolve();
    }

    try {
      const audio = new Audio(fileUrl);
      activeAudio = audio;

      const cleanupAndResolve = () => {
        if (activeAudio === audio) activeAudio = null;
        audio.onended = null;
        audio.onerror = null;
        resolve();
      };

      audio.onended = cleanupAndResolve;
      audio.onerror = cleanupAndResolve;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            // If user skipped/muted while play() promise was resolving, halt immediately!
            if (epoch !== playbackEpoch || audioMuted) {
              try {
                audio.pause();
                audio.currentTime = 0;
                audio.src = '';
              } catch (e) {}
              cleanupAndResolve();
            }
          })
          .catch(() => {
            cleanupAndResolve();
          });
      }
    } catch (e) {
      resolve();
    }
  });
}

/**
 * Plays a pre-generated ElevenLabs MP3 track by key from AUDIO_MAP.
 * Immediately stops any currently playing audio so tracks NEVER overlap,
 * and aborts cleanly if the user navigates/skips before playback starts.
 */
export async function playAudioKey(key, autoplay = true) {
  stopNarration();
  if (!autoplay || audioMuted || !key) return;
  const entry = AUDIO_MAP[key];
  if (!entry || !entry.file) return;
  const myEpoch = playbackEpoch;
  await playAudioFile(entry.file, myEpoch);
}

/**
 * Backward-compatible queue helper: plays a single entry or array of AUDIO_MAP entries/keys sequentially.
 */
export async function narrate(input, autoplay = true) {
  stopNarration();
  if (!autoplay || audioMuted || !input) return;
  const myEpoch = playbackEpoch;
  const items = Array.isArray(input) ? input : [input];
  for (const item of items) {
    if (myEpoch !== playbackEpoch || audioMuted) return;
    const entry = typeof item === 'string' ? AUDIO_MAP[item] : item;
    if (entry && entry.file) {
      await playAudioFile(entry.file, myEpoch);
    }
  }
}

export function cheer() {
  stopNarration();
  playTone('correct');
}

export function instruct() {
  stopNarration();
  playTone('wrong');
}
