import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { MascotMeiLing, MascotMerli, ItemArt } from '../components/VisualHelpers.jsx';
import { WONDER_MYSTERIES } from '../data/patternData.js';
import { playAudioKey, stopNarration, cheer, instruct, playTone } from '../audio.js';

const CARD_HUES = [
  'bg-[#3b2178] border-purple-400/70',
  'bg-[#183b6e] border-sky-400/70',
  'bg-[#114a4b] border-teal-400/70',
  'bg-[#5a3518] border-amber-400/70',
];

export function WonderStage({ muted, alreadyCompleted, onComplete, onGoNext }) {
  const [mysteryIdx, setMysteryIdx] = useState(0);
  const [solvedIds, setSolvedIds] = useState(() =>
    alreadyCompleted ? WONDER_MYSTERIES.map(m => m.id) : []
  );
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const mystery = WONDER_MYSTERIES[mysteryIdx];
  const allSolved = solvedIds.length === WONDER_MYSTERIES.length;
  const currentSolved = solvedIds.includes(mystery.id);

  useEffect(() => {
    playAudioKey(`wonder_${mysteryIdx + 1}`, !muted);
    return () => stopNarration();
  }, [mysteryIdx, muted]);

  const handleOptionPick = (opt) => {
    if (currentSolved) return;
    setSelectedOpt(opt);
    if (opt === mystery.answer) {
      const updated = Array.from(new Set([...solvedIds, mystery.id]));
      setSolvedIds(updated);
      setFeedback({ ok: true, text: `🎉 Yes! ${mystery.answer} is right! ${mystery.curiosityQuestion}` });
      cheer();
      if (updated.length === WONDER_MYSTERIES.length) {
        onComplete();
      }
    } else {
      setFeedback({ ok: false, text: `Not ${opt}! Clue: ${mystery.clue}` });
      instruct();
    }
  };

  const handleNextAction = () => {
    playTone('tap');
    setSelectedOpt(null);
    setFeedback(null);
    if (mysteryIdx < WONDER_MYSTERIES.length - 1) {
      setMysteryIdx(i => i + 1);
    } else if (allSolved) {
      onGoNext();
    }
  };

  const renderVisualBadge = () => {
    if (mystery.visualType === 'stars') return <ItemArt kind="star" size={26} />;
    if (mystery.visualType === 'fruits') return <ItemArt kind="mango" size={26} />;
    return <span className="text-lg">🧱</span>;
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-5 relative z-10">
      <BgSymbols />

      <div className="w-full max-w-4xl glass-card flex flex-col items-center text-center fade-in-up z-20 gap-4">
        <div className="phase-band phase-band--wonder mb-0" />

        {/* Stage Label + Mystery Step Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xl">🔍</span>
          <span className="text-cyan-300 font-display font-900 text-xs sm:text-sm tracking-wider uppercase">
            STAGE 1 OF 7 · WONDER MYSTERY ({solvedIds.length} / {WONDER_MYSTERIES.length})
          </span>
        </div>

        <h2 className="text-section-heading text-white">{mystery.title}</h2>

        {/* Mystery Step Switcher */}
        <div className="flex items-center gap-2">
          {WONDER_MYSTERIES.map((m, idx) => {
            const isSolved = solvedIds.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  playTone('tap');
                  setMysteryIdx(idx);
                  setSelectedOpt(null);
                  setFeedback(null);
                }}
                className={`px-3.5 py-1 rounded-full text-xs font-black cursor-pointer transition border ${
                  idx === mysteryIdx
                    ? 'bg-purple-600 border-white text-white shadow'
                    : isSolved
                    ? 'bg-emerald-900/70 border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 border-white/15 text-slate-300'
                }`}
              >
                {isSolved ? '✓ ' : ''}Mystery {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Nested Dark Mystery Card matching Reference Image 2 */}
        <div className="w-full bg-[#0e0728]/90 border border-purple-400/30 rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4 shadow-inner">
          {/* Mascot Circles + Read Aloud Button */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="rounded-full bg-blue-500/20 border-2 border-cyan-400 p-0.5">
              <MascotMeiLing size={44} mood={currentSolved ? 'cheer' : 'happy'} />
            </div>
            <div className="rounded-full bg-amber-400/20 border-2 border-amber-400 p-0.5">
              <MascotMerli size={44} />
            </div>
            <button
              type="button"
              disabled={muted}
              onClick={() => playAudioKey(`wonder_${mysteryIdx + 1}`, !muted)}
              className="bg-purple-700 hover:bg-purple-600 border border-purple-300/50 text-white font-display font-900 text-xs sm:text-sm px-4 py-2 rounded-full flex items-center gap-1.5 cursor-pointer shadow disabled:opacity-40 transition"
            >
              <span>🔊</span>
              <span>Read Aloud</span>
            </button>
          </div>

          <p className="text-slate-100 text-sm sm:text-base font-extrabold max-w-xl leading-relaxed">
            {mystery.subtitle} <span className="text-amber-300">{mystery.question}</span>
          </p>

          {/* Distinct-Hue Number Tiles with Dashed Jump Arrows */}
          <div className="flex flex-wrap items-start justify-center gap-2 sm:gap-3 py-1">
            {mystery.sequence.map((num, idx) => (
              <React.Fragment key={idx}>
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 flex items-center justify-center font-display font-900 text-2xl sm:text-3xl text-white shadow-lg ${
                      CARD_HUES[idx % CARD_HUES.length]
                    }`}
                  >
                    {num}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {renderVisualBadge()}
                  </div>
                </div>

                {/* Curved Jump Rule Indicator */}
                <div className="flex flex-col items-center justify-center pt-2 px-0.5">
                  <span className="w-5 h-5 rounded-full bg-purple-900/90 border border-purple-400/50 text-[10px] font-black text-amber-300 flex items-center justify-center">
                    {currentSolved ? `+${mystery.sequence[1] - mystery.sequence[0]}` : '?'}
                  </span>
                  <span className="text-amber-400 text-xs font-black tracking-tighter">⋯▸</span>
                </div>
              </React.Fragment>
            ))}

            {/* Glowing Mystery Slot */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 flex items-center justify-center font-display font-900 text-2xl sm:text-3xl shadow-xl transition-all ${
                  currentSolved
                    ? 'bg-emerald-500 border-white text-white animate-pop'
                    : 'bg-gradient-to-b from-amber-400 to-amber-500 border-amber-200 text-slate-950 animate-pulse'
                }`}
              >
                {currentSolved ? mystery.answer : '?'}
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-lg">
                {currentSolved ? renderVisualBadge() : '✨'}
              </div>
            </div>
          </div>

          {/* Nested Answer Choice Tray */}
          <div className="w-full max-w-xl bg-[#130a32]/90 border border-purple-400/25 rounded-2xl p-4 flex flex-col items-center gap-3">
            <p className="text-amber-300 font-display font-900 text-xs sm:text-sm">
              Tap the missing number to solve this mystery!
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
              {mystery.options.map(opt => {
                const isCorrect = currentSolved && opt === mystery.answer;
                const isWrongSelected = !currentSolved && selectedOpt === opt && opt !== mystery.answer;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={currentSolved}
                    onClick={() => handleOptionPick(opt)}
                    className={`py-3 px-4 rounded-xl font-display font-900 text-2xl border-2 transition cursor-pointer min-h-[52px] ${
                      isCorrect
                        ? 'bg-emerald-500 border-white text-white scale-105 shadow-[0_0_18px_rgba(52,211,153,0.7)]'
                        : isWrongSelected
                        ? 'bg-rose-600/80 border-rose-300 text-white animate-shake'
                        : 'bg-[#22124d] hover:bg-purple-700 border-purple-400/45 text-white hover:scale-105'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {feedback && (
              <p className={`text-xs sm:text-sm font-extrabold ${feedback.ok ? 'text-emerald-300' : 'text-rose-300'}`}>
                {feedback.text}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Footer Bar matching Image 2 */}
        <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2.5 bg-[#120830] border border-purple-400/30 rounded-full px-4 py-2">
            <MascotMerli size={32} />
            <span className="text-xs sm:text-sm font-extrabold text-slate-200">
              {allSolved
                ? 'All 3 mysteries solved! Stage 2 (Story) is unlocked!'
                : currentSolved
                ? 'Great! Continue to the next mystery!'
                : 'Solve all 3 mysteries above to unlock the Story!'}
            </span>
          </div>

          {allSolved ? (
            <button type="button" onClick={onGoNext} className="btn-gold text-sm sm:text-base px-7 py-2.5 animate-pop">
              Unlock Story 📖 →
            </button>
          ) : currentSolved && mysteryIdx < WONDER_MYSTERIES.length - 1 ? (
            <button type="button" onClick={handleNextAction} className="btn-gold text-sm sm:text-base px-7 py-2.5">
              Next Mystery #{mysteryIdx + 2} →
            </button>
          ) : (
            <button type="button" disabled className="btn-secondary text-sm px-6 py-2.5 opacity-60 cursor-not-allowed">
              🔒 Solve Mystery First
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
