import React, { useState } from 'react';
import { STAGES } from '../data/patternData.js';
import { playTone } from '../audio.js';

export function BgSymbols() {
  const symbols = [
    { text: '+1', top: '12%', left: '7%', size: '34px' },
    { text: '2, 4, 6', top: '22%', left: '84%', size: '34px' },
    { text: '+2', top: '76%', left: '10%', size: '36px' },
    { text: '-1', top: '82%', left: '79%', size: '38px' },
    { text: '★ • ★', top: '48%', left: '90%', size: '26px' },
    { text: '5, 10, 15', top: '16%', left: '46%', size: '28px' },
    { text: '10, 20', top: '65%', left: '52%', size: '30px' },
    { text: '1, 2, 3', top: '88%', left: '36%', size: '30px' }
  ];

  return (
    <div className="floating-bg-container">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2.1}s`
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}

export function TopNav({
  activeStage,
  completedStages,
  highestUnlockedIndex,
  xp = 0,
  muted,
  onToggleMute,
  onHome,
  onReset,
  onSelectStage,
  slideInfo
}) {
  const [lockedNotice, setLockedNotice] = useState(null);
  const completedCount = STAGES.filter(s => completedStages[s.key]).length;
  const pct = Math.round((completedCount / STAGES.length) * 100);

  const handleStageClick = (stage, idx) => {
    if (idx > highestUnlockedIndex) {
      playTone('locked');
      setLockedNotice(`Complete "${STAGES[idx - 1].label}" first to unlock ${stage.label}! 🔒`);
      setTimeout(() => setLockedNotice(null), 2400);
      return;
    }
    playTone('tap');
    onSelectStage(stage.key);
  };

  return (
    <header className="w-full sticky top-0 left-0 right-0 px-3 sm:px-5 pt-2.5 pb-2 flex flex-col items-center z-50 bg-[#0b0422]/80 backdrop-blur-md">
      <div className="w-full max-w-[1440px] flex flex-wrap items-center justify-between gap-2">
        {/* Top Left: Home + XP Pill */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playTone('tap');
              onHome();
            }}
            className="bg-[#150c35]/90 hover:bg-[#231457] border border-white/20 text-white font-display font-900 text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-lg flex items-center gap-1.5 cursor-pointer transition hover:scale-105"
            aria-label="Go to Home screen"
          >
            <span>🏠</span>
            <span className="hidden sm:inline">Home</span>
          </button>

          <div className="bg-[#1a1038]/95 border border-amber-400/50 text-amber-300 font-display font-900 text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-md flex items-center gap-1.5">
            <span>⚡</span>
            <span>{xp} XP</span>
          </div>
        </div>

        {/* Center: Sleek 7-Stage Capsule Stepper */}
        <nav
          aria-label="Learning stages"
          className="order-3 lg:order-2 w-full lg:w-auto justify-start sm:justify-center bg-[#120830]/95 border border-white/15 rounded-full px-2.5 py-1.5 shadow-2xl flex items-center gap-1 overflow-x-auto max-w-full"
        >
          {STAGES.map((stage, idx) => {
            const isActive = activeStage === stage.key;
            const isDone = Boolean(completedStages[stage.key]);
            const isLocked = idx > highestUnlockedIndex;

            return (
              <React.Fragment key={stage.key}>
                {idx > 0 && (
                  <span
                    className={`w-2 sm:w-3 h-[1.5px] shrink-0 rounded-full ${
                      idx <= highestUnlockedIndex ? 'bg-cyan-400/50' : 'bg-white/15'
                    }`}
                  />
                )}
                <button
                  type="button"
                  onClick={() => handleStageClick(stage, idx)}
                  aria-disabled={isLocked}
                  title={isLocked ? `Locked — finish ${STAGES[idx - 1].label} first` : stage.label}
                  className={`px-2.5 py-1.5 rounded-full font-display font-900 text-[11px] sm:text-xs flex items-center gap-1.5 transition-all duration-200 shrink-0 ${
                    isActive
                      ? 'bg-[#17254e] text-white border-2 border-cyan-400 shadow-[0_0_16px_rgba(56,189,248,0.45)] cursor-pointer'
                      : isDone
                      ? 'bg-emerald-950/75 text-emerald-200 border border-emerald-400/50 hover:bg-emerald-900/80 cursor-pointer'
                      : !isLocked
                      ? 'bg-white/5 text-slate-200 border border-purple-400/35 hover:border-white/40 hover:text-white cursor-pointer'
                      : 'bg-transparent text-slate-500 border border-transparent opacity-55 cursor-not-allowed'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 ${
                      isDone
                        ? 'bg-emerald-400 text-slate-950'
                        : isActive
                        ? 'bg-cyan-400 text-slate-950'
                        : isLocked
                        ? 'bg-white/10 text-slate-400'
                        : 'bg-purple-500/40 text-white'
                    }`}
                  >
                    {isDone ? '✓' : isLocked ? '🔒' : stage.num}
                  </span>
                  <span className="text-sm">{stage.icon}</span>
                  <span className="hidden md:inline tracking-tight">{stage.label}</span>
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Top Right: Muted/Sound + Reset Pill */}
        <div className="order-2 lg:order-3 flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            className={`px-3.5 py-2 rounded-full font-display font-900 text-xs sm:text-sm flex items-center gap-1.5 transition cursor-pointer border ${
              muted
                ? 'bg-rose-950/90 border-rose-400/60 text-rose-200'
                : 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
            }`}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          >
            <span>{muted ? '🔇' : '🔊'}</span>
            <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playTone('tap');
              onReset();
            }}
            title="Reset all progress"
            className="bg-[#150c35]/90 hover:bg-[#231457] border border-white/20 text-slate-200 hover:text-white font-display font-900 text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-lg flex items-center gap-1.5 cursor-pointer transition"
          >
            <span>↺</span>
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Centered Progress Pill Bar matching Reference Image 2 */}
      <div className="w-full max-w-2xl mt-2 flex items-center gap-3 bg-[#150c35]/85 border border-white/15 rounded-full px-3.5 py-1 shadow-inner">
        <span className="font-display font-900 text-[11px] sm:text-xs text-amber-300 shrink-0">
          Progress: {completedCount} / 7 Stages
        </span>
        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-amber-400 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Story Slide Progress Bar */}
      {slideInfo && (
        <div className="mt-2 w-full max-w-xl flex items-center gap-3 fade-in-up">
          <div className="flex-1 bg-white/15 h-2 rounded-full overflow-hidden border border-white/10">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(250,204,21,0.8)]"
              style={{ width: `${(slideInfo.current / slideInfo.total) * 100}%` }}
            />
          </div>
          <span className="font-display font-900 text-xs text-amber-300 shrink-0">
            Slide {slideInfo.current} / {slideInfo.total}
          </span>
        </div>
      )}

      {/* Locked Stage Toast */}
      {lockedNotice && (
        <div className="mt-2 bg-rose-950/95 border border-rose-400/60 text-rose-100 font-display font-900 text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-xl animate-shake">
          {lockedNotice}
        </div>
      )}
    </header>
  );
}
