import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';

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
    const t = setTimeout(() => setTyped((c) => Math.min(fullText.length, c + 3)), 22);
    return () => clearTimeout(t);
  }, [opened, typed, fullText]);

  const handleOpen = () => {
    setOpened(true);
    luxuryAudio.playChime(1.12);
  };

  return (
    <section id="letter" className="py-20 px-5 sm:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#754E56] mb-2">
          Sealed With Love
        </p>
        <h2 className="font-display-rose italic text-4xl sm:text-5xl text-[#6E1423] mb-10">
          A Letter Just for You
        </h2>

        {!opened ? (
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ y: -5, scale: 1.01 }}
            className="group relative w-full max-w-md mx-auto block rosewood-paper rosewood-frame px-8 py-14 cursor-pointer focus:outline-none overflow-hidden"
          >
            <svg
              viewBox="0 0 400 180"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
              preserveAspectRatio="none"
            >
              <path d="M0,0 L200,108 L400,0" fill="rgba(228,183,185,0.22)" stroke="#C59B5F" strokeWidth="1" />
            </svg>

            <div className="relative z-10 flex flex-col items-center gap-4">
              {/* Glossy Rosewood Wax Seal */}
              <div className="w-18 h-18 rounded-full bg-gradient-to-br from-[#A62135] via-[#6E1423] to-[#420913] border border-[#E4B7B9]/50 shadow-[0_10px_24px_rgba(77,12,23,0.4)] flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl text-[#FAF5EC]">♥</span>
              </div>

              <p className="font-hand text-3xl text-[#6E1423] font-semibold">
                For {config.recipientName}
              </p>
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#754E56]">
                Tap the wax seal to open
              </span>
            </div>
          </motion.button>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rosewood-paper rosewood-frame p-8 sm:p-12 text-left space-y-5"
          >
            <p className="font-hand text-4xl text-[#6E1423] font-semibold">
              {config.letter.salutation} {config.recipientName},
            </p>

            <p className="font-serif-rose text-xl sm:text-[1.35rem] leading-[1.85] text-[#3B1820] whitespace-pre-line min-h-[190px]">
              {fullText.slice(0, typed)}
              {typed < fullText.length && (
                <span className="inline-block w-[2px] h-5 bg-[#6E1423] ml-0.5 align-middle animate-pulse" />
              )}
            </p>

            {typed < fullText.length ? (
              <button
                type="button"
                onClick={() => setTyped(fullText.length)}
                className="text-[10px] uppercase tracking-[0.22em] text-[#754E56] hover:text-[#6E1423] cursor-pointer"
              >
                Show full letter →
              </button>
            ) : (
              <div className="pt-6 border-t border-[#C59B5F]/35 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#754E56]">
                    {config.letter.closing}
                  </p>
                  <p className="font-hand text-3xl text-[#6E1423] mt-1">
                    {config.senderName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="text-xs text-[#754E56] underline hover:text-[#6E1423] cursor-pointer"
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
