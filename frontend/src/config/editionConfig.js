// Centralized Configuration for the Quiet-Luxury Birthday Edition
// Drop her photos into src/assets/photos/ to auto-populate the portrait, Instagram grid, memory book & finale montage!

const folderPhotoModules = import.meta.glob(
  '../assets/photos/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG,WEBP,GIF}',
  { eager: true, import: 'default' }
);

export const AUTO_PHOTOS = Object.entries(folderPhotoModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

export const EDITION_CONFIG = {
  recipientName: 'Aurelia',
  senderName: 'Your Favorite Person',
  handle: '@aurelia.archive',
  editionNumber: 'PRIVATE EDITION N° 01',
  portrait: AUTO_PHOTOS[0] || '',

  invitation: {
    message: 'A little something for someone truly special.',
  },

  reveal: {
    tagline: 'Today, the world celebrates you.',
    dedication:
      'In a hurried world, your quiet grace, radiant laughter, and thoughtful heart remain genuinely timeless. Step gently inside — every chapter holds a surprise made only for you.',
  },

  instagram: {
    bio: 'Collected in ivory linen, forest green & champagne gold — a private visual archive honoring timeless portraits, sunlit afternoons, and unforgettable chapters.',
    stories: [
      {
        id: 'st-1',
        label: 'Grace',
        title: 'Effortless Presence',
        caption: 'You step into an ordinary afternoon and quietly turn it into a memory worth framing.',
        date: 'Highlight I',
      },
      {
        id: 'st-2',
        label: 'Laughter',
        title: 'Unfiltered Joy',
        caption: 'Still my absolute favorite sound in the entire world.',
        date: 'Highlight II',
      },
      {
        id: 'st-3',
        label: 'Travels',
        title: 'Golden Horizons',
        caption: 'Every road feels lighter and infinitely more memorable with you beside me.',
        date: 'Highlight III',
      },
      {
        id: 'st-4',
        label: 'Wishes',
        title: 'The Year Ahead',
        caption: 'May serenity, wonder, and every quiet dream find you effortlessly this year.',
        date: 'Highlight IV',
      },
    ],
    posts: [
      {
        id: 'p-1',
        plate: 'PLATE 01',
        title: 'Golden Hour Portrait',
        location: 'Sunlit Terrace',
        date: 'Chapter I • Autumn',
        caption: 'A frame that captures the effortless warmth you carry into every room.',
        likes: 148,
        isCarousel: true,
        secretMessage: 'Secret note: This is the exact smile that brightens my worst days.',
        photos: [AUTO_PHOTOS[0] || null, AUTO_PHOTOS[1] || null],
        comments: [{ user: 'maison', text: 'Timeless elegance in every detail.' }],
      },
      {
        id: 'p-2',
        plate: 'PLATE 02',
        title: 'Midnight Laughter',
        location: 'Candlelit Table',
        date: 'Chapter II • Winter',
        caption: 'Laughing until the hours disappeared — the kind of evening you never forget.',
        likes: 162,
        isCarousel: false,
        secretMessage: null,
        photos: [AUTO_PHOTOS[1] || null],
        comments: [{ user: 'bestie', text: 'Still makes me smile every single time.' }],
      },
      {
        id: 'p-3',
        plate: 'PLATE 03',
        title: 'Botanical Afternoon',
        location: 'The Conservatory',
        date: 'Chapter III • Spring',
        caption: 'Surrounded by greenery and soft light, yet you outshine it all.',
        likes: 139,
        isCarousel: false,
        secretMessage: 'Hidden whisper: You are rarer than you will ever realize.',
        photos: [AUTO_PHOTOS[2] || null],
        comments: [{ user: 'editorial', text: 'Belongs in a gallery.' }],
      },
      {
        id: 'p-4',
        plate: 'PLATE 04',
        title: 'Coffee & Conversations',
        location: 'Corner Café',
        date: 'Chapter IV • Morning',
        caption: 'Two warm cups and hours of talking about everything and nothing.',
        likes: 151,
        isCarousel: true,
        secretMessage: null,
        photos: [AUTO_PHOTOS[3] || null, AUTO_PHOTOS[4] || null],
        comments: [{ user: 'bestie', text: 'Our favorite ritual.' }],
      },
      {
        id: 'p-5',
        plate: 'PLATE 05',
        title: 'Sunlit Escape',
        location: 'Coastal Drive',
        date: 'Chapter V • Summer',
        caption: 'Windows down, favorite songs playing, and pure peace.',
        likes: 174,
        isCarousel: false,
        secretMessage: 'Secret memory: I still remember every song we played on this day.',
        photos: [AUTO_PHOTOS[4] || null],
        comments: [{ user: 'maison', text: 'Take us back here.' }],
      },
      {
        id: 'p-6',
        plate: 'PLATE 06',
        title: 'Main Character Era',
        location: 'Evening Gala',
        date: 'Chapter VI • Tonight',
        caption: 'May this brand-new chapter be your most luminous one yet.',
        likes: 189,
        isCarousel: false,
        secretMessage: null,
        photos: [AUTO_PHOTOS[5] || null],
        comments: [{ user: 'bestie', text: 'Happy Birthday, icon.' }],
      },
    ],
    reels: [
      {
        id: 'r-1',
        title: 'Golden Hour in Motion',
        subtitle: 'A quiet reel of sunlit smiles & champagne moments',
        audioLabel: 'Original Sound • Soft Piano Prelude',
        photo: AUTO_PHOTOS[0] || null,
      },
      {
        id: 'r-2',
        title: 'The Art of Laughter',
        subtitle: 'Every candid second that turned into a core memory',
        audioLabel: 'Original Sound • Midnight Strings',
        photo: AUTO_PHOTOS[1] || null,
      },
      {
        id: 'r-3',
        title: 'To Your Brightest Year',
        subtitle: 'Celebrating the quiet magic of being you',
        audioLabel: 'Original Sound • Birthday Waltz',
        photo: AUTO_PHOTOS[2] || null,
      },
    ],
  },

  book: {
    title: 'A Collection of Beautiful Moments.',
    spreads: [
      {
        id: 'sp-1',
        date: 'Volume I • Pages 01–02',
        heading: 'Where Warmth Begins',
        caption: 'Two snapshots of effortless grace and laughter.',
        handNote: 'Always my favorite frame.',
        hiddenLetter: {
          label: 'Tucked Note',
          text: 'You found a hidden note between the pages! Thank you for always making life feel softer and infinitely brighter.',
        },
      },
      {
        id: 'sp-2',
        date: 'Volume I • Pages 03–04',
        heading: 'Sunlit Afternoons',
        caption: 'Pressed leaves, quiet coffee talks, and golden skies.',
        handNote: 'Time slows down with you.',
        hiddenLetter: null,
      },
      {
        id: 'sp-3',
        date: 'Volume I • Pages 05–06',
        heading: 'Timeless Chapters',
        caption: 'Moments we will still smile about decades from now.',
        handNote: 'Forever in gold.',
        hiddenLetter: {
          label: 'Secret Slip',
          text: 'Another hidden note: No matter how many years pass, I will always be cheering the loudest for you.',
        },
      },
    ],
    finalSurpriseTitle: 'The Final Surprise Portrait',
    finalSurpriseCaption: 'Reserved for the last page — because the best is always saved for last.',
  },

  gifts: [
    {
      id: 'gift-1',
      number: 'I',
      label: 'Coffret I',
      type: 'photos',
      title: 'A Hidden Photo Collection',
      description: 'Three tucked-away snapshots chosen just for your birthday.',
    },
    {
      id: 'gift-2',
      number: 'II',
      label: 'Coffret II',
      type: 'video',
      title: 'A Personalized Birthday Reel',
      description: 'A quiet cinematic tribute made exclusively for you.',
      videoUrl: '', // Optional: set to '/videos/birthday.mp4' if you have a video file
    },
    {
      id: 'gift-3',
      number: 'III',
      label: 'Coffret III',
      type: 'message',
      title: 'A Heartfelt Message',
      content:
        'If I could wrap peace, laughter, and every bright morning into a single box, I would hand it to you today. Thank you for being the most genuine, unforgettable presence in my life.',
    },
    {
      id: 'gift-4',
      number: 'IV',
      label: 'Coffret IV',
      type: 'reasons',
      title: 'Why You Are Truly Special',
      reasons: [
        'Your kindness is quiet, effortless, and deeply felt by everyone around you.',
        'You turn ordinary errands and coffee runs into memories worth keeping.',
        'Your honesty and loyalty make you a once-in-a-lifetime friend.',
        'Your laughter can genuinely shift the mood of an entire room.',
        'You carry strength and gentleness at the very same time.',
      ],
    },
    {
      id: 'gift-5',
      number: 'V',
      label: 'Coffret V',
      type: 'wish',
      title: 'A Secret Birthday Wish',
      content:
        'My secret wish for you this year: may you stumble upon unexpected joy, feel deeply cherished every single day, and watch your quietest prayers unfold in golden light.',
    },
  ],

  cake: {
    secretMessage:
      'Your birthday wish is now sealed in champagne gold. May this year bring you everything you quietly hoped for — and even more.',
  },

  garden: [
    { id: 'f-1', name: 'White Camellia', kind: 'Compliment', text: 'You possess a quiet grace that never needs to announce itself.' },
    { id: 'f-2', name: 'English Rose', kind: 'Memory', text: 'Remembering our long talks where hours felt like five minutes.' },
    { id: 'f-3', name: 'Olive Blossom', kind: 'Message', text: 'May serenity follow you into every morning of this new year.' },
    { id: 'f-4', name: 'Champagne Peony', kind: 'Photograph', hasPhoto: true, text: 'A bloom holding one of your brightest moments.' },
    { id: 'f-5', name: 'Sage Lavender', kind: 'Compliment', text: 'Your thoughtfulness in the smallest details is unmatched.' },
    { id: 'f-6', name: 'Golden Jasmine', kind: 'Wish', text: 'Here is to bold adventures, gentle days, and endless laughter.' },
  ],

  letter: {
    salutation: 'My Dearest',
    body: `Happy Birthday to someone whose presence makes the world infinitely softer, warmer, and more beautiful.

Thank you for every unhurried conversation, every burst of genuine laughter, and every moment where simply being near you felt like exhaling after a long day. True beauty is never loud — it lives in the kindness you show, the grace you carry, and the rare light you bring into every life you touch.

As you step into this brand-new chapter, may life return to you tenfold all the warmth you so freely give. May your days be sunlit, your heart unhurried, and your dreams fulfilled beyond measure.`,
    closing: 'Forever in your corner,',
  },

  finale: {
    pauseText: 'Wait… there’s one more thing.',
    closingQuote:
      'Of all the beautiful things in this world, never forget that you are one of them.',
  },
};
