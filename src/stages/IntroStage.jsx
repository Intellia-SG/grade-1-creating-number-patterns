import React from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { MascotMeiLing, MascotMerli } from '../components/VisualHelpers.jsx';
import { STAGES } from '../data/patternData.js';
import { playTone } from '../audio.js';

export function IntroStage({
  completedStages,
  highestUnlockedIndex,
  xp,
  muted,
  onToggleMute,
  onStartOrContinue,
  onSelectStage,
  onResetProgress
}) {
  const completedCount = STAGES.filter(s => completedStages[s.key]).length;
  const hasProgress = completedCount > 0 || highestUnlockedIndex > 0 || xp > 0;
  const currentStage = STAGES[Math.min(highestUnlockedIndex, STAGES.length - 1)];

  const topRow = STAGES.slice(0, 4);
  const bottomRow = STAGES.slice(4, 7);

  const renderNode = (stage, idx) => {
    const isDone = Boolean(completedStages[stage.key]);
    const isUnlocked = idx <= highestUnlockedIndex;

    return (
      <button
        key={stage.key}
        type="button"
        disabled={!isUnlocked}
        onClick={() => {
          if (!isUnlocked) return;
          playTone('tap');
          onSelectStage(stage.key);
        }}
        className={`flex flex-col items-center text-center gap-1.5 transition-all min-w-[76px] sm:min-w-[92px] ${
          isUnlocked ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed opacity-60'
        }`}
      >
        <div
          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 flex items-center justify-center text-xl sm:text-2xl transition-all ${
            isDone
              ? 'border-emerald-400 bg-emerald-950/80 text-emerald-200 shadow-[0_0_18px_rgba(52,211,153,0.55)]'
              : isUnlocked
              ? 'border-purple-400 bg-[#2a155e] text-white shadow-[0_0_22px_rgba(192,132,252,0.7)]'
              : 'border-white/20 bg-[#1a1038]/80 text-slate-400'
          }`}
        >
          {isDone ? '✓' : isUnlocked ? stage.icon : '🔒'}
        </div>
        <span className="font-display font-900 text-xs sm:text-sm text-white leading-tight">
          {stage.label}
        </span>
        <span className="text-[11px] font-bold text-slate-300 leading-tight">
          {isDone ? 'Completed' : isUnlocked ? stage.desc : 'Locked'}
        </span>
      </button>
    );
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-3 sm:p-6 relative z-10">
      <BgSymbols />

      {/* Top-right circular Mute/Unmute icon button matching Image 1 */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? 'Unmute audio' : 'Mute audio'}
        className={`fixed top-4 right-4 z-40 w-11 h-11 rounded-full border-2 flex items-center justify-center text-lg shadow-lg cursor-pointer transition hover:scale-105 ${
          muted
            ? 'bg-rose-950/90 border-rose-400/60 text-rose-200'
            : 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
        }`}
      >
        {muted ? '🔇' : '🔊'}
      </button>

      <div className="w-full max-w-4xl flex flex-col items-center text-center fade-in-up z-20 gap-3.5 my-auto">
        {/* MOE Curriculum Pill */}
        <div className="bg-[#180c36]/95 border border-amber-400/45 text-amber-200 text-xs sm:text-sm font-extrabold px-5 py-1.5 rounded-full shadow-lg">
          ✨ MOE Curriculum · Grade 1
        </div>

        {/* Stacked Hero Title */}
        <h1 className="font-display font-900 text-3xl sm:text-5xl md:text-[3.4rem] text-white leading-[1.12] tracking-tight">
          Creating &amp; Extending
          <span className="block text-[#facc15] drop-shadow-[0_0_24px_rgba(250,204,21,0.55)]">
            Number Patterns
          </span>
        </h1>

        {/* Mascots & White Speech Pill */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="rounded-full bg-amber-400/20 p-1 border-2 border-amber-400 shadow-[0_0_18px_rgba(250,204,21,0.45)]">
            <MascotMeiLing size={52} mood="cheer" />
          </div>
          <div className="bg-white rounded-full px-6 py-2 text-[#0c031d] font-display font-900 text-sm sm:text-base shadow-xl">
            Ready for a pattern adventure? 🎉
          </div>
          <div className="rounded-full bg-cyan-400/15 p-1 border-2 border-cyan-400/70">
            <MascotMerli size={48} />
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-slate-100 text-sm sm:text-base max-w-2xl leading-relaxed font-extrabold">
          Join Mei Ling and Merli on{' '}
          <span className="text-amber-300">The Magical Number Pattern Adventure</span> — spot rules,
          explore colourful objects, and create your own patterns!
        </p>

        {/* YOUR LEARNING JOURNEY Node Flow Card (Image 1 Layout) */}
        <div className="w-full max-w-3xl bg-[#14082c]/95 border border-purple-400/35 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-2.5">
            <span className="text-[#facc15] text-xs sm:text-sm font-display font-900 tracking-wider uppercase">
              YOUR LEARNING JOURNEY
            </span>
            <span className="bg-purple-800/80 border border-purple-400/40 text-purple-100 text-[11px] font-black px-3 py-0.5 rounded-full">
              {completedCount} / 7 Done
            </span>
          </div>

          {/* Row 1: Wonder -> Story -> Explore -> Learn */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 w-full">
            {topRow.map((stage, i) => (
              <React.Fragment key={stage.key}>
                {renderNode(stage, i)}
                {i < topRow.length - 1 && (
                  <span className="text-amber-400 font-black text-base sm:text-lg pb-6">→</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Row 2: Practice -> Challenge -> Celebrate */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 w-full">
            {bottomRow.map((stage, i) => (
              <React.Fragment key={stage.key}>
                {renderNode(stage, i + 4)}
                {i < bottomRow.length - 1 && (
                  <span className="text-amber-400 font-black text-base sm:text-lg pb-6">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Gold Primary CTA + Optional Reset */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              playTone('tap');
              onStartOrContinue();
            }}
            className="btn-gold text-base sm:text-lg px-9 py-3.5 shadow-[0_0_32px_rgba(250,204,21,0.65)]"
          >
            {hasProgress
              ? `🚀 Continue: ${currentStage.label}!`
              : '🚀 Begin Your Journey!'}
          </button>

          {hasProgress && (
            <button
              type="button"
              onClick={() => {
                playTone('tap');
                onResetProgress();
              }}
              className="btn-secondary text-sm px-5 py-3"
            >
              ↺ Start Fresh
            </button>
          )}
        </div>

        {/* 3 Bottom Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl">
          <div className="bg-[#14082c]/90 border border-purple-400/30 rounded-2xl p-3.5 flex flex-col items-center text-center gap-1">
            <div className="w-9 h-9 rounded-xl bg-blue-500/25 text-blue-300 flex items-center justify-center text-lg">
              🔢
            </div>
            <span className="font-display font-900 text-white text-sm">Pattern Rules</span>
            <span className="text-slate-300 text-xs font-bold">+1, +2, +5, +10 &amp; -1</span>
          </div>

          <div className="bg-[#14082c]/90 border border-purple-400/30 rounded-2xl p-3.5 flex flex-col items-center text-center gap-1">
            <div className="w-9 h-9 rounded-xl bg-rose-500/25 text-rose-300 flex items-center justify-center text-lg">
              🍓
            </div>
            <span className="font-display font-900 text-white text-sm">Explore Labs</span>
            <span className="text-slate-300 text-xs font-bold">Blocks, cards, toys &amp; shapes</span>
          </div>

          <div className="bg-[#14082c]/90 border border-purple-400/30 rounded-2xl p-3.5 flex flex-col items-center text-center gap-1">
            <div className="w-9 h-9 rounded-xl bg-amber-500/25 text-amber-300 flex items-center justify-center text-lg">
              🏆
            </div>
            <span className="font-display font-900 text-white text-sm">7 Stages &amp; 10 Worlds</span>
            <span className="text-slate-300 text-xs font-bold">100 Qs, stars &amp; badges</span>
          </div>
        </div>
      </div>
    </div>
  );
}
