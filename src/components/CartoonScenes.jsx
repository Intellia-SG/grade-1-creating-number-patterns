import React, { useState, useEffect } from 'react';
import { MascotMeiLing, MascotMerli, VisualQuantity } from './VisualHelpers.jsx';
import { playTone } from '../audio.js';

// Automatically picks up generated raster anime images placed in src/assets/story/story_1.png..story_8.png
const RASTER_STORY_IMAGES = import.meta.glob('../assets/story/story_*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default'
});

function getRasterStoryImage(slideId) {
  if (!slideId) return null;
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    const key = `../assets/story/story_${slideId}.${ext}`;
    if (RASTER_STORY_IMAGES[key]) return RASTER_STORY_IMAGES[key];
  }
  return null;
}

/* =========================================================================
   ANIME SINGAPORE P1 BOY CHARACTER (KAI) FOR CO-STARRING VOID DECK & SCENES
   ========================================================================= */
function MascotKai({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] animate-float-cartoon shrink-0">
      <defs>
        <linearGradient id="kaiHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="kaiSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffedd5" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
      </defs>
      {/* Green School Backpack */}
      <rect x="26" y="72" width="66" height="36" rx="10" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
      {/* Anime Hair */}
      <circle cx="60" cy="48" r="28" fill="url(#kaiHair)" />
      {/* Face */}
      <circle cx="60" cy="56" r="23" fill="url(#kaiSkin)" />
      {/* Spiky bangs */}
      <path d="M 35 48 Q 44 28 54 42 Q 62 28 70 42 Q 79 30 85 48 Q 70 36 60 40 Q 48 36 35 48 Z" fill="url(#kaiHair)" />
      {/* Blush */}
      <ellipse cx="44" cy="62" rx="4" ry="2.2" fill="#fb7185" opacity="0.45" />
      <ellipse cx="76" cy="62" rx="4" ry="2.2" fill="#fb7185" opacity="0.45" />
      {/* Anime Eyes */}
      <g className="animate-blink">
        <ellipse cx="50" cy="55" rx="4" ry="5" fill="#0f172a" />
        <ellipse cx="70" cy="55" rx="4" ry="5" fill="#0f172a" />
        <circle cx="48.5" cy="53" r="1.6" fill="#ffffff" />
        <circle cx="68.5" cy="53" r="1.6" fill="#ffffff" />
      </g>
      {/* Happy smile */}
      <path d="M 52 64 Q 60 72 68 64 Z" fill="#e11d48" />
      {/* White Polo Shirt & Navy Shorts (Singapore Primary Uniform) */}
      <path d="M 38 78 L 82 78 L 86 102 L 34 102 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
      <rect x="38" y="100" width="44" height="14" rx="4" fill="#1e3a8a" />
      {/* Backpack Straps */}
      <rect x="42" y="78" width="6" height="22" rx="2" fill="#22c55e" />
      <rect x="72" y="78" width="6" height="22" rx="2" fill="#22c55e" />
    </svg>
  );
}

/* =========================================================================
   STORY FRAME CONTAINER WITH "Story Art | Pattern Model" TOGGLE
   Matches uploaded reference card layout!
   ========================================================================= */
export function StoryCartoonScene({
  slideId,
  scene,
  locationLabel = 'SG Pattern Adventure',
  modelData,
  solved,
  selectedAnswer
}) {
  const [viewMode, setViewMode] = useState('art'); // 'art' | 'model'
  const [activeStep, setActiveStep] = useState(0);
  const rasterImg = getRasterStoryImage(slideId);

  // Reset step highlight when slide changes
  useEffect(() => {
    setActiveStep(0);
  }, [scene]);

  const effectiveSeq =
    scene === 'school_gate' && Array.isArray(selectedAnswer)
      ? selectedAnswer
      : modelData?.seq || [1, 2, 3, 4];

  const renderArtScene = () => {
    switch (scene) {
      case 'void_deck':
        return (
          <svg viewBox="0 0 460 280" className="w-full h-full">
            <defs>
              <linearGradient id="vdSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="55%" stopColor="#bae6fd" />
                <stop offset="100%" stopColor="#dcfce7" />
              </linearGradient>
              <linearGradient id="vdCeiling" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
            {/* Sunny Courtyard Background */}
            <rect width="460" height="280" fill="url(#vdSky)" />
            {/* HDB Upper Floors in Sunny Background */}
            <rect x="70" y="18" width="230" height="125" fill="#fef3c7" stroke="#cbd5e1" strokeWidth="2" />
            {[0, 1].map(r =>
              [0, 1, 2, 3].map(c => (
                <rect key={`${r}-${c}`} x={88 + c * 50} y={32 + r * 36} width="26" height="22" rx="3" fill="#93c5fd" opacity="0.7" />
              ))
            )}
            {/* Lush Potted Plants & Courtyard Greenery */}
            <circle cx="30" cy="140" r="48" fill="#16a34a" />
            <circle cx="18" cy="175" r="36" fill="#22c55e" />
            <circle cx="195" cy="142" r="24" fill="#4ade80" />
            {/* Void Deck Checkered Red & Cream Floor Tiles (Perspective) */}
            <polygon points="0,185 460,185 460,280 0,280" fill="#fde68a" />
            {[0, 1, 2, 3].map(row =>
              [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(col => (
                <rect
                  key={`tile-${row}-${col}`}
                  x={col * 46}
                  y={186 + row * 24}
                  width="46"
                  height="24"
                  fill={(row + col) % 2 === 0 ? '#ef4444' : '#fef08a'}
                  opacity="0.78"
                  stroke="#b45309"
                  strokeWidth="0.6"
                />
              ))
            )}
            {/* Void Deck Ceiling & Back Lift Lobby */}
            <polygon points="0,0 460,0 385,78 75,78" fill="url(#vdCeiling)" />
            <rect x="332" y="72" width="110" height="122" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
            {/* HDB Lift Doors in Background */}
            <rect x="362" y="102" width="44" height="82" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
            <line x1="384" y1="102" x2="384" y2="184" stroke="#475569" strokeWidth="2" />
            {/* Void Deck Cream Pillars with Teal Base */}
            <rect x="44" y="34" width="30" height="178" fill="#fef3c7" stroke="#cbd5e1" />
            <rect x="44" y="138" width="30" height="74" fill="#5eead4" opacity="0.85" />
            <rect x="292" y="56" width="24" height="140" fill="#fef3c7" stroke="#cbd5e1" />
            <rect x="292" y="136" width="24" height="60" fill="#5eead4" opacity="0.85" />
            {/* Colourful Striped HDB Awning */}
            {[0, 1, 2, 3, 4, 5, 6].map(i => (
              <polygon
                key={i}
                points={`${45 + i * 26},0 ${71 + i * 26},0 ${88 + i * 26},38 ${62 + i * 26},38`}
                fill={['#ef4444', '#facc15', '#38bdf8', '#22c55e', '#f97316', '#a855f7', '#ec4899'][i]}
              />
            ))}
            {/* Kai (SG P1 Boy) + Mei Ling (SG P1 Girl) + Merli */}
            <g transform="translate(120, 128)">
              <MascotKai size={102} />
            </g>
            <g transform="translate(248, 126)">
              <MascotMeiLing size={104} mood="happy" />
            </g>
            <g transform="translate(192, 114)">
              <MascotMerli size={62} />
            </g>
            {/* Glowing Pastel Number Bubbles (1, 2, 3, 4) */}
            <g className="animate-rise">
              {[
                { n: '1', cx: 222, cy: 84, fill: '#38bdf8', stroke: '#bae6fd' },
                { n: '2', cx: 264, cy: 62, fill: '#facc15', stroke: '#fef08a' },
                { n: '3', cx: 306, cy: 68, fill: '#f472b6', stroke: '#fbcfe8' },
                { n: '4', cx: 344, cy: 96, fill: '#4ade80', stroke: '#bbf7d0' },
              ].map((b, i) => (
                <g key={i}>
                  <circle cx={b.cx} cy={b.cy} r="21" fill={b.fill} fillOpacity="0.28" stroke={b.stroke} strokeWidth="2.5" />
                  <circle cx={b.cx - 6} cy={b.cy - 6} r="4" fill="#ffffff" opacity="0.7" />
                  <text x={b.cx} y={b.cy + 7} fill="#ffffff" fontSize="20" fontWeight="900" textAnchor="middle" stroke="#0f172a" strokeWidth="0.6">
                    {b.n}
                  </text>
                </g>
              ))}
            </g>
          </svg>
        );

      case 'hdb_lift':
        return (
          <svg viewBox="0 0 460 280" className="w-full h-full">
            <rect width="460" height="280" fill="#1e1b4b" />
            <rect x="34" y="34" width="180" height="218" rx="12" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            <rect x="38" y="38" width={solved ? 56 : 85} height="210" rx="4" fill="#cbd5e1" />
            <rect x={solved ? 154 : 125} y="38" width={solved ? 56 : 85} height="210" rx="4" fill="#94a3b8" />
            <rect x="82" y="10" width="84" height="24" rx="8" fill="#09090b" stroke="#facc15" strokeWidth="2" />
            <text x="124" y="27" fill="#4ade80" fontSize="13" fontWeight="900" textAnchor="middle">
              {solved ? 'FLOOR 4 ▲' : 'FLOOR ? ▲'}
            </text>
            <rect x="236" y="28" width="196" height="224" rx="18" fill="#171038" stroke="#a78bfa" strokeWidth="3" />
            <text x="334" y="52" fill="#fde047" fontSize="13" fontWeight="900" textAnchor="middle">HDB LIFT (+1 UP)</text>
            {[1, 2, 3, 4, 5].map((num, i) => {
              const y = 216 - i * 35;
              const isMissing = num === 4 && !solved;
              const isHighlight = num === 4 && solved;
              return (
                <g key={num}>
                  <circle cx="290" cy={y} r="14" fill={isMissing ? '#4c1d95' : isHighlight ? '#10b981' : '#facc15'} stroke="#ffffff" strokeWidth="2.5" />
                  <text x="290" y={y + 5} fill={isMissing ? '#f9a8d4' : '#0f172a'} fontSize="14" fontWeight="900" textAnchor="middle">
                    {isMissing ? '?' : num}
                  </text>
                  {i < 4 && <text x="348" y={y - 12} fill="#38bdf8" fontSize="12" fontWeight="900">+1 ▲</text>}
                </g>
              );
            })}
            <g transform="translate(55, 146)">
              <MascotKai size={90} />
            </g>
            <g transform="translate(132, 146)">
              <MascotMeiLing size={92} mood={solved ? 'cheer' : 'thinking'} />
            </g>
          </svg>
        );

      case 'mrt_train':
        return (
          <svg viewBox="0 0 460 280" className="w-full h-full">
            <rect width="460" height="280" fill="#38bdf8" />
            <g className="animate-cloud" opacity="0.85">
              <ellipse cx="90" cy="64" rx="34" ry="12" fill="#ffffff" />
              <ellipse cx="320" cy="58" rx="40" ry="13" fill="#ffffff" />
            </g>
            <rect x="0" y="0" width="460" height="44" fill="#1e293b" />
            <rect x="135" y="9" width="190" height="26" rx="13" fill="#059669" />
            <text x="230" y="26" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">🚇 SMRT PATTERN LINE</text>
            <rect x="0" y="218" width="460" height="62" fill="#1e293b" />
            <g className="animate-train-chug">
              {[2, 4, 6, 8, solved ? (selectedAnswer || 10) : '?'].map((val, i) => {
                const x = 32 + i * 82;
                const isQ = val === '?';
                return (
                  <g key={i}>
                    <rect x={x} y="136" width="72" height="68" rx="14" fill={isQ ? '#4c1d95' : '#f8fafc'} stroke={isQ ? '#facc15' : '#dc2626'} strokeWidth="3.5" />
                    <rect x={x + 6} y="144" width="60" height="20" rx="5" fill={isQ ? '#312e81' : '#38bdf8'} />
                    <text x={x + 36} y="192" fill={isQ ? '#fde047' : '#0f172a'} fontSize="21" fontWeight="900" textAnchor="middle">{val}</text>
                    {i < 4 && (
                      <>
                        <path d={`M ${x + 36} 130 Q ${x + 76} 96 ${x + 116} 130`} fill="none" stroke="#facc15" strokeWidth="3" strokeDasharray="4 3" />
                        <circle cx={x + 76} cy="100" r="12" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
                        <text x={x + 76} y="105" fill="#fde047" fontSize="11" fontWeight="900" textAnchor="middle">+2</text>
                      </>
                    )}
                  </g>
                );
              })}
            </g>
            <g transform="translate(12, 174)">
              <MascotMeiLing size={76} mood={solved ? 'cheer' : 'happy'} />
            </g>
            <g transform="translate(370, 176)">
              <MascotKai size={76} />
            </g>
          </svg>
        );

      case 'hawker_mangoes':
        return (
          <svg viewBox="0 0 460 280" className="w-full h-full">
            <rect width="460" height="280" fill="#23124b" />
            <rect x="20" y="16" width="420" height="38" rx="12" fill="#ea580c" stroke="#fed7aa" strokeWidth="2" />
            <text x="230" y="40" fill="#fef08a" fontSize="15" fontWeight="900" textAnchor="middle">🥭 AUNTIE LIM’S MANGO STALL (+5)</text>
            {[5, 10, 15, solved ? 20 : '?', 25].map((num, idx) => {
              const x = 22 + idx * 86;
              const isQ = num === '?';
              return (
                <g key={idx}>
                  <rect x={x} y="120" width="74" height="94" rx="12" fill={isQ ? '#4c1d95' : '#78350f'} stroke={isQ ? '#facc15' : '#f59e0b'} strokeWidth="3" />
                  <text x={x + 37} y="154" fontSize="24" textAnchor="middle">{isQ ? '❓' : '🥭'}</text>
                  <text x={x + 37} y="176" fill="#fde68a" fontSize="10" fontWeight="900" textAnchor="middle">{isQ ? 'missing' : `${idx + 1} × 5`}</text>
                  <rect x={x + 14} y="184" width="46" height="22" rx="8" fill={isQ ? '#f43f5e' : '#facc15'} />
                  <text x={x + 37} y="200" fill={isQ ? '#ffffff' : '#0f172a'} fontSize="14" fontWeight="900" textAnchor="middle">{num}</text>
                </g>
              );
            })}
            <g transform="translate(24, 196)">
              <MascotMeiLing size={76} mood={solved ? 'cheer' : 'happy'} />
            </g>
            <g transform="translate(358, 196)">
              <MascotKai size={76} />
            </g>
          </svg>
        );

      case 'dragon_playground':
        return (
          <svg viewBox="0 0 460 280" className="w-full h-full">
            <rect width="460" height="280" fill="#2563eb" />
            <rect x="0" y="218" width="460" height="62" fill="#f59e0b" />
            <path d="M 65 155 Q 125 82 205 118 Q 280 154 375 218" fill="none" stroke="#ea580c" strokeWidth="28" strokeLinecap="round" />
            <path d="M 65 155 Q 125 82 205 118 Q 280 154 375 218" fill="none" stroke="#fef08a" strokeWidth="10" strokeLinecap="round" strokeDasharray="8 6" />
            <circle cx="66" cy="145" r="29" fill="#dc2626" stroke="#facc15" strokeWidth="4" />
            {[
              { val: 10, x: 118, y: 80 },
              { val: 9, x: 182, y: 94 },
              { val: 8, x: 245, y: 120 },
              { val: 7, x: 306, y: 150 },
              { val: solved ? 6 : '?', x: 374, y: 185 },
            ].map((pt, i) => (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r="18" fill={pt.val === '?' ? '#7c3aed' : '#facc15'} stroke="#ffffff" strokeWidth="2.5" />
                <text x={pt.x} y={pt.y + 6} fill={pt.val === '?' ? '#fde047' : '#0f172a'} fontSize="15" fontWeight="900" textAnchor="middle">{pt.val}</text>
              </g>
            ))}
            <g className={solved ? 'animate-slide-dragon' : ''}>
              <g transform="translate(165, 108)">
                <MascotMeiLing size={74} mood="cheer" />
              </g>
            </g>
            <g transform="translate(26, 192)">
              <MascotKai size={72} />
            </g>
          </svg>
        );

      case 'supertrees':
        return (
          <svg viewBox="0 0 460 280" className="w-full h-full">
            <rect width="460" height="280" fill="#130936" />
            {[40, 105, 175, 265, 340, 415].map((sx, idx) => (
              <circle key={idx} cx={sx} cy={26 + (idx % 2) * 18} r="2.6" fill="#fef08a" className="animate-twinkle" />
            ))}
            {[10, 20, 30, 40, solved ? 50 : '?'].map((val, i) => {
              const x = 58 + i * 86;
              const h = 76 + i * 16;
              const topY = 232 - h;
              const isQ = val === '?';
              return (
                <g key={i}>
                  <path d={`M ${x - 8} 234 L ${x - 3} ${topY + 25} L ${x + 3} ${topY + 25} L ${x + 8} 234 Z`} fill="#9333ea" />
                  <ellipse cx={x} cy={topY + 22} rx="32" ry="12" fill={isQ ? '#334155' : '#ec4899'} stroke="#fde047" strokeWidth="2.5" />
                  <circle cx={x} cy={topY - 2} r="16" fill={isQ ? '#4c1d95' : '#facc15'} stroke="#ffffff" strokeWidth="2" />
                  <text x={x} y={topY + 4} fill={isQ ? '#fde047' : '#0f172a'} fontSize="14" fontWeight="900" textAnchor="middle">{val}</text>
                </g>
              );
            })}
            <rect x="0" y="234" width="460" height="46" fill="#064e3b" />
            <g transform="translate(18, 184)">
              <MascotMeiLing size={74} mood={solved ? 'cheer' : 'happy'} />
            </g>
            <g transform="translate(366, 184)">
              <MascotKai size={74} />
            </g>
          </svg>
        );

      case 'school_gate':
        return (
          <svg viewBox="0 0 460 280" className="w-full h-full">
            <rect width="460" height="280" fill="#1e1b4b" />
            <rect x="65" y="45" width="330" height="190" rx="14" fill="#312e81" stroke="#facc15" strokeWidth="3" />
            <rect x="125" y="20" width="210" height="32" rx="12" fill="#facc15" />
            <text x="230" y="41" fill="#0f172a" fontSize="14" fontWeight="900" textAnchor="middle">🏫 SUNSHINE PRIMARY</text>
            <rect x="148" y="132" width="164" height="103" rx="12" fill={solved ? '#065f46' : '#0f172a'} stroke="#38bdf8" strokeWidth="3" />
            {(selectedAnswer || [3, '?', '?', '?']).map((v, i) => {
              const bx = 112 + i * 64;
              return (
                <g key={i}>
                  <rect x={bx} y="158" width="52" height="44" rx="10" fill={v === '?' ? '#4c1d95' : '#facc15'} stroke="#ffffff" strokeWidth="2.5" />
                  <text x={bx + 26} y="187" fill={v === '?' ? '#fde047' : '#0f172a'} fontSize="18" fontWeight="900" textAnchor="middle">{v}</text>
                </g>
              );
            })}
            <g transform="translate(16, 174)">
              <MascotMeiLing size={80} mood={solved ? 'cheer' : 'thinking'} />
            </g>
            <g transform="translate(362, 174)">
              <MascotKai size={80} />
            </g>
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 460 280" className="w-full h-full">
            <rect width="460" height="280" fill="#170f42" />
            {[
              { cx: 90, cy: 60, c: '#facc15' },
              { cx: 370, cy: 54, c: '#38bdf8' },
              { cx: 230, cy: 46, c: '#f472b6' },
            ].map((fw, idx) => (
              <g key={idx} className="animate-firework">
                <circle cx={fw.cx} cy={fw.cy} r="24" fill="none" stroke={fw.c} strokeWidth="3.5" strokeDasharray="4 6" />
                <circle cx={fw.cx} cy={fw.cy} r="10" fill={fw.c} />
              </g>
            ))}
            <text x="230" y="96" fill="#fde047" fontSize="19" fontWeight="900" textAnchor="middle">🎉 PATTERNS RESTORED! 🎉</text>
            <g transform="translate(105, 114)">
              <MascotKai size={96} />
            </g>
            <g transform="translate(215, 112)">
              <MascotMeiLing size={98} mood="cheer" />
            </g>
            <g transform="translate(310, 128)">
              <MascotMerli size={78} />
            </g>
          </svg>
        );
    }
  };

  return (
    <div className="w-full bg-[#10082c]/95 border border-purple-400/35 rounded-3xl p-3 sm:p-4 shadow-2xl flex flex-col gap-3">
      {/* Reference-Matched Top Header Bar: Gold Location Label + Story Art | Pattern Model Switcher */}
      <div className="w-full flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-display font-900 text-amber-300 text-xs sm:text-base">
          {locationLabel}
        </span>

        <div className="bg-[#09041c] border border-white/15 rounded-full p-1 flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              playTone('tap');
              setViewMode('art');
            }}
            className={`px-3 py-1 rounded-full font-display font-900 text-xs flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'art'
                ? 'bg-purple-700 text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>🖼️</span>
            <span>Story Art</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playTone('tap');
              setViewMode('model');
            }}
            className={`px-3 py-1 rounded-full font-display font-900 text-xs flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'model'
                ? 'bg-cyan-600 text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>🧊</span>
            <span>Pattern Model</span>
          </button>
        </div>
      </div>

      {/* Main Content Canvas */}
      {viewMode === 'art' ? (
        <div className="relative w-full h-60 sm:h-72 md:h-80 rounded-2xl overflow-hidden border border-white/20 bg-[#0b0420]">
          {rasterImg ? (
            <img
              src={rasterImg}
              alt={locationLabel}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          ) : (
            renderArtScene()
          )}

          {/* Bottom-Right Corner Mascot Badge matching Reference Image */}
          <div className="absolute bottom-3 right-3 w-12 h-12 rounded-2xl bg-[#160b36]/90 border border-white/25 shadow-xl flex items-center justify-center">
            <MascotMerli size={40} />
          </div>
        </div>
      ) : (
        <div className="w-full h-60 sm:h-72 md:h-80 rounded-2xl border border-cyan-400/35 bg-[#0b0420] p-4 flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-black text-cyan-300 uppercase tracking-wider">
              Singapore Math CPA Pattern Model ({modelData?.step || '+1'})
            </span>
            <button
              type="button"
              onClick={() => {
                playTone('tap');
                setActiveStep(s => (s + 1) % effectiveSeq.length);
              }}
              className="bg-amber-400 text-slate-950 font-display font-900 text-xs px-3 py-1 rounded-full cursor-pointer hover:scale-105 transition"
            >
              Step Highlight ▶
            </button>
          </div>

          <div className="flex flex-wrap items-end justify-center gap-2 sm:gap-3 my-auto">
            {effectiveSeq.map((val, i) => {
              const isBlank = !solved && modelData?.missingIdx === i;
              const isHighlighted = i <= activeStep;
              return (
                <React.Fragment key={i}>
                  <div className="flex flex-col items-center gap-1.5">
                    <VisualQuantity
                      count={isBlank || val === '?' ? 0 : Number(val)}
                      type="blocks"
                      colorIdx={i}
                      maxRender={10}
                    />
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 font-display font-900 text-xl flex items-center justify-center transition-all ${
                        isBlank
                          ? 'bg-purple-900 border-amber-400 text-amber-300 animate-pulse'
                          : isHighlighted
                          ? 'bg-cyan-500 border-white text-slate-950 scale-105 shadow-lg'
                          : 'bg-[#1f1248] border-purple-400/40 text-white'
                      }`}
                    >
                      {isBlank ? '?' : val}
                    </div>
                  </div>
                  {i < effectiveSeq.length - 1 && (
                    <span className="text-amber-300 font-black text-sm pb-4">
                      {modelData?.step || '→'}
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm font-extrabold text-emerald-300 text-center">
            💡 {modelData?.note || 'Look at how each step follows the exact same rule!'}
          </p>
        </div>
      )}
    </div>
  );
}
