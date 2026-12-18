import React from 'react';

/* =========================================================================
   SINGAPORE GRADE 1 CARTOON MASCOTS (MEI LING & MERLI)
   ========================================================================= */
export function MascotMeiLing({ size = 84, mood = 'happy' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] animate-float-cartoon shrink-0">
      <defs>
        <linearGradient id="meiHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e235c" />
          <stop offset="100%" stopColor="#130e2e" />
        </linearGradient>
        <linearGradient id="meiSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffedd5" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
        <linearGradient id="meiDress" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      {/* Yellow Singapore Primary School Backpack peeking behind */}
      <rect x="26" y="74" width="68" height="34" rx="10" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
      {/* Hair back + twin anime buns */}
      <ellipse cx="60" cy="52" rx="34" ry="34" fill="url(#meiHair)" />
      <circle cx="27" cy="34" r="13" fill="url(#meiHair)" />
      <circle cx="93" cy="34" r="13" fill="url(#meiHair)" />
      {/* Hair shine */}
      <path d="M 38 30 Q 60 22 82 30" fill="none" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      {/* Red hair clips */}
      <rect x="30" y="34" width="9" height="5" rx="2.5" fill="#fb7185" transform="rotate(-25 34 36)" />
      <rect x="81" y="34" width="9" height="5" rx="2.5" fill="#fb7185" transform="rotate(25 85 36)" />
      {/* Anime Face */}
      <circle cx="60" cy="56" r="24" fill="url(#meiSkin)" />
      {/* Side bangs */}
      <path d="M 35 49 Q 45 30 60 39 Q 75 30 85 49 Q 73 36 60 44 Q 47 36 35 49 Z" fill="url(#meiHair)" />
      {/* Soft anime blush */}
      <ellipse cx="43" cy="62" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.55" />
      <ellipse cx="77" cy="62" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.55" />
      {/* Expressive Anime Eyes with Catchlights */}
      <g className="animate-blink">
        <ellipse cx="49.5" cy="55" rx="4.2" ry="5.2" fill="#0f172a" />
        <ellipse cx="70.5" cy="55" rx="4.2" ry="5.2" fill="#0f172a" />
        <circle cx="48" cy="53" r="1.7" fill="#ffffff" />
        <circle cx="69" cy="53" r="1.7" fill="#ffffff" />
        <circle cx="51" cy="57" r="0.9" fill="#93c5fd" />
        <circle cx="72" cy="57" r="0.9" fill="#93c5fd" />
      </g>
      {/* Mouth */}
      {mood === 'cheer' ? (
        <path d="M 52 64 Q 60 74 68 64 Z" fill="#e11d48" />
      ) : mood === 'thinking' ? (
        <circle cx="62" cy="66" r="2.8" fill="#be123c" />
      ) : (
        <path d="M 53 64 Q 60 70 67 64" fill="none" stroke="#9f1239" strokeWidth="2.4" strokeLinecap="round" />
      )}
      {/* Singapore Primary 1 Uniform: Crisp White Collar + Royal Blue Pinafore */}
      <path d="M 37 80 L 83 80 L 90 112 L 30 112 Z" fill="#ffffff" />
      <path d="M 41 82 L 79 82 L 85 112 L 35 112 Z" fill="url(#meiDress)" />
      <path d="M 48 80 L 60 90 L 72 80" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
      {/* Name Tag + Gold Star Badge */}
      <rect x="64" y="92" width="13" height="5" rx="1.5" fill="#ffffff" />
      <polygon points="48,91 50,95 54,95 51,98 52,102 48,99 44,102 45,98 42,95 46,95" fill="#facc15" />
    </svg>
  );
}

export function MascotMerli({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" className="drop-shadow-[0_0_16px_rgba(56,189,248,0.65)] animate-float-cartoon shrink-0">
      {/* Glow aura */}
      <circle cx="55" cy="55" r="46" fill="rgba(56,189,248,0.16)" />
      {/* Merlion tail */}
      <path d="M 36 85 Q 18 92 24 72 Q 32 76 42 78 Z" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2" />
      {/* Body */}
      <ellipse cx="56" cy="70" rx="22" ry="20" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="3" />
      {/* Lion Mane */}
      <circle cx="58" cy="44" r="24" fill="#facc15" />
      {/* Face */}
      <circle cx="58" cy="46" r="18" fill="#ffffff" />
      {/* Cute Eyes */}
      <circle cx="51" cy="44" r="3" fill="#0f172a" />
      <circle cx="65" cy="44" r="3" fill="#0f172a" />
      <circle cx="52" cy="43" r="1" fill="#ffffff" />
      <circle cx="66" cy="43" r="1" fill="#ffffff" />
      {/* Nose & Smile */}
      <ellipse cx="58" cy="49" rx="3" ry="2" fill="#f43f5e" />
      <path d="M 52 53 Q 58 58 64 53" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
      {/* Sparkle crown */}
      <polygon points="58,12 61,20 69,20 62,25 65,33 58,28 51,33 54,25 47,20 55,20" fill="#facc15" />
    </svg>
  );
}

/* =========================================================================
   HIGH-QUALITY ILLUSTRATED SVG OBJECTS FOR SELECTABLE ITEMS
   ========================================================================= */
export function ItemArt({ kind = 'apple', size = 32 }) {
  switch (kind) {
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className="drop-shadow-sm shrink-0">
          <defs>
            <radialGradient id="appleGrad" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ff8a8a" />
              <stop offset="55%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </radialGradient>
          </defs>
          <path d="M24 12 C24 8, 27 5, 30 5" fill="none" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="30" cy="10" rx="6" ry="3.2" fill="#22c55e" transform="rotate(-20 30 10)" />
          <path d="M24 14 C15 11, 8 18, 10 29 C11 38, 18 43, 24 41 C30 43, 37 38, 38 29 C40 18, 33 11, 24 14 Z" fill="url(#appleGrad)" stroke="#fca5a5" strokeWidth="1" />
          <ellipse cx="17" cy="21" rx="2.8" ry="5" fill="#ffffff" opacity="0.45" transform="rotate(-15 17 21)" />
        </svg>
      );

    case 'mango':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className="drop-shadow-sm shrink-0">
          <defs>
            <linearGradient id="mangoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>
          <path d="M24 9 L26 5" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="30" cy="9" rx="6" ry="2.8" fill="#16a34a" transform="rotate(-18 30 9)" />
          <path d="M25 11 C36 12, 41 24, 34 35 C28 43, 15 43, 11 34 C7 24, 14 11, 25 11 Z" fill="url(#mangoGrad)" stroke="#fef08a" strokeWidth="1.2" />
          <ellipse cx="18" cy="21" rx="3" ry="5.5" fill="#ffffff" opacity="0.45" transform="rotate(15 18 21)" />
        </svg>
      );

    case 'teddy':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className="drop-shadow-sm shrink-0">
          <circle cx="13" cy="14" r="6" fill="#b45309" stroke="#fde68a" strokeWidth="1" />
          <circle cx="35" cy="14" r="6" fill="#b45309" stroke="#fde68a" strokeWidth="1" />
          <circle cx="13" cy="14" r="3" fill="#fde68a" />
          <circle cx="35" cy="14" r="3" fill="#fde68a" />
          <ellipse cx="24" cy="34" rx="12" ry="10" fill="#d97706" />
          <circle cx="24" cy="20" r="12" fill="#d97706" stroke="#fde68a" strokeWidth="1" />
          <ellipse cx="24" cy="23" rx="6" ry="4.5" fill="#fef3c7" />
          <circle cx="20" cy="18" r="1.8" fill="#0f172a" />
          <circle cx="28" cy="18" r="1.8" fill="#0f172a" />
          <ellipse cx="24" cy="21.5" rx="2.2" ry="1.5" fill="#451a03" />
          <polygon points="24,31 18,28 18,34" fill="#38bdf8" />
          <polygon points="24,31 30,28 30,34" fill="#38bdf8" />
        </svg>
      );

    case 'car':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className="drop-shadow-sm shrink-0">
          <path d="M12 22 L17 13 L31 13 L36 22 Z" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.5" />
          <rect x="6" y="21" width="36" height="13" rx="6" fill="#ef4444" stroke="#fecaca" strokeWidth="1.2" />
          <circle cx="14" cy="35" r="5" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="34" cy="35" r="5" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="39" cy="26" r="2.2" fill="#fde047" />
        </svg>
      );

    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className="drop-shadow-[0_0_6px_rgba(250,204,21,0.55)] shrink-0">
          <polygon
            points="24,4 29.8,16.5 43.5,18.2 33.4,27.8 36,41.4 24,34.7 12,41.4 14.6,27.8 4.5,18.2 18.2,16.5"
            fill="#facc15"
            stroke="#fef9c3"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="22" r="1.5" fill="#78350f" />
          <circle cx="28" cy="22" r="1.5" fill="#78350f" />
          <path d="M21 26 Q24 29 27 26" fill="none" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'diamond':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className="drop-shadow-[0_0_6px_rgba(56,189,248,0.55)] shrink-0">
          <polygon points="24,5 42,24 24,43 6,24" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="24,11 35,24 24,37 13,24" fill="#7dd3fc" opacity="0.55" />
        </svg>
      );

    case 'circle':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className="drop-shadow-[0_0_6px_rgba(192,132,252,0.55)] shrink-0">
          <circle cx="24" cy="24" r="18" fill="#a855f7" stroke="#f3e8ff" strokeWidth="2" />
          <ellipse cx="18" cy="17" rx="4" ry="2.5" fill="#ffffff" opacity="0.55" transform="rotate(-30 18 17)" />
        </svg>
      );

    case 'triangle':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className="drop-shadow-[0_0_6px_rgba(251,113,133,0.55)] shrink-0">
          <polygon points="24,6 43,40 5,40" fill="#fb7185" stroke="#ffe4e6" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'frog':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className="drop-shadow-sm shrink-0">
          <circle cx="15" cy="14" r="6" fill="#22c55e" stroke="#bbf7d0" strokeWidth="1.5" />
          <circle cx="33" cy="14" r="6" fill="#22c55e" stroke="#bbf7d0" strokeWidth="1.5" />
          <circle cx="15" cy="14" r="2.6" fill="#0f172a" />
          <circle cx="33" cy="14" r="2.6" fill="#0f172a" />
          <ellipse cx="24" cy="27" rx="16" ry="12" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
          <ellipse cx="24" cy="31" rx="10" ry="6" fill="#dcfce7" />
          <path d="M17 25 Q24 31 31 25" fill="none" stroke="#14532d" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}

/* =========================================================================
   CONCRETE VISUAL BLOCKS / STARS / FRUITS HELPER FOR GRADE 1
   ========================================================================= */
const BLOCK_COLORS = [
  'bg-purple-400 border-purple-200',
  'bg-cyan-400 border-cyan-200',
  'bg-amber-400 border-amber-200',
  'bg-emerald-400 border-emerald-200',
  'bg-pink-400 border-pink-200',
];

export function VisualQuantity({ count, type = 'blocks', colorIdx = 0, maxRender = 20 }) {
  if (count == null || count <= 0) return null;
  const displayCount = Math.min(count, maxRender);
  const overflow = count - displayCount;

  if (type === 'stars') {
    return (
      <div className="flex flex-wrap justify-center gap-0.5 max-w-[78px] min-h-[26px]">
        {Array.from({ length: displayCount }).map((_, i) => (
          <span key={i} className="text-[11px] leading-none">⭐</span>
        ))}
        {overflow > 0 && <span className="text-[10px] font-black text-amber-300">+{overflow}</span>}
      </div>
    );
  }

  if (type === 'fruits') {
    const groupsOfFive = Math.floor(count / 5);
    const rem = count % 5;
    if (groupsOfFive >= 1 && count >= 5) {
      return (
        <div className="flex flex-wrap justify-center gap-1 max-w-[92px]">
          {Array.from({ length: Math.min(groupsOfFive, 5) }).map((_, g) => (
            <span
              key={g}
              className="bg-amber-400/20 border border-amber-400/50 rounded-md px-1 py-0.5 text-[10px] font-black text-amber-200"
            >
              🥭×5
            </span>
          ))}
          {rem > 0 && <span className="text-[10px] text-amber-300 font-black">+{rem}</span>}
        </div>
      );
    }
    return (
      <div className="flex flex-wrap justify-center gap-0.5 max-w-[76px]">
        {Array.from({ length: displayCount }).map((_, i) => (
          <span key={i} className="text-[11px] leading-none">🥭</span>
        ))}
      </div>
    );
  }

  // Default: Concrete Singapore Math Unifix Block Stack (groups of 5/10 or individual squares)
  if (count > 12) {
    const tens = Math.floor(count / 10);
    const ones = count % 10;
    return (
      <div className="flex items-end justify-center gap-1 min-h-[38px]">
        {Array.from({ length: Math.min(tens, 5) }).map((_, t) => (
          <div key={t} className="w-2.5 h-8 rounded-sm bg-cyan-400 border border-cyan-200 shadow-sm" title="10 blocks" />
        ))}
        {ones > 0 && (
          <div className="flex flex-col-reverse gap-0.5">
            {Array.from({ length: Math.min(ones, 5) }).map((_, o) => (
              <div key={o} className="w-2.5 h-1.5 rounded-sm bg-amber-400 border border-amber-200" />
            ))}
            {ones > 5 && <span className="text-[9px] text-amber-300 font-black leading-none">+{ones - 5}</span>}
          </div>
        )}
      </div>
    );
  }

  const colorClass = BLOCK_COLORS[colorIdx % BLOCK_COLORS.length];
  return (
    <div className="flex flex-col-reverse items-center gap-0.5 min-h-[44px] justify-start">
      {Array.from({ length: displayCount }).map((_, i) => (
        <div key={i} className={`w-5 h-2 rounded-sm border ${colorClass} shadow-sm`} />
      ))}
    </div>
  );
}
