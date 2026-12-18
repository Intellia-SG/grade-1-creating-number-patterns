import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { PatternCreatorWidget } from '../components/PatternCreatorWidget.jsx';
import { CHALLENGE_QUESTIONS } from '../data/patternData.js';
import { playAudioKey, stopNarration, cheer, instruct, playTone } from '../audio.js';

export function ChallengeStage({ muted, alreadyCompleted, onAddXp, onComplete, onGoNext }) {
  const [qIdx, setQIdx] = useState(0);
  const [solvedMap, setSolvedMap] = useState(() =>
    alreadyCompleted ? Object.fromEntries(CHALLENGE_QUESTIONS.map(q => [q.id, true])) : {}
  );
  const [firstTryMap, setFirstTryMap] = useState({});
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [multiSlots, setMultiSlots] = useState([null, null]);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const q = CHALLENGE_QUESTIONS[qIdx];
  const isSolved = Boolean(solvedMap[q.id]);
  const allSolved = CHALLENGE_QUESTIONS.every(item => solvedMap[item.id]);

  useEffect(() => {
    playAudioKey(`challenge_${qIdx + 1}`, !muted);
    return () => stopNarration();
  }, [qIdx, muted]);

  const markSolved = (xpReward = 15) => {
    const firstTime = !solvedMap[q.id];
    const nextMap = { ...solvedMap, [q.id]: true };
    const nextFirstTry = {
      ...firstTryMap,
      [q.id]: firstTryMap[q.id] ?? !hadWrongAttempt
    };
    setSolvedMap(nextMap);
    setFirstTryMap(nextFirstTry);
    if (firstTime) {
      onAddXp(xpReward);
    }
    if (CHALLENGE_QUESTIONS.every(item => nextMap[item.id])) {
      const firstCount = Object.values(nextFirstTry).filter(Boolean).length;
      const stars = Math.min(3, Math.max(1, Math.ceil(firstCount / 3)));
      onComplete(stars);
    }
  };

  const resetForNext = (nextIdx) => {
    setQIdx(nextIdx);
    setSelectedOpt(null);
    setMultiSlots([null, null]);
    setFeedback(null);
    setShowHint(false);
    setHadWrongAttempt(false);
  };

  const handleMcq = (idx) => {
    if (isSolved) return;
    setSelectedOpt(idx);
    if (idx === q.correctIndex) {
      setFeedback({ ok: true, text: `🎉 ${q.explanation}` });
      cheer(q.explanation);
      markSolved(15);
    } else {
      setHadWrongAttempt(true);
      setFeedback({ ok: false, text: 'Not quite! Try again or tap "Need a Clue?"!' });
      instruct('Try again!');
    }
  };

  const handleMultiPick = (num) => {
    if (isSolved) return;
    playTone('tap');
    setFeedback(null);
    setMultiSlots(prev => {
      const next = [...prev];
      const empty = next.findIndex(v => v === null);
      if (empty !== -1) next[empty] = num;
      else next[1] = num;
      return next;
    });
  };

  const handleCheckMulti = () => {
    if (multiSlots.some(v => v === null)) {
      playTone('wrong');
      setFeedback({ ok: false, text: 'Fill BOTH empty pattern boxes first!' });
      return;
    }
    const ok = multiSlots[0] === q.expected[0] && multiSlots[1] === q.expected[1];
    if (ok) {
      setFeedback({ ok: true, text: `🎉 ${q.explanation}` });
      cheer(q.explanation);
      markSolved(20);
    } else {
      setHadWrongAttempt(true);
      setFeedback({ ok: false, text: 'Check the jump between the numbers and try again!' });
      instruct('Check the pattern rule!');
    }
  };

  const progressPct = Math.round(((Object.keys(solvedMap).length) / CHALLENGE_QUESTIONS.length) * 100);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-5 relative z-10">
      <BgSymbols />

      <div className="w-full max-w-4xl glass-card flex flex-col items-center text-center fade-in-up z-20 gap-4">
        <div className="phase-band phase-band--challenge mb-0" />

        {/* Header */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-left">
            <span className="text-3xl">🏆</span>
            <div>
              <h2 className="text-section-heading text-pink-200">Stage 6: Pattern Challenge</h2>
              <p className="text-xs sm:text-sm font-extrabold text-pink-300">
                Solve all 8 progressive puzzles to unlock Celebration! ({Object.keys(solvedMap).length}/8)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={muted}
              onClick={() => playAudioKey(`challenge_${qIdx + 1}`, !muted)}
              className="bg-purple-700 hover:bg-purple-600 border border-purple-300/50 text-white font-display font-900 text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition"
            >
              <span>🔊</span>
              <span>Read Aloud</span>
            </button>
            <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white font-display font-900 text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-lg">
              {q.level}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex flex-col gap-1">
          <div className="flex justify-between text-xs font-black text-slate-300">
            <span>Challenge {qIdx + 1} of {CHALLENGE_QUESTIONS.length} · {q.category}</span>
            <span>{progressPct}%</span>
          </div>
          <div className="w-full h-2.5 bg-purple-950/80 rounded-full overflow-hidden border border-purple-500/20">
            <div
              className="h-full bg-gradient-to-r from-pink-400 to-amber-400 rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Active Challenge Card */}
        <div className="w-full bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4 shadow-inner">
          <p className="font-display font-900 text-xl sm:text-2xl text-white max-w-2xl leading-snug">
            {q.prompt}
          </p>

          {/* TYPE 1: MCQ */}
          {q.type === 'mcq' && (
            <>
              <div className="flex flex-wrap justify-center gap-2.5">
                {q.sequence.map((val, idx) => (
                  <div
                    key={idx}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 font-display font-900 text-2xl flex items-center justify-center ${
                      val === null
                        ? isSolved
                          ? 'bg-emerald-500 border-white text-white'
                          : 'bg-[#2a145c] border-amber-400 text-amber-300 animate-pulse'
                        : 'bg-purple-600 border-white/40 text-white'
                    }`}
                  >
                    {val === null ? (isSolved ? q.options[q.correctIndex] : '?') : val}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl">
                {q.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={isSolved}
                    onClick={() => handleMcq(idx)}
                    className={`py-3.5 rounded-2xl font-display font-900 text-2xl border-2 cursor-pointer transition ${
                      isSolved && idx === q.correctIndex
                        ? 'bg-emerald-500 border-white text-white scale-105'
                        : !isSolved && selectedOpt === idx && idx !== q.correctIndex
                        ? 'bg-rose-600/80 border-rose-300 text-white animate-shake'
                        : 'bg-[#22104a] hover:bg-purple-700 border-purple-400/40 text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* TYPE 2: MULTI-FILL */}
          {q.type === 'multi_fill' && (
            <>
              <div className="flex flex-wrap justify-center gap-2.5">
                {q.given
                  ? (
                    <>
                      {q.given.map((num, idx) => (
                        <div key={idx} className="w-16 h-16 px-4 py-3 rounded-2xl bg-indigo-600 border-2 border-white/40 font-display font-900 text-2xl text-white flex items-center justify-center">
                          {num}
                        </div>
                      ))}
                      {multiSlots.map((v, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          disabled={isSolved}
                          onClick={() => {
                            if (isSolved) return;
                            playTone('tap');
                            setMultiSlots(prev => prev.map((x, i) => (i === sIdx ? null : x)));
                          }}
                          className={`w-16 h-16 px-4 py-3 rounded-2xl border-2 font-display font-900 text-2xl flex items-center justify-center ${
                            isSolved
                              ? 'bg-emerald-500 border-white text-white'
                              : 'bg-[#2a145c] border-amber-400 text-amber-300 cursor-pointer'
                          }`}
                        >
                          {isSolved ? q.expected[sIdx] : v !== null ? v : '?'}
                        </button>
                      ))}
                    </>
                  )
                  : (() => {
                      let sCounter = 0;
                      return q.template.map((item, idx) => {
                        const isBlank = item === null;
                        const sIdx = isBlank ? sCounter++ : -1;
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={!isBlank || isSolved}
                            onClick={() => {
                              if (!isBlank || isSolved) return;
                              playTone('tap');
                              setMultiSlots(prev => prev.map((x, i) => (i === sIdx ? null : x)));
                            }}
                            className={`w-16 h-16 px-4 py-3 rounded-2xl border-2 font-display font-900 text-2xl flex items-center justify-center ${
                              isBlank
                                ? isSolved
                                  ? 'bg-emerald-500 border-white text-white'
                                  : 'bg-[#2a145c] border-amber-400 text-amber-300 cursor-pointer'
                                : 'bg-indigo-600 border-white/40 text-white cursor-default'
                            }`}
                          >
                            {isBlank ? (isSolved ? q.expected[sIdx] : multiSlots[sIdx] ?? '?') : item}
                          </button>
                        );
                      });
                    })()}
              </div>

              <div className="flex flex-wrap justify-center gap-2.5">
                {q.bank.map(num => (
                  <button
                    key={num}
                    type="button"
                    disabled={isSolved}
                    onClick={() => handleMultiPick(num)}
                    className="min-w-[54px] min-h-[50px] px-4 rounded-2xl bg-[#261258] hover:bg-purple-600 border-2 border-purple-400/50 text-white font-display font-900 text-xl cursor-pointer transition"
                  >
                    {num}
                  </button>
                ))}
              </div>

              {!isSolved && (
                <button type="button" onClick={handleCheckMulti} className="btn-gold text-sm sm:text-base px-8 py-2.5">
                  Check Answer ✨
                </button>
              )}
            </>
          )}

          {/* TYPE 3: CREATE-YOUR-OWN CHALLENGE */}
          {q.type === 'create_challenge' && (
            <PatternCreatorWidget
              key={q.id}
              mode="constraint"
              constraint={q.constraint}
              numberChoices={q.numberChoices}
              buttonLabel="Submit Pattern Challenge ✨"
              onSuccess={() => {
                setFeedback({ ok: true, text: `🎉 ${q.explanation}` });
                cheer(q.explanation);
                markSolved(25);
              }}
            />
          )}
        </div>

        {/* Hint Button */}
        {!isSolved && (
          <button
            type="button"
            onClick={() => {
              playTone('tap');
              setShowHint(prev => {
                const next = !prev;
                if (next) {
                  playAudioKey(`challenge_hint_${qIdx + 1}`, !muted);
                } else {
                  stopNarration();
                }
                return next;
              });
            }}
            className="btn-secondary text-xs sm:text-sm px-4 py-2 min-h-[40px]"
          >
            💡 {showHint ? 'Hide Clue' : 'Need a Clue? 🔊'}
          </button>
        )}

        {showHint && (
          <div className="bg-purple-900/60 border border-purple-300/40 rounded-2xl px-4 py-2.5 text-sm font-bold text-purple-100 max-w-xl">
            💡 {q.hint}
          </div>
        )}

        {feedback && (
          <div
            className={`rounded-2xl px-5 py-3 text-sm sm:text-base font-extrabold border-2 max-w-xl w-full fade-in-up ${
              feedback.ok
                ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                : 'bg-rose-950/90 border-rose-400 text-rose-200 animate-shake'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Navigation between challenges */}
        <div className="flex flex-wrap items-center justify-between w-full gap-3 pt-1">
          <button
            type="button"
            disabled={qIdx === 0}
            onClick={() => {
              playTone('tap');
              resetForNext(qIdx - 1);
            }}
            className="btn-secondary text-sm px-5 py-2.5"
          >
            ← Previous
          </button>

          {isSolved && qIdx < CHALLENGE_QUESTIONS.length - 1 && (
            <button
              type="button"
              onClick={() => {
                playTone('tap');
                resetForNext(qIdx + 1);
              }}
              className="btn-gold text-sm sm:text-base px-8 py-3 animate-pop"
            >
              Next Challenge ({qIdx + 2}/8) →
            </button>
          )}

          {allSolved && (
            <button
              type="button"
              onClick={() => {
                playTone('celebrate');
                onGoNext();
              }}
              className="btn-gold text-base sm:text-lg px-8 py-3 animate-bounce"
            >
              Open Grand Celebration 🎉 →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
