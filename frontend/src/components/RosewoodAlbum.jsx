import { forwardRef, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { luxuryAudio } from '../utils/audioHaptics';

const AlbumPage = forwardRef(function AlbumPage({ children, className = '' }, ref) {
  return (
    <div ref={ref} className={`w-full h-full overflow-hidden ${className}`}>
      {children}
    </div>
  );
});

export default function RosewoodAlbum({ config, polaroids }) {
  const bookRef = useRef(null);
  const [pageIdx, setPageIdx] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const flipNext = () => bookRef.current?.pageFlip()?.flipNext();
  const flipPrev = () => bookRef.current?.pageFlip()?.flipPrev();

  return (
    <section
      id="album"
      className="py-20 px-4 sm:px-8 bg-[#F3E8D8]/75 border-y border-[#C59B5F]/35"
    >
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#754E56] mb-2">
          Keepsake Scrapbook
        </p>
        <h2 className="font-display-rose italic text-4xl sm:text-5xl text-[#6E1423] mb-3">
          Our Turning Photo Album
        </h2>
        <p className="font-hand text-2xl text-[#754E56] mb-10">
          Drag any page corner or use the arrows to turn the pages
        </p>

        <div className="relative flex flex-col items-center">
          <div className="w-full flex justify-center">
            <HTMLFlipBook
              ref={bookRef}
              width={360}
              height={490}
              size="stretch"
              minWidth={270}
              maxWidth={430}
              minHeight={380}
              maxHeight={530}
              maxShadowOpacity={0.38}
              showCover={true}
              mobileScrollSupport={true}
              usePortrait={true}
              flippingTime={850}
              drawShadow={true}
              renderOnlyPageLengthChange={true}
              onFlip={(e) => {
                setPageIdx(e.data);
                luxuryAudio.playPageTurn();
              }}
              onInit={(e) => {
                setTotalPages(e.object?.getPageCount?.() || polaroids.length + 3);
              }}
              className="mx-auto drop-shadow-[0_24px_42px_rgba(77,12,23,0.2)]"
            >
              {/* Rosewood Velvet Cover */}
              <AlbumPage className="rosewood-velvet border border-[#C59B5F]/65 text-[#FAF5EC]">
                <div className="relative w-full h-full p-8 flex flex-col items-center justify-between text-center">
                  <div className="pointer-events-none absolute inset-4 border border-[#C59B5F]/45" />
                  <p className="text-[9px] uppercase tracking-[0.34em] text-[#E4B7B9] pt-2">
                    Rosewood Edition
                  </p>
                  <div className="my-auto space-y-4">
                    <span className="text-2xl text-[#C59B5F]">♥</span>
                    <h3 className="font-display-rose italic text-4xl text-[#FAF5EC] leading-tight">
                      The Story of<br />{config.recipientName}
                    </h3>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#E4B7B9]">
                      {config.birthdayDate}
                    </p>
                  </div>
                  <p className="font-hand text-xl text-[#E4B7B9]">
                    Turn cover to open →
                  </p>
                </div>
              </AlbumPage>

              {/* Dedication Page */}
              <AlbumPage className="rosewood-paper text-[#3B1820] border border-[#C59B5F]/35">
                <div className="relative w-full h-full p-8 flex flex-col justify-between text-center">
                  <div className="pointer-events-none absolute inset-4 border border-[#C59B5F]/30" />
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#754E56]">
                    Ex Libris
                  </span>
                  <div className="my-auto space-y-4">
                    <p className="font-display-rose italic text-3xl text-[#6E1423]">
                      For {config.recipientName}
                    </p>
                    <p className="font-serif-rose text-lg text-[#5E3740] leading-relaxed">
                      “A small book of warm memories, held together with love and meant to be opened whenever you want to smile.”
                    </p>
                    <p className="font-hand text-2xl text-[#6E1423]">
                      — {config.senderName}
                    </p>
                  </div>
                  <span className="text-xs text-[#C59B5F]">♥</span>
                </div>
              </AlbumPage>

              {/* Framed Memory Pages */}
              {polaroids.map((item, idx) => (
                <AlbumPage
                  key={item.id}
                  className="rosewood-paper text-[#3B1820] border border-[#C59B5F]/35"
                >
                  <div className="relative w-full h-full p-6 flex flex-col justify-between text-center">
                    <div className="pointer-events-none absolute inset-3.5 border border-[#C59B5F]/25" />

                    <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-[#754E56]">
                      <span>{item.date}</span>
                      <span>0{idx + 1}</span>
                    </div>

                    <div className="my-3 bg-white p-2.5 pb-6 border border-[#E6D6C3] shadow-md">
                      <div className="aspect-[4/4] bg-[#F3E8D8] overflow-hidden flex items-center justify-center">
                        {item.src ? (
                          <img
                            src={item.src}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="font-display-rose italic text-xl text-[#6E1423] p-4">
                            {item.title}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-display-rose text-xl text-[#6E1423]">
                        {item.title}
                      </h4>
                      <p className="font-hand text-xl text-[#5E3740] leading-snug">
                        “{item.caption}”
                      </p>
                    </div>
                  </div>
                </AlbumPage>
              ))}

              {/* Back Cover */}
              <AlbumPage className="rosewood-velvet border border-[#C59B5F]/65 text-[#FAF5EC]">
                <div className="relative w-full h-full p-8 flex flex-col items-center justify-center text-center">
                  <div className="pointer-events-none absolute inset-4 border border-[#C59B5F]/35" />
                  <span className="text-2xl text-[#C59B5F] mb-3">♥</span>
                  <p className="font-display-rose italic text-3xl text-[#FAF5EC]">
                    Forever &amp; Always
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#E4B7B9] mt-3">
                    Made with love by {config.senderName}
                  </p>
                </div>
              </AlbumPage>
            </HTMLFlipBook>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={flipPrev}
              disabled={pageIdx === 0}
              className="px-5 py-2 rounded-full border border-[#6E1423]/35 text-[#6E1423] hover:bg-[#6E1423] hover:text-[#FAF5EC] disabled:opacity-35 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              ← Prev
            </button>
            <span className="font-hand text-xl text-[#754E56] min-w-[100px]">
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
              className="px-5 py-2 rounded-full border border-[#6E1423]/35 text-[#6E1423] hover:bg-[#6E1423] hover:text-[#FAF5EC] disabled:opacity-35 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
