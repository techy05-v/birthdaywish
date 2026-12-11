import { useState } from 'react';
import { motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';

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
      className="py-20 px-5 sm:px-8 bg-[#F3E8D8]/75 border-y border-[#C59B5F]/35"
    >
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#754E56] mb-2">
          Little Notes
        </p>
        <h2 className="font-display-rose italic text-4xl sm:text-5xl text-[#6E1423] mb-3">
          Reasons You Are So Loved
        </h2>
        <p className="font-hand text-2xl text-[#754E56] mb-12">
          Six small reminders written just for you, {config.recipientName}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.reasons.map((item, idx) => {
            const isOpen = openedNums.includes(item.num);
            return (
              <motion.button
                key={item.num}
                type="button"
                onClick={() => toggleNote(item.num, idx)}
                whileHover={{ y: -4 }}
                className="rosewood-paper border border-[#C59B5F]/50 p-7 text-left shadow-[0_14px_34px_rgba(77,12,23,0.07)] cursor-pointer focus:outline-none"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display-rose text-sm text-[#C59B5F]">
                    {item.num}
                  </span>
                  <span className="text-xs text-[#6E1423]">♥</span>
                </div>

                <h3 className="font-display-rose italic text-2xl text-[#6E1423] mb-2">
                  {item.title}
                </h3>

                {isOpen ? (
                  <p className="font-serif-rose text-lg text-[#5E3740] leading-relaxed">
                    {item.note}
                  </p>
                ) : (
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#C59B5F] pt-2">
                    Tap to read note →
                  </p>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
