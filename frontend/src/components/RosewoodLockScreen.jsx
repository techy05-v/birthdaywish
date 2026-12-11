import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { luxuryAudio, triggerHaptic } from '../utils/audioHaptics';
import pinkBowImg from '../assets/pink-bow.webp';

export default function RosewoodLockScreen({
  config,
  coverPhoto,
  onAddPhotos,
  onUnlock,
}) {
  const [digits, setDigits] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const photoInputRef = useRef(null);

  const handleDigit = useCallback(
    (num) => {
      if (unlocking || digits.length >= 4) return;
      luxuryAudio.ensure();
      triggerHaptic(10);
      const next = digits + num;
      setDigits(next);

      if (next.length === 4) {
        if (next === config.passcode) {
          setUnlocking(true);
          luxuryAudio.playChime(1.2);
          luxuryAudio.startCinematicMusic();
          confetti({
            particleCount: 85,
            spread: 85,
            origin: { y: 0.55 },
            colors: ['#FFFFFF', '#FF9EC4', '#FFD6E0', '#E6B963'],
          });
          setTimeout(() => {
            if (onUnlock) onUnlock();
          }, 720);
        } else {
          triggerHaptic([30, 40, 30]);
          setErrorShake(true);
          setTimeout(() => {
            setErrorShake(false);
            setDigits('');
          }, 420);
        }
      }
    },
    [digits, unlocking, config.passcode, onUnlock]
  );

  const handleDelete = useCallback(() => {
    if (unlocking) return;
    setDigits((d) => d.slice(0, -1));
  }, [unlocking]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') handleDigit(e.key);
      if (e.key === 'Backspace') handleDelete();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigit, handleDelete]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: unlocking ? 0 : 1, scale: unlocking ? 1.04 : 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 bg-gradient-to-br from-[#A61B34] via-[#99162D] to-[#7D1024] text-white flex flex-col items-center justify-between px-6 py-8 sm:py-10 overflow-y-auto select-none"
    >
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (onAddPhotos && e.target.files?.length) {
            onAddPhotos(e.target.files);
            e.target.value = '';
          }
        }}
        className="hidden"
      />

      {/* Spacer for vertical centering */}
      <div className="hidden sm:block h-4" />

      {/* TWO-COLUMN SPLIT: POLAROID (LEFT) + GLASS KEYPAD (RIGHT) */}
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10 items-center justify-items-center my-auto">
        {/* LEFT: TILTED WHITE POLAROID WITH PINK BOW & TEDDY BEAR */}
        <motion.div
          initial={{ opacity: 0, x: -24, rotate: -4 }}
          animate={{ opacity: 1, x: 0, rotate: -3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[270px] sm:w-[330px] bg-white p-3.5 pb-12 shadow-[0_28px_60px_rgba(40,4,12,0.45)]"
        >
          {/* Uploaded Pink Ribbon Bow Sticker on Top-Right Corner */}
          <img
            src={pinkBowImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-9 -right-8 w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_6px_12px_rgba(40,4,12,0.35)] z-20"
          />

          {/* Polaroid Photo Area */}
          <div
            onClick={() => photoInputRef.current?.click()}
            title="Click to place Appu's photo"
            className="aspect-[4/4.6] w-full bg-[#F8DFE4] overflow-hidden cursor-pointer flex items-center justify-center group"
          >
            {coverPhoto ? (
              <img
                src={coverPhoto}
                alt={config.recipientName}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            ) : (
              <div className="p-6 text-center space-y-2">
                <span className="text-4xl block">🌹</span>
                <p className="font-display-rose italic text-2xl text-[#8C0F24]">
                  {config.recipientName}&apos;s Photo
                </p>
                <p className="text-xs text-[#7E3A47] underline">
                  Tap here to place her photo
                </p>
              </div>
            )}
          </div>

          {/* Handwritten Caption on Polaroid Bottom */}
          <p className="absolute bottom-2.5 inset-x-0 text-center font-hand text-3xl text-[#2B0C14] font-semibold">
            {config.recipientName} <span className="text-[#D92B44]">❤️</span>
          </p>

          {/* Cute Teddy Bear Holding a Red Heart on Bottom-Left Corner */}
          <svg
            viewBox="0 0 110 120"
            className="pointer-events-none absolute -bottom-7 -left-7 w-20 h-22 sm:w-24 sm:h-26 drop-shadow-[0_10px_16px_rgba(40,4,12,0.4)] z-20"
          >
            {/* Ears */}
            <circle cx="30" cy="24" r="12" fill="#9A5B32" />
            <circle cx="30" cy="24" r="6.5" fill="#C98A5B" />
            <circle cx="76" cy="24" r="12" fill="#9A5B32" />
            <circle cx="76" cy="24" r="6.5" fill="#C98A5B" />
            {/* Body */}
            <ellipse cx="53" cy="84" rx="26" ry="27" fill="#9A5B32" />
            {/* Feet */}
            <ellipse cx="35" cy="105" rx="11" ry="8" fill="#7D4522" />
            <ellipse cx="71" cy="105" rx="11" ry="8" fill="#7D4522" />
            {/* Head */}
            <circle cx="53" cy="43" r="24" fill="#A6653A" />
            {/* Snout */}
            <ellipse cx="53" cy="50" rx="10" ry="8" fill="#DFB086" />
            <ellipse cx="53" cy="46.5" rx="4" ry="3" fill="#3B1A0D" />
            {/* Eyes */}
            <circle cx="43" cy="39" r="3" fill="#2A0F07" />
            <circle cx="63" cy="39" r="3" fill="#2A0F07" />
            <circle cx="44" cy="38" r="1" fill="#FFFFFF" />
            <circle cx="64" cy="38" r="1" fill="#FFFFFF" />
            {/* Arms */}
            <ellipse cx="30" cy="76" rx="9" ry="13" transform="rotate(-24 30 76)" fill="#8E522B" />
            <ellipse cx="76" cy="76" rx="9" ry="13" transform="rotate(24 76 76)" fill="#8E522B" />
            {/* Red Heart Held by Teddy */}
            <path
              d="M53 92 C53 92 36 81 36 71 C36 65 41 61 46 61 C49.5 61 52 63 53 66 C54 63 56.5 61 60 61 C65 61 70 65 70 71 C70 81 53 92 53 92 Z"
              fill="#D92038"
              stroke="#8C0F24"
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>

        {/* RIGHT: FROSTED LOCK ICON + HEADING + DOTS + GLASS KEYPAD */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center w-full max-w-xs"
        >
          {/* Translucent Circular Lock Icon */}
          <div className="w-16 h-16 rounded-full bg-white/12 border border-white/25 backdrop-blur-sm flex items-center justify-center mb-5 shadow-inner">
            <svg viewBox="0 0 36 36" className="w-8 h-8">
              <path
                d="M12 16 V12 C12 8.7 14.7 6 18 6 C21.3 6 24 8.7 24 12 V16"
                fill="none"
                stroke="#FFF7F8"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <rect
                x="9"
                y="15"
                width="18"
                height="14"
                rx="3.5"
                fill="#F59E0B"
                stroke="#FFF7F8"
                strokeWidth="1.6"
              />
              <circle cx="18" cy="21" r="1.8" fill="#5C2804" />
              <line x1="18" y1="22.5" x2="18" y2="25.5" stroke="#5C2804" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>

          <p className="font-hand text-2xl text-white/85 tracking-wide">
            something special is waiting
          </p>

          <h1 className="font-display-rose italic text-3xl sm:text-4xl text-white mt-1 mb-5">
            Enter our secret code
          </h1>

          {/* 4 Circular Code Dots */}
          <div
            className={`flex items-center justify-center gap-3.5 mb-3 ${
              errorShake ? 'animate-shake' : ''
            }`}
          >
            {[0, 1, 2, 3].map((i) => {
              const filled = i < digits.length;
              return (
                <span
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    filled
                      ? 'bg-white scale-125 shadow-[0_0_10px_rgba(255,255,255,0.9)]'
                      : 'bg-white/35'
                  }`}
                />
              );
            })}
          </div>

          <p className="text-[10px] uppercase tracking-[0.28em] text-white/65 mb-7">
            HINT · HER BIRTHDAY · {config.passcode.slice(0, 2)} {config.passcode.slice(2)}
          </p>

          {/* Translucent Circular Numeric Keypad */}
          <div className="grid grid-cols-3 gap-4 sm:gap-5">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleDigit(num)}
                className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/12 hover:bg-white/24 active:scale-95 border border-white/25 text-white text-xl font-light flex items-center justify-center transition-all cursor-pointer"
              >
                {num}
              </button>
            ))}

            {/* Empty bottom-left slot just like reference image */}
            <div />

            <button
              type="button"
              onClick={() => handleDigit('0')}
              className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/12 hover:bg-white/24 active:scale-95 border border-white/25 text-white text-xl font-light flex items-center justify-center transition-all cursor-pointer"
            >
              0
            </button>

            <button
              type="button"
              onClick={handleDelete}
              aria-label="Delete last digit"
              className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/12 hover:bg-white/24 active:scale-95 border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 6H9l-6 6 6 6h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m12.5 9.5 5 5m0-5-5 5" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Whisper Footer */}
      <p className="mt-8 font-hand text-xl text-white/80 text-center">
        made with all my love, for {config.recipientName} <span className="text-[#FF8DA1]">❤️</span>
      </p>
    </motion.section>
  );
}
