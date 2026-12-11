import { motion } from 'framer-motion';
import pinkBowImg from '../assets/pink-bow.webp';
import cloudsImg from '../assets/clouds.webp';
import floralGarlandImg from '../assets/floral-garland.webp';

export default function RosewoodHero({ config }) {
  return (
    <section
      id="top"
      className="relative min-h-[90vh] w-full flex flex-col items-center justify-center px-5 py-24 overflow-hidden bg-gradient-to-b from-[#FCF6F2] via-[#FDF8F5] to-[#FDF1F3] text-center select-none"
    >
      {/* Dreamy Soft Clouds Backdrop */}
      <motion.img
        src={cloudsImg}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 0.92, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="pointer-events-none absolute top-[12%] sm:top-[8%] left-1/2 -translate-x-1/2 w-[115%] max-w-[920px] object-contain opacity-90"
      />

      {/* Watercolor Floral Garland Accents in Corners */}
      <img
        src={floralGarlandImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 w-52 sm:w-72 md:w-80 opacity-85"
      />
      <img
        src={floralGarlandImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-44 sm:w-64 opacity-60 rotate-180"
      />

      {/* Floating Pastel Balloons Matching the Reference Layout */}
      {/* Upper-Right Soft Pink Balloon */}
      <motion.div
        animate={{ y: [0, -14, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[18%] right-[8%] sm:right-[18%] flex flex-col items-center opacity-90"
      >
        <div className="w-10 h-12 sm:w-12 sm:h-15 rounded-[50%_50%_46%_46%] bg-gradient-to-br from-[#F2B5C4] to-[#D9889B] shadow-sm relative">
          <span className="absolute top-2 left-2.5 w-2 h-3.5 rounded-full bg-white/40 -rotate-18" />
        </div>
        <div className="w-[1px] h-10 bg-[#D9889B]/55" />
      </motion.div>

      {/* Mid-Left Warm Champagne Gold Balloon */}
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [2, -2, 2] }}
        transition={{ duration: 6.2, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[48%] left-[7%] sm:left-[17%] flex flex-col items-center opacity-90"
      >
        <div className="w-9 h-11 sm:w-11 sm:h-14 rounded-[50%_50%_46%_46%] bg-gradient-to-br from-[#DEC195] to-[#C49E68] shadow-sm relative">
          <span className="absolute top-2 left-2 w-1.5 h-3 rounded-full bg-white/40 -rotate-18" />
        </div>
        <div className="w-[1px] h-9 bg-[#C49E68]/55" />
      </motion.div>

      {/* Lower-Right Dusty Rose Balloon */}
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [-1.5, 2.5, -1.5] }}
        transition={{ duration: 5.8, delay: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-[16%] right-[6%] sm:right-[15%] flex flex-col items-center opacity-95"
      >
        <div className="w-11 h-14 sm:w-13 sm:h-16 rounded-[50%_50%_46%_46%] bg-gradient-to-br from-[#D67285] to-[#B54B60] shadow-md relative">
          <span className="absolute top-2.5 left-2.5 w-2 h-4 rounded-full bg-white/35 -rotate-18" />
        </div>
        <div className="w-[1px] h-12 bg-[#B54B60]/55" />
      </motion.div>

      {/* Center Hero Typography Stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center max-w-xl mx-auto"
      >
        {/* Pink Bow Sticker Centered Above Heading */}
        <motion.img
          src={pinkBowImg}
          alt=""
          aria-hidden="true"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="w-24 h-24 sm:w-28 sm:h-28 object-contain mb-5 drop-shadow-[0_8px_16px_rgba(158,19,43,0.14)]"
        />

        {/* Uppercase Tracked Eyebrow */}
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#7D4B54] font-medium mb-4">
          THE BEST DAY OF THE YEAR
        </p>

        {/* Stacked Editorial "Happy / Birthday" */}
        <h1 className="flex flex-col items-center leading-[0.98]">
          <span className="font-display-rose italic text-6xl sm:text-7xl md:text-8xl font-semibold text-[#3B171D]">
            Happy
          </span>
          <span className="font-display-rose text-6xl sm:text-7xl md:text-8xl font-semibold text-[#BE1F3E] mt-1">
            Birthday
          </span>
        </h1>

        {/* Hairline + Handwritten Name + Heart */}
        <div className="mt-5 mb-7 flex items-center justify-center gap-3.5">
          <span className="w-10 h-[1px] bg-[#D99BA8]" />
          <span className="font-hand text-4xl sm:text-5xl text-[#9E1832] font-semibold flex items-center gap-2">
            {config.recipientName}
            <span className="text-[#E0314B] text-3xl sm:text-4xl">❤️</span>
          </span>
          <span className="w-10 h-[1px] bg-[#D99BA8]" />
        </div>

        {/* Sweet Two-Line Message */}
        <p className="text-sm sm:text-base text-[#6D474F] max-w-sm mx-auto leading-relaxed font-normal">
          Another year of you, and somehow you keep getting more wonderful.
        </p>

        <div className="mt-9">
          <a
            href="#polaroids"
            className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-[#9E132B] via-[#C21E3A] to-[#9E132B] text-[#FFF8F9] text-xs uppercase tracking-[0.24em] shadow-[0_10px_28px_rgba(158,19,43,0.28)] hover:scale-[1.03] transition-transform"
          >
            Open Your Memories ↓
          </a>
        </div>
      </motion.div>
    </section>
  );
}
