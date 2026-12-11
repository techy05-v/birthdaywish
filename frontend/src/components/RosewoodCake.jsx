import { useState } from 'react';
import confetti from 'canvas-confetti';
import { luxuryAudio } from '../utils/audioHaptics';

export default function RosewoodCake({ config }) {
  const [lit, setLit] = useState(true);

  const handleBlow = () => {
    if (!lit) return;
    setLit(false);
    luxuryAudio.playBlow();
    confetti({
      particleCount: 90,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#6E1423', '#C59B5F', '#E4B7B9', '#FAF5EC'],
    });
  };

  return (
    <section id="cake" className="py-20 px-5 sm:px-8">
      <div className="max-w-2xl mx-auto rosewood-paper rosewood-frame p-9 sm:p-12 text-center">
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#754E56] mb-2">
          Birthday Wish
        </p>
        <h2 className="font-display-rose italic text-4xl text-[#6E1423]">
          Close Your Eyes &amp; Make a Wish
        </h2>

        {/* Rosewood & Cream Cake */}
        <div className="my-10 flex flex-col items-center select-none">
          <div className="flex items-end gap-5 mb-0.5">
            {[0, 1, 2, 3, 4].map((c) => (
              <div key={c} className="flex flex-col items-center">
                <div className="relative w-5 h-9 flex items-end justify-center mb-0.5">
                  {lit && (
                    <span className="animate-flame-dance absolute bottom-0 left-1/2 w-3 h-6 rounded-t-full rounded-b-[45%] bg-gradient-to-t from-[#D97706] via-[#FDE047] to-white shadow-[0_0_14px_rgba(253,224,71,0.9)]" />
                  )}
                </div>
                <div className="w-2.5 h-11 bg-gradient-to-b from-[#FAF5EC] to-[#E4B7B9] border border-[#C59B5F]/35 rounded-t-[2px]" />
              </div>
            ))}
          </div>

          <div className="w-48 h-14 rounded-t-2xl bg-gradient-to-b from-[#FFFDF8] to-[#F3E8D8] border border-[#C59B5F]/45 flex items-center justify-center">
            <span className="text-xs tracking-[0.5em] text-[#6E1423]">♥ ♥ ♥</span>
          </div>

          <div className="w-64 h-18 rounded-t-xl rounded-b-lg rosewood-velvet border-t-4 border-[#C59B5F] flex items-center justify-center shadow-lg">
            <span className="font-hand text-2xl text-[#FAF5EC]">
              Happy Birthday {config.recipientName}
            </span>
          </div>

          <div className="w-72 h-3 rounded-full bg-gradient-to-r from-[#9C7840] via-[#E2C994] to-[#9C7840] mt-0.5" />
        </div>

        {lit ? (
          <button
            type="button"
            onClick={handleBlow}
            className="px-8 py-3.5 rounded-full bg-[#6E1423] hover:bg-[#4D0C17] text-[#FAF5EC] text-xs uppercase tracking-[0.24em] shadow-lg transition-colors cursor-pointer"
          >
            Blow Out Candles
          </button>
        ) : (
          <div className="space-y-3">
            <p className="font-hand text-3xl text-[#6E1423]">
              ✨ May every wish in your heart come true! ✨
            </p>
            <button
              type="button"
              onClick={() => setLit(true)}
              className="text-xs text-[#754E56] underline hover:text-[#6E1423] cursor-pointer"
            >
              Relight candles
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
