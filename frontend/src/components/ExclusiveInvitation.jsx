import { useState } from 'react';
import { motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';

export default function ExclusiveInvitation({
  config,
  onCutComplete,
  onEasterEgg,
}) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'hover' | 'snipped' | 'opening'
  const [crestClicks, setCrestClicks] = useState(0);

  const initial = config.recipientName.charAt(0).toUpperCase();
  const isSnipped = phase === 'snipped' || phase === 'opening';
  const isOpening = phase === 'opening';
  const bladesOpen = phase === 'hover';

  const handleCut = () => {
    if (isSnipped) return;
    luxuryAudio.ensure();
    setPhase('snipped');
    luxuryAudio.playScissorSnip();

    setTimeout(() => {
      setPhase('opening');
      luxuryAudio.startCinematicMusic();
    }, 280);

    setTimeout(() => {
      if (onCutComplete) onCutComplete();
    }, 1200);
  };

  const handleCrestClick = () => {
    const next = crestClicks + 1;
    setCrestClicks(next);
    if (next === 3 && onEasterEgg) {
      luxuryAudio.playChime(1.25);
      onEasterEgg('Hidden Seal Found: You have an eye for the finest details.');
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 1.03 : 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 bg-[#F8F4E8] flex items-center justify-center p-5 sm:p-8 overflow-hidden select-none"
    >
      <div className="relative w-full max-w-2xl paper-ivory double-gold-frame px-7 sm:px-14 py-12 sm:py-16 text-center overflow-hidden">
        {/* Top Botanical Sprig Illustration */}
        <svg className="w-44 h-10 mx-auto mb-4" viewBox="0 0 180 44" fill="none" aria-hidden="true">
          <path d="M10 22 Q90 18 170 22" stroke="#183D2B" strokeWidth="0.9" opacity="0.55" />
          <path d="M42 21 C36 10, 48 6, 56 19" stroke="#183D2B" strokeWidth="0.9" fill="#7A9182" fillOpacity="0.2" />
          <path d="M68 20 C64 9, 76 6, 82 19" stroke="#C4A265" strokeWidth="0.9" fill="#C4A265" fillOpacity="0.2" />
          <path d="M138 21 C144 10, 132 6, 124 19" stroke="#183D2B" strokeWidth="0.9" fill="#7A9182" fillOpacity="0.2" />
          <path d="M112 20 C116 9, 104 6, 98 19" stroke="#C4A265" strokeWidth="0.9" fill="#C4A265" fillOpacity="0.2" />
          <circle cx="90" cy="20" r="3" fill="#C4A265" />
        </svg>

        {/* Embossed Golden Monogram (Hidden Easter Egg on 3 taps) */}
        <button
          type="button"
          onClick={handleCrestClick}
          title="Embossed Monogram"
          className="mx-auto mb-5 w-20 h-20 rounded-full border border-[#C4A265] bg-gradient-to-br from-[#FBF8F0] to-[#ECE2CB] shadow-[inset_0_1px_4px_rgba(255,255,255,0.9),0_8px_20px_rgba(196,162,101,0.22)] flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
        >
          <span className="font-display-serif text-3xl embossed-gold">{initial}</span>
        </button>

        <p className="text-[11px] uppercase tracking-[0.32em] text-[#7A9182] mb-3">
          {config.editionNumber}
        </p>

        <h1 className="font-serif-editorial italic text-3xl sm:text-5xl text-[#183D2B] leading-tight max-w-lg mx-auto">
          “{config.invitation.message}”
        </h1>

        <p className="mt-3 mb-8 text-xs sm:text-sm text-[#5A655D]">
          Prepared exclusively for{' '}
          <span className="font-serif-editorial italic text-lg text-[#183D2B]">
            {config.recipientName}
          </span>
        </p>

        {/* Forest-Green Satin Ribbon & Interactive Golden Scissors */}
        <div className="relative -mx-7 sm:-mx-14 h-32 flex items-center justify-center my-2">
          {/* Left Satin Ribbon Half */}
          <motion.div
            animate={
              isOpening
                ? { x: '-115%', y: 78, rotate: -18, opacity: 0 }
                : isSnipped
                ? { x: -14, y: 6, rotate: -4 }
                : { x: 0, y: 0, rotate: 0 }
            }
            transition={{ duration: 0.95, ease: [0.32, 0.02, 0.25, 1] }}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-12 forest-satin-ribbon origin-left"
          />

          {/* Right Satin Ribbon Half */}
          <motion.div
            animate={
              isOpening
                ? { x: '115%', y: 78, rotate: 18, opacity: 0 }
                : isSnipped
                ? { x: 14, y: 6, rotate: 4 }
                : { x: 0, y: 0, rotate: 0 }
            }
            transition={{ duration: 0.95, ease: [0.32, 0.02, 0.25, 1] }}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-12 forest-satin-ribbon origin-right"
          />

          {/* Interactive Golden Tailor Scissors */}
          <button
            type="button"
            onClick={handleCut}
            onMouseEnter={() => !isSnipped && setPhase('hover')}
            onMouseLeave={() => !isSnipped && setPhase('idle')}
            aria-label="Cut the forest-green satin ribbon"
            className={`relative z-20 w-32 h-32 flex items-center justify-center focus:outline-none transition-all duration-300 ${
              isOpening ? 'opacity-0 scale-75 pointer-events-none' : 'cursor-pointer hover:scale-105'
            }`}
          >
            <svg viewBox="0 0 180 180" className="w-28 h-28 drop-shadow-[0_12px_20px_rgba(24,61,43,0.3)] overflow-visible">
              <defs>
                <linearGradient id="invGoldScissors" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F7E5BC" />
                  <stop offset="50%" stopColor="#C4A265" />
                  <stop offset="100%" stopColor="#8A6B32" />
                </linearGradient>
              </defs>
              <g
                className="transition-transform duration-300 ease-out"
                style={{
                  transformOrigin: '92px 90px',
                  transform: isSnipped ? 'rotate(11deg)' : bladesOpen ? 'rotate(-22deg)' : 'rotate(-12deg)',
                }}
              >
                <path d="M88 86 L166 72 C170 72 172 75 168 79 L94 96 Z" fill="url(#invGoldScissors)" stroke="#6D5324" strokeWidth="0.8" />
                <path d="M90 92 L58 106 C50 110 42 108 38 114" fill="none" stroke="url(#invGoldScissors)" strokeWidth="6.5" strokeLinecap="round" />
                <ellipse cx="30" cy="120" rx="16" ry="11" transform="rotate(-18 30 120)" fill="none" stroke="url(#invGoldScissors)" strokeWidth="6" />
              </g>
              <g
                className="transition-transform duration-300 ease-out"
                style={{
                  transformOrigin: '92px 90px',
                  transform: isSnipped ? 'rotate(-11deg)' : bladesOpen ? 'rotate(22deg)' : 'rotate(12deg)',
                }}
              >
                <path d="M88 94 L166 108 C170 108 172 105 168 101 L94 84 Z" fill="url(#invGoldScissors)" stroke="#6D5324" strokeWidth="0.8" />
                <path d="M90 88 L58 74 C50 70 42 72 38 66" fill="none" stroke="url(#invGoldScissors)" strokeWidth="6.5" strokeLinecap="round" />
                <ellipse cx="30" cy="60" rx="16" ry="11" transform="rotate(18 30 60)" fill="none" stroke="url(#invGoldScissors)" strokeWidth="6" />
              </g>
              <circle cx="92" cy="90" r="4.8" fill="#F7E5BC" stroke="#6D5324" strokeWidth="1" />
            </svg>
          </button>
        </div>

        <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-[#7A9182]">
          Tap the golden scissors to cut the satin ribbon
        </p>
      </div>
    </motion.section>
  );
}
