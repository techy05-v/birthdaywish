import { useState } from 'react';
import { motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';

const STICKY_STYLES = [
  { bg: 'bg-[#FFE4E9]', tilt: -3, pin: 'tape' },
  { bg: 'bg-[#FFF5E8]', tilt: 2.2, pin: 'tack' },
  { bg: 'bg-[#FFDCE4]', tilt: -1.8, pin: 'tape' },
  { bg: 'bg-[#FCEAEF]', tilt: 2.8, pin: 'tack' },
  { bg: 'bg-[#FFF2E6]', tilt: -2.4, pin: 'tape' },
  { bg: 'bg-[#FDE0E7]', tilt: 1.6, pin: 'tack' },
];

export default function RosewoodReasons({ config }) {
  const [openedNums, setOpenedNums] = useState(['01', '02', '03', '04', '05', '06']);

  const toggleNote = (num, idx) => {
    luxuryAudio.playChime(0.95 + idx * 0.05);
    setOpenedNums((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  return (
    <section
      id="reasons"
      className="py-20 px-5 sm:px-8 bg-[#F8DFE4]/65 border-y border-[#9E132B]/20"
    >
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#9E132B] mb-2">
          Little Sticky Notes
        </p>
        <h2 className="font-display-rose italic text-4xl sm:text-5xl text-[#8C0F24] mb-3">
          Reasons You Are So Loved
        </h2>
        <p className="font-hand text-2xl text-[#7E3A47] mb-14">
          Six handwritten sticky notes pinned just for you, {config.recipientName} 🌹
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9 sm:gap-10 px-2">
          {config.reasons.map((item, idx) => {
            const isOpen = openedNums.includes(item.num);
            const style = STICKY_STYLES[idx % STICKY_STYLES.length];

            return (
              <motion.button
                key={item.num}
                type="button"
                onClick={() => toggleNote(item.num, idx)}
                initial={{ rotate: style.tilt }}
                whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className={`sticky-note ${style.bg} p-7 pt-9 text-left min-h-[225px] flex flex-col justify-between cursor-pointer focus:outline-none`}
              >
                {/* Translucent Washi Tape or Red Push-Pin at Top */}
                {style.pin === 'tape' ? (
                  <span className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#E89AA8]/55 backdrop-blur-[1px] border border-white/50 rotate-[-2deg] shadow-xs" />
                ) : (
                  <span className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-[#D93854] via-[#9E132B] to-[#5D0817] shadow-[0_4px_8px_rgba(93,8,23,0.45)] border border-[#FFD6DE]/60" />
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-hand text-lg text-[#9E132B]/75 font-semibold">
                      #{item.num}
                    </span>
                    <span className="text-sm text-[#B51734]">♥</span>
                  </div>

                  <h3 className="font-hand text-3xl text-[#8C0F24] font-bold leading-tight mb-2">
                    {item.title}
                  </h3>

                  {isOpen ? (
                    <p className="font-hand text-2xl text-[#4D1722] leading-snug">
                      {item.note}
                    </p>
                  ) : (
                    <p className="font-hand text-xl text-[#9E132B]/75 pt-3">
                      Tap to flip note open…
                    </p>
                  )}
                </div>

                <span className="font-hand text-base text-[#9E132B]/65 mt-4 block text-right">
                  — for {config.recipientName}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
