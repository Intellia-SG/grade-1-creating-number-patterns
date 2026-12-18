import React, { useState } from 'react';
import { analyzeNumberPattern } from '../data/patternData.js';
import { VisualQuantity } from './VisualHelpers.jsx';
import { playTone } from '../audio.js';

/* =========================================================================
   INTERACTIVE PATTERN CREATOR WIDGET
   Used in Learn (Concept 8), Practice (Activity 6), and Challenge (7 & 8)
   Supports:
   - mode="free": Student can either build with Start + Rule OR pick 4 numbers manually!
   - mode="constraint": Student must fill 4 slots to satisfy { start, step, length }
   ========================================================================= */
export function PatternCreatorWidget({
  mode = 'free',
  requirement = null, // 'growing' | 'skip_or_back' | null
  constraint = null,  // { start, step, length }
  numberChoices = null,
  onSuccess,
  buttonLabel = 'Check My Pattern ✨'
}) {
  const [builderTab, setBuilderTab] = useState(mode === 'constraint' ? 'manual' : 'manual');
  const [startNum, setStartNum] = useState(2);
  const [ruleStep, setRuleStep] = useState(2);
  const [slots, setSlots] = useState([null, null, null, null]);
  const [activeSlot, setActiveSlot] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const manualOptions = numberChoices || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 25, 30];
  const generatedSequence = [0, 1, 2, 3].map(i => startNum + i * ruleStep);

  const handlePickNumber = (num) => {
    playTone('tap');
    setFeedback(null);
    const next = [...slots];
    next[activeSlot] = num;
    setSlots(next);
    // Advance to next empty slot
    const nextEmpty = next.findIndex((v, idx) => idx > activeSlot && v === null);
    if (nextEmpty !== -1) {
      setActiveSlot(nextEmpty);
    } else {
      const anyEmpty = next.findIndex(v => v === null);
      if (anyEmpty !== -1) setActiveSlot(anyEmpty);
    }
  };

  const handleClear = () => {
    playTone('tap');
    setSlots([null, null, null, null]);
    setActiveSlot(0);
    setFeedback(null);
  };

  const handleCheck = () => {
    const seq = builderTab === 'rule' ? generatedSequence : slots;

    // Basic validation
    const analysis = analyzeNumberPattern(seq);
    if (!analysis.valid) {
      playTone('wrong');
      setFeedback({ ok: false, text: analysis.reason });
      return;
    }

    // Check constraint if in Challenge mode
    if (constraint) {
      const expected = Array.from({ length: constraint.length }, (_, i) => constraint.start + i * constraint.step);
      const matches = seq.every((v, i) => Number(v) === expected[i]);
      if (!matches) {
        playTone('wrong');
        setFeedback({
          ok: false,
          text: `Check the challenge rule! Start at ${constraint.start} and change by ${constraint.step > 0 ? `+${constraint.step}` : constraint.step} each step.`
        });
        return;
      }
      playTone('correct');
      const msg = `🎉 Brilliant! ${seq.join(', ')} starts at ${constraint.start} and uses rule ${constraint.step > 0 ? `+${constraint.step}` : constraint.step}!`;
      setFeedback({ ok: true, text: msg });
      if (onSuccess) onSuccess(seq, analysis);
      return;
    }

    // Check Practice Mission requirements
    if (requirement === 'growing' && analysis.step <= 0) {
      playTone('wrong');
      setFeedback({ ok: false, text: 'Mission 1 asks for a GROWING pattern! Make the numbers get bigger each step (like +1, +2, or +5).' });
      return;
    }
    if (requirement === 'skip_or_back' && analysis.step === 1) {
      playTone('wrong');
      setFeedback({ ok: false, text: 'For Mission 2, try skipping (+2, +5, +10) OR counting backward (-1, -2, -5)!' });
      return;
    }

    // Also guard against negative numbers for Grade 1 in rule mode
    if (seq.some(n => n < 0)) {
      playTone('wrong');
      setFeedback({ ok: false, text: 'Pick a bigger start number so all pattern numbers stay 0 or higher!' });
      return;
    }

    playTone('correct');
    setFeedback({ ok: true, text: `🌟 ${analysis.message}` });
    if (onSuccess) onSuccess(seq, analysis);
  };

  const displaySeq = builderTab === 'rule' ? generatedSequence : slots;

  return (
    <div className="w-full bg-[#13092e]/95 border-2 border-purple-400/35 rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
      {/* Mode Switcher (Hidden in strict Challenge constraint mode) */}
      {mode !== 'constraint' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              playTone('tap');
              setBuilderTab('manual');
              setFeedback(null);
            }}
            className={`px-4 py-2 rounded-full font-display font-900 text-xs sm:text-sm transition cursor-pointer ${
              builderTab === 'manual'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            🧩 Build Tile by Tile
          </button>
          <button
            type="button"
            onClick={() => {
              playTone('tap');
              setBuilderTab('rule');
              setFeedback(null);
            }}
            className={`px-4 py-2 rounded-full font-display font-900 text-xs sm:text-sm transition cursor-pointer ${
              builderTab === 'rule'
                ? 'bg-cyan-400 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            🪄 Pick Start + Rule
          </button>
        </div>
      )}

      {/* Rule Mode Controls */}
      {builderTab === 'rule' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#1c1042] p-3.5 rounded-2xl border border-cyan-400/30">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-black text-cyan-300 uppercase tracking-wider">1. Start Number</span>
            <div className="flex flex-wrap justify-center gap-1.5">
              {[1, 2, 3, 5, 10, 15, 20].map(n => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    playTone('tap');
                    setStartNum(n);
                    setFeedback(null);
                  }}
                  className={`w-10 h-10 rounded-xl font-display font-900 text-sm cursor-pointer transition ${
                    startNum === n ? 'bg-amber-400 text-slate-950 scale-105' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-black text-purple-300 uppercase tracking-wider">2. Pattern Rule</span>
            <div className="flex flex-wrap justify-center gap-1.5">
              {[
                { label: '+1', val: 1 },
                { label: '+2', val: 2 },
                { label: '+5', val: 5 },
                { label: '+10', val: 10 },
                { label: '-1', val: -1 },
                { label: '-2', val: -2 },
                { label: '-5', val: -5 },
              ].map(r => (
                <button
                  key={r.val}
                  type="button"
                  onClick={() => {
                    playTone('tap');
                    setRuleStep(r.val);
                    setFeedback(null);
                  }}
                  className={`px-3 h-10 rounded-xl font-display font-900 text-sm cursor-pointer transition ${
                    ruleStep === r.val ? 'bg-cyan-400 text-slate-950 scale-105' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pattern Display Row with Visual Blocks */}
      <div className="flex flex-wrap items-end justify-center gap-3 sm:gap-4 py-2">
        {displaySeq.map((val, idx) => {
          const isSelected = builderTab === 'manual' && activeSlot === idx;
          return (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <VisualQuantity count={val != null && val > 0 ? val : 0} type="blocks" colorIdx={idx} maxRender={10} />
              <button
                type="button"
                disabled={builderTab === 'rule'}
                onClick={() => {
                  if (builderTab === 'manual') {
                    playTone('tap');
                    setActiveSlot(idx);
                  }
                }}
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl font-display font-900 text-2xl flex items-center justify-center border-2 transition-all ${
                  val !== null
                    ? 'bg-amber-400 text-slate-950 border-white shadow-lg'
                    : isSelected
                    ? 'bg-purple-800/80 text-amber-300 border-amber-400 animate-pulse'
                    : 'bg-[#0c0520] text-slate-400 border-purple-400/40'
                } ${builderTab === 'manual' ? 'cursor-pointer hover:scale-105' : 'cursor-default'}`}
              >
                {val !== null ? val : '?'}
              </button>
              <span className="text-[11px] font-extrabold text-slate-400">Box {idx + 1}</span>
            </div>
          );
        })}
      </div>

      {/* Manual Tile Picker */}
      {builderTab === 'manual' && (
        <div className="bg-[#1b0e3d] border border-purple-400/25 rounded-2xl p-3 flex flex-col items-center gap-2">
          <div className="w-full flex items-center justify-between px-1">
            <span className="text-xs font-extrabold text-amber-300">
              Tap a number for Box {activeSlot + 1}:
            </span>
            <button
              type="button"
              onClick={handleClear}
              className="text-xs font-bold text-slate-300 hover:text-white underline cursor-pointer"
            >
              Clear Boxes
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {manualOptions.map(num => (
              <button
                key={num}
                type="button"
                onClick={() => handlePickNumber(num)}
                className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-[#2a175e] hover:bg-purple-600 border border-purple-400/40 text-white font-display font-900 text-base cursor-pointer transition hover:scale-105 shadow"
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`rounded-2xl px-4 py-3 text-sm sm:text-base font-extrabold text-center border-2 fade-in-up ${
            feedback.ok
              ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400 text-rose-200 animate-shake'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="flex justify-center">
        <button type="button" onClick={handleCheck} className="btn-gold text-sm sm:text-base px-8 py-3">
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
