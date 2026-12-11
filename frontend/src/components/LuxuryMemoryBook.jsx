import { forwardRef, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { AnimatePresence, motion } from 'framer-motion';
import { luxuryAudio } from '../utils/audioHaptics';

const Page = forwardRef(function Page({ children, className = '' }, ref) {
  return (
    <div ref={ref} className={`w-full h-full overflow-hidden ${className}`}>
      {children}
    </div>
  );
});

export default function LuxuryMemoryBook({
  config,
  allPhotos,
  onUnlockNext,
  isNextUnlocked,
}) {
  const bookRef = useRef(null);
  const lastWheelRef = useRef(0);
  const [pageIdx, setPageIdx] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [openHiddenNote, setOpenHiddenNote] = useState(null);
  const [finalSurpriseRevealed, setFinalSurpriseRevealed] = useState(false);

  const initial = config.recipientName.charAt(0).toUpperCase();
  const finalPhoto = allPhotos[allPhotos.length - 1] || allPhotos[0] || null;

  const flipNext = () => bookRef.current?.pageFlip()?.flipNext();
  const flipPrev = () => bookRef.current?.pageFlip()?.flipPrev();

  const handleWheel = (e) => {
    const now = Date.now();
    const atStart = pageIdx === 0;
    const atEnd = totalPages > 0 && pageIdx >= totalPages - 1;
    if ((e.deltaY > 0 && atEnd) || (e.deltaY < 0 && atStart)) return;

    if (Math.abs(e.deltaY) > 22 || Math.abs(e.deltaX) > 22) {
      e.preventDefault();
      if (now - lastWheelRef.current < 580) return;
      lastWheelRef.current = now;
      if (e.deltaY > 0 || e.deltaX > 0) flipNext();
      else flipPrev();
    }
  };

  return (
    <section id="book" className="py-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#7A9182]">
            Chapter IV • Heirloom Hardcover Album
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#183D2B] font-light">
            {config.book.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#5A655D] font-light max-w-md mx-auto">
            Drag a corner, swipe, or scroll to turn each cream linen page. Look closely for tucked hidden letters between pages.
          </p>
        </div>

        <div
          onWheel={handleWheel}
          className="relative flex flex-col items-center justify-center py-4"
        >
          {/* Soft Table Shadow */}
          <div className="pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 w-[78%] max-w-[740px] h-12 rounded-[50%] bg-[#183D2B]/20 blur-2xl" />

          <div className="relative z-10 w-full flex justify-center">
            <HTMLFlipBook
              ref={bookRef}
              width={380}
              height={520}
              size="stretch"
              minWidth={280}
              maxWidth={450}
              minHeight={400}
              maxHeight={560}
              maxShadowOpacity={0.35}
              showCover={true}
              mobileScrollSupport={true}
              usePortrait={true}
              flippingTime={880}
              drawShadow={true}
              renderOnlyPageLengthChange={true}
              onFlip={(e) => {
                setPageIdx(e.data);
                luxuryAudio.playPageTurn();
              }}
              onInit={(e) => {
                const cnt = e.object?.getPageCount?.() || 8;
                setTotalPages(cnt);
              }}
              className="mx-auto drop-shadow-[0_24px_45px_rgba(24,61,43,0.18)]"
            >
              {/* 1. FOREST-GREEN HARDCOVER FRONT */}
              <Page className="paper-linen-green border border-[#C4A265]/65">
                <div className="relative w-full h-full p-8 flex flex-col items-center justify-between text-center text-[#F8F4E8]">
                  <div className="pointer-events-none absolute inset-4 border border-[#C4A265]/45" />
                  <p className="text-[9px] uppercase tracking-[0.34em] text-[#E2C994] pt-2">
                    {config.editionNumber}
                  </p>
                  <div className="my-auto space-y-4">
                    <div className="mx-auto w-16 h-16 rounded-full border border-[#C4A265] flex items-center justify-center">
                      <span className="font-display-serif text-2xl text-[#E2C994]">
                        {initial}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial italic text-4xl text-[#E2C994] leading-tight">
                      {config.book.title}
                    </h3>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#EFE8D6]/85">
                      For {config.recipientName}
                    </p>
                  </div>
                  <p className="font-hand text-xl text-[#E2C994]">
                    Turn the cover to begin →
                  </p>
                </div>
              </Page>

              {/* 2. DEDICATION PAGE */}
              <Page className="paper-ivory text-[#1D2822] border border-[#C4A265]/35">
                <div className="relative w-full h-full p-8 flex flex-col justify-between text-center">
                  <div className="pointer-events-none absolute inset-4 border border-[#C4A265]/30" />
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#7A9182]">
                    Ex Libris • {config.recipientName}
                  </span>
                  <div className="my-auto space-y-4 px-2">
                    <svg className="w-16 h-7 mx-auto" viewBox="0 0 80 30" fill="none">
                      <path d="M5 15 Q40 2 75 15 Q40 28 5 15 Z" stroke="#183D2B" strokeWidth="0.9" fill="#7A9182" fillOpacity="0.16" />
                      <line x1="12" y1="15" x2="68" y2="15" stroke="#C4A265" strokeWidth="0.8" />
                    </svg>
                    <h3 className="font-serif-editorial italic text-3xl text-[#183D2B]">
                      {config.recipientName}
                    </h3>
                    <p className="font-serif-editorial text-lg text-[#5A655D] leading-relaxed">
                      “Pressed between cream linen and champagne gold — a quiet record of the warmth and joy you bring into this world.”
                    </p>
                    <p className="font-hand text-2xl text-[#183D2B]">
                      — {config.senderName}
                    </p>
                  </div>
                  <span className="text-[9px] uppercase tracking-[0.28em] text-[#7A9182]">
                    i
                  </span>
                </div>
              </Page>

              {/* 3. MULTI-PHOTO POLAROID PAGES WITH PRESSED FLOWERS & HIDDEN LETTERS */}
              {config.book.spreads.map((spread, idx) => {
                const photoA = allPhotos[idx * 2] || null;
                const photoB = allPhotos[idx * 2 + 1] || null;
                return (
                  <Page key={spread.id} className="paper-ivory text-[#1D2822] border border-[#C4A265]/35">
                    <div className="relative w-full h-full p-5 sm:p-6 flex flex-col justify-between">
                      <div className="pointer-events-none absolute inset-3 border border-[#C4A265]/25" />

                      <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-[#7A9182]">
                        <span>{spread.date}</span>
                        <span>0{idx + 1}</span>
                      </div>

                      {/* Two Overlapping Polaroids per Page + Pressed Botanical Sprig */}
                      <div className="relative my-2 flex-1 flex flex-col items-center justify-center gap-2">
                        <div className="relative w-[84%] bg-white p-2 pb-6 shadow-[0_8px_20px_rgba(24,61,43,0.12)] border border-[#E5DEC9] -rotate-2">
                          <span className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3 bg-[#EFE8D6]/90 border border-[#C4A265]/40" />
                          <div className="aspect-[16/10] bg-[#EFE8D6] overflow-hidden flex items-center justify-center">
                            {photoA ? (
                              <img src={photoA} alt={spread.heading} className="w-full h-full object-cover" loading="lazy" />
                            ) : (
                              <span className="font-serif-editorial italic text-sm text-[#7A9182]">
                                Polaroid {idx * 2 + 1}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="relative w-[76%] self-end bg-white p-2 pb-5 shadow-[0_8px_20px_rgba(24,61,43,0.12)] border border-[#E5DEC9] rotate-2 -mt-3">
                          <div className="aspect-[16/9] bg-[#E8DFCB] overflow-hidden flex items-center justify-center">
                            {photoB ? (
                              <img src={photoB} alt={spread.heading} className="w-full h-full object-cover" loading="lazy" />
                            ) : (
                              <span className="font-serif-editorial italic text-sm text-[#7A9182]">
                                Polaroid {idx * 2 + 2}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Pressed Botanical Flower Accent */}
                        <svg className="pointer-events-none absolute bottom-1 left-2 w-14 h-14 opacity-70" viewBox="0 0 60 60" fill="none">
                          <path d="M10 52 C22 36, 36 22, 48 10" stroke="#183D2B" strokeWidth="1" />
                          <ellipse cx="26" cy="34" rx="8" ry="4" transform="rotate(-35 26 34)" fill="#7A9182" fillOpacity="0.3" stroke="#183D2B" strokeWidth="0.7" />
                          <circle cx="48" cy="10" r="4" fill="#C4A265" fillOpacity="0.45" />
                        </svg>
                      </div>

                      {/* Caption & Optional Hidden Letter Slip */}
                      <div className="text-center space-y-1 relative z-10">
                        <h4 className="font-serif-editorial text-xl text-[#183D2B]">
                          {spread.heading}
                        </h4>
                        <p className="font-hand text-lg text-[#5A655D] leading-snug">
                          “{spread.handNote}”
                        </p>

                        {spread.hiddenLetter && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              luxuryAudio.playChime(1.2);
                              setOpenHiddenNote(spread.hiddenLetter);
                            }}
                            className="mt-1 inline-block px-3 py-1 bg-[#183D2B] text-[#E2C994] text-[9px] uppercase tracking-[0.22em] cursor-pointer hover:bg-[#102B1E]"
                          >
                            ✦ Open {spread.hiddenLetter.label}
                          </button>
                        )}
                      </div>
                    </div>
                  </Page>
                );
              })}

              {/* 4. FINAL PAGE — SURPRISE PHOTOGRAPH REVEAL */}
              <Page className="paper-ivory text-[#1D2822] border border-[#C4A265]/45">
                <div className="relative w-full h-full p-7 flex flex-col items-center justify-between text-center">
                  <div className="pointer-events-none absolute inset-4 border border-[#C4A265]/35" />
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#C4A265]">
                    Final Page Surprise
                  </span>

                  <div className="my-auto w-full space-y-4">
                    {!finalSurpriseRevealed ? (
                      <div className="p-6 bg-[#EFE8D6] border border-[#C4A265]/50 space-y-4">
                        <p className="font-serif-editorial italic text-2xl text-[#183D2B]">
                          A Surprise Photograph Awaits
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            luxuryAudio.playChime(1.3);
                            setFinalSurpriseRevealed(true);
                          }}
                          className="px-5 py-2.5 bg-[#183D2B] text-[#F8F4E8] text-[10px] uppercase tracking-[0.24em] cursor-pointer"
                        >
                          Reveal Final Portrait ✦
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="w-full aspect-[4/3] bg-white p-2 border border-[#C4A265] shadow-md overflow-hidden flex items-center justify-center">
                          {finalPhoto ? (
                            <img src={finalPhoto} alt="Final surprise" className="w-full h-full object-cover" />
                          ) : (
                            <div className="p-6 text-center">
                              <span className="text-2xl text-[#C4A265]">✦</span>
                              <p className="font-serif-editorial italic text-2xl text-[#183D2B] mt-2">
                                {config.book.finalSurpriseTitle}
                              </p>
                            </div>
                          )}
                        </div>
                        <p className="font-hand text-xl text-[#183D2B]">
                          “{config.book.finalSurpriseCaption}”
                        </p>
                      </div>
                    )}
                  </div>

                  <span className="text-[9px] uppercase tracking-[0.28em] text-[#7A9182]">
                    End of Volume I
                  </span>
                </div>
              </Page>

              {/* 5. BACK HARDCOVER */}
              <Page className="paper-linen-green border border-[#C4A265]/65">
                <div className="relative w-full h-full p-8 flex flex-col items-center justify-center text-center text-[#F8F4E8]">
                  <div className="pointer-events-none absolute inset-4 border border-[#C4A265]/35" />
                  <p className="font-serif-editorial italic text-4xl text-[#E2C994] mb-3">
                    Fin.
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#EFE8D6]/80">
                    Handcrafted for {config.recipientName}
                  </p>
                </div>
              </Page>
            </HTMLFlipBook>
          </div>

          {/* Book Controls */}
          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={flipPrev}
              disabled={pageIdx === 0}
              className="px-5 py-2 border border-[#C4A265]/60 text-[#183D2B] text-[10px] uppercase tracking-[0.22em] disabled:opacity-35 cursor-pointer hover:bg-[#C4A265]/15"
            >
              ← Previous
            </button>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#7A9182] min-w-[110px] text-center">
              {pageIdx === 0
                ? 'Front Cover'
                : totalPages > 0 && pageIdx >= totalPages - 1
                ? 'Back Cover'
                : `Page ${pageIdx}`}
            </span>
            <button
              type="button"
              onClick={flipNext}
              disabled={totalPages > 0 && pageIdx >= totalPages - 1}
              className="px-5 py-2 border border-[#C4A265]/60 text-[#183D2B] text-[10px] uppercase tracking-[0.22em] disabled:opacity-35 cursor-pointer hover:bg-[#C4A265]/15"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Unlock Chapter 5 CTA */}
        <div className="text-center mt-14">
          <button
            type="button"
            onClick={onUnlockNext}
            className="px-9 py-4 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-xs uppercase tracking-[0.26em] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            {isNextUnlocked ? 'Continue to Mystery Gifts ↓' : 'Unlock the Five Mystery Gifts ✦'}
          </button>
        </div>
      </div>

      {/* HIDDEN TUCKED LETTER MODAL */}
      <AnimatePresence>
        {openHiddenNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenHiddenNote(null)}
            className="fixed inset-0 z-50 bg-[#102B1E]/80 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ y: 20, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md paper-ivory double-gold-frame p-9 text-center space-y-4"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C4A265]">
                ✦ {openHiddenNote.label} Discovered
              </p>
              <p className="font-hand text-2xl sm:text-3xl text-[#183D2B] leading-relaxed">
                “{openHiddenNote.text}”
              </p>
              <button
                type="button"
                onClick={() => setOpenHiddenNote(null)}
                className="mt-2 px-6 py-2 bg-[#183D2B] text-[#F8F4E8] text-[10px] uppercase tracking-[0.24em] cursor-pointer"
              >
                Tuck Back Inside
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
