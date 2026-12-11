import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';

export default function SecretGarden({
  config,
  allPhotos,
  onUnlockNext,
  isNextUnlocked,
}) {
  const [bloomedIds, setBloomedIds] = useState([]);
  const [selectedFlower, setSelectedFlower] = useState(null);

  const handleTouchFlower = (flower, idx) => {
    luxuryAudio.playChime(0.95 + idx * 0.06);
    if (!bloomedIds.includes(flower.id)) {
      setBloomedIds((prev) => [...prev, flower.id]);
    }
    setSelectedFlower({ ...flower, photo: flower.hasPhoto ? allPhotos[0] || null : null });
  };

  return (
    <section
      id="garden"
      className="py-24 px-5 sm:px-8 bg-[#EFE8D6]/75 border-y border-[#C4A265]/30"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#7A9182]">
            Chapter VII • Botanical Sanctuary
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#183D2B] font-light">
            The Secret Garden of Memories
          </h2>
          <p className="text-xs sm:text-sm text-[#5A655D] font-light max-w-md mx-auto">
            Touch each botanical bloom to watch it open and reveal a hidden memory, compliment, or photograph.
          </p>
        </div>

        {/* Interactive Botanical Flowers Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
          {config.garden.map((flower, idx) => {
            const isBloomed = bloomedIds.includes(flower.id);
            return (
              <motion.button
                key={flower.id}
                type="button"
                onClick={() => handleTouchFlower(flower, idx)}
                whileHover={{ y: -5 }}
                className="group paper-ivory border border-[#C4A265]/45 hover:border-[#183D2B]/60 p-7 text-center flex flex-col items-center justify-between min-h-[220px] shadow-[0_14px_34px_rgba(24,61,43,0.06)] cursor-pointer focus:outline-none"
              >
                <span className="text-[9px] uppercase tracking-[0.26em] text-[#7A9182]">
                  {flower.kind}
                </span>

                {/* Animated Blooming Botanical SVG */}
                <motion.div
                  animate={isBloomed ? { scale: 1.15, rotate: 18 } : { scale: 0.92, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 160, damping: 14 }}
                  className="my-4"
                >
                  <svg viewBox="0 0 80 80" className="w-20 h-20">
                    {[0, 60, 120, 180, 240, 300].map((deg) => (
                      <ellipse
                        key={deg}
                        cx="40"
                        cy={isBloomed ? '21' : '28'}
                        rx={isBloomed ? '9' : '6'}
                        ry={isBloomed ? '16' : '11'}
                        transform={`rotate(${deg} 40 40)`}
                        fill={isBloomed ? '#C4A265' : '#7A9182'}
                        fillOpacity={isBloomed ? '0.28' : '0.2'}
                        stroke="#183D2B"
                        strokeWidth="0.9"
                      />
                    ))}
                    <circle
                      cx="40"
                      cy="40"
                      r={isBloomed ? '7' : '5'}
                      fill={isBloomed ? '#C4A265' : '#183D2B'}
                    />
                  </svg>
                </motion.div>

                <div>
                  <h3 className="font-serif-editorial italic text-xl sm:text-2xl text-[#183D2B]">
                    {flower.name}
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C4A265] mt-1">
                    {isBloomed ? 'In Bloom ✦' : 'Touch to Bloom'}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Flower Reveal Card */}
        <AnimatePresence mode="wait">
          {selectedFlower && (
            <motion.div
              key={selectedFlower.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-10 max-w-xl mx-auto paper-ivory double-gold-frame p-8 text-center space-y-4"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C4A265]">
                {selectedFlower.name} • {selectedFlower.kind}
              </p>
              {selectedFlower.photo && (
                <div className="w-48 h-48 mx-auto bg-white p-2 border border-[#C4A265] shadow-md overflow-hidden">
                  <img
                    src={selectedFlower.photo}
                    alt={selectedFlower.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#183D2B] leading-relaxed">
                “{selectedFlower.text}”
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unlock Chapter 8 CTA */}
        <div className="text-center mt-14">
          <button
            type="button"
            onClick={onUnlockNext}
            className="px-9 py-4 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-xs uppercase tracking-[0.26em] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            {isNextUnlocked ? 'Continue to the Hidden Letter ↓' : 'Unseal the Hidden Letter ✦'}
          </button>
        </div>
      </div>
    </section>
  );
}
