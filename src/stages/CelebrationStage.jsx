import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
import { MascotMeiLing, MascotMerli } from '../components/VisualHelpers.jsx';
import { STAGES } from '../data/patternData.js';
import { playAudioKey, stopNarration, playTone } from '../audio.js';

const BADGES = [
  { icon: '🔍', name: 'Pattern Detective', desc: 'Solved the Wonder mysteries' },
  { icon: '📖', name: 'Story Hero', desc: 'Helped Mei Ling across Singapore' },
  { icon: '🧪', name: 'Hands-On Explorer', desc: 'Explored all 5 pattern labs' },
  { icon: '📘', name: 'Rule Master', desc: 'Learned all 8 pattern rules' },
  { icon: '🎮', name: 'Game Champion', desc: 'Finished all 6 practice games' },
  { icon: '🎨', name: 'Pattern Creator', desc: 'Built your own number patterns!' },
];

export function CelebrationStage({ xp, stars, completedStages, muted, onReplayStage, onResetAll }) {
  const completedCount = STAGES.filter(s => completedStages[s.key]).length;

  useEffect(() => {
    playTone('celebrate');
    playAudioKey('celebration_1', !muted);
    try {
      confetti({ particleCount: 140, spread: 85, origin: { y: 0.55 } });
      const timer = setTimeout(() => {
        confetti({ particleCount: 90, spread: 100, origin: { y: 0.45 } });
      }, 650);
      return () => {
        clearTimeout(timer);
        stopNarration();
      };
    } catch (e) {
      return () => stopNarration();
    }
  }, [muted]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-6 relative z-10">
      <BgSymbols />

      <div className="w-full max-w-5xl glass-card flex flex-col items-center text-center fade-in-up z-20 gap-5">
        <div className="phase-band phase-band--celebration mb-0" />

        {/* Animated Mascots */}
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <MascotMeiLing size={92} mood="cheer" />
          <div className="text-5xl sm:text-6xl animate-bounce">🏆</div>
          <MascotMerli size={82} />
        </div>

        <div className="bg-amber-400/15 border border-amber-400/50 text-amber-300 text-xs sm:text-sm font-black px-5 py-1.5 rounded-full">
          🌟 Grade 1 Mathematics Mastered! · {completedCount} / 7 Stages Complete
        </div>

        <h2 className="font-display font-900 text-3xl sm:text-5xl text-white leading-tight">
          Congratulations, Pattern Superstar! 🎉
        </h2>

        <p className="text-slate-100 text-base sm:text-lg font-extrabold max-w-2xl leading-relaxed">
          You helped Mei Ling and Merli count forward, count backward, skip count by 2s, 5s, and 10s, extend tricky sequences, and even <span className="text-amber-300">create your very own number patterns</span>!
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full max-w-2xl">
          <div className="bg-[#1a0e42]/95 border-2 border-purple-400/40 rounded-2xl p-4 flex flex-col items-center">
            <span className="text-2xl sm:text-3xl mb-1">✨</span>
            <span className="font-display font-900 text-2xl sm:text-4xl text-amber-400">{xp}</span>
            <span className="text-xs sm:text-sm font-black text-slate-200">Total XP</span>
          </div>
          <div className="bg-[#1a0e42]/95 border-2 border-purple-400/40 rounded-2xl p-4 flex flex-col items-center">
            <span className="text-2xl sm:text-3xl mb-1">⭐</span>
            <span className="font-display font-900 text-2xl sm:text-4xl text-amber-400">{stars} / 3</span>
            <span className="text-xs sm:text-sm font-black text-slate-200">Challenge Stars</span>
          </div>
          <div className="bg-[#1a0e42]/95 border-2 border-purple-400/40 rounded-2xl p-4 flex flex-col items-center">
            <span className="text-2xl sm:text-3xl mb-1">✅</span>
            <span className="font-display font-900 text-2xl sm:text-4xl text-emerald-400">{completedCount} / 7</span>
            <span className="text-xs sm:text-sm font-black text-slate-200">Stages Done</span>
          </div>
        </div>

        {/* Earned Badges Grid */}
        <div className="w-full flex flex-col items-center gap-2.5">
          <h3 className="font-display font-900 text-sm sm:text-base text-amber-300 uppercase tracking-wider">
            🏅 Your Earned Adventure Badges
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 w-full">
            {BADGES.map(b => (
              <div
                key={b.name}
                className="bg-[#150a36] border-2 border-amber-400/45 rounded-2xl p-3 flex flex-col items-center text-center gap-1 shadow-lg animate-pop"
              >
                <span className="text-3xl">{b.icon}</span>
                <span className="font-display font-900 text-xs sm:text-sm text-white leading-tight">{b.name}</span>
                <span className="text-[11px] font-bold text-slate-300 leading-tight">{b.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Encouraging Message Banner */}
        <div className="bg-emerald-950/60 border-2 border-emerald-400/50 rounded-2xl px-5 py-3 text-emerald-200 font-display font-900 text-sm sm:text-base max-w-2xl">
          💬 Merli says: “Keep spotting number patterns everywhere — on lifts, buses, clocks, and stairs! You are a real mathematician!”
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              playTone('tap');
              onReplayStage('explore');
            }}
            className="btn-secondary text-sm sm:text-base px-6 py-3"
          >
            🧪 Play in Explore Lab
          </button>
          <button
            type="button"
            onClick={() => {
              playTone('tap');
              onResetAll();
            }}
            className="btn-gold text-sm sm:text-base px-8 py-3"
          >
            🔄 Start New Adventure
          </button>
        </div>
      </div>
    </div>
  );
}
