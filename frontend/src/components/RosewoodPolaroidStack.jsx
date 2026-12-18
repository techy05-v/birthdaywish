import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';
import floralGarlandImg from '../assets/floral-garland.webp';

export default function RosewoodPolaroidStack({ polaroids, onAddPhotos }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tossDirection, setTossDirection] = useState(1);
  const inputRef = useRef(null);
  const isDraggingRef = useRef(false);

  const count = polaroids.length;
  const safeActive = count > 0 ? activeIndex % count : 0;

  const tossNext = (dir = 1) => {
    if (count <= 1) return;
    setTossDirection(dir);
    luxuryAudio.playPageTurn();
    setActiveIndex((prev) => (prev + 1) % count);
  };

  // Build visible stack of up to 4 cards starting from safeActive (bottom -> top)
  const visibleIndices = Array.from(
    { length: Math.min(4, count) },
    (_, offset) => (safeActive + offset) % count
  ).reverse();

  return (
    <section
      id="polaroids"
      className="relative py-24 px-5 sm:px-8 bg-[#FAF0EC] overflow-hidden text-center select-none"
    >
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

      {/* Watercolor Floral Garland in Top-Right Corner */}
      <img
        src={floralGarlandImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -right-8 w-44 sm:w-64 opacity-85 rotate-180"
      />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Handwritten Crimson Eyebrow */}
        <p className="font-hand text-2xl sm:text-3xl text-[#A81D38] mb-1">
          a pocketful of memories
        </p>

        {/* Classic Italic Serif Heading */}
        <h2 className="font-display-rose italic text-4xl sm:text-5xl text-[#3B171D] font-normal">
          Moments With You
        </h2>

        {/* Delicate Hairline + Diamond Divider */}
        <div className="flex items-center justify-center gap-3 mt-4 mb-10">
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
          <span className="w-2 h-2 rotate-45 bg-[#D48394]" />
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
        </div>

        {/* Clean Stacked White Polaroid Deck */}
        <div className="relative w-[300px] sm:w-[350px] h-[420px] sm:h-[470px] mx-auto touch-pan-y">
          <AnimatePresence custom={tossDirection} initial={false}>
            {visibleIndices.map((photoIdx, stackPos, arr) => {
              const item = polaroids[photoIdx];
              const isTop = stackPos === arr.length - 1;
              const depth = arr.length - 1 - stackPos;
              const restingRotate = isTop
                ? -2
                : depth === 1
                ? 2.4
                : depth === 2
                ? -3.2
                : 1.4;

              return (
                <motion.div
                  key={item.id}
                  custom={tossDirection}
                  style={{ zIndex: 10 - depth }}
                  initial={{ scale: 0.92, y: 24, opacity: 0 }}
                  animate={{
                    scale: 1 - depth * 0.035,
                    y: depth * 8,
                    x: depth * (depth % 2 === 0 ? -4 : 5),
                    rotate: restingRotate,
                    opacity: 1 - depth * 0.1,
                  }}
                  exit={(dir) => ({
                    x: dir * 340,
                    y: 36,
                    rotate: dir * 20,
                    opacity: 0,
                    zIndex: 25,
                    transition: { duration: 0.34, ease: 'easeOut' },
                  })}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  drag={isTop ? 'x' : false}
                  dragSnapToOrigin={true}
                  dragElastic={0.85}
                  onDragStart={() => {
                    isDraggingRef.current = true;
                  }}
                  onDragEnd={(_, info) => {
                    const swiped =
                      Math.abs(info.offset.x) > 65 || Math.abs(info.velocity.x) > 300;
                    if (swiped) {
                      tossNext(info.offset.x >= 0 ? 1 : -1);
                    }
                    setTimeout(() => {
                      isDraggingRef.current = false;
                    }, 120);
                  }}
                  onClick={() => {
                    if (isTop && !isDraggingRef.current) {
                      tossNext(1);
                    }
                  }}
                  className={`absolute inset-0 bg-white p-3.5 pb-14 rounded-[12px] shadow-[0_18px_42px_rgba(92,28,42,0.16)] border border-[#F2E4E6] ${
                    isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                  }`}
                >
                  {/* Full-Bleed Inner Photo */}
                  <div className="w-full h-full rounded-[4px] overflow-hidden bg-[#F5E4E8] flex items-center justify-center">
                    {item.src ? (
                      <img
                        src={item.src}
                        alt={item.title}
                        draggable={false}
                        className="w-full h-full object-cover pointer-events-none block"
                      />
                    ) : (
                      <div className="p-6 text-center space-y-2">
                        <span className="text-3xl text-[#BE1F3E] block">♥</span>
                        <p className="font-display-rose italic text-2xl text-[#3B171D]">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#8C5B66]">
                          Add her photos below to fill this Polaroid
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Clean Handwritten Caption on White Bottom Margin */}
                  <p className="absolute bottom-3.5 inset-x-4 text-center font-hand text-2xl sm:text-[1.7rem] text-[#5B2A34] truncate">
                    {item.title.toLowerCase()}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Crimson Pill & Rose Dots Pagination */}
        <div className="mt-9 flex items-center justify-center gap-2 flex-wrap">
          {polaroids.map((p, idx) => {
            const active = idx === safeActive;
            return (
              <button
                key={p.id}
                type="button"
                aria-label={`View photo ${idx + 1}`}
                onClick={() => {
                  luxuryAudio.playPageTurn();
                  setActiveIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-7 bg-[#B81E3B]' : 'w-1.5 bg-[#DFB0BA] hover:bg-[#C97B8C]'
                }`}
              />
            );
          })}
        </div>

        {/* Handwritten Toss Whisper */}
        <p className="mt-4 font-hand text-xl sm:text-2xl text-[#8A505C]">
          toss the photo aside to see the next one
        </p>

        {/* Discreet Add Photos Trigger */}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#A81D38]/75 hover:text-[#A81D38] underline underline-offset-4 cursor-pointer"
        >
          + add her photos
        </button>
      </div>
    </section>
  );
}
