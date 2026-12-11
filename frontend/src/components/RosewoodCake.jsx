import { useState } from 'react';
import confetti from 'canvas-confetti';
import { luxuryAudio } from '../utils/audioHaptics';
import floralGarlandImg from '../assets/floral-garland.webp';
import chocolateCakeImg from '../assets/chocolate-cake.webp';

const STRIPED_CANDLES = [
  { id: 0, left: '24%', top: '26%', stripe: '#F29BB2' }, // Pink
  { id: 1, left: '37%', top: '31%', stripe: '#7EB8C9' }, // Sky blue
  { id: 2, left: '50%', top: '35%', stripe: '#D6A445' }, // Gold
  { id: 3, left: '63%', top: '31%', stripe: '#A78BFA' }, // Lavender
  { id: 4, left: '76%', top: '26%', stripe: '#F08C6C' }, // Coral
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
        <div className="flex items-center justify-center gap-3 mt-4 mb-6">
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
          <span className="w-2 h-2 rotate-45 bg-[#D48394]" />
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
        </div>

        {/* PHOTOREALISTIC CHOCOLATE STRAWBERRY CAKE + 5 INTERACTIVE STRIPED CANDLES */}
        <div className="relative w-[330px] sm:w-[430px] mx-auto">
          {/* Interactive Striped Candles on Top of Cake */}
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
                <div className="relative w-8 h-10 flex items-end justify-center mb-0.5">
                  {isLit ? (
                    <>
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-amber-300/50 blur-md" />
                      <span className="animate-flame-dance absolute bottom-0 left-1/2 w-3.5 h-7 rounded-t-full rounded-b-[45%] bg-gradient-to-t from-[#F59E0B] via-[#FDE047] to-white shadow-[0_0_18px_rgba(253,224,71,0.95)]" />
                    </>
                  ) : (
                    <span className="text-xs text-[#8A505C]/75">~</span>
                  )}
                </div>
                {/* Wick */}
                <span className="w-[1.5px] h-1.5 bg-[#3B1D14]" />
                {/* Diagonal Striped Candle */}
                <div
                  className="w-3 sm:w-3.5 h-12 sm:h-15 rounded-t-[2px] rounded-b-[3px] shadow-[0_4px_10px_rgba(0,0,0,0.35)] border border-black/10"
                  style={{
                    backgroundImage: `repeating-linear-gradient(-45deg, #FFFFFF, #FFFFFF 5px, ${c.stripe} 5px, ${c.stripe} 10px)`,
                  }}
                />
              </button>
            );
          })}

          {/* Uploaded Photorealistic Cake Image */}
          <img
            src={chocolateCakeImg}
            alt={`Birthday cake for ${config.recipientName}`}
            className="w-full h-auto object-contain drop-shadow-[0_22px_32px_rgba(58,20,16,0.22)] pointer-events-none"
          />
        </div>

        {/* Interactive Blow Out Candles Action */}
        <div className="mt-4 space-y-3">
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
