import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';

export default function HiddenLetter({
  config,
  onUnlockNext,
  isNextUnlocked,
}) {
  const [opened, setOpened] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const fullBody = config.letter.body;
  const initial = config.recipientName.charAt(0).toUpperCase();

  useEffect(() => {
    if (!opened) {
      setCharCount(0);
      return;
    }
    if (charCount >= fullBody.length) return;
    const timer = setTimeout(() => {
      setCharCount((c) => Math.min(fullBody.length, c + 2));
    }, 24);
    return () => clearTimeout(timer);
  }, [opened, charCount, fullBody]);

  const handleBreakSeal = () => {
    setOpened(true);
    luxuryAudio.playChime(1.1);
    luxuryAudio.startCinematicMusic();
  };

  const doneTyping = charCount >= fullBody.length;

  return (
    <section id="letter" className="py-24 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-12 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#7A9182]">
            Chapter VIII • Personal Correspondence
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#183D2B] font-light">
            The Hidden Birthday Letter
          </h2>
        </div>

        {!opened ? (
          <motion.button
            type="button"
            onClick={handleBreakSeal}
            whileHover={{ y: -5 }}
            className="group relative w-full max-w-md mx-auto block paper-ivory double-gold-frame px-8 py-14 cursor-pointer focus:outline-none"
          >
            {/* Subtle Envelope Flap Lines */}
            <svg
              viewBox="0 0 400 180"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
              preserveAspectRatio="none"
            >
              <path d="M0,0 L200,104 L400,0" fill="none" stroke="#C4A265" strokeWidth="1" />
            </svg>

            <div className="relative z-10 flex flex-col items-center gap-4">
              {/* Forest-Green Wax Seal with Golden Initial */}
              <div className="w-18 h-18 rounded-full bg-gradient-to-br from-[#275C42] via-[#183D2B] to-[#0D2318] border border-[#E2C994]/60 shadow-[0_10px_24px_rgba(16,43,30,0.35)] flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="font-display-serif text-2xl text-[#E2C994]">
                  {initial}
                </span>
              </div>

              <p className="font-serif-editorial italic text-3xl text-[#183D2B]">
                For {config.recipientName}
              </p>
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A9182]">
                Tap to break the forest-green wax seal
              </span>
            </div>
          </motion.button>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="paper-ivory double-gold-frame p-8 sm:p-14 text-left space-y-6"
          >
            <p className="font-hand text-4xl sm:text-5xl text-[#183D2B]">
              {config.letter.salutation} {config.recipientName},
            </p>

            <p className="font-serif-editorial text-xl sm:text-2xl leading-[1.85] text-[#1D2822] whitespace-pre-line min-h-[220px]">
              {fullBody.slice(0, charCount)}
              {!doneTyping && (
                <span className="inline-block w-[2px] h-5 bg-[#C4A265] ml-0.5 align-middle animate-pulse" />
              )}
            </p>

            {!doneTyping ? (
              <button
                type="button"
                onClick={() => setCharCount(fullBody.length)}
                className="text-[10px] uppercase tracking-[0.24em] text-[#7A9182] hover:text-[#183D2B] cursor-pointer"
              >
                Reveal Full Letter →
              </button>
            ) : (
              <div className="pt-6 border-t border-[#C4A265]/35 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#7A9182]">
                    {config.letter.closing}
                  </p>
                  <p className="font-hand text-3xl sm:text-4xl text-[#183D2B] mt-1">
                    {config.senderName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onUnlockNext}
                  className="px-7 py-3 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-[10px] uppercase tracking-[0.24em] cursor-pointer"
                >
                  {isNextUnlocked ? 'Continue ↓' : 'Finish the Keepsake →'}
                </button>
              </div>
            )}
          </motion.article>
        )}
      </div>
    </section>
  );
}
