import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';
import floralGarlandImg from '../assets/floral-garland.webp';

export default function RosewoodLetter({ config }) {
  const [opened, setOpened] = useState(false);
  const [typed, setTyped] = useState(0);

  const fullText = config.letter.body;

  useEffect(() => {
    if (!opened) {
      setTyped(0);
      return;
    }
    if (typed >= fullText.length) return;
    const t = setTimeout(
      () => setTyped((c) => Math.min(fullText.length, c + 3)),
      20
    );
    return () => clearTimeout(t);
  }, [opened, typed, fullText]);

  const handleOpen = () => {
    setOpened(true);
    luxuryAudio.playChime(1.12);
  };

  return (
    <section
      id="letter"
      className="py-24 px-5 sm:px-8 bg-[#FAF0EC] text-center"
    >
      <div className="max-w-xl mx-auto">
        <p className="font-hand text-2xl sm:text-3xl text-[#A81D38] mb-1">
          words from my heart
        </p>
        <h2 className="font-display-rose italic text-4xl sm:text-5xl text-[#3B171D] font-normal">
          A Letter For You
        </h2>
        <div className="flex items-center justify-center gap-3 mt-4 mb-12">
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
          <span className="w-2 h-2 rotate-45 bg-[#D48394]" />
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
        </div>

        {!opened ? (
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ y: -5, scale: 1.01 }}
            className="group relative w-full max-w-md mx-auto block bg-[#FFFCFA] rounded-xl border border-[#EFE0E3] shadow-[0_20px_48px_rgba(92,28,42,0.12)] px-8 py-14 cursor-pointer focus:outline-none overflow-hidden"
          >
            <svg
              viewBox="0 0 400 180"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 L200,108 L400,0"
                fill="rgba(242,213,220,0.28)"
                stroke="#E2BCC4"
                strokeWidth="1.2"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C21E3A] via-[#9E132B] to-[#630A1A] border border-[#F5C6CE]/50 shadow-[0_10px_24px_rgba(110,20,35,0.35)] flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl text-[#FFF8F9]">♥</span>
              </div>
              <p className="font-hand text-3xl text-[#8C0F24] font-semibold">
                To my dearest {config.recipientName}
              </p>
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#8E5B66]">
                Tap the wax seal to read
              </span>
            </div>
          </motion.button>
        ) : (
          /* LINED NOTEBOOK LETTER SHEET WITH PINK TAPE & FLORAL CORNER */
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(226, 198, 204, 0.45) 35px, rgba(226, 198, 204, 0.45) 36px)',
              backgroundPosition: '0 24px',
            }}
            className="relative bg-[#FFFCFA] rounded-xl border border-[#EFE1E4] shadow-[0_24px_60px_rgba(92,28,42,0.12)] px-7 sm:px-11 pt-12 pb-10 text-left overflow-visible"
          >
            {/* Top-Left Translucent Pink Washi Tape */}
            <span className="pointer-events-none absolute -top-3.5 left-8 sm:left-12 w-24 sm:w-28 h-7 bg-[#EEAEB9]/75 backdrop-blur-[1px] rotate-[-2.5deg] rounded-[2px] shadow-xs" />

            {/* Top-Right Watercolor Floral Garland */}
            <img
              src={floralGarlandImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -right-5 w-28 sm:w-36 opacity-90 rotate-180"
            />

            {/* Handwritten Crimson Salutation */}
            <p className="font-hand text-3xl sm:text-4xl text-[#9E1832] font-semibold leading-[36px] mb-5 pr-16">
              To my dearest {config.recipientName},
            </p>

            {/* Handwritten Letter Body Aligned to Notebook Lines */}
            <p className="font-hand text-2xl sm:text-[1.7rem] leading-[36px] text-[#3F1B22] whitespace-pre-line min-h-[220px]">
              {fullText.slice(0, typed)}
              {typed < fullText.length && (
                <span className="inline-block w-[2px] h-5 bg-[#9E1832] ml-0.5 align-middle animate-pulse" />
              )}
            </p>

            {typed < fullText.length ? (
              <button
                type="button"
                onClick={() => setTyped(fullText.length)}
                className="mt-4 text-xs uppercase tracking-[0.2em] text-[#9E1832]/75 hover:text-[#9E1832] cursor-pointer"
              >
                Show full letter →
              </button>
            ) : (
              <div className="mt-6 pt-3 flex items-end justify-between gap-4">
                <div>
                  <p className="font-hand text-xl text-[#8A505C]">
                    {config.letter.closing}
                  </p>
                  <p className="font-hand text-3xl text-[#9E1832] font-semibold leading-tight">
                    {config.senderName} ❤️
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="text-xs text-[#8A505C] underline hover:text-[#9E1832] cursor-pointer"
                >
                  Seal envelope
                </button>
              </div>
            )}
          </motion.article>
        )}
      </div>
    </section>
  );
}
