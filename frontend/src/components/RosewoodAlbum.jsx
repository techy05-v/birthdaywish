import { forwardRef, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { luxuryAudio } from '../utils/audioHaptics';
import floralGarlandImg from '../assets/floral-garland.webp';

const AlbumPage = forwardRef(function AlbumPage({ children, className = '' }, ref) {
  return (
    <div ref={ref} className={`w-full h-full overflow-hidden ${className}`}>
      {children}
    </div>
  );
});

export default function RosewoodAlbum({ polaroids }) {
  const bookRef = useRef(null);
  const [pageIdx, setPageIdx] = useState(0);

  const total = polaroids.length;

  const goToPage = (idx) => {
    bookRef.current?.pageFlip()?.flip(idx);
  };

  return (
    <section
      id="album"
      className="relative py-24 px-5 sm:px-8 bg-[#FCF6F3] overflow-hidden text-center select-none"
    >
      {/* Soft Rose Floral Bloom Peeking from Top-Left Corner */}
      <img
        src={floralGarlandImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-14 w-44 sm:w-64 opacity-85 -rotate-12"
      />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Handwritten Crimson Eyebrow */}
        <p className="font-hand text-2xl sm:text-3xl text-[#A81D38] mb-1">
          turn the pages of us
        </p>

        {/* Classic Italic Serif Heading */}
        <h2 className="font-display-rose italic text-4xl sm:text-5xl text-[#3B171D] font-normal">
          Our Little Album
        </h2>

        {/* Delicate Hairline + Diamond Divider */}
        <div className="flex items-center justify-center gap-3 mt-4 mb-10">
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
          <span className="w-2 h-2 rotate-45 bg-[#D48394]" />
          <span className="w-12 h-[1px] bg-[#DFAAB4]" />
        </div>

        {/* Clean Crisp White Real-Book PageFlip Container */}
        <div className="w-full max-w-[340px] sm:max-w-[380px] mx-auto flex justify-center">
          <HTMLFlipBook
            ref={bookRef}
            width={340}
            height={460}
            size="stretch"
            minWidth={280}
            maxWidth={380}
            minHeight={390}
            maxHeight={500}
            maxShadowOpacity={0.28}
            showCover={false}
            mobileScrollSupport={true}
            usePortrait={true}
            flippingTime={780}
            drawShadow={true}
            renderOnlyPageLengthChange={true}
            onFlip={(e) => {
              setPageIdx(e.data);
              luxuryAudio.playPageTurn();
            }}
            className="mx-auto rounded-2xl shadow-[0_22px_50px_rgba(92,28,42,0.12)]"
          >
            {polaroids.map((item, idx) => (
              <AlbumPage
                key={item.id}
                className="bg-white rounded-2xl border border-[#F3E5E7]"
              >
                <div className="w-full h-full p-3.5 pb-4 flex flex-col justify-between bg-white">
                  {/* Large Rounded Edge-to-Edge Photo */}
                  <div className="w-full flex-1 min-h-0 rounded-xl overflow-hidden bg-[#F7E8EC] flex items-center justify-center">
                    {item.src ? (
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="p-6 text-center space-y-2">
                        <span className="text-3xl text-[#BE1F3E] block">♥</span>
                        <p className="font-display-rose italic text-2xl text-[#3B171D]">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#8C5B66]">
                          Add her photos above to fill this page
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Bottom Row: Handwritten Caption Left + Fraction Counter Right */}
                  <div className="pt-3 px-1.5 flex items-baseline justify-between gap-3">
                    <p className="font-hand text-xl sm:text-2xl text-[#4D2029] text-left truncate">
                      {item.caption.toLowerCase()}
                    </p>
                    <span className="text-xs text-[#A88990] font-medium shrink-0">
                      {idx + 1}/{total}
                    </span>
                  </div>
                </div>
              </AlbumPage>
            ))}
          </HTMLFlipBook>
        </div>

        {/* Crimson Pill & Rose Dots Pagination */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {polaroids.map((p, idx) => {
            const active = idx === pageIdx;
            return (
              <button
                key={p.id}
                type="button"
                aria-label={`Turn to page ${idx + 1}`}
                onClick={() => goToPage(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-7 bg-[#B81E3B]' : 'w-1.5 bg-[#DFB0BA] hover:bg-[#C97B8C]'
                }`}
              />
            );
          })}
        </div>

        {/* Handwritten Page-Corner Whisper */}
        <p className="mt-4 font-hand text-xl sm:text-2xl text-[#8A505C]">
          drag the page corners, just like a real book
        </p>
      </div>
    </section>
  );
}
