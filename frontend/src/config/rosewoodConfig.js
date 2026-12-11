// ============================================================
// ROSEWOOD BIRTHDAY KEEPSAKE — CENTRAL CONFIGURATION
// Edit the passcode, name, photos, reasons, and letter here!
// Any photos dropped into src/assets/photos/ load automatically.
// ============================================================

const folderPhotos = import.meta.glob(
  '../assets/photos/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG,WEBP,GIF}',
  { eager: true, import: 'default' }
);

export const AUTO_PHOTOS = Object.entries(folderPhotos)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

export const ROSEWOOD_CONFIG = {
  // Secret 4-digit passcode for the opening lock screen
  passcode: '2411',
  passcodeHint: 'Hint: Try 2411 (or your special date)',

  recipientName: 'Alexa',
  senderName: 'Always Yours',
  birthdayDate: 'Happy Birthday, Alexa',
  heroSubtitle: 'A little keepsake made with all my heart.',
  heroNote:
    'Every smile you share, every quiet moment we have spent together, and every memory tucked inside these pages is a reminder of how lucky the world is to have you in it.',

  polaroids: [
    {
      id: 'pol-1',
      date: 'Golden Hour',
      title: 'My Favorite Smile',
      caption: 'The kind of warmth that makes every ordinary day feel special.',
      src: AUTO_PHOTOS[0] || 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
      tilt: -4,
    },
    {
      id: 'pol-2',
      date: 'Late Evening',
      title: 'Unfiltered Laughter',
      caption: 'Still my absolute favorite sound in the entire world.',
      src: AUTO_PHOTOS[1] || 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=80',
      tilt: 3,
    },
    {
      id: 'pol-3',
      date: 'Quiet Moments',
      title: 'Coffee & Long Talks',
      caption: 'Hours that always feel like five minutes with you.',
      src: AUTO_PHOTOS[2] || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
      tilt: -2.5,
    },
    {
      id: 'pol-4',
      date: 'Core Memory',
      title: 'Timeless & Rare',
      caption: 'A frame I want to remember forever.',
      src: AUTO_PHOTOS[3] || 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
      tilt: 2.5,
    },
    {
      id: 'pol-5',
      date: 'Always & Forever',
      title: 'To Your Brightest Year',
      caption: 'Here is to every beautiful chapter waiting ahead.',
      src: AUTO_PHOTOS[4] || 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
      tilt: -1.5,
    },
  ],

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
