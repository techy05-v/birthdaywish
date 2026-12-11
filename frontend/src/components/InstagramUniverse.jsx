import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { luxuryAudio, triggerHaptic } from '../utils/audioHaptics';

export default function InstagramUniverse({
  config,
  portraitUrl,
  posts,
  onAddPhotos,
  onToggleLike,
  onUnlockNext,
  isNextUnlocked,
}) {
  const [activeTab, setActiveTab] = useState('grid'); // 'grid' | 'reels'
  const [activeStory, setActiveStory] = useState(null);
  const [viewerIndex, setViewerIndex] = useState(null);
  const [revealedSecrets, setRevealedSecrets] = useState({});
  const [heartBurstId, setHeartBurstId] = useState(null);

  const fileInputRef = useRef(null);
  const lastTapRef = useRef({});
  const initial = config.recipientName.charAt(0).toUpperCase();

  const handleTileTap = (post, idx) => {
    const now = Date.now();
    const prev = lastTapRef.current[post.id] || 0;
    lastTapRef.current[post.id] = now;

    if (now - prev < 320) {
      // Double-tap to like with animated champagne heart!
      if (!post.liked) onToggleLike(post.id);
      triggerHaptic([15, 25]);
      luxuryAudio.playChime(1.15);
      setHeartBurstId(post.id);
      setTimeout(() => setHeartBurstId(null), 850);
    } else {
      setViewerIndex(idx);
    }
  };

  const revealSecret = (postId) => {
    luxuryAudio.playChime(1.25);
    setRevealedSecrets((prev) => ({ ...prev, [postId]: true }));
  };

  return (
    <section
      id="instagram"
      className="py-24 px-5 sm:px-8 bg-[#EFE8D6]/75 border-y border-[#C4A265]/30"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => {
          onAddPhotos(e.target.files);
          e.target.value = '';
        }}
        className="hidden"
      />

      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#7A9182]">
            Chapter III • Private Visual Archive
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#183D2B] font-light">
            The Memory Universe
          </h2>
        </div>

        {/* Luxury Editorial Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-8 max-w-3xl mx-auto pb-10 mb-10 border-b border-[#C4A265]/35">
          <div className="w-28 h-28 rounded-full p-1 border border-[#C4A265] bg-[#FAF7EE] shrink-0 overflow-hidden">
            {portraitUrl ? (
              <img
                src={portraitUrl}
                alt={config.recipientName}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-[#183D2B] text-[#E2C994] flex items-center justify-center font-display-serif text-4xl">
                {initial}
              </div>
            )}
          </div>

          <div className="text-center md:text-left space-y-3 flex-1">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#183D2B]">
                {config.handle}
              </h3>
              <span className="text-[#C4A265]" title="Birthday Icon">
                ✦
              </span>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-1.5 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-[10px] uppercase tracking-[0.22em] cursor-pointer transition-colors"
              >
                + Add Photos
              </button>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-6 text-xs sm:text-sm text-[#5A655D]">
              <span>
                <strong className="text-[#183D2B] font-semibold">{posts.length}</strong> memories
              </span>
              <span>
                <strong className="text-[#183D2B] font-semibold">∞</strong> smiles
              </span>
              <span>
                <strong className="text-[#183D2B] font-semibold">1</strong> icon
              </span>
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#183D2B]">
              {config.recipientName} • Birthday Edition
            </p>
            <p className="text-xs sm:text-sm text-[#5A655D] font-light max-w-lg">
              {config.instagram.bio}
            </p>
          </div>
        </div>

        {/* Stories & Story Highlights */}
        <div className="flex items-center justify-center flex-wrap gap-6 sm:gap-9 mb-10">
          {config.instagram.stories.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => {
                luxuryAudio.playChime(1.05);
                setActiveStory(story);
              }}
              className="group flex flex-col items-center gap-2 cursor-pointer focus:outline-none"
            >
              <span className="w-16 h-16 sm:w-18 sm:h-18 rounded-full p-1 border border-[#C4A265] bg-[#FAF7EE] group-hover:-translate-y-1 transition-transform">
                <span className="w-full h-full rounded-full bg-[#183D2B] text-[#E2C994] flex items-center justify-center font-serif-editorial italic text-xl">
                  {story.label.charAt(0)}
                </span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#183D2B]">
                {story.label}
              </span>
            </button>
          ))}
        </div>

        {/* Feed / Vertical Reels Tabs */}
        <div className="flex items-center justify-center gap-8 border-t border-[#C4A265]/30 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab('grid')}
            className={`pt-4 pb-2 text-[11px] uppercase tracking-[0.26em] border-t-2 -mt-[1px] transition-colors cursor-pointer ${
              activeTab === 'grid'
                ? 'border-[#183D2B] text-[#183D2B] font-semibold'
                : 'border-transparent text-[#7A9182] hover:text-[#183D2B]'
            }`}
          >
            Editorial Grid
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reels')}
            className={`pt-4 pb-2 text-[11px] uppercase tracking-[0.26em] border-t-2 -mt-[1px] transition-colors cursor-pointer ${
              activeTab === 'reels'
                ? 'border-[#183D2B] text-[#183D2B] font-semibold'
                : 'border-transparent text-[#7A9182] hover:text-[#183D2B]'
            }`}
          >
            Vertical Reels
          </button>
        </div>

        {activeTab === 'grid' ? (
          /* THREE-COLUMN LUXURY MAGAZINE PHOTO GRID */
          <>
            <p className="text-center text-[11px] uppercase tracking-[0.2em] text-[#7A9182] mb-5">
              Tap to view full screen • Double-tap any photograph to like • Look for hidden ✦ secrets
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {posts.map((post, idx) => {
                const thumb = post.photos?.[0];
                return (
                  <div
                    key={post.id}
                    onClick={() => handleTileTap(post, idx)}
                    className="group relative aspect-square bg-[#FAF7EE] border border-[#C4A265]/35 overflow-hidden cursor-pointer select-none"
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full p-3 sm:p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br from-[#FAF7EE] to-[#E8DFCB]">
                        <span className="text-[9px] uppercase tracking-[0.26em] text-[#C4A265] mb-1">
                          {post.plate}
                        </span>
                        <p className="font-serif-editorial italic text-base sm:text-2xl text-[#183D2B]">
                          {post.title}
                        </p>
                      </div>
                    )}

                    {/* Carousel / Secret Message Subtle Corner Badges */}
                    <div className="absolute top-2 right-2 flex items-center gap-1.5">
                      {post.isCarousel && (
                        <span
                          title="Multiple-photo carousel"
                          className="px-1.5 py-0.5 bg-[#183D2B]/80 text-[#F8F4E8] text-[9px] tracking-widest"
                        >
                          ❐
                        </span>
                      )}
                      {post.secretMessage && (
                        <span
                          title="Contains a hidden message"
                          className="px-1.5 py-0.5 bg-[#C4A265]/90 text-[#183D2B] text-[9px]"
                        >
                          ✦
                        </span>
                      )}
                    </div>

                    {/* Hover Editorial Overlay */}
                    <div className="absolute inset-0 bg-[#183D2B]/75 text-[#F8F4E8] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center">
                      <span className="text-xs tracking-[0.18em] text-[#E2C994] mb-1">
                        {post.liked ? '♥' : '♡'} {post.likes}
                      </span>
                      <p className="hidden sm:block font-serif-editorial italic text-lg leading-snug">
                        {post.title}
                      </p>
                    </div>

                    {/* Double-Tap Animated Heart Burst */}
                    <AnimatePresence>
                      {heartBurstId === post.id && (
                        <motion.div
                          initial={{ scale: 0.3, opacity: 0 }}
                          animate={{ scale: 1.35, opacity: 1 }}
                          exit={{ scale: 1.8, opacity: 0 }}
                          transition={{ duration: 0.45 }}
                          className="pointer-events-none absolute inset-0 flex items-center justify-center"
                        >
                          <span className="text-5xl text-[#F8F4E8] drop-shadow-[0_6px_18px_rgba(24,61,43,0.65)]">
                            ♥
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* FULL-SCREEN-STYLE VERTICAL REELS WITH SWIPER & MUSIC */
          <div className="max-w-sm mx-auto">
            <div className="h-[540px] border border-[#C4A265]/60 bg-[#183D2B] shadow-[0_28px_70px_rgba(24,61,43,0.2)] overflow-hidden">
              <Swiper
                direction="vertical"
                modules={[Pagination]}
                pagination={{ clickable: true }}
                className="w-full h-full"
                onSlideChange={() => luxuryAudio.playChime(1.02)}
              >
                {config.instagram.reels.map((reel, idx) => (
                  <SwiperSlide key={reel.id}>
                    <div className="relative w-full h-full flex flex-col justify-between p-7 text-[#F8F4E8] bg-gradient-to-b from-[#102B1E] via-[#183D2B] to-[#0D2117]">
                      {reel.photo && (
                        <img
                          src={reel.photo}
                          alt={reel.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-40"
                        />
                      )}
                      <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#E2C994]">
                        <span>Reel 0{idx + 1}</span>
                        <span>Swipe Up ↑</span>
                      </div>

                      <div className="relative z-10 my-auto text-center space-y-3">
                        <span className="text-[#C4A265] text-xl">✦</span>
                        <h3 className="font-serif-editorial italic text-4xl text-[#F8F4E8]">
                          {reel.title}
                        </h3>
                        <p className="text-xs text-[#EFE8D6]/85 font-light max-w-xs mx-auto">
                          {reel.subtitle}
                        </p>
                      </div>

                      <div className="relative z-10 pt-4 border-t border-[#C4A265]/30 flex items-center justify-between text-[10px] tracking-[0.18em] text-[#E2C994]">
                        <span>♪ {reel.audioLabel}</span>
                        <button
                          type="button"
                          onClick={() => luxuryAudio.startCinematicMusic()}
                          className="underline cursor-pointer"
                        >
                          Play Audio
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        )}

        {/* Unlock Next Chapter CTA */}
        <div className="text-center mt-14">
          <button
            type="button"
            onClick={onUnlockNext}
            className="px-9 py-4 bg-[#183D2B] hover:bg-[#102B1E] text-[#F8F4E8] text-xs uppercase tracking-[0.26em] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            {isNextUnlocked ? 'Continue to the Memory Book ↓' : 'Unlock the Luxury Memory Book ✦'}
          </button>
        </div>
      </div>

      {/* FULL-SCREEN SWIPEABLE PHOTO VIEWER MODAL (WITH CAROUSEL & SECRET MESSAGE) */}
      <AnimatePresence>
        {viewerIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewerIndex(null)}
            className="fixed inset-0 z-50 bg-[#102B1E]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl paper-ivory border border-[#C4A265] shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setViewerIndex(null)}
                aria-label="Close photo viewer"
                className="absolute top-3 right-3 z-30 w-9 h-9 bg-[#FAF7EE]/90 border border-[#C4A265]/60 text-[#183D2B] text-xs cursor-pointer"
              >
                ✕
              </button>

              <Swiper
                initialSlide={viewerIndex}
                modules={[Navigation]}
                navigation
                className="w-full"
              >
                {posts.map((post) => {
                  const slides = post.photos?.length ? post.photos : [null];
                  return (
                    <SwiperSlide key={post.id}>
                      <div className="grid grid-cols-1 md:grid-cols-12">
                        {/* Left: Single or Multi-Photo Carousel */}
                        <div className="md:col-span-7 bg-[#EFE8D6] min-h-[340px] sm:min-h-[460px] flex items-center justify-center">
                          {slides.length > 1 ? (
                            <Swiper
                              modules={[Pagination]}
                              pagination={{ clickable: true }}
                              nested={true}
                              className="w-full h-full min-h-[340px] sm:min-h-[460px]"
                            >
                              {slides.map((src, sIdx) => (
                                <SwiperSlide key={sIdx}>
                                  <div className="w-full h-[340px] sm:h-[460px] flex items-center justify-center">
                                    {src ? (
                                      <img
                                        src={src}
                                        alt={`${post.title} ${sIdx + 1}`}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <div className="p-8 text-center">
                                        <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A265]">
                                          {post.plate} • Slide {sIdx + 1}
                                        </p>
                                        <p className="font-serif-editorial italic text-3xl text-[#183D2B] mt-2">
                                          {post.title}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                </SwiperSlide>
                              ))}
                            </Swiper>
                          ) : slides[0] ? (
                            <img
                              src={slides[0]}
                              alt={post.title}
                              className="w-full h-[340px] sm:h-[460px] object-cover"
                            />
                          ) : (
                            <div className="p-8 text-center">
                              <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A265]">
                                {post.plate}
                              </p>
                              <p className="font-serif-editorial italic text-3xl text-[#183D2B] mt-2">
                                {post.title}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Right: Editorial Details, Likes & Secret Message */}
                        <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5">
                          <div>
                            <div className="pb-4 border-b border-[#C4A265]/30 mb-4">
                              <p className="text-xs font-semibold text-[#183D2B]">
                                {config.handle}
                              </p>
                              <p className="text-[11px] text-[#7A9182]">{post.location}</p>
                            </div>

                            <p className="font-serif-editorial text-xl text-[#1D2822] leading-relaxed">
                              {post.caption}
                            </p>
                            <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A9182] mt-2">
                              {post.date}
                            </p>

                            {/* Hidden Secret Message Easter Egg inside select photos */}
                            {post.secretMessage && (
                              <div className="mt-5 pt-4 border-t border-[#C4A265]/25">
                                {revealedSecrets[post.id] ? (
                                  <p className="font-hand text-xl text-[#183D2B] bg-[#EFE8D6] p-3 border border-[#C4A265]/40">
                                    ✦ {post.secretMessage}
                                  </p>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => revealSecret(post.id)}
                                    className="text-[11px] uppercase tracking-[0.22em] text-[#C4A265] hover:text-[#183D2B] transition-colors cursor-pointer"
                                  >
                                    ✦ A secret message is hidden in this photo — tap to reveal
                                  </button>
                                )}
                              </div>
                            )}

                            <div className="mt-5 space-y-2 text-xs text-[#5A655D]">
                              {post.comments.map((c, i) => (
                                <p key={i}>
                                  <strong className="text-[#183D2B]">@{c.user}</strong> {c.text}
                                </p>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-[#C4A265]/30 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => {
                                onToggleLike(post.id);
                                luxuryAudio.playChime(1.1);
                              }}
                              className={`px-4 py-1.5 border text-xs tracking-widest cursor-pointer transition-colors ${
                                post.liked
                                  ? 'bg-[#183D2B] border-[#183D2B] text-[#E2C994]'
                                  : 'border-[#C4A265]/60 text-[#183D2B]'
                              }`}
                            >
                              {post.liked ? '♥' : '♡'} {post.likes}
                            </button>
                            <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A9182]">
                              Swipe ← / →
                            </span>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STORY HIGHLIGHT FULL-SCREEN MODAL */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStory(null)}
            className="fixed inset-0 z-50 bg-[#102B1E]/85 backdrop-blur-md flex items-center justify-center p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md paper-linen-green border border-[#C4A265] p-10 sm:p-12 text-center text-[#F8F4E8]"
            >
              <div className="h-[2px] w-full bg-[#C4A265]/30 mb-8 overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 5, ease: 'linear' }}
                  className="h-full bg-[#E2C994]"
                />
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="absolute top-4 right-4 text-[#E2C994] text-sm cursor-pointer"
              >
                ✕
              </button>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#E2C994]">
                {activeStory.date} • {activeStory.label}
              </p>
              <h3 className="font-serif-editorial italic text-4xl text-[#F8F4E8] mt-3 mb-5">
                {activeStory.title}
              </h3>
              <p className="font-serif-editorial text-xl text-[#EFE8D6] leading-relaxed">
                “{activeStory.caption}”
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
