import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { luxuryAudio } from '../utils/audioHaptics';

export default function BotanicalCake({
  config,
  onCandlesBlown,
  onUnlockNext,
  isNextUnlocked,
}) {
  const [litCandles, setLitCandles] = useState([true, true, true, true, true]);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState('');
  const [celebrated, setCelebrated] = useState(false);

  const streamRef = useRef(null);
  const ctxRef = useRef(null);
  const rafRef = useRef(null);
  const lastBlowRef = useRef(0);

  const litCount = litCandles.filter(Boolean).length;

  const stopMic = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setMicActive(false);
  }, []);

  useEffect(() => () => stopMic(), [stopMic]);

  const celebrateWish = useCallback(() => {
    setCelebrated(true);
    stopMic();
    luxuryAudio.playChime(1.22);
    if (onCandlesBlown) onCandlesBlown();
    confetti({
      particleCount: 90,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#C4A265', '#E2C994', '#183D2B', '#7A9182', '#F8F4E8'],
    });
  }, [onCandlesBlown, stopMic]);

  const blowOne = useCallback(() => {
    setLitCandles((prev) => {
      const idx = prev.findIndex(Boolean);
      if (idx === -1) return prev;
      const next = [...prev];
      next[idx] = false;
      luxuryAudio.playBlow();
      if (next.every((c) => !c)) {
        setTimeout(() => celebrateWish(), 450);
      }
      return next;
    });
  }, [celebrateWish]);

  const blowAll = () => {
    if (litCount === 0) return;
    litCandles.forEach((isLit, idx) => {
      if (!isLit) return;
      setTimeout(() => {
        luxuryAudio.playBlow();
        setLitCandles((prev) => {
          const next = [...prev];
          next[idx] = false;
          return next;
        });
      }, idx * 120);
    });
    setTimeout(() => celebrateWish(), 720);
  };

  const startMic = async () => {
    setMicError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('Microphone is unavailable — use the button below to blow out the candles.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      ctxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const tick = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;
        if (avg > 36 && Date.now() - lastBlowRef.current > 360) {
          lastBlowRef.current = Date.now();
          blowOne();
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setMicError('Microphone access declined — tap “Blow Out Candles” below.');
      stopMic();
    }
  };

  return (
    <section id="cake" className="py-24 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto paper-ivory double-gold-frame p-9 sm:p-14 text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#7A9182] mb-2">
          Chapter VI • The Birthday Wish
        </p>
        <h2 className="font-serif-editorial italic text-4xl sm:text-5xl text-[#183D2B]">
          Close your eyes and make a wish.
        </h2>

        {/* Elegant Cream Cake with Botanical Leaves & Golden Candles */}
        <div className="my-10 flex flex-col items-center select-none">
          {/* 5 Slender Golden Taper Candles */}
          <div className="flex items-end gap-6 sm:gap-7 mb-0.5 z-20">
            {litCandles.map((isLit, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="relative w-6 h-10 flex items-end justify-center mb-0.5">
                  {isLit ? (
                    <span className="animate-flame-soft absolute bottom-0 left-1/2 w-3 h-7 rounded-t-full rounded-b-[45%] bg-gradient-to-t from-[#C4A265] via-[#F7E5BC] to-white shadow-[0_0_16px_rgba(196,162,101,0.85)]" />
                  ) : (
                    <span className="animate-smoke-drift absolute bottom-0 left-1/2 w-3 h-3 rounded-full bg-[#7A9182]/45 blur-[2px]" />
                  )}
                </div>
                <div className="w-2.5 h-12 bg-gradient-to-b from-[#F7E5BC] via-[#C4A265] to-[#98773A] rounded-t-[2px] shadow-sm" />
              </div>
            ))}
          </div>

          {/* Top Ivory Cream Tier */}
          <div className="relative w-52 h-16 rounded-t-2xl bg-gradient-to-b from-[#FFFDF7] to-[#EFE8D6] border border-[#C4A265]/45 shadow-md flex items-center justify-center">
            {/* Botanical Olive Leaf Garland */}
            <svg className="w-40 h-8" viewBox="0 0 160 32" fill="none">
              <path d="M12 18 Q80 26 148 18" stroke="#183D2B" strokeWidth="1" opacity="0.65" />
              <ellipse cx="42" cy="18" rx="9" ry="4" transform="rotate(-18 42 18)" fill="#7A9182" fillOpacity="0.45" stroke="#183D2B" strokeWidth="0.7" />
              <ellipse cx="80" cy="21" rx="9" ry="4" fill="#183D2B" fillOpacity="0.55" />
              <ellipse cx="118" cy="18" rx="9" ry="4" transform="rotate(18 118 18)" fill="#7A9182" fillOpacity="0.45" stroke="#183D2B" strokeWidth="0.7" />
            </svg>
          </div>

          {/* Bottom Ivory Cream Tier with Forest Ribbon */}
          <div className="relative -mt-1 w-72 h-22 rounded-t-xl rounded-b-lg bg-gradient-to-b from-[#FAF6EA] to-[#E6DEC8] border border-[#C4A265]/50 shadow-lg flex items-center justify-center">
            <div className="w-full py-1.5 bg-[#183D2B] border-y border-[#C4A265]/70">
              <span className="font-hand text-2xl text-[#E2C994]">
                Happy Birthday {config.recipientName}
              </span>
            </div>
          </div>

          {/* Champagne Gold Pedestal Plate */}
          <div className="w-80 h-3.5 rounded-full bg-gradient-to-r from-[#9B7A3C] via-[#E2C994] to-[#9B7A3C] shadow-md mt-0.5" />
          <div className="w-12 h-5 bg-[#C4A265]/80" />
          <div className="w-32 h-2 rounded-full bg-[#9B7A3C]/80" />
        </div>

        {/* Blow Out Controls or Secret Birthday Message */}
        {!celebrated ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={blowAll}
                className="px-8 py-3.5 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-xs uppercase tracking-[0.24em] cursor-pointer transition-colors"
              >
                Blow Out Candles
              </button>

              {!micActive ? (
                <button
                  type="button"
                  onClick={startMic}
                  className="px-6 py-3.5 border border-[#C4A265] text-[#183D2B] hover:bg-[#C4A265]/15 text-xs uppercase tracking-[0.22em] cursor-pointer transition-colors"
                >
                  Blow via Microphone
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopMic}
                  className="px-6 py-3.5 border border-[#183D2B] text-[#183D2B] text-xs uppercase tracking-[0.22em] cursor-pointer"
                >
                  ● Listening (Blow Now)
                </button>
              )}
            </div>
            {micError && <p className="text-xs text-[#7A9182]">{micError}</p>}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 max-w-lg mx-auto"
          >
            <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#183D2B]">
              “{config.cake.secretMessage}”
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onUnlockNext}
                className="px-8 py-3.5 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-xs uppercase tracking-[0.24em] cursor-pointer"
              >
                {isNextUnlocked ? 'Step into the Secret Garden ↓' : 'Enter the Secret Garden ✦'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLitCandles([true, true, true, true, true]);
                  setCelebrated(false);
                }}
                className="px-5 py-3.5 border border-[#C4A265]/60 text-[#183D2B] text-[10px] uppercase tracking-[0.22em] cursor-pointer"
              >
                Relight Candles
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
