import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { luxuryAudio, triggerHaptic } from '../utils/audioHaptics';

export default function RosewoodLockScreen({ config, onUnlock }) {
  const [digits, setDigits] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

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
            particleCount: 75,
            spread: 80,
            origin: { y: 0.55 },
            colors: ['#6E1423', '#C59B5F', '#E4B7B9', '#FAF5EC'],
          });
          setTimeout(() => {
            if (onUnlock) onUnlock();
          }, 750);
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

  // Support physical keyboard typing
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') handleDigit(e.key);
      if (e.key === 'Backspace') handleDelete();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigit, handleDelete]);

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Clear', '0', '⌫'];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: unlocking ? 0 : 1, scale: unlocking ? 1.04 : 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 bg-[#FAF5EC] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-md rosewood-paper rosewood-frame px-7 sm:px-10 py-10 text-center">
        {/* Delicate Botanical Rose Crest */}
        <svg className="w-24 h-12 mx-auto mb-3" viewBox="0 0 120 50" fill="none" aria-hidden="true">
          <path d="M12 26 Q60 20 108 26" stroke="#6E1423" strokeWidth="0.9" opacity="0.55" />
          <path d="M36 25 C32 14, 42 10, 48 23" stroke="#6E1423" strokeWidth="0.9" fill="#E4B7B9" fillOpacity="0.35" />
          <path d="M84 25 C88 14, 78 10, 72 23" stroke="#6E1423" strokeWidth="0.9" fill="#E4B7B9" fillOpacity="0.35" />
          <circle cx="60" cy="23" r="6" fill="#6E1423" fillOpacity="0.14" stroke="#6E1423" strokeWidth="1" />
          <text x="60" y="26.5" textAnchor="middle" fill="#6E1423" fontSize="9">♥</text>
        </svg>

        <p className="text-[10px] uppercase tracking-[0.32em] text-[#754E56] mb-2">
          Private Birthday Keepsake
        </p>

        <h1 className="font-display-rose italic text-3xl sm:text-4xl text-[#6E1423]">
          For {config.recipientName}
        </h1>

        <p className="font-hand text-xl text-[#754E56] mt-1 mb-6">
          Enter the secret 4-digit code to open your gift
        </p>

        {/* 4-Digit Heart/Dot Indicators */}
        <div
          className={`flex items-center justify-center gap-4 mb-7 ${
            errorShake ? 'animate-shake' : ''
          }`}
        >
          {[0, 1, 2, 3].map((i) => {
            const filled = i < digits.length;
            return (
              <div
                key={i}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  filled
                    ? 'bg-[#6E1423] border-[#6E1423] text-[#FAF5EC] scale-105 shadow-md'
                    : 'bg-[#FAF5EC] border-[#C59B5F]/65 text-[#C59B5F]'
                }`}
              >
                <span className="text-base">{filled ? '♥' : '•'}</span>
              </div>
            );
          })}
        </div>

        {/* Tactile Vintage Keypad */}
        <div className="grid grid-cols-3 gap-3 max-w-[260px] mx-auto mb-6">
          {keys.map((key) => {
            const isAction = key === 'Clear' || key === '⌫';
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  if (key === 'Clear') setDigits('');
                  else if (key === '⌫') handleDelete();
                  else handleDigit(key);
                }}
                className={`h-13 rounded-full border transition-all active:scale-95 cursor-pointer flex items-center justify-center ${
                  isAction
                    ? 'border-[#C59B5F]/40 text-[#754E56] text-xs uppercase tracking-wider hover:bg-[#F3E8D8]'
                    : 'border-[#6E1423]/20 bg-[#FAF5EC] hover:bg-[#6E1423] hover:text-[#FAF5EC] text-[#6E1423] font-serif-rose text-2xl font-medium shadow-sm'
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#754E56] bg-[#F3E8D8]/80 border border-[#C59B5F]/35 py-2 px-4 inline-block rounded-full">
          {config.passcodeHint}
        </p>
      </div>
    </motion.section>
  );
}
