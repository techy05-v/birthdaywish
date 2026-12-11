import { useState } from 'react';
import confetti from 'canvas-confetti';
import { luxuryAudio } from '../utils/audioHaptics';
import floralGarlandImg from '../assets/floral-garland.webp';

const STRIPED_CANDLES = [
  { id: 0, left: '22%', top: '12%', stripe: '#F29BB2' }, // Pink
  { id: 1, left: '36%', top: '19%', stripe: '#7EB8C9' }, // Sky blue
  { id: 2, left: '50%', top: '24%', stripe: '#D6A445' }, // Gold
  { id: 3, left: '64%', top: '19%', stripe: '#A78BFA' }, // Lavender
  { id: 4, left: '78%', top: '12%', stripe: '#F08C6C' }, // Coral
];

export default function RosewoodCake({ config }) {
  const [litCandles, setLitCandles] = useState([true, true, true, true, true]);
  const [wishMade, setWishMade] = useState(false);

  const litCount = litCandles.filter(Boolean).length;

  const celebrate = () => {
    setWishMade(true);
    luxuryAudio.playChime(1.2);
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#BE1F3E', '#F29BB2', '#D6A445', '#FAF0EC'],
    });
  };

  const blowSingle = (idx) => {
    if (!litCandles[idx]) return;
    luxuryAudio.playBlow();
    const next = [...litCandles];
    next[idx] = false;
    setLitCandles(next);
    if (next.every((c) => !c)) {
      setTimeout(celebrate, 320);
    }
  };

  const blowAll = () => {
    if (litCount === 0) return;
    litCandles.forEach((isLit, idx) => {
      if (!isLit) return;
      setTimeout(() => {
        luxuryAudio.playBlow();
        setLitCandles((prev) => {
          const copy = [...prev];
          copy[idx] = false;
          return copy;
        });
      }, idx * 110);
    });
    setTimeout(celebrate, 680);
  };

  const relight = () => {
    setLitCandles([true, true, true, true, true]);
    setWishMade(false);
    luxuryAudio.playChime(1.05);
  };

  return (
    <section
      id="cake"
      className="relative py-20 sm:py-24 px-5 sm:px-8 bg-[#FCF6F2] overflow-hidden text-center select-none"
    >
      {/* Top-Left Floral Garland */}
      <img
        src={floralGarlandImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -left-10 w-44 sm:w-60 opacity-85 -rotate-12"
      />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Top "your surprises await" Whisper + Chevron */}
        <p className="font-hand text-xl text-[#8A5B64] mb-1">
          your surprises await
        </p>
        <span className="text-[#8A5B64] text-sm mb-12 block">⌄</span>

        {/* Handwritten Crimson Eyebrow */}
        <p className="font-hand text-2xl sm:text-3xl text-[#A81D38] mb-1">
          first things first...
        </p>

        {/* Classic Italic Serif Heading */}
        <h2 className="font-display-rose italic text-4xl sm:text-5xl text-[#3B171D] font-normal">
          Make a Wish
        </h2>

        {/* Hairline + Diamond Divider */}
        <div className="flex items-center justify-center gap-3 mt-4 mb-10">
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
          <span className="w-2 h-2 rotate-45 bg-[#D48394]" />
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
        </div>

        {/* CHOCOLATE STRAWBERRY DRIP CAKE WITH 5 STRIPED CANDLES */}
        <div className="relative w-[320px] sm:w-[390px] h-[290px] sm:h-[325px] flex items-end justify-center">
          {/* Interactive Striped Candles Positioned Across Top of Cake */}
          {STRIPED_CANDLES.map((c, idx) => {
            const isLit = litCandles[idx];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => blowSingle(idx)}
                aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} out`}
                style={{ left: c.left, top: c.top }}
                className={`absolute -translate-x-1/2 z-30 flex flex-col items-center focus:outline-none ${
                  isLit ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                {/* Glowing Flame */}
                <div className="relative w-7 h-10 flex items-end justify-center mb-0.5">
                  {isLit ? (
                    <>
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-300/45 blur-md" />
                      <span className="animate-flame-dance absolute bottom-0 left-1/2 w-3.5 h-7 rounded-t-full rounded-b-[45%] bg-gradient-to-t from-[#F59E0B] via-[#FDE047] to-white shadow-[0_0_16px_rgba(253,224,71,0.95)]" />
                    </>
                  ) : (
                    <span className="text-xs text-[#A88990]/70">~</span>
                  )}
                </div>
                {/* Wick */}
                <span className="w-[1.5px] h-1.5 bg-[#3B1D14]" />
                {/* Diagonal Striped Candle Stick */}
                <div
                  className="w-3 sm:w-3.5 h-12 sm:h-14 rounded-t-[2px] rounded-b-[3px] shadow-md border border-black/10"
                  style={{
                    backgroundImage: `repeating-linear-gradient(-45deg, #FFFFFF, #FFFFFF 5px, ${c.stripe} 5px, ${c.stripe} 10px)`,
                  }}
                />
              </button>
            );
          })}

          {/* Richly Detailed Chocolate & Fresh Strawberries Drip Cake SVG */}
          <svg
            viewBox="0 0 420 280"
            className="w-full h-auto drop-shadow-[0_20px_28px_rgba(62,24,18,0.22)]"
            aria-label={`Birthday cake for ${config.recipientName}`}
          >
            <defs>
              <linearGradient id="plateGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E6DFE0" />
              </linearGradient>
              <linearGradient id="spongeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#4A2519" />
                <stop offset="28%" stopColor="#6D3927" />
                <stop offset="72%" stopColor="#5C2F20" />
                <stop offset="100%" stopColor="#3B1C12" />
              </linearGradient>
              <linearGradient id="ganacheGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4A2116" />
                <stop offset="45%" stopColor="#2A110B" />
                <stop offset="100%" stopColor="#1B0A06" />
              </linearGradient>
              <linearGradient id="berryRed" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E62B38" />
                <stop offset="100%" stopColor="#9E0F1D" />
              </linearGradient>
              <linearGradient id="berrySlice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF7A85" />
                <stop offset="100%" stopColor="#D91E32" />
              </linearGradient>
            </defs>

            {/* White Ceramic Cake Plate */}
            <ellipse cx="210" cy="242" rx="182" ry="30" fill="#D8CFD0" />
            <ellipse cx="210" cy="236" rx="180" ry="28" fill="url(#plateGrad)" stroke="#EFE9EA" strokeWidth="2" />

            {/* Fresh Strawberries Mound on Top */}
            <g>
              {/* Green Leaves */}
              <ellipse cx="122" cy="108" rx="18" ry="8" transform="rotate(-18 122 108)" fill="#3F7A38" />
              <ellipse cx="295" cy="108" rx="18" ry="8" transform="rotate(18 295 108)" fill="#3F7A38" />
              <ellipse cx="210" cy="78" rx="22" ry="9" fill="#4B8B42" />
              {/* Whole & Halved Strawberries */}
              <ellipse cx="145" cy="105" rx="22" ry="18" transform="rotate(-22 145 105)" fill="url(#berryRed)" />
              <ellipse cx="176" cy="94" rx="24" ry="20" transform="rotate(-10 176 94)" fill="url(#berrySlice)" stroke="#C2182B" strokeWidth="2" />
              <ellipse cx="218" cy="90" rx="26" ry="21" fill="url(#berryRed)" />
              <ellipse cx="256" cy="98" rx="23" ry="19" transform="rotate(14 256 98)" fill="url(#berrySlice)" stroke="#C2182B" strokeWidth="2" />
              <ellipse cx="284" cy="108" rx="20" ry="16" transform="rotate(24 284 108)" fill="url(#berryRed)" />
              <ellipse cx="195" cy="112" rx="24" ry="16" fill="url(#berrySlice)" stroke="#C2182B" strokeWidth="2" />
              <ellipse cx="242" cy="114" rx="22" ry="15" fill="url(#berryRed)" />
              {/* Berry Highlights / Seeds */}
              <circle cx="176" cy="94" r="6" fill="#FFD6DA" opacity="0.65" />
              <circle cx="256" cy="98" r="5.5" fill="#FFD6DA" opacity="0.65" />
              <circle cx="195" cy="112" r="5" fill="#FFD6DA" opacity="0.6" />
            </g>

            {/* Bottom Chocolate Sponge Layer */}
            <path
              d="M66 196 L66 230 C66 248 130 258 210 258 C290 258 354 248 354 230 L354 196 Z"
              fill="url(#spongeGrad)"
            />

            {/* Middle Piped Chocolate Buttercream Swirls */}
            <g fill="#9A5B44" stroke="#633424" strokeWidth="1.2">
              {Array.from({ length: 13 }).map((_, i) => (
                <ellipse
                  key={i}
                  cx={78 + i * 22}
                  cy={196 + Math.sin((i / 12) * Math.PI) * 11}
                  rx="15"
                  ry="9"
                  transform={`rotate(-18 ${78 + i * 22} ${196 + Math.sin((i / 12) * Math.PI) * 11})`}
                />
              ))}
            </g>

            {/* Upper Chocolate Sponge Layer */}
            <path
              d="M66 132 L66 188 C66 205 130 214 210 214 C290 214 354 205 354 188 L354 132 Z"
              fill="url(#spongeGrad)"
            />

            {/* Glossy Dark Chocolate Ganache Top & Drips */}
            <ellipse cx="210" cy="132" rx="146" ry="26" fill="url(#ganacheGrad)" />
            <path
              d="M64 132 C64 148 70 176 78 176 C86 176 88 152 98 152 C108 152 108 188 119 188 C130 188 132 156 144 156 C156 156 160 202 172 202 C184 202 186 160 202 160 C216 160 220 186 232 186 C244 186 248 158 262 158 C276 158 282 194 294 194 C306 194 308 156 320 156 C332 156 336 178 345 178 C353 178 356 150 356 132 C356 146 290 158 210 158 C130 158 64 146 64 132 Z"
              fill="url(#ganacheGrad)"
            />
            {/* Glossy Specular Ganache Reflections */}
            <path
              d="M96 140 Q150 152 206 148"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.28"
              fill="none"
            />
            <path
              d="M250 146 Q296 145 326 137"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.24"
              fill="none"
            />
          </svg>
        </div>

        {/* Interactive Blow Out Candles Action */}
        <div className="mt-7 space-y-3">
          {litCount > 0 ? (
            <>
              <button
                type="button"
                onClick={blowAll}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-[#9E132B] via-[#BE1F3E] to-[#9E132B] text-[#FFF8F9] text-xs uppercase tracking-[0.24em] shadow-[0_10px_26px_rgba(158,19,43,0.28)] hover:scale-[1.03] active:scale-[0.98] transition-transform cursor-pointer"
              >
                Blow Out Candles
              </button>
              <p className="font-hand text-xl text-[#8A505C]">
                tap a flame or click the button to make your wish, {config.recipientName}
              </p>
            </>
          ) : (
            <div className="space-y-3">
              <p className="font-hand text-3xl text-[#9E1832]">
                {wishMade
                  ? `✨ Happy Birthday ${config.recipientName}! May every wish come true ✨`
                  : 'Making your wish…'}
              </p>
              <button
                type="button"
                onClick={relight}
                className="text-xs text-[#8A505C] underline hover:text-[#9E1832] cursor-pointer"
              >
                Relight candles
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
