import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { ItemArt } from '../components/VisualHelpers.jsx';
import { analyzeNumberPattern } from '../data/patternData.js';
import { playAudioKey, stopNarration, playTone, cheer } from '../audio.js';

const EXPLORE_TABS = [
  { id: 'cards', label: 'Number Cards', icon: '🃏', desc: 'Flip & spot pattern rules' },
  { id: 'blocks', label: 'Colourful Blocks', icon: '🧱', desc: 'Build growing towers' },
  { id: 'toys', label: 'Fruits & Toys', icon: '🍎', desc: 'Group apples, mangoes & toys' },
  { id: 'shapes', label: 'Stars & Shapes', icon: '⭐', desc: 'Count stars & shapes' },
  { id: 'sequence', label: 'Number Hopper', icon: '🐸', desc: 'Jump along 1–50 number path' },
];

const TOY_CHOICES = [
  { id: 'apple', label: 'Apples' },
  { id: 'mango', label: 'Mangoes' },
  { id: 'teddy', label: 'Teddies' },
  { id: 'car', label: 'Toy Cars' },
];

const SHAPE_CHOICES = [
  { id: 'star', label: 'Stars' },
  { id: 'diamond', label: 'Diamonds' },
  { id: 'circle', label: 'Gems' },
  { id: 'triangle', label: 'Triangles' },
];

export function ExploreStage({ muted, alreadyCompleted, onComplete, onGoNext }) {
  const [activeTab, setActiveTab] = useState('cards');
  const [exploredTabs, setExploredTabs] = useState(() =>
    alreadyCompleted ? EXPLORE_TABS.map(t => t.id) : []
  );

  useEffect(() => {
    playAudioKey(`explore_${activeTab}`, !muted);
    return () => stopNarration();
  }, [activeTab, muted]);

  // Tab 1: Number Cards state
  const [selectedCards, setSelectedCards] = useState([2, 4, 6, 8]);
  const [cardRuleFilter, setCardRuleFilter] = useState('+2');

  // Tab 2: Colourful Blocks state
  const [blockHeights, setBlockHeights] = useState([1, 2, 3, 4, 5]);

  // Tab 3: Fruits & Toys state
  const [toyItem, setToyItem] = useState('apple');
  const [toyCounts, setToyCounts] = useState([2, 4, 6, 8]);

  // Tab 4: Stars & Shapes state
  const [shapeIcon, setShapeIcon] = useState('star');
  const [shapeCounts, setShapeCounts] = useState([1, 3, 5, 7]);

  // Tab 5: Interactive Number Sequences (Frog Hopper 1–50)
  const [hopStart, setHopStart] = useState(2);
  const [hopStep, setHopStep] = useState(2);
  const [hopCount, setHopCount] = useState(4);

  const markExplored = (tabId) => {
    setExploredTabs(prev => {
      if (prev.includes(tabId)) return prev;
      const next = [...prev, tabId];
      if (next.length === EXPLORE_TABS.length) {
        onComplete();
        cheer();
      }
      return next;
    });
  };

  const allExplored = exploredTabs.length === EXPLORE_TABS.length;

  // Helpers for Tab 1
  const toggleCard = (n) => {
    playTone('tap');
    markExplored('cards');
    setCardRuleFilter(null);
    setSelectedCards(prev =>
      prev.includes(n) ? prev.filter(x => x !== n) : prev.length < 6 ? [...prev, n] : prev
    );
  };

  const applyCardPreset = (rule) => {
    playTone('tap');
    markExplored('cards');
    setCardRuleFilter(rule);
    if (rule === '+1') setSelectedCards([1, 2, 3, 4, 5]);
    if (rule === '+2') setSelectedCards([2, 4, 6, 8, 10]);
    if (rule === '+5') setSelectedCards([5, 10, 15, 20]);
    if (rule === '-1') setSelectedCards([10, 9, 8, 7, 6]);
  };

  const cardAnalysis = selectedCards.length >= 3 ? analyzeNumberPattern(selectedCards) : null;

  // Helpers for Tab 2
  const adjustBlock = (idx, delta) => {
    playTone('tap');
    markExplored('blocks');
    setBlockHeights(prev => prev.map((h, i) => (i === idx ? Math.max(1, Math.min(10, h + delta)) : h)));
  };

  const blockAnalysis = analyzeNumberPattern(blockHeights);

  // Helpers for Tab 3
  const adjustToyTray = (idx, delta) => {
    playTone('tap');
    markExplored('toys');
    setToyCounts(prev => prev.map((c, i) => (i === idx ? Math.max(1, Math.min(10, c + delta)) : c)));
  };

  const toyAnalysis = analyzeNumberPattern(toyCounts);

  // Helpers for Tab 4
  const adjustShapeBox = (idx, delta) => {
    playTone('tap');
    markExplored('shapes');
    setShapeCounts(prev => prev.map((c, i) => (i === idx ? Math.max(1, Math.min(10, c + delta)) : c)));
  };

  const shapeAnalysis = analyzeNumberPattern(shapeCounts);

  // Helpers for Tab 5 (1–50 Hopper with clean bounds)
  const rawHops = Array.from({ length: hopCount }, (_, i) => hopStart + i * hopStep);
  const hopSequence = rawHops.filter(n => n >= 1 && n <= 50);
  const nextHopCandidate = hopStart + hopCount * hopStep;
  const canHopMore = hopCount < 7 && nextHopCandidate >= 1 && nextHopCandidate <= 50;

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-5 relative z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl glass-card flex flex-col items-center fade-in-up z-20 gap-4">
        <div className="phase-band phase-band--explore mb-0" />

        {/* Header */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl">🧪</span>
            <div className="text-left">
              <h2 className="text-section-heading text-cyan-200">Stage 3: Explore Patterns!</h2>
              <p className="text-xs sm:text-sm font-extrabold text-cyan-300">
                Interact inside all 5 pattern tools below to unlock Stage 4 ({exploredTabs.length} / 5 Explored)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={muted}
              onClick={() => playAudioKey(`explore_${activeTab}`, !muted)}
              className="bg-purple-700 hover:bg-purple-600 border border-purple-300/50 text-white font-display font-900 text-xs sm:text-sm px-4 py-2 rounded-full flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition"
            >
              <span>🔊</span>
              <span>Read Aloud</span>
            </button>
            {allExplored && (
              <button type="button" onClick={onGoNext} className="btn-gold text-sm sm:text-base px-6 py-2.5 animate-pop">
                Unlock Learn Stage 📘 →
              </button>
            )}
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 w-full items-stretch">
          {/* Left Sidebar: 5 Manipulative Stations */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            {EXPLORE_TABS.map(tab => {
              const isActive = activeTab === tab.id;
              const isDone = exploredTabs.includes(tab.id);
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playTone('tap');
                    setActiveTab(tab.id);
                  }}
                  className={`p-3.5 rounded-2xl border-2 flex items-center justify-between text-left transition-all cursor-pointer ${
                    isActive
                      ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_20px_rgba(56,189,248,0.35)] scale-[1.01]'
                      : 'border-purple-500/25 bg-[#13082b]/85 text-slate-200 hover:border-cyan-400/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
                      isActive ? 'bg-cyan-500/30' : 'bg-white/10'
                    }`}>
                      {tab.icon}
                    </div>
                    <div>
                      <p className="font-display font-900 text-base leading-tight">{tab.label}</p>
                      <p className="text-xs font-bold text-slate-300">{tab.desc}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                    isDone ? 'bg-emerald-500/25 text-emerald-300' : 'bg-white/10 text-amber-300'
                  }`}>
                    {isDone ? '✓ Done' : 'Try'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Lab Area */}
          <div className="lg:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-4 sm:p-6 flex flex-col justify-between gap-4 shadow-inner">
            {/* 1. NUMBER CARDS */}
            {activeTab === 'cards' && (
              <div className="flex flex-col gap-4 fade-in-up">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="font-display font-900 text-xl sm:text-2xl text-cyan-300">
                    🃏 Interactive Number Cards (1–20)
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      playTone('tap');
                      setCardRuleFilter(null);
                      setSelectedCards([]);
                    }}
                    className="text-xs font-black text-slate-300 hover:text-white underline cursor-pointer"
                  >
                    Clear Mat
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black text-amber-300">Quick Rules:</span>
                  {['+1', '+2', '+5', '-1'].map(r => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => applyCardPreset(r)}
                      className={`px-3.5 py-1.5 rounded-full font-display font-900 text-xs sm:text-sm cursor-pointer transition ${
                        cardRuleFilter === r
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      Rule {r}
                    </button>
                  ))}
                </div>

                {/* Selected Cards Mat */}
                <div className="bg-[#0b0420] border border-cyan-400/30 rounded-2xl p-3.5 flex flex-col items-center gap-2">
                  <span className="text-xs font-bold text-slate-300">Your Pattern Card Row (tap up to 6 cards below to build):</span>
                  <div className="flex flex-wrap justify-center gap-2.5 min-h-[60px] items-center">
                    {selectedCards.length === 0 ? (
                      <span className="text-slate-400 text-sm font-bold">Tap any numbers 1–20 below!</span>
                    ) : (
                      selectedCards.map((c, idx) => (
                        <button
                          key={`${c}-${idx}`}
                          type="button"
                          onClick={() => toggleCard(c)}
                          className="min-w-[52px] h-14 px-4 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 font-display font-900 text-2xl shadow-lg cursor-pointer hover:scale-105 transition border-2 border-white"
                        >
                          {c}
                        </button>
                      ))
                    )}
                  </div>
                  {cardAnalysis ? (
                    <p className={`text-xs sm:text-sm font-extrabold text-center ${
                      cardAnalysis.valid ? 'text-emerald-300' : 'text-amber-200'
                    }`}>
                      {cardAnalysis.valid ? `✨ ${cardAnalysis.message}` : `💡 ${cardAnalysis.reason}`}
                    </p>
                  ) : (
                    <p className="text-xs font-bold text-cyan-200">
                      💡 Pick at least 3 cards to test your pattern rule!
                    </p>
                  )}
                </div>

                {/* 1-20 Card Grid */}
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {Array.from({ length: 20 }, (_, i) => i + 1).map(n => {
                    const active = selectedCards.includes(n);
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => toggleCard(n)}
                        className={`min-h-[44px] rounded-xl font-display font-900 text-base border-2 transition cursor-pointer ${
                          active
                            ? 'bg-cyan-400 text-slate-950 border-white scale-105 shadow-md'
                            : 'bg-[#1c1042] text-white border-purple-400/30 hover:border-cyan-300'
                        }`}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. COLOURFUL BLOCKS */}
            {activeTab === 'blocks' && (
              <div className="flex flex-col gap-4 fade-in-up">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="font-display font-900 text-xl sm:text-2xl text-cyan-300">
                    🧱 Colourful Unifix Pattern Blocks
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: '+1 Stairs', arr: [1, 2, 3, 4, 5] },
                      { label: '+2 Towers', arr: [2, 4, 6, 8, 10] },
                      { label: '-1 Down', arr: [6, 5, 4, 3, 2] },
                    ].map(preset => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          playTone('tap');
                          markExplored('blocks');
                          setBlockHeights(preset.arr);
                        }}
                        className="px-3 py-1 rounded-full bg-purple-700 hover:bg-purple-600 text-white text-xs font-black cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#0b0420] border border-purple-400/30 rounded-2xl p-4 flex items-end justify-around gap-2 min-h-[250px]">
                  {blockHeights.map((h, colIdx) => {
                    const colors = ['bg-rose-400', 'bg-amber-400', 'bg-emerald-400', 'bg-cyan-400', 'bg-purple-400'];
                    return (
                      <div key={colIdx} className="flex flex-col items-center gap-2">
                        <div className="flex flex-col-reverse gap-1 min-h-[155px] justify-start">
                          {Array.from({ length: h }).map((_, b) => (
                            <div
                              key={b}
                              className={`w-9 sm:w-11 h-3.5 rounded-md ${colors[colIdx % colors.length]} border border-white/40 shadow`}
                            />
                          ))}
                        </div>
                        <span className="font-display font-900 text-xl text-amber-300">{h}</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => adjustBlock(colIdx, -1)}
                            className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white font-black cursor-pointer"
                          >
                            -
                          </button>
                          <button
                            type="button"
                            onClick={() => adjustBlock(colIdx, 1)}
                            className="w-9 h-9 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className={`rounded-xl px-4 py-2.5 text-sm font-extrabold text-center border ${
                  blockAnalysis.valid
                    ? 'bg-emerald-950/70 border-emerald-400/60 text-emerald-200'
                    : 'bg-purple-950/60 border-purple-400/40 text-slate-200'
                }`}>
                  {blockAnalysis.valid ? `🎉 ${blockAnalysis.message}` : `💡 ${blockAnalysis.reason}`}
                </div>
              </div>
            )}

            {/* 3. FRUITS & TOYS (CUSTOM ILLUSTRATED ITEM CARDS) */}
            {activeTab === 'toys' && (
              <div className="flex flex-col gap-4 fade-in-up">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="font-display font-900 text-xl sm:text-2xl text-cyan-300">
                    🍎 Fruits &amp; Toys Grouping Mat
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {TOY_CHOICES.map(item => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          playTone('tap');
                          markExplored('toys');
                          setToyItem(item.id);
                        }}
                        className={`px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 border-2 cursor-pointer transition ${
                          toyItem === item.id
                            ? 'bg-amber-400 border-white text-slate-950 scale-105 shadow-md'
                            : 'bg-white/10 border-white/15 text-white hover:border-amber-300'
                        }`}
                      >
                        <ItemArt kind={item.id} size={24} />
                        <span className="text-xs font-black">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {toyCounts.map((cnt, idx) => (
                    <div key={idx} className="bg-[#0b0420] border-2 border-amber-400/35 rounded-2xl p-3 flex flex-col items-center justify-between gap-2 min-h-[185px]">
                      <span className="text-xs font-black text-slate-300">Tray {idx + 1}</span>
                      <div className="flex flex-wrap justify-center gap-1 items-center">
                        {Array.from({ length: cnt }).map((_, i) => (
                          <ItemArt key={i} kind={toyItem} size={26} />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustToyTray(idx, -1)}
                          className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white font-black cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-display font-900 text-2xl text-amber-300 w-7 text-center">{cnt}</span>
                        <button
                          type="button"
                          onClick={() => adjustToyTray(idx, 1)}
                          className="w-9 h-9 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={`rounded-xl px-4 py-2.5 text-sm font-extrabold text-center border ${
                  toyAnalysis.valid
                    ? 'bg-emerald-950/70 border-emerald-400/60 text-emerald-200'
                    : 'bg-purple-950/60 border-purple-400/40 text-slate-200'
                }`}>
                  {toyAnalysis.valid ? `🎉 ${toyAnalysis.message}` : `💡 ${toyAnalysis.reason}`}
                </div>
              </div>
            )}

            {/* 4. STARS & SHAPES (CUSTOM ILLUSTRATED SHAPE CARDS) */}
            {activeTab === 'shapes' && (
              <div className="flex flex-col gap-4 fade-in-up">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="font-display font-900 text-xl sm:text-2xl text-cyan-300">
                    ⭐ Stars &amp; Shapes Pattern Sky
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {SHAPE_CHOICES.map(item => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          playTone('tap');
                          markExplored('shapes');
                          setShapeIcon(item.id);
                        }}
                        className={`px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 border-2 cursor-pointer transition ${
                          shapeIcon === item.id
                            ? 'bg-cyan-400 border-white text-slate-950 scale-105 shadow-md'
                            : 'bg-white/10 border-white/15 text-white hover:border-cyan-300'
                        }`}
                      >
                        <ItemArt kind={item.id} size={22} />
                        <span className="text-xs font-black">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {shapeCounts.map((cnt, idx) => (
                    <div key={idx} className="bg-[#0b0420] border-2 border-cyan-400/35 rounded-2xl p-3 flex flex-col items-center justify-between gap-2 min-h-[185px]">
                      <span className="text-xs font-black text-cyan-300">Group {idx + 1}</span>
                      <div className="flex flex-wrap justify-center gap-1 items-center">
                        {Array.from({ length: cnt }).map((_, i) => (
                          <div key={i} className="animate-twinkle">
                            <ItemArt kind={shapeIcon} size={25} />
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustShapeBox(idx, -1)}
                          className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white font-black cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-display font-900 text-2xl text-cyan-300 w-7 text-center">{cnt}</span>
                        <button
                          type="button"
                          onClick={() => adjustShapeBox(idx, 1)}
                          className="w-9 h-9 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={`rounded-xl px-4 py-2.5 text-sm font-extrabold text-center border ${
                  shapeAnalysis.valid
                    ? 'bg-emerald-950/70 border-emerald-400/60 text-emerald-200'
                    : 'bg-purple-950/60 border-purple-400/40 text-slate-200'
                }`}>
                  {shapeAnalysis.valid ? `🎉 ${shapeAnalysis.message}` : `💡 ${shapeAnalysis.reason}`}
                </div>
              </div>
            )}

            {/* 5. INTERACTIVE NUMBER SEQUENCES (1–50 FROG HOPPER) */}
            {activeTab === 'sequence' && (
              <div className="flex flex-col gap-3.5 fade-in-up">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="font-display font-900 text-xl sm:text-2xl text-cyan-300">
                    🐸 Interactive Number Path Hopper (1–50)
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playTone('tap');
                        markExplored('sequence');
                        setHopCount(2);
                      }}
                      className="btn-secondary text-xs px-3.5 py-2 min-h-[40px]"
                    >
                      ↺ Reset Hops
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playTone('correct');
                        markExplored('sequence');
                        setHopCount(c => (canHopMore ? c + 1 : 2));
                      }}
                      className="btn-gold text-xs sm:text-sm px-5 py-2 min-h-[40px]"
                    >
                      {canHopMore ? '🐸 Hop Next!' : '🐸 Hop Again!'}
                    </button>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center justify-center gap-3 bg-[#1c1042] p-3 rounded-2xl">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-black text-slate-300">Start:</span>
                    {[1, 2, 5, 10, 20, 30].map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          playTone('tap');
                          markExplored('sequence');
                          setHopStart(s);
                          setHopCount(3);
                        }}
                        className={`px-3 py-1.5 rounded-lg font-display font-900 text-sm cursor-pointer ${
                          hopStart === s ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-black text-slate-300">Jump Rule:</span>
                    {[1, 2, 5, 10, -1, -2, -5].map(step => (
                      <button
                        key={step}
                        type="button"
                        onClick={() => {
                          playTone('tap');
                          markExplored('sequence');
                          setHopStep(step);
                          if (step < 0 && hopStart < 10) {
                            setHopStart(20);
                          }
                          setHopCount(3);
                        }}
                        className={`px-3 py-1.5 rounded-lg font-display font-900 text-sm cursor-pointer ${
                          hopStep === step ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-white'
                        }`}
                      >
                        {step > 0 ? `+${step}` : step}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 1-50 Number Grid with Glowing Frog Footprints */}
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 bg-[#0b0420] p-3 rounded-2xl border border-cyan-400/30">
                  {Array.from({ length: 50 }, (_, i) => i + 1).map(n => {
                    const isVisited = hopSequence.includes(n);
                    const isLatest = hopSequence[hopSequence.length - 1] === n;
                    return (
                      <div
                        key={n}
                        className={`h-10 rounded-xl font-display font-900 text-xs sm:text-sm flex items-center justify-center gap-0.5 border transition-all ${
                          isLatest
                            ? 'bg-emerald-400 text-slate-950 border-white scale-105 shadow-[0_0_16px_rgba(52,211,153,0.85)]'
                            : isVisited
                            ? 'bg-amber-400 text-slate-950 border-amber-200'
                            : 'bg-white/5 text-slate-400 border-white/10'
                        }`}
                      >
                        {isLatest ? (
                          <>
                            <ItemArt kind="frog" size={18} />
                            <span>{n}</span>
                          </>
                        ) : (
                          n
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="bg-cyan-950/70 border border-cyan-400/40 rounded-xl p-3 text-center">
                  <span className="text-xs font-black text-cyan-300 uppercase">Current Sequence: </span>
                  <span className="font-display font-900 text-lg sm:text-xl text-amber-300">
                    {hopSequence.join(' → ')}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
