import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { VisualQuantity } from '../components/VisualHelpers.jsx';
import { PatternCreatorWidget } from '../components/PatternCreatorWidget.jsx';
import { LEARN_CONCEPTS } from '../data/patternData.js';
import { playAudioKey, stopNarration, cheer, instruct, playTone } from '../audio.js';

export function LearnStage({ muted, alreadyCompleted, onComplete, onGoNext }) {
  const [conceptIdx, setConceptIdx] = useState(0);
  const [doneIds, setDoneIds] = useState(() =>
    alreadyCompleted ? LEARN_CONCEPTS.map(c => c.id) : []
  );
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [checkFeedback, setCheckFeedback] = useState(null);
  const [creatorDone, setCreatorDone] = useState(alreadyCompleted);

  const concept = LEARN_CONCEPTS[conceptIdx];
  const isConceptDone = doneIds.includes(concept.id);
  const allDone = doneIds.length === LEARN_CONCEPTS.length;

  useEffect(() => {
    setSelectedOpt(null);
    setCheckFeedback(null);
    playAudioKey(`learn_${concept.num}`, !muted);
    return () => stopNarration();
  }, [conceptIdx, muted]);

  const markConceptComplete = (id) => {
    setDoneIds(prev => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === LEARN_CONCEPTS.length) {
        onComplete();
      }
      return next;
    });
  };

  const handleCheckAnswer = (idx) => {
    setSelectedOpt(idx);
    if (idx === concept.check.answer) {
      playTone('correct');
      setCheckFeedback({ ok: true, text: `🎉 Spot on! ${concept.check.hint}` });
      markConceptComplete(concept.id);
      cheer('Great job! You understood this concept!');
    } else {
      playTone('wrong');
      setCheckFeedback({ ok: false, text: `Try again! Hint: ${concept.check.hint}` });
      instruct(concept.check.hint);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-5 relative z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl glass-card flex flex-col items-center fade-in-up z-20 gap-4">
        <div className="phase-band phase-band--learn mb-0" />

        {/* Header */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl">📘</span>
            <div className="text-left">
              <h2 className="text-section-heading text-purple-200">Stage 4: Learn the 8 Pattern Rules</h2>
              <p className="text-xs sm:text-sm font-extrabold text-purple-300">
                Complete the quick check on all 8 concepts to unlock Practice! ({doneIds.length} / 8 Done)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={muted}
              onClick={() => playAudioKey(`learn_${concept.num}`, !muted)}
              className="bg-purple-700 hover:bg-purple-600 border border-purple-300/50 text-white font-display font-900 text-xs sm:text-sm px-4 py-2 rounded-full flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition"
            >
              <span>🔊</span>
              <span>Read Aloud</span>
            </button>
            {allDone && (
              <button type="button" onClick={onGoNext} className="btn-gold text-sm sm:text-base px-6 py-2.5 animate-pop">
                Unlock Practice Games 🎮 →
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 w-full items-stretch">
          {/* Left Concept List (All 8 Concepts) */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2">
            {LEARN_CONCEPTS.map((c, idx) => {
              const isActive = idx === conceptIdx;
              const isDone = doneIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    playTone('tap');
                    setConceptIdx(idx);
                  }}
                  className={`p-3 rounded-2xl border-2 flex items-center justify-between text-left transition cursor-pointer ${
                    isActive
                      ? 'bg-[#2a155e] border-amber-400 text-white shadow-lg scale-[1.01]'
                      : isDone
                      ? 'bg-emerald-950/45 border-emerald-400/50 text-emerald-100'
                      : 'bg-[#13082b]/85 border-purple-500/25 text-slate-200 hover:border-purple-400'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xl shrink-0">{c.icon}</span>
                    <div className="min-w-0">
                      <p className="font-display font-900 text-xs sm:text-sm truncate">
                        {c.num}. {c.title}
                      </p>
                      <span className="text-[11px] font-bold text-amber-300">{c.badge}</span>
                    </div>
                  </div>
                  <span className="text-xs font-black shrink-0 ml-1">
                    {isDone ? '✅' : isActive ? '▶' : ''}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Visual Lesson Card */}
          <div className="lg:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-4 sm:p-6 flex flex-col justify-between gap-4 shadow-inner">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <h3 className="font-display font-900 text-2xl sm:text-3xl text-amber-300 flex items-center gap-2">
                  <span>{concept.icon}</span>
                  <span>{concept.title}</span>
                </h3>
                <span className="bg-purple-500/25 border border-purple-400/50 text-purple-200 font-display font-900 text-xs sm:text-sm px-3.5 py-1 rounded-full">
                  {concept.ruleTag}
                </span>
              </div>

              <p className="text-slate-100 text-base sm:text-lg font-extrabold leading-relaxed">
                {concept.explanation}
              </p>

              {/* Visual Concrete-Pictorial-Abstract Demonstration */}
              <div className="bg-[#0b0420] border-2 border-purple-400/30 rounded-2xl p-4 flex flex-col items-center gap-3">
                <div className="flex flex-wrap items-end justify-center gap-2 sm:gap-4">
                  {concept.visualSequence.map((val, i) => (
                    <React.Fragment key={i}>
                      <div className="flex flex-col items-center gap-1.5">
                        <VisualQuantity count={val} type="blocks" colorIdx={i} maxRender={10} />
                        <div className="w-14 h-14 px-3 rounded-2xl bg-gradient-to-b from-purple-500 to-indigo-600 border-2 border-white/40 flex items-center justify-center font-display font-900 text-xl sm:text-2xl text-white shadow">
                          {val}
                        </div>
                      </div>
                      {i < concept.visualSequence.length - 1 && (
                        <div className="flex flex-col items-center pb-3">
                          <span className="bg-amber-400 text-slate-950 font-display font-900 text-xs px-2 py-0.5 rounded-full">
                            {concept.stepLabel}
                          </span>
                          <span className="text-amber-300 font-black text-lg">→</span>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <p className="text-xs sm:text-sm font-bold text-cyan-200 text-center">
                  💡 {concept.exampleTip}
                </p>
              </div>

              {/* Special Interactive Demo for Concept 8: Creating Simple Number Patterns */}
              {concept.isCreatorDemo && (
                <div className="flex flex-col gap-2">
                  <p className="font-display font-900 text-sm sm:text-base text-emerald-300">
                    🎨 Try Creating Your Own Pattern Here:
                  </p>
                  <PatternCreatorWidget
                    mode="free"
                    buttonLabel="Test My Created Pattern ✨"
                    onSuccess={() => setCreatorDone(true)}
                  />
                  {creatorDone && (
                    <p className="text-xs font-black text-emerald-300 text-center">
                      ✅ Awesome pattern creation! Now answer the quick check below to finish Concept 8!
                    </p>
                  )}
                </div>
              )}

              {/* Quick Check Micro-Quiz */}
              <div className="bg-[#1b0f3f] border-2 border-cyan-400/40 rounded-2xl p-4 flex flex-col gap-3">
                <p className="font-display font-900 text-base sm:text-lg text-white">
                  ✅ Quick Check: {concept.check.question}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {concept.check.options.map((opt, idx) => {
                    const isCorrect = isConceptDone && idx === concept.check.answer;
                    const isWrong = !isConceptDone && selectedOpt === idx && idx !== concept.check.answer;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleCheckAnswer(idx)}
                        className={`py-3 px-4 rounded-xl font-display font-900 text-base border-2 transition cursor-pointer min-h-[48px] ${
                          isCorrect
                            ? 'bg-emerald-500 border-white text-white shadow-lg'
                            : isWrong
                            ? 'bg-rose-600/80 border-rose-300 text-white animate-shake'
                            : 'bg-[#2a175e] hover:bg-purple-600 border-purple-400/40 text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {checkFeedback && (
                  <p className={`text-sm font-extrabold ${checkFeedback.ok ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {checkFeedback.text}
                  </p>
                )}
              </div>
            </div>

            {/* Concept Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                disabled={conceptIdx === 0}
                onClick={() => {
                  playTone('tap');
                  setConceptIdx(i => i - 1);
                }}
                className="btn-secondary text-sm px-5 py-2.5"
              >
                ← Previous
              </button>

              {conceptIdx < LEARN_CONCEPTS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    playTone('tap');
                    setConceptIdx(i => i + 1);
                  }}
                  className="btn-gold text-sm px-6 py-2.5"
                >
                  Next Concept ({conceptIdx + 2}/8) →
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!allDone}
                  onClick={onGoNext}
                  className="btn-gold text-sm px-6 py-2.5"
                >
                  {allDone ? 'Unlock Practice Games 🎮 →' : 'Finish All 8 Checks First 🔒'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
