import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { VisualQuantity } from '../components/VisualHelpers.jsx';
import { PatternCreatorWidget } from '../components/PatternCreatorWidget.jsx';
import { PRACTICE_WORLDS, WORLD_QUESTIONS } from '../data/practiceWorlds.js';
import { playAudioKey, stopNarration, cheer, instruct, playTone } from '../audio.js';

export function PracticeStage({
  muted,
  worldResults,
  onSaveWorldResult,
  onAllWorldsDone,
  onAddXp,
  onGoNext
}) {
  const [activeWorldIdx, setActiveWorldIdx] = useState(null);

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const allWorldsCompleted = worldResults.length === 10 && worldResults.every(r => r != null && r > 0);

  useEffect(() => {
    if (activeWorldIdx === null) {
      playAudioKey('practice_hub', !muted);
    }
    return () => stopNarration();
  }, [activeWorldIdx, muted]);

  if (activeWorldIdx !== null) {
    return (
      <PracticeWorldQuiz
        worldIndex={activeWorldIdx}
        muted={muted}
        onAddXp={onAddXp}
        onFinish={(starsEarned) => {
          stopNarration();
          if (starsEarned != null) {
            onSaveWorldResult(activeWorldIdx, starsEarned);
            const nextResults = worldResults.map((r, i) =>
              i === activeWorldIdx ? Math.max(r || 0, starsEarned) : r
            );
            if (nextResults.every(r => r != null && r > 0)) {
              onAllWorldsDone();
            }
          }
          setActiveWorldIdx(null);
        }}
      />
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-5 relative z-10">
      <BgSymbols />

      <div className="w-full max-w-5xl glass-card flex flex-col items-center text-center fade-in-up z-20 gap-4">
        <div className="phase-band phase-band--practice mb-0" />

        {/* Header & Stars Counter */}
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-left">
            <span className="text-3xl sm:text-4xl">🎮</span>
            <div>
              <h2 className="text-section-heading text-emerald-200">
                Stage 5: Pattern Practice Worlds
              </h2>
              <p className="text-xs sm:text-sm font-extrabold text-emerald-300">
                10 Worlds · 100 Unique Questions · Get 4/10 Correct to Unlock Next World
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#14082c]/90 border-2 border-emerald-400/40 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-lg">
              <span className="text-amber-400 text-lg">⭐</span>
              <span className="font-display font-900 text-white text-base">
                {totalStars} / 30
              </span>
            </div>

            {allWorldsCompleted && (
              <button
                type="button"
                onClick={() => {
                  playTone('celebrate');
                  onGoNext();
                }}
                className="btn-gold text-sm sm:text-base px-6 py-2.5 animate-bounce"
              >
                Unlock Challenge 🏆 →
              </button>
            )}
          </div>
        </div>

        {/* 10 Worlds Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 w-full">
          {PRACTICE_WORLDS.map((w, idx) => {
            const isUnlocked = idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
            const stars = worldResults[idx];

            return (
              <button
                key={w.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => {
                  if (!isUnlocked) return;
                  playTone('tap');
                  setActiveWorldIdx(idx);
                }}
                className={`p-3.5 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all min-h-[168px] ${
                  isUnlocked
                    ? 'bg-[#14082c]/95 border-emerald-400/50 hover:border-emerald-300 hover:scale-105 cursor-pointer shadow-xl'
                    : 'bg-[#100724]/45 border-white/10 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="w-full flex items-center justify-between text-[11px] font-black text-slate-300">
                  <span className="bg-white/10 px-2 py-0.5 rounded-md">W{w.num}</span>
                  <span className="text-emerald-300 font-mono">{w.range}</span>
                </div>

                <span className="text-4xl sm:text-5xl my-1 drop-shadow-md">
                  {isUnlocked ? w.icon : '🔒'}
                </span>

                <div>
                  <p className="font-display font-900 text-white text-sm sm:text-base leading-tight">
                    {w.name}
                  </p>
                  <p className="text-[11px] font-bold text-slate-300 mt-0.5 leading-tight">
                    {w.typeLabel}
                  </p>
                </div>

                <div className="mt-1">
                  {isUnlocked ? (
                    stars != null && stars > 0 ? (
                      <span className="text-amber-400 text-sm tracking-widest font-black">
                        {'★'.repeat(stars)}{'☆'.repeat(3 - stars)}
                      </span>
                    ) : (
                      <span className="text-emerald-400 text-xs font-900">Play →</span>
                    )
                  ) : (
                    <span className="text-slate-400 text-[11px] font-extrabold">Need 4/10 in W{idx}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   WORLD QUIZ RUNNER (10 UNIQUE QUESTIONS PER WORLD + HINT AUDIO)
   ========================================================================= */
function PracticeWorldQuiz({ worldIndex, muted, onAddXp, onFinish }) {
  const world = PRACTICE_WORLDS[worldIndex];
  const questions = WORLD_QUESTIONS[worldIndex];

  const [qIdx, setQIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [twoSlots, setTwoSlots] = useState([null, null]);
  const [arranged, setArranged] = useState([]);
  const [showHint, setShowHint] = useState(false);
  const [qSolved, setQSolved] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const q = questions[qIdx];
  const isGameOver = lives <= 0;
  const progressPct = Math.round(((qIdx + 1) / questions.length) * 100);

  // Play ONLY the on-screen question's audio, and stop immediately on skip/unmount/game-over
  useEffect(() => {
    if (isGameOver) {
      stopNarration();
      return;
    }
    playAudioKey(q.audioKey, !muted);
    return () => stopNarration();
  }, [worldIndex, qIdx, muted, isGameOver, q.audioKey]);

  const resetQuestionState = () => {
    setSelectedOpt(null);
    setTwoSlots([null, null]);
    setArranged([]);
    setShowHint(false);
    setQSolved(false);
    setFeedback(null);
  };

  const restartWorld = () => {
    stopNarration();
    setQIdx(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    resetQuestionState();
  };

  const handleCorrect = (msg) => {
    setQSolved(true);
    setCorrectCount(c => c + 1);
    setStreak(s => s + 1);
    onAddXp(10);
    cheer();
    setFeedback({ ok: true, text: msg });
  };

  const handleWrong = (msg) => {
    const nextLives = lives - 1;
    setLives(nextLives);
    setStreak(0);
    instruct();
    setFeedback({ ok: false, text: msg });
  };

  const goNextQuestion = () => {
    stopNarration();
    playTone('tap');
    if (qIdx < questions.length - 1) {
      setQIdx(i => i + 1);
      resetQuestionState();
    } else {
      let stars = 0;
      if (correctCount >= 8) stars = 3;
      else if (correctCount >= 6) stars = 2;
      else if (correctCount >= 4) stars = 1;
      playTone('celebrate');
      onFinish(stars);
    }
  };

  const handleToggleHint = () => {
    playTone('tap');
    setShowHint(prev => {
      const next = !prev;
      if (next) {
        // Stops question audio cleanly before playing Hint audio
        playAudioKey(q.hintAudioKey, !muted);
      } else {
        stopNarration();
      }
      return next;
    });
  };

  // Mode handlers
  const handleMcqPick = (opt) => {
    if (qSolved || isGameOver) return;
    setSelectedOpt(opt);
    if (opt === q.answer) {
      handleCorrect(`🎉 Correct! ${q.answer} fits the ${q.ruleLabel} pattern!`);
    } else {
      handleWrong(`Not ${opt}! Tap "Hint" if you need a clue!`);
    }
  };

  const handleFillTwoSlot = (num) => {
    if (qSolved || isGameOver) return;
    playTone('tap');
    setFeedback(null);
    setTwoSlots(prev => {
      const next = [...prev];
      const empty = next.findIndex(v => v === null);
      if (empty !== -1) next[empty] = num;
      else next[1] = num;
      return next;
    });
  };

  const handleCheckTwoSlots = () => {
    if (twoSlots.some(v => v === null)) {
      playTone('wrong');
      setFeedback({ ok: false, text: 'Fill BOTH empty boxes first!' });
      return;
    }
    if (twoSlots[0] === q.expected[0] && twoSlots[1] === q.expected[1]) {
      handleCorrect(`🎉 Awesome! ${twoSlots.join(' and ')} are right!`);
    } else {
      handleWrong('Not quite! Check the rule or tap "Hint" for help!');
    }
  };

  const handlePickArrangeTile = (num) => {
    if (qSolved || isGameOver || arranged.includes(num)) return;
    playTone('tap');
    setFeedback(null);
    setArranged(prev => [...prev, num]);
  };

  const handleCheckArrange = () => {
    if (arranged.length < q.expected.length) {
      playTone('wrong');
      setFeedback({ ok: false, text: 'Place all 4 numbers into the boxes first!' });
      return;
    }
    if (arranged.every((v, i) => v === q.expected[i])) {
      handleCorrect(`🎉 Perfect order: ${arranged.join(', ')}!`);
    } else {
      handleWrong(`Not in order yet! (${q.direction})`);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-5 relative z-10">
      <BgSymbols />

      <div className="w-full max-w-4xl flex flex-col items-center text-center fade-in-up z-20 gap-3">
        {/* Top Row: Back to Worlds + Hear Audio */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopNarration();
              playTone('tap');
              onFinish(null);
            }}
            className="btn-secondary text-xs sm:text-sm px-4 py-2 min-h-[40px]"
          >
            ← Worlds
          </button>

          <button
            type="button"
            onClick={() => playAudioKey(q.audioKey, !muted)}
            disabled={muted || isGameOver}
            className="bg-purple-800/80 hover:bg-purple-700 border border-purple-300/40 text-white font-display font-900 text-xs sm:text-sm px-4 py-2 rounded-full cursor-pointer disabled:opacity-40"
          >
            🔊 Hear Question
          </button>
        </div>

        {/* Outer Main Quiz Card */}
        <div className="w-full bg-[#150a36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center gap-4">
          {/* World Header Capsule */}
          <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white font-display font-900 text-base sm:text-lg px-6 py-1.5 rounded-full shadow-[0_0_20px_rgba(244,63,94,0.6)] flex items-center gap-2">
            <span>{world.icon}</span>
            <span>World {world.num}: {world.name}</span>
          </div>

          {/* Stats Bar */}
          <div className="w-full flex items-center justify-between px-2 sm:px-8">
            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-4 py-1.5 flex items-center gap-1.5">
              <span className="text-amber-400">⭐</span>
              <span className="font-display font-900 text-white text-sm">{correctCount} / 10</span>
            </div>

            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map(h => (
                <span key={h} className="text-2xl">
                  {h <= lives ? '❤️' : '🖤'}
                </span>
              ))}
            </div>

            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-4 py-1.5 flex items-center gap-1.5">
              <span className="text-amber-400">🔥</span>
              <span className="font-display font-900 text-amber-300 text-sm">{streak}x</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full flex flex-col gap-1">
            <div className="flex justify-between text-xs font-display font-900 text-slate-300">
              <span>Question {qIdx + 1}/10</span>
              <span>{progressPct}%</span>
            </div>
            <div className="w-full h-2.5 bg-purple-950/80 rounded-full overflow-hidden border border-purple-500/20">
              <div
                className="h-full bg-cyan-400 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Out of Hearts Screen */}
          {isGameOver ? (
            <div className="w-full flex flex-col items-center gap-4 py-6 fade-in-up">
              <span className="text-6xl">🥺</span>
              <h3 className="font-display font-900 text-rose-400 text-3xl">Out of Hearts!</h3>
              <p className="font-extrabold text-slate-200 text-sm sm:text-base max-w-md">
                Mei Ling says: “Good try! Let’s retry World {world.num} and get at least 4 out of 10!”
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button type="button" onClick={restartWorld} className="btn-gold text-sm px-6 py-2.5">
                  🔁 Retry World
                </button>
                <button type="button" onClick={() => onFinish(0)} className="btn-secondary text-sm px-6 py-2.5">
                  🚪 Back to Worlds
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center gap-4">
              {/* Question Box */}
              <div className="w-full bg-[#0c0520] border-2 border-purple-400/30 rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4 relative">
                <div className="bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-display font-900 text-xs px-5 py-1 rounded-full uppercase tracking-wider">
                  ✦ RULE: {q.ruleLabel}
                </div>

                <p className="font-display font-900 text-white text-lg sm:text-2xl max-w-2xl leading-snug">
                  {q.prompt}
                </p>

                {/* MISSING / NEXT MODES */}
                {(q.mode === 'missing' || q.mode === 'next') && (
                  <>
                    <div className="flex flex-wrap items-end justify-center gap-2 sm:gap-3">
                      {q.sequence.map((val, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                          <VisualQuantity
                            count={val === null ? (qSolved ? q.answer : 0) : val}
                            type="blocks"
                            colorIdx={i}
                            maxRender={10}
                          />
                          <div
                            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 font-display font-900 text-xl sm:text-2xl flex items-center justify-center ${
                              val === null
                                ? qSolved
                                  ? 'bg-emerald-500 border-white text-white'
                                  : 'bg-[#2a145c] border-amber-400 text-amber-300 animate-pulse'
                                : 'bg-purple-600 border-white/40 text-white'
                            }`}
                          >
                            {val === null ? (qSolved ? q.answer : '?') : val}
                          </div>
                        </div>
                      ))}

                      {q.mode === 'next' && (
                        <div className="flex flex-col items-center gap-1">
                          <VisualQuantity
                            count={qSolved ? q.answer : 0}
                            type="blocks"
                            colorIdx={4}
                            maxRender={10}
                          />
                          <div
                            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 font-display font-900 text-xl sm:text-2xl flex items-center justify-center ${
                              qSolved
                                ? 'bg-emerald-500 border-white text-white'
                                : 'bg-[#2a145c] border-amber-400 text-amber-300 animate-pulse'
                            }`}
                          >
                            {qSolved ? q.answer : '?'}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-lg">
                      {q.options.map(opt => (
                        <button
                          key={opt}
                          type="button"
                          disabled={qSolved}
                          onClick={() => handleMcqPick(opt)}
                          className={`py-3.5 rounded-2xl font-display font-900 text-2xl border-2 cursor-pointer transition ${
                            qSolved && opt === q.answer
                              ? 'bg-emerald-500 border-white text-white scale-105'
                              : !qSolved && selectedOpt === opt && opt !== q.answer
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

                {/* TRAIN MODE */}
                {q.mode === 'train' && (
                  <>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <span className="text-4xl">🚂</span>
                      {(() => {
                        let slotCounter = 0;
                        return q.carriages.map((car, i) => {
                          const isMissing = car === null;
                          const sIdx = isMissing ? slotCounter++ : -1;
                          const val = isMissing ? twoSlots[sIdx] : car;
                          return (
                            <button
                              key={i}
                              type="button"
                              disabled={!isMissing || qSolved}
                              onClick={() => {
                                if (!isMissing || qSolved) return;
                                playTone('tap');
                                setTwoSlots(prev => prev.map((v, s) => (s === sIdx ? null : v)));
                              }}
                              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 font-display font-900 text-xl flex items-center justify-center ${
                                isMissing
                                  ? qSolved
                                    ? 'bg-emerald-500 border-white text-white'
                                    : 'bg-[#2a145c] border-amber-400 text-amber-300 cursor-pointer'
                                  : 'bg-rose-500 border-white/50 text-white cursor-default'
                              }`}
                            >
                              {isMissing ? (qSolved ? q.expected[sIdx] : val ?? '?') : car}
                            </button>
                          );
                        });
                      })()}
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">
                      {q.bank.map(num => (
                        <button
                          key={num}
                          type="button"
                          disabled={qSolved}
                          onClick={() => handleFillTwoSlot(num)}
                          className="min-w-[52px] min-h-[48px] px-4 rounded-xl bg-[#261258] hover:bg-purple-600 border-2 border-purple-400/50 text-white font-display font-900 text-xl cursor-pointer"
                        >
                          {num}
                        </button>
                      ))}
                    </div>

                    {!qSolved && (
                      <button type="button" onClick={handleCheckTwoSlots} className="btn-gold text-sm px-7 py-2.5">
                        Drive Train! 🚂✨
                      </button>
                    )}
                  </>
                )}

                {/* CONTINUE PATTERN MODE */}
                {q.mode === 'continue' && (
                  <>
                    <div className="flex flex-wrap justify-center gap-2.5">
                      {q.given.map((num, i) => (
                        <div key={i} className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-indigo-600 border-2 border-white/40 font-display font-900 text-2xl text-white flex items-center justify-center">
                          {num}
                        </div>
                      ))}
                      {twoSlots.map((val, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          disabled={qSolved}
                          onClick={() => {
                            if (qSolved) return;
                            playTone('tap');
                            setTwoSlots(prev => prev.map((v, i) => (i === sIdx ? null : v)));
                          }}
                          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 font-display font-900 text-2xl flex items-center justify-center ${
                            qSolved
                              ? 'bg-emerald-500 border-white text-white'
                              : 'bg-[#2a145c] border-amber-400 text-amber-300 cursor-pointer'
                          }`}
                        >
                          {qSolved ? q.expected[sIdx] : val ?? '?'}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">
                      {q.bank.map(num => (
                        <button
                          key={num}
                          type="button"
                          disabled={qSolved}
                          onClick={() => handleFillTwoSlot(num)}
                          className="min-w-[52px] min-h-[48px] px-4 rounded-xl bg-[#261258] hover:bg-purple-600 border-2 border-purple-400/50 text-white font-display font-900 text-xl cursor-pointer"
                        >
                          {num}
                        </button>
                      ))}
                    </div>

                    {!qSolved && (
                      <button type="button" onClick={handleCheckTwoSlots} className="btn-gold text-sm px-7 py-2.5">
                        Check Next Two ✨
                      </button>
                    )}
                  </>
                )}

                {/* ARRANGE ORDER MODE */}
                {q.mode === 'arrange' && (
                  <>
                    <div className="flex flex-wrap justify-center gap-2.5">
                      {q.expected.map((_, idx) => {
                        const val = arranged[idx];
                        const isNext = !qSolved && idx === arranged.length;
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={qSolved || val === undefined}
                            onClick={() => {
                              if (qSolved || val === undefined) return;
                              playTone('tap');
                              setArranged(prev => prev.filter((_, i) => i !== idx));
                            }}
                            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 font-display font-900 text-2xl flex items-center justify-center transition ${
                              val !== undefined
                                ? qSolved
                                  ? 'bg-emerald-500 border-white text-white'
                                  : 'bg-amber-400 border-white text-slate-950 cursor-pointer'
                                : isNext
                                ? 'bg-[#2a145c] border-amber-400 text-amber-300 animate-pulse'
                                : 'bg-[#0b0420] border-purple-400/40 text-slate-500'
                            }`}
                          >
                            {val !== undefined ? val : idx + 1}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap justify-center gap-2.5">
                      {q.scrambled.map(num => {
                        const used = arranged.includes(num);
                        return (
                          <button
                            key={num}
                            type="button"
                            disabled={used || qSolved}
                            onClick={() => handlePickArrangeTile(num)}
                            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl font-display font-900 text-2xl border-2 transition ${
                              used
                                ? 'bg-white/5 border-white/10 text-slate-500 opacity-35 cursor-not-allowed'
                                : 'bg-[#2a175e] hover:bg-purple-600 border-cyan-400/60 text-white cursor-pointer'
                            }`}
                          >
                            {num}
                          </button>
                        );
                      })}
                    </div>

                    {!qSolved && (
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        {arranged.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              playTone('tap');
                              setArranged([]);
                              setFeedback(null);
                            }}
                            className="btn-secondary text-xs px-4 py-2 min-h-[42px]"
                          >
                            ↺ Reset Tiles
                          </button>
                        )}
                        <button type="button" onClick={handleCheckArrange} className="btn-gold text-sm px-7 py-2.5">
                          Check Order ✨
                        </button>
                      </div>
                    )}
                  </>
                )}

                {/* CREATE YOUR OWN PATTERN MODE */}
                {q.mode === 'create' && (
                  <PatternCreatorWidget
                    key={q.id}
                    mode="constraint"
                    constraint={q.constraint}
                    numberChoices={q.numberChoices}
                    buttonLabel="Submit Created Pattern ✨"
                    onSuccess={() => {
                      handleCorrect('🎉 Amazing! You built the exact number pattern!');
                    }}
                  />
                )}
              </div>

              {/* Hint Button (Plays Hint MP3 cleanly without overlap!) */}
              {!qSolved && (
                <button
                  type="button"
                  onClick={handleToggleHint}
                  className="btn-secondary text-xs sm:text-sm px-5 py-2 min-h-[42px]"
                >
                  💡 {showHint ? 'Hide Hint' : 'Hint (Hear Clue 🔊)'}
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

              {qSolved && (
                <button
                  type="button"
                  onClick={goNextQuestion}
                  className="btn-gold text-base sm:text-lg px-9 py-3 animate-pop"
                >
                  {qIdx < questions.length - 1
                    ? `Next Question (${qIdx + 2}/10) →`
                    : `Finish World ${world.num}! 🎉`}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
