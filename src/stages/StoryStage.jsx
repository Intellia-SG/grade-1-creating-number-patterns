import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { StoryCartoonScene } from '../components/CartoonScenes.jsx';
import { MascotMeiLing } from '../components/VisualHelpers.jsx';
import { STORY_SLIDES } from '../data/patternData.js';
import { playAudioKey, stopNarration, cheer, instruct, playTone } from '../audio.js';

export function StoryStage({ muted, alreadyCompleted, onSlideChange, onComplete, onGoNext }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [solvedSlides, setSolvedSlides] = useState(() =>
    alreadyCompleted
      ? STORY_SLIDES.map(s => s.id)
      : STORY_SLIDES.filter(s => !s.interactive).map(s => s.id)
  );
  const [visitedSlides, setVisitedSlides] = useState(() =>
    alreadyCompleted ? STORY_SLIDES.map(s => s.id) : [1]
  );
  const [gateSelection, setGateSelection] = useState(null);
  const [slideFeedback, setSlideFeedback] = useState(null);

  const slide = STORY_SLIDES[slideIdx];
  const isSlideSolved = solvedSlides.includes(slide.id);

  useEffect(() => {
    setVisitedSlides(prev => Array.from(new Set([...prev, slide.id])));
    if (onSlideChange) onSlideChange(slideIdx + 1, STORY_SLIDES.length);
    setSlideFeedback(null);
    playAudioKey(`story_${slide.id}`, !muted);
    return () => stopNarration();
  }, [slideIdx, muted]);

  const allSlidesDone =
    STORY_SLIDES.every(s => solvedSlides.includes(s.id)) &&
    STORY_SLIDES.every(s => visitedSlides.includes(s.id));

  useEffect(() => {
    if (allSlidesDone && !alreadyCompleted) {
      onComplete();
    }
  }, [allSlidesDone, alreadyCompleted, onComplete]);

  const handleInteractivePick = (opt) => {
    playTone('tap');
    const inter = slide.interactive;
    if (!inter) return;

    if (inter.type === 'create_gate') {
      setGateSelection(opt.preview);
      setSolvedSlides(prev => Array.from(new Set([...prev, slide.id])));
      setSlideFeedback({ ok: true, text: `🎉 Magic Bridge Built! ${opt.preview.join(' → ')} using ${opt.label}!` });
      cheer(`Awesome! You created the gate pattern ${opt.preview.join(', ')}!`);
      return;
    }

    if (opt === inter.answer) {
      setSolvedSlides(prev => Array.from(new Set([...prev, slide.id])));
      setSlideFeedback({ ok: true, text: inter.successText });
      cheer(inter.successText);
    } else {
      setSlideFeedback({ ok: false, text: `Oops! Try checking the rule: ${slide.quote}` });
      instruct(`Not quite! ${slide.quote}`);
    }
  };

  const goNext = () => {
    if (!isSlideSolved) return;
    playTone('tap');
    if (slideIdx < STORY_SLIDES.length - 1) {
      setSlideIdx(i => i + 1);
    } else {
      onComplete();
      onGoNext();
    }
  };

  const goPrev = () => {
    if (slideIdx > 0) {
      playTone('tap');
      setSlideIdx(i => i - 1);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-5 relative z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-7 shadow-2xl backdrop-blur-md flex flex-col gap-4 fade-in-up z-20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📖</span>
            <span className="text-orange-300 font-display font-900 text-xs sm:text-sm uppercase tracking-wider">
              Stage 2 of 7 · Mei Ling’s Singapore Pattern Adventure
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={muted}
              onClick={() => playAudioKey(`story_${slide.id}`, !muted)}
              className="bg-purple-700 hover:bg-purple-600 border border-purple-300/50 text-white font-display font-900 text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition"
            >
              <span>🔊</span>
              <span>Read Aloud</span>
            </button>
            <span className="bg-amber-400/15 border border-amber-400/40 text-amber-200 text-xs font-black px-3 py-1 rounded-full">
              Complete all {STORY_SLIDES.length} slides to unlock Explore! ({visitedSlides.length}/{STORY_SLIDES.length})
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7 items-center">
          {/* Left: Animated Cartoon SVG Scene */}
          <StoryCartoonScene
            slideId={slide.id}
            scene={slide.scene}
            locationLabel={slide.locationLabel}
            modelData={slide.modelData}
            solved={isSlideSolved}
            selectedAnswer={
              slide.interactive?.type === 'create_gate'
                ? gateSelection
                : isSlideSolved
                ? slide.interactive?.answer
                : null
            }
          />

          {/* Right: Story Narrative + Interactive Scene Puzzle */}
          <div className="flex flex-col items-start text-left gap-3.5">
            <h2 className="font-display font-900 text-2xl sm:text-3xl md:text-4xl text-amber-400 leading-tight">
              {slide.title}
            </h2>

            <p className="text-slate-100 text-base sm:text-lg md:text-xl leading-relaxed font-extrabold">
              {slide.body}
            </p>

            {/* Rule Pull-Quote */}
            <div className="w-full bg-[#1e0e45] border-2 border-amber-400/50 rounded-2xl px-4 py-2.5 text-center text-amber-300 font-display font-900 text-sm sm:text-base flex items-center justify-center gap-2">
              <span>✨</span>
              <span>“{slide.quote}”</span>
              <span>✨</span>
            </div>

            {/* Interactive Slide Activity */}
            {slide.interactive && (
              <div className="w-full bg-[#10062a] border-2 border-cyan-400/50 rounded-2xl p-3.5 flex flex-col gap-2.5">
                <p className="font-display font-900 text-cyan-300 text-sm sm:text-base">
                  🧩 {slide.interactive.prompt}
                </p>

                {slide.interactive.type === 'create_gate' ? (
                  <div className="flex flex-wrap gap-2">
                    {slide.interactive.rules.map((r, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleInteractivePick(r)}
                        className="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-600 border-2 border-amber-300/60 text-white font-display font-900 text-xs sm:text-sm cursor-pointer transition hover:scale-105"
                      >
                        {r.label} → [{r.preview.join(', ')}]
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {slide.interactive.options.map(opt => (
                      <button
                        key={opt}
                        type="button"
                        disabled={isSlideSolved}
                        onClick={() => handleInteractivePick(opt)}
                        className={`min-w-[64px] min-h-[48px] px-5 py-2 rounded-xl font-display font-900 text-xl border-2 transition cursor-pointer ${
                          isSlideSolved && opt === slide.interactive.answer
                            ? 'bg-emerald-500 border-white text-white scale-105'
                            : 'bg-[#251256] hover:bg-purple-600 border-purple-400/50 text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {slideFeedback && (
                  <p className={`text-xs sm:text-sm font-extrabold ${slideFeedback.ok ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {slideFeedback.text}
                  </p>
                )}
              </div>
            )}

            {/* Mascot Speech Bubble */}
            <div className="flex items-center gap-3 w-full">
              <MascotMeiLing size={58} mood={isSlideSolved ? 'cheer' : 'happy'} />
              <div className="bg-white text-[#0c031d] rounded-2xl px-4 py-2.5 font-display font-900 text-sm sm:text-base shadow-lg flex-1">
                {slide.bubble}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slide Controls */}
      <div className="w-full max-w-5xl flex flex-wrap items-center justify-between gap-3 mt-4 z-20">
        <button
          type="button"
          onClick={goPrev}
          disabled={slideIdx === 0}
          className="btn-secondary text-sm sm:text-lg px-6 sm:px-8 py-3"
        >
          ← Back
        </button>

        {/* Slide Dots (only allow jumping to visited slides or next unlocked) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {STORY_SLIDES.map((s, i) => {
            const canJump = visitedSlides.includes(s.id) || i <= slideIdx;
            const done = solvedSlides.includes(s.id) && visitedSlides.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                disabled={!canJump}
                onClick={() => {
                  if (!canJump) return;
                  playTone('tap');
                  setSlideIdx(i);
                }}
                aria-label={`Slide ${i + 1}`}
                className={`rounded-full transition-all ${
                  i === slideIdx
                    ? 'w-5 h-5 bg-amber-400 shadow-[0_0_14px_rgba(250,204,21,0.9)] cursor-pointer'
                    : done
                    ? 'w-3.5 h-3.5 bg-emerald-400 cursor-pointer'
                    : canJump
                    ? 'w-3.5 h-3.5 bg-white/40 cursor-pointer'
                    : 'w-3 h-3 bg-white/15 cursor-not-allowed'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          disabled={!isSlideSolved}
          onClick={goNext}
          className="btn-gold text-sm sm:text-lg px-7 sm:px-10 py-3"
        >
          {!isSlideSolved
            ? 'Solve Scene Puzzle First 🔒'
            : slideIdx === STORY_SLIDES.length - 1
            ? 'Unlock Explore Lab 🧪 →'
            : 'Next Slide →'}
        </button>
      </div>
    </div>
  );
}
