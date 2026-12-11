import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { luxuryAudio } from '../utils/audioHaptics';

export default function MysteryGiftCollection({
  config,
  allPhotos,
  onUnlockNext,
  isNextUnlocked,
}) {
  const [openedIds, setOpenedIds] = useState([]);
  const [untyingId, setUntyingId] = useState(null);
  const [activeGift, setActiveGift] = useState(null);

  const handleOpenGift = (gift) => {
    if (openedIds.includes(gift.id)) {
      setActiveGift(gift);
      return;
    }
    if (untyingId) return;

    setUntyingId(gift.id);
    luxuryAudio.playChime(1.08);

    setTimeout(() => {
      setUntyingId(null);
      setOpenedIds((prev) => [...prev, gift.id]);
      setActiveGift(gift);
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.62 },
        colors: ['#C4A265', '#E2C994', '#183D2B', '#7A9182'],
      });
    }, 650);
  };

  return (
    <section
      id="gifts"
      className="py-24 px-5 sm:px-8 bg-[#EFE8D6]/75 border-y border-[#C4A265]/30"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#7A9182]">
            Chapter V • Five Sealed Surprises
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#183D2B] font-light">
            The Mystery Gift Collection
          </h2>
          <p className="text-xs sm:text-sm text-[#5A655D] font-light max-w-md mx-auto">
            Each velvet-wrapped coffret holds an unseen surprise. Untie each ribbon one by one to reveal what waits inside.
          </p>
        </div>

        {/* Five Wrapped Luxury Gift Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {config.gifts.map((gift) => {
            const isOpened = openedIds.includes(gift.id);
            const isUntying = untyingId === gift.id;

            return (
              <motion.button
                key={gift.id}
                type="button"
                onClick={() => handleOpenGift(gift)}
                whileHover={{ y: -6 }}
                className="group relative paper-ivory border border-[#C4A265]/55 p-6 pt-8 pb-7 text-center flex flex-col items-center justify-between min-h-[260px] shadow-[0_18px_40px_rgba(24,61,43,0.08)] cursor-pointer focus:outline-none"
              >
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A9182]">
                  {gift.label}
                </span>

                {/* Wrapped Gift Box Visual */}
                <div className="relative my-5 w-28 h-24 flex items-center justify-center">
                  {/* Lid */}
                  <motion.div
                    animate={
                      isOpened
                        ? { y: -22, rotate: -10, opacity: 0.75 }
                        : isUntying
                        ? { y: -10, rotate: 3 }
                        : { y: 0, rotate: 0 }
                    }
                    transition={{ duration: 0.5 }}
                    className="absolute top-0 inset-x-[-4px] h-7 paper-linen-green border border-[#C4A265]/70 z-20 flex items-center justify-center"
                  >
                    {/* Champagne Bow */}
                    <motion.div
                      animate={isUntying || isOpened ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                      className="flex items-center -mt-6"
                    >
                      <span className="w-5 h-3.5 rounded-full border-2 border-[#C4A265] -rotate-20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#C4A265] -mx-1 z-10" />
                      <span className="w-5 h-3.5 rounded-full border-2 border-[#C4A265] rotate-20" />
                    </motion.div>
                  </motion.div>

                  {/* Box Base */}
                  <div className="absolute bottom-0 inset-x-0 h-18 paper-linen-green border border-[#C4A265]/55 overflow-hidden flex items-center justify-center">
                    {/* Vertical Gold Satin Ribbon */}
                    <motion.div
                      animate={isUntying || isOpened ? { scaleY: 0, opacity: 0 } : { scaleY: 1, opacity: 1 }}
                      transition={{ duration: 0.45 }}
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-3 bg-gradient-to-r from-[#9E7B3B] via-[#E2C994] to-[#9E7B3B]"
                    />
                    <span className="relative z-10 font-display-serif text-lg text-[#E2C994] bg-[#183D2B] w-8 h-8 rounded-full border border-[#C4A265]/70 flex items-center justify-center">
                      {isOpened ? '✦' : gift.number}
                    </span>
                  </div>
                </div>

                {/* Contents stay hidden until opened! */}
                <div className="space-y-1">
                  <p className="font-serif-editorial italic text-xl text-[#183D2B]">
                    {isOpened ? gift.title : 'Sealed Surprise'}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#C4A265]">
                    {isUntying
                      ? 'Untying ribbon…'
                      : isOpened
                      ? 'Tap to view again'
                      : 'Tap to untie'}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <p className="text-center text-xs text-[#7A9182] mt-6">
          {openedIds.length} of {config.gifts.length} luxury gifts opened
        </p>

        {/* Unlock Chapter 6 CTA */}
        <div className="text-center mt-12">
          <button
            type="button"
            onClick={onUnlockNext}
            className="px-9 py-4 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-xs uppercase tracking-[0.26em] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            {isNextUnlocked ? 'Continue to the Birthday Cake ↓' : 'Unlock the Birthday Cake ✦'}
          </button>
        </div>
      </div>

      {/* UNBOXED GIFT CONTENT MODAL */}
      <AnimatePresence>
        {activeGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGift(null)}
            className="fixed inset-0 z-50 bg-[#102B1E]/85 backdrop-blur-md flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ y: 24, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl paper-ivory double-gold-frame p-8 sm:p-11 text-center space-y-5 max-h-[85vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveGift(null)}
                className="absolute top-4 right-4 w-8 h-8 border border-[#C4A265]/60 text-[#183D2B] text-xs cursor-pointer"
              >
                ✕
              </button>

              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C4A265]">
                {activeGift.label} • Unsealed
              </p>
              <h3 className="font-serif-editorial italic text-3xl sm:text-4xl text-[#183D2B]">
                {activeGift.title}
              </h3>
              <div className="w-16 h-[1px] bg-[#C4A265] mx-auto" />

              {activeGift.type === 'photos' && (
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="aspect-square bg-[#EFE8D6] border-4 border-white shadow-md overflow-hidden flex items-center justify-center"
                    >
                      {allPhotos[i] ? (
                        <img src={allPhotos[i]} alt="Hidden memory" className="w-full h-full object-cover" />
                      ) : (
                        <span className="font-serif-editorial italic text-xs text-[#7A9182] p-2">
                          Secret Print 0{i + 1}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {activeGift.type === 'video' && (
                <div className="pt-2">
                  {activeGift.videoUrl ? (
                    <video
                      src={activeGift.videoUrl}
                      controls
                      className="w-full border border-[#C4A265]"
                    />
                  ) : (
                    <div className="p-10 paper-linen-green text-[#F8F4E8] border border-[#C4A265] space-y-3">
                      <span className="text-2xl text-[#E2C994]">▶</span>
                      <p className="font-serif-editorial italic text-2xl text-[#E2C994]">
                        Personalized Birthday Film
                      </p>
                      <p className="text-xs text-[#EFE8D6]/80 font-light">
                        Add your personal video path in{' '}
                        <code className="text-[#E2C994]">editionConfig.js</code> under{' '}
                        <code className="text-[#E2C994]">videoUrl</code> to play it right here.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {(activeGift.type === 'message' || activeGift.type === 'wish') && (
                <p className="font-serif-editorial text-xl sm:text-2xl text-[#1D2822] leading-relaxed">
                  “{activeGift.content}”
                </p>
              )}

              {activeGift.type === 'reasons' && (
                <ul className="text-left space-y-3 pt-2 max-w-md mx-auto">
                  {activeGift.reasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#1D2822]">
                      <span className="font-display-serif text-[#C4A265] font-semibold">
                        0{idx + 1}.
                      </span>
                      <span className="font-light leading-relaxed">{reason}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
