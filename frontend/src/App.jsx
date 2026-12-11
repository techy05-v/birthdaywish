import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { ROSEWOOD_CONFIG } from './config/rosewoodConfig';
import RosewoodLockScreen from './components/RosewoodLockScreen';
import RosewoodHero from './components/RosewoodHero';
import RosewoodPolaroidStack from './components/RosewoodPolaroidStack';
import RosewoodAlbum from './components/RosewoodAlbum';
import RosewoodLetter from './components/RosewoodLetter';
import RosewoodReasons from './components/RosewoodReasons';
import RosewoodCake from './components/RosewoodCake';
import { luxuryAudio } from './utils/audioHaptics';

export default function App() {
  const [config] = useState(ROSEWOOD_CONFIG);
  const [unlocked, setUnlocked] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const [polaroids, setPolaroids] = useState(ROSEWOOD_CONFIG.polaroids);

  useEffect(() => {
    document.title = `Happy Birthday, ${config.recipientName} — Rosewood Keepsake`;
  }, [config.recipientName]);

  const handleAddPhotos = useCallback((fileList) => {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith('image/')
    );
    if (files.length === 0) return;

    const urls = files.map((file) => URL.createObjectURL(file));
    setPolaroids((prev) => {
      const next = prev.map((p) => ({ ...p }));
      urls.forEach((url) => {
        const empty = next.find((p) => !p.src);
        if (empty) {
          empty.src = url;
        } else {
          next.push({
            id: `pol-up-${Date.now()}-${Math.random()}`,
            date: `Memory #${next.length + 1}`,
            title: 'A Favorite Moment',
            caption: 'Treasured forever.',
            src: url,
            tilt: next.length % 2 === 0 ? -2.5 : 2.5,
          });
        }
      });
      return next;
    });
    luxuryAudio.playChime(1.15);
  }, []);

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    luxuryAudio.setMuted(!next);
    if (next) luxuryAudio.startCinematicMusic();
  };

  const handleRelock = () => {
    luxuryAudio.stopCinematicMusic();
    setUnlocked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Analytics />
      <div className="min-h-screen bg-[#FDF1F3] text-[#3D0D18]">
      {/* 1. 4-DIGIT SECRET PASSCODE LOCK SCREEN */}
      <AnimatePresence>
        {!unlocked && (
          <RosewoodLockScreen
            config={config}
            coverPhoto={polaroids[0]?.src}
            onAddPhotos={handleAddPhotos}
            onUnlock={() => setUnlocked(true)}
          />
        )}
      </AnimatePresence>

      {/* UNLOCKED ROSEWOOD BIRTHDAY KEEPSAKE */}
      {unlocked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Minimal Red Rose Header */}
          <header className="sticky top-0 z-30 bg-[#FDF1F3]/90 backdrop-blur-md border-b border-[#9E132B]/20">
            <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
              <a
                href="#top"
                className="font-display-rose italic text-xl text-[#8C0F24]"
              >
                🌹 {config.recipientName}&apos;s Rose Keepsake
              </a>

              <nav className="hidden md:flex items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-[#754E56]">
                <a href="#polaroids" className="hover:text-[#6E1423]">Polaroids</a>
                <a href="#album" className="hover:text-[#6E1423]">Album</a>
                <a href="#letter" className="hover:text-[#6E1423]">Letter</a>
                <a href="#reasons" className="hover:text-[#6E1423]">Notes</a>
                <a href="#cake" className="hover:text-[#6E1423]">Cake</a>
              </nav>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMusic}
                  className="px-3.5 py-1.5 rounded-full border border-[#6E1423]/30 text-[10px] uppercase tracking-[0.2em] text-[#6E1423] hover:bg-[#6E1423] hover:text-[#FAF5EC] transition-colors cursor-pointer"
                >
                  {musicOn ? '♪ Music: On' : '♪ Music: Off'}
                </button>
                <button
                  type="button"
                  onClick={handleRelock}
                  className="hidden sm:inline-block px-3.5 py-1.5 rounded-full border border-[#C59B5F]/50 text-[10px] uppercase tracking-[0.2em] text-[#754E56] hover:text-[#6E1423] cursor-pointer"
                >
                  Lock
                </button>
              </div>
            </div>
          </header>

          <main>
            {/* 2. DREAMY CLOUDS, PINK BOW & FLOATING BALLOONS HERO */}
            <RosewoodHero config={config} />

            {/* 3. FIRST THINGS FIRST — CHOCOLATE STRAWBERRY CAKE */}
            <RosewoodCake config={config} />

            {/* 4. MOMENTS WITH YOU — INTERACTIVE POLAROID STACK */}
            <RosewoodPolaroidStack
              polaroids={polaroids}
              onAddPhotos={handleAddPhotos}
            />

            {/* 5. OUR LITTLE ALBUM — TURNING PHOTO BOOK */}
            <RosewoodAlbum config={config} polaroids={polaroids} />

            {/* 6. LINED NOTEBOOK LETTER */}
            <RosewoodLetter config={config} />

            {/* 7. LITTLE STICKY NOTES */}
            <RosewoodReasons config={config} />

            {/* WARM ROSEWOOD FOOTER */}
            <footer className="py-16 px-5 text-center border-t border-[#C59B5F]/35 bg-[#F3E8D8]/60 space-y-5">
              <span className="text-xl text-[#6E1423]">♥</span>
              <p className="font-display-rose italic text-2xl sm:text-4xl text-[#6E1423] max-w-2xl mx-auto leading-snug">
                “{config.closingQuote}”
              </p>
              <p className="font-hand text-2xl text-[#754E56]">
                Forever yours, {config.senderName}
              </p>
              <button
                type="button"
                onClick={handleRelock}
                className="mt-2 px-7 py-2.5 rounded-full border border-[#6E1423]/40 text-[#6E1423] hover:bg-[#6E1423] hover:text-[#FAF5EC] text-xs uppercase tracking-[0.22em] transition-colors cursor-pointer"
              >
                ↺ Lock Keepsake Again
              </button>
            </footer>
          </main>
        </motion.div>
      )}
      </div>
    </>
  );
}
