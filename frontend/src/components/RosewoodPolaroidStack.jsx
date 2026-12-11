import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';

export default function RosewoodPolaroidStack({ polaroids, onAddPhotos }) {
  const [order, setOrder] = useState(() => polaroids.map((_, i) => i));
  const inputRef = useRef(null);

  // Sync if user adds more photos
  const normalizedOrder =
    order.length === polaroids.length
      ? order
      : polaroids.map((_, i) => i);

  const cycleNext = () => {
    luxuryAudio.playPageTurn();
    setOrder((prev) => {
      const base = prev.length === polaroids.length ? prev : polaroids.map((_, i) => i);
      const [first, ...rest] = base;
      return [...rest, first];
    });
  };

  const cyclePrev = () => {
    luxuryAudio.playPageTurn();
    setOrder((prev) => {
      const base = prev.length === polaroids.length ? prev : polaroids.map((_, i) => i);
      const last = base[base.length - 1];
      return [last, ...base.slice(0, -1)];
    });
  };

  const topIndex = normalizedOrder[0];

  return (
    <section id="polaroids" className="py-20 px-5 sm:px-8">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => {
          onAddPhotos(e.target.files);
          e.target.value = '';
        }}
        className="hidden"
      />

      <div className="max-w-4xl mx-auto text-center">
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#754E56] mb-2">
          Polaroid Stack
        </p>
        <h2 className="font-display-rose italic text-4xl sm:text-5xl text-[#6E1423] mb-3">
          Captured Moments
        </h2>
        <p className="font-hand text-2xl text-[#754E56] mb-6">
          Tap or drag the top Polaroid to flip through the stack
        </p>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mb-10 px-6 py-2.5 rounded-full border border-[#6E1423]/40 text-[#6E1423] hover:bg-[#6E1423] hover:text-[#FAF5EC] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
        >
          + Add Her Photos
        </button>

        {/* Interactive Stacked Polaroids */}
        <div className="relative h-[430px] sm:h-[460px] w-full max-w-[330px] sm:max-w-[360px] mx-auto select-none">
          <AnimatePresence>
            {normalizedOrder
              .slice(0, 4)
              .reverse()
              .map((photoIdx, stackPos, arr) => {
                const item = polaroids[photoIdx];
                const isTop = stackPos === arr.length - 1;
                const depth = arr.length - 1 - stackPos;

                return (
                  <motion.div
                    key={item.id}
                    style={{ zIndex: stackPos + 1 }}
                    initial={{ scale: 0.92, opacity: 0 }}
                    animate={{
                      scale: 1 - depth * 0.045,
                      y: depth * 12,
                      rotate: isTop ? item.tilt : item.tilt * 1.4,
                      opacity: 1 - depth * 0.14,
                    }}
                    exit={{ x: 260, rotate: 18, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                    drag={isTop ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 70) cycleNext();
                    }}
                    onClick={() => isTop && cycleNext()}
                    className={`absolute inset-0 bg-[#FFFDF8] p-3.5 pb-12 rounded-sm border border-[#E6D6C3] shadow-[0_22px_48px_rgba(77,12,23,0.16)] ${
                      isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                    }`}
                  >
                    {/* Blush Washi Tape Accent */}
                    <span className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#E4B7B9]/60 border border-white/50 rotate-[-2deg]" />

                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#754E56] mb-2">
                      <span>{item.date}</span>
                      <span>
                        {photoIdx + 1} / {polaroids.length}
                      </span>
                    </div>

                    <div className="aspect-[4/4.2] w-full bg-[#F3E8D8] overflow-hidden border border-[#E6D6C3] flex items-center justify-center">
                      {item.src ? (
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover pointer-events-none"
                        />
                      ) : (
                        <div className="p-6 text-center space-y-2">
                          <span className="text-2xl text-[#6E1423]">♥</span>
                          <p className="font-display-rose italic text-2xl text-[#6E1423]">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#754E56]">
                            Click “+ Add Her Photos” above
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 text-center">
                      <p className="font-hand text-2xl text-[#3B1820] leading-tight">
                        {item.caption}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
          </AnimatePresence>
        </div>

        {/* Stack Navigation Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={cyclePrev}
            className="px-5 py-2 rounded-full border border-[#6E1423]/35 text-[#6E1423] hover:bg-[#6E1423] hover:text-[#FAF5EC] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            ← Prev
          </button>
          <span className="font-hand text-xl text-[#754E56] min-w-[90px]">
            {topIndex + 1} of {polaroids.length}
          </span>
          <button
            type="button"
            onClick={cycleNext}
            className="px-5 py-2 rounded-full border border-[#6E1423]/35 text-[#6E1423] hover:bg-[#6E1423] hover:text-[#FAF5EC] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
