// ============================================================
// ROSEWOOD BIRTHDAY KEEPSAKE — CENTRAL CONFIGURATION
// Automatically loads all photos from src/assets/images/
// ============================================================

import image1 from '../assets/images/image1.jpg';
import image2 from '../assets/images/image2.jpg';
import image3 from '../assets/images/image3.jpg';
import image4 from '../assets/images/image4.jpg';
import image5 from '../assets/images/image5.jpg';
import image6 from '../assets/images/image6.jpg';
import image7 from '../assets/images/image7.jpg';
import image8 from '../assets/images/image8.jpg';
import image9 from '../assets/images/image9.jpg';
import image10 from '../assets/images/image10.jpg';

export const AUTO_PHOTOS = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
  image10,
];

const PHOTO_METADATA = [
  {
    date: 'Golden Hour',
    title: 'My Favorite Smile',
    caption: 'The kind of warmth that makes every ordinary day feel special.',
    tilt: -3.5,
  },
  {
    date: 'Late Evening',
    title: 'Unfiltered Laughter',
    caption: 'Still my absolute favorite sound in the entire world.',
    tilt: 2.8,
  },
  {
    date: 'Quiet Moments',
    title: 'The Day It All Began',
    caption: 'Hours that always feel like five minutes with you.',
    tilt: -2.2,
  },
  {
    date: 'Core Memory',
    title: 'My Whole Heart, One Frame',
    caption: 'A frame I want to remember forever.',
    tilt: 2.4,
  },
  {
    date: 'Sunlit Afternoon',
    title: 'Effortless Grace',
    caption: 'You make every place look brighter just by being there.',
    tilt: -2.6,
  },
  {
    date: 'Sweet Escape',
    title: 'Little Everyday Magic',
    caption: 'Moments I wish I could pause and replay.',
    tilt: 2.1,
  },
  {
    date: 'Pure Joy',
    title: 'Favorite Person',
    caption: 'So grateful for every laugh we share.',
    tilt: -1.8,
  },
  {
    date: 'Timeless',
    title: 'Forever in Gold',
    caption: 'One of my all-time favorite photos of you.',
    tilt: 2.6,
  },
  {
    date: 'Cherished',
    title: 'Always Smiling',
    caption: 'Never ever lose this spark.',
    tilt: -2.4,
  },
  {
    date: 'Always & Forever',
    title: 'To Your Brightest Year',
    caption: 'Here is to every beautiful chapter waiting ahead.',
    tilt: 1.8,
  },
];

export const ROSEWOOD_CONFIG = {
  // Secret 4-digit passcode for the opening lock screen
  passcode: '2411',
  passcodeHint: 'Hint: Try 2411 (or your special date)',

  recipientName: 'Anitta',
  senderName: 'Always Yours',
  birthdayDate: 'Happy Birthday, Anitta',
  heroSubtitle: 'A little keepsake made with all my heart.',
  heroNote:
    'Every smile you share, every quiet moment we have spent together, and every memory tucked inside these pages is a reminder of how lucky the world is to have you in it.',

  polaroids:
    AUTO_PHOTOS.length > 0
      ? AUTO_PHOTOS.map((src, idx) => {
          const meta = PHOTO_METADATA[idx % PHOTO_METADATA.length];
          return {
            id: `pol-${idx + 1}`,
            date: meta.date,
            title: meta.title,
            caption: meta.caption,
            src,
            tilt: meta.tilt,
          };
        })
      : PHOTO_METADATA.slice(0, 5).map((meta, idx) => ({
          id: `pol-${idx + 1}`,
          ...meta,
          src: null,
        })),

  reasons: [
    {
      num: '01',
      title: 'Your Gentle Heart',
      note: 'You notice the smallest things and care for people in the quietest, most thoughtful ways.',
    },
    {
      num: '02',
      title: 'Your Contagious Laughter',
      note: 'You can turn the dullest afternoon into a memory we will laugh about for years.',
    },
    {
      num: '03',
      title: 'Your Unmatched Grace',
      note: 'Even on hard days, you carry yourself with warmth, kindness, and quiet strength.',
    },
    {
      num: '04',
      title: 'Our 2 AM Conversations',
      note: 'Every honest talk, voice note, and shared silence with you feels effortlessly like home.',
    },
    {
      num: '05',
      title: 'The Light You Bring',
      note: 'Simply having you in a room makes everything feel softer, calmer, and brighter.',
    },
    {
      num: '06',
      title: 'Simply Being You',
      note: 'Never change a single thing — there is truly nobody else in this world like you.',
    },
  ],

  letter: {
    salutation: 'My Dearest',
    body: `Happy Birthday to the person who makes life infinitely sweeter just by being in it.

I wanted to make you something you could open whenever you need a reminder of how deeply loved and appreciated you are. Thank you for every shared laugh, every comforting word, and every memory we have built side by side.

May this new year wrap you in peace, surprise you with unexpected joy, and bring every single wish your heart has been quietly holding.`,
    closing: 'With all my love,',
  },

  closingQuote:
    'Of all the beautiful things in this world, never forget that you are one of them.',
};
