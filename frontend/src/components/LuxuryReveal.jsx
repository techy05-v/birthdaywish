import { useRef } from 'react';
import { motion } from 'framer-motion';

export default function LuxuryReveal({
  config,
  portraitUrl,
  onPortraitChange,
  onUnlockNext,
  isNextUnlocked,
}) {
  const inputRef = useRef(null);
  const initial = config.recipientName.charAt(0).toUpperCase();

  return (
    <section
      id="reveal"
      className="relative min-h-[calc(100vh-68px)] flex items-center py-16 sm:py-24 px-6"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Editorial Typography Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left space-y-6"
        >
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#7A9182]">
            {config.editionNumber} • Birthday Reveal
          </p>

          <h1 className="font-serif-editorial text-5xl sm:text-7xl xl:text-[5.2rem] font-light text-[#183D2B] leading-[1.03]">
            Happy Birthday,
            <span className="block italic text-[#183D2B] underline decoration-[#C4A265]/60 decoration-1 underline-offset-8 mt-1">
              {config.recipientName}
            </span>
          </h1>

          <div className="w-20 h-[1px] bg-[#C4A265] mx-auto lg:mx-0" />

          <p className="font-display-serif italic text-2xl sm:text-3xl text-[#1D2822]">
            “{config.reveal.tagline}”
          </p>

          <p className="text-sm sm:text-base text-[#5A655D] font-light max-w-lg mx-auto lg:mx-0 leading-relaxed">
            {config.reveal.dedication}
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              type="button"
              onClick={onUnlockNext}
              className="px-9 py-4 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-xs uppercase tracking-[0.26em] transition-all hover:-translate-y-0.5 cursor-pointer shadow-[0_14px_34px_rgba(24,61,43,0.2)]"
            >
              {isNextUnlocked ? 'Explore Your Surprises ↓' : 'Your surprises await ✦'}
            </button>
          </div>
        </motion.div>

        {/* Full-Height Portrait Surrounded by Subtle Botanical Illustrations */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.15 }}
          className="lg:col-span-5 relative max-w-md mx-auto w-full"
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onPortraitChange(URL.createObjectURL(file));
            }}
            className="hidden"
          />

          <div className="relative p-4 paper-ivory border border-[#C4A265]/65 shadow-[0_28px_70px_rgba(24,61,43,0.12)]">
            <div className="aspect-[4/5] w-full bg-[#EFE8D6] border border-[#C4A265]/30 overflow-hidden flex items-center justify-center relative">
              {portraitUrl ? (
                <img
                  src={portraitUrl}
                  alt={`${config.recipientName} portrait`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-8 flex flex-col items-center gap-4">
                  <span className="w-16 h-16 rounded-full border border-[#C4A265] flex items-center justify-center font-display-serif text-3xl text-[#183D2B]">
                    {initial}
                  </span>
                  <p className="font-serif-editorial italic text-2xl text-[#183D2B]">
                    Portrait of {config.recipientName}
                  </p>
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="px-5 py-2 border border-[#C4A265] text-[#183D2B] text-[11px] uppercase tracking-[0.2em] hover:bg-[#C4A265]/15 transition-colors cursor-pointer"
                  >
                    + Place Portrait
                  </button>
                </div>
              )}
            </div>

            {/* Subtle Botanical Corner Illustration */}
            <svg
              className="pointer-events-none absolute -bottom-6 -right-6 w-28 h-28"
              viewBox="0 0 110 110"
              fill="none"
              aria-hidden="true"
            >
              <path d="M12 98 C30 70, 56 44, 96 14" stroke="#183D2B" strokeWidth="1" opacity="0.65" />
              <path d="M36 72 C24 62, 26 48, 42 54" stroke="#183D2B" strokeWidth="0.9" fill="#7A9182" fillOpacity="0.22" />
              <path d="M58 50 C48 38, 52 24, 66 32" stroke="#C4A265" strokeWidth="0.9" fill="#C4A265" fillOpacity="0.24" />
              <path d="M62 56 C76 58, 84 48, 74 38" stroke="#183D2B" strokeWidth="0.9" fill="#7A9182" fillOpacity="0.2" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
