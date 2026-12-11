import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { luxuryAudio } from '../utils/audioHaptics';

export default function UnexpectedFinale({
  config,
  allPhotos,
  onRelive,
}) {
  // 'ended' -> 'wait' -> 'montage'
  const [stage, setStage] = useState('ended');
  const [slideIdx, setSlideIdx] = useState(0);

  const slides =
    allPhotos.length > 0
      ? allPhotos.map((src, i) => ({
          id: `m-${i}`,
          src,
          caption: config.instagram.posts[i % config.instagram.posts.length]?.title || 'Cherished Memory',
        }))
      : config.instagram.posts.slice(0, 4).map((p) => ({
          id: p.id,
          src: null,
          caption: p.title,
          note: p.caption,
        }));

  // Auto-advance the unexpected twist from "ended" -> "Wait... there's one more thing." -> Full Montage
  const triggerTwist = () => {
    setStage('wait');
    luxuryAudio.playChime(1.12);
    setTimeout(() => {
      setStage('montage');
      luxuryAudio.startCinematicMusic();
      confetti({
        particleCount: 75,
        spread: 95,
        origin: { y: 0.6 },
        colors: ['#C4A265', '#E2C994', '#183D2B', '#7A9182'],
      });
    }, 2400);
  };

  useEffect(() => {
    if (stage !== 'montage' || slides.length <= 1) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 3600);
    return () => clearInterval(id);
  }, [stage, slides.length]);

  const active = slides[slideIdx % slides.length];

  return (
    <section
      id="finale"
      className="py-28 px-5 sm:px-8 bg-[#EFE8D6]/85 border-t border-[#C4A265]/35 text-center"
    >
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {stage === 'ended' && (
            <motion.div
              key="ended"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 space-y-6"
            >
              <p className="text-[11px] uppercase tracking-[0.34em] text-[#7A9182]">
                End of Private Edition
              </p>
              <h2 className="font-serif-editorial italic text-5xl text-[#183D2B]">
                Fin.
              </h2>
              <p className="text-sm text-[#5A655D] max-w-md mx-auto font-light">
                Thank you for exploring every chapter of your birthday keepsake, {config.recipientName}.
              </p>
              <button
                type="button"
                onClick={triggerTwist}
                className="px-8 py-3.5 border border-[#183D2B] text-[#183D2B] hover:bg-[#183D2B] hover:text-[#F8F4E8] text-xs uppercase tracking-[0.26em] transition-colors cursor-pointer"
              >
                Close the Keepsake
              </button>
            </motion.div>
          )}

          {stage === 'wait' && (
            <motion.div
              key="wait"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="py-24 space-y-4"
            >
              <span className="text-2xl text-[#C4A265]">✦</span>
              <h2 className="font-serif-editorial italic text-4xl sm:text-6xl text-[#183D2B]">
                “{config.finale.pauseText}”
              </h2>
            </motion.div>
          )}

          {stage === 'montage' && (
            <motion.div
              key="montage"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="space-y-10"
            >
              <p className="text-[11px] uppercase tracking-[0.36em] text-[#C4A265]">
                Chapter IX • The Final Surprise
              </p>

              {/* Full-Width Cinematic Montage Frame */}
              <div className="max-w-2xl mx-auto p-3.5 paper-ivory border border-[#C4A265] shadow-[0_28px_70px_rgba(24,61,43,0.16)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#183D2B]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.1 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      {active.src ? (
                        <>
                          <img
                            src={active.src}
                            alt={active.caption}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#102B1E]/85 to-transparent text-left">
                            <p className="font-serif-editorial italic text-2xl text-[#F8F4E8]">
                              {active.caption}
                            </p>
                          </div>
                        </>
                      ) : (
                        <div className="p-10 text-center text-[#F8F4E8] space-y-3">
                          <span className="text-xl text-[#E2C994]">✦</span>
                          <h3 className="font-serif-editorial italic text-3xl sm:text-4xl text-[#E2C994]">
                            {active.caption}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#EFE8D6]/85 max-w-md mx-auto font-light">
                            {active.note}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="space-y-5 max-w-3xl mx-auto">
                <h2 className="font-serif-editorial italic text-3xl sm:text-5xl text-[#183D2B] leading-snug">
                  “{config.finale.closingQuote}”
                </h2>
                <div className="w-20 h-[1px] bg-[#C4A265] mx-auto" />
                <p className="text-xs uppercase tracking-[0.3em] text-[#7A9182]">
                  Happy Birthday, {config.recipientName} • Forever by {config.senderName}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onRelive}
                  className="px-9 py-4 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-xs uppercase tracking-[0.26em] cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  ↺ Relive the Experience
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
