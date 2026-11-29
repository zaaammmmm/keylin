export interface PlaylistTrack {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  shortTitleMobile?: string;
  description: string;
  mobileDescription: string;
  trackCount: number;
  totalMinutes: number;
  addedLabel: string;
  addedOrder: number; // lower = more recent
  isSignature?: boolean;
  isNew?: boolean;
  duration: string;
  durationSeconds: number;
  art: string;
  fallbackGradient: string;
  chords: number[][]; // Frequencies in Hz for Web Audio ambient synth
  tempoMs: number;
  audioSrc: string;
}

export interface MemoryItem {
  id: string;
  trackNumberLabel: string;
  title: string;
  dateLabel: string;
  playlistName: string;
  duration: string;
  description: string;
  art: string;
  fallbackGradient: string;
  linkedTrackIndex: number;
}


export interface WrappedSlide {
  chapter: string;
  eyebrow: string;
  title: string;
  body: string;
  statLabel: string;
  statValue: string;
  art: string;
  fallbackGradient: string;
  cta: string;
}

export const BASE_URL = import.meta.env.BASE_URL;

export const ART_URLS = {
  stardust: `${BASE_URL}images/right before i call my therapist.webp`,
  universe: `${BASE_URL}images/were happily ever after.webp`,
  remind: `${BASE_URL}images/therapy session.webp`,
  moments: `${BASE_URL}images/cloudly evenings.webp`,
  feel: `${BASE_URL}images/Gyaruuu.webp`,
  wrapped: `${BASE_URL}images/birthday-wrapped.webp`,
};

export const PLAYLIST_TRACKS: PlaylistTrack[] = [
  {
    id: 'our-little-universe',
    audioSrc: `${BASE_URL}audio/were happily ever after.m4a`,
    index: 0,
    title: 'we are happily ever after',
    subtitle: 'Colour • MNEK, Hailee Steinfeld',
    description: 'Late-night drives and quiet stargazing together.',
    mobileDescription: 'Late-night drives & stars.',
    trackCount: 12,
    totalMinutes: 44,
    addedLabel: 'Added Nov',
    addedOrder: 2,
    duration: '3:42',
    durationSeconds: 222,
    art: ART_URLS.universe,
    fallbackGradient: 'from-emerald-950 via-slate-900 to-indigo-950',
    chords: [
      [220.0, 277.18, 329.63, 415.3],   // Amaj7
      [196.0, 246.94, 293.66, 369.99],  // Gmaj7
      [174.61, 220.0, 261.63, 329.63],  // Fmaj7
      [164.81, 246.94, 329.63, 392.0],  // Em7
    ],
    tempoMs: 2400,
  },
  {
    id: 'songs-that-remind-me',
    audioSrc: `${BASE_URL}audio/therapy session.m4a`,
    index: 1,
    title: 'therapy session',
    shortTitleMobile: 'therapy session',
    subtitle: 'Lily of The Valley • DANIEL',
    description: 'Every melody that brings your smile to mind.',
    mobileDescription: 'Every melody of you.',
    trackCount: 14,
    totalMinutes: 51,
    addedLabel: 'Added Nov',
    addedOrder: 3,
    duration: '4:05',
    durationSeconds: 245,
    art: ART_URLS.remind,
    fallbackGradient: 'from-teal-950 via-emerald-950 to-neutral-900',
    chords: [
      [261.63, 329.63, 392.0, 493.88],  // Cmaj7
      [246.94, 293.66, 369.99, 440.0],  // Bm7
      [220.0, 261.63, 329.63, 392.0],   // Am7
      [196.0, 246.94, 293.66, 392.0],   // G6
    ],
    tempoMs: 2200,
  },
  {
    id: 'thousand-little-moments',
    audioSrc: `${BASE_URL}audio/cloudly evenings.m4a`,
    index: 2,
    title: 'cloudly evenings',
    shortTitleMobile: 'cloudly evenings',
    subtitle: 'My Love Mine All Mine • Mitski',
    description: 'Coffee mornings, rainy walks, and small laughs.',
    mobileDescription: 'Quiet coffee mornings.',
    trackCount: 16,
    totalMinutes: 54,
    addedLabel: 'Added Oct',
    addedOrder: 4,
    duration: '3:28',
    durationSeconds: 208,
    art: ART_URLS.moments,
    fallbackGradient: 'from-green-950 via-stone-900 to-emerald-950',
    chords: [
      [293.66, 349.23, 440.0, 523.25],  // Dm7
      [196.0, 246.94, 293.66, 349.23],  // G7
      [261.63, 329.63, 392.0, 493.88],  // Cmaj7
      [220.0, 277.18, 329.63, 440.0],   // A7sus4
    ],
    tempoMs: 2100,
  },
  {
    id: 'way-you-make-me-feel',
    audioSrc: `${BASE_URL}audio/Gyaruuu.m4a`,
    index: 3,
    title: 'Gyaruuu',
    subtitle: 'Somewhere Over The Rainbow • Leanne & Naara',
    description: 'Warmth, calm, and golden-hour stillness.',
    mobileDescription: 'Golden-hour stillness.',
    trackCount: 10,
    totalMinutes: 36,
    addedLabel: 'Added Oct',
    addedOrder: 1,
    duration: '4:18',
    durationSeconds: 258,
    art: ART_URLS.feel,
    fallbackGradient: 'from-amber-950 via-stone-900 to-emerald-950',
    chords: [
      [174.61, 220.0, 261.63, 329.63],  // Fmaj7
      [164.81, 196.0, 246.94, 293.66],  // Em7
      [146.83, 174.61, 220.0, 261.63],  // Dm7
      [130.81, 164.81, 196.0, 246.94],  // Cmaj7
    ],
    tempoMs: 2600,
  },
  {
    id: 'from-stardust-to-bloom',
    audioSrc: `${BASE_URL}audio/right before i call my therapist.m4a`,
    index: 4,
    title: 'right before i call my therapist',
    subtitle: 'Yours • Raiden, CHANYEOL, LEEHI, CHANGMO',
    description: 'The signature birthday mix—your story in sound.',
    mobileDescription: 'The signature birthday mix.',
    trackCount: 18,
    totalMinutes: 58,
    addedLabel: 'Birthday Mix',
    addedOrder: 0,
    isSignature: true,
    isNew: true,
    duration: '3:58',
    durationSeconds: 238,
    art: ART_URLS.stardust,
    fallbackGradient: 'from-emerald-900 via-green-950 to-neutral-950',
    chords: [
      [246.94, 311.13, 369.99, 466.16], // Bmaj7
      [220.0, 277.18, 329.63, 415.3],   // Amaj7
      [196.0, 246.94, 293.66, 369.99],  // Gmaj7
      [164.81, 207.65, 246.94, 329.63], // Emaj7
    ],
    tempoMs: 2300,
  },
];

export const FEATURED_MEMORIES: MemoryItem[] = [
  {
    id: 'midnight-rooftop',
    trackNumberLabel: 'Track 01',
    title: 'Midnight Rooftop',
    dateLabel: 'Oct 14',
    playlistName: 'we are happily ever after',
    duration: '03:42',
    description: 'The night we stayed up watching city lights fade into quiet stars.',
    art: ART_URLS.universe,
    fallbackGradient: 'from-emerald-950 via-slate-900 to-indigo-950',
    linkedTrackIndex: 0,
  },
  {
    id: 'botanical-walk',
    trackNumberLabel: 'Track 07',
    title: 'Botanical Walk',
    dateLabel: 'May 22',
    playlistName: 'cloudly evenings',
    duration: '04:11',
    description: 'Warm afternoon rain, shared headphones, and unhurried conversation.',
    art: ART_URLS.moments,
    fallbackGradient: 'from-green-950 via-stone-900 to-emerald-950',
    linkedTrackIndex: 2,
  },
  {
    id: 'first-light-in-bloom',
    trackNumberLabel: 'Track 12',
    title: 'First Light in Bloom',
    dateLabel: 'Birthday Track',
    playlistName: 'right before i call my therapist',
    duration: '03:58',
    description: 'A quiet morning sunrise dedicated to every chapter still ahead of us.',
    art: ART_URLS.stardust,
    fallbackGradient: 'from-emerald-900 via-green-950 to-neutral-950',
    linkedTrackIndex: 4,
  },
];


export const WRAPPED_SLIDES: WrappedSlide[] = [
  {
    chapter: 'Chapter 1 of 4',
    eyebrow: 'JHS',
    title: 'anak-anak bu lili',
    body: 'back to masa-masa teada beban kehidupan. just fun & play! ingat waktu masih main osis-osisan, pramuka-pramukaan wkwkk. kinda miss that era huhu. timeflies!!!',
    statLabel: 'Where It All Began',
    statValue: 'The little girl with endless dreams',
    art: `${BASE_URL}images/wrapped/1.webp`,
    fallbackGradient: 'from-emerald-900 via-green-950 to-black',
    cta: 'Next Chapter',
  },
  {
    chapter: 'Chapter 2 of 4',
    eyebrow: 'SHS',
    title: 'SMANTI SAFER SCHOOL.',
    body: 'new friends, new atmosphere, new class (walau masih satu tembok beda ruang) but sokey. really nice that, even we r in different classes, we still spend a lot of time bareng.',
    statLabel: 'A Chapter to Remember',
    statValue: 'Growing through every little thing',
    art: `${BASE_URL}images/wrapped/2.webp`,
    fallbackGradient: 'from-teal-950 via-emerald-950 to-black',
    cta: 'Next Chapter',
  },
  {
    chapter: 'Chapter 3 of 4',
    eyebrow: 'Undergraduate',
    title: 'S.Pd gurl.',
    body: 'ohiyaa, dari kemarin belum terucapkan dengan benar. SELAMAT BERGELAR YEE, happy akhirnya di JF ada yg sudah BERLEGAR wkwk. S.Pd! doakan nyusul secepatnya. ',
    statLabel: 'What Makes You Special',
    statValue: 'A heart that keeps growing',
    art: `${BASE_URL}images/wrapped/3.webp`,
    fallbackGradient: 'from-green-950 via-stone-900 to-black',
    cta: 'Next Chapter',
  },
  {
    chapter: 'Chapter 4 of 4',
    eyebrow: 'Happy Birthday',
    title: '21th yo gurl.',
    body: 'happy for u on ur 21th yo, may the universe be kind to you. @ambtt.ee jaga bae-bae anak orang e! jangan dibikin nangis, cengeng KEYSIA EFELIN BUNGALAN ini.',
    statLabel: 'My Wish for You',
    statValue: 'May life be as beautiful as the heart you carry',
    art: `${BASE_URL}images/wrapped/4.webp`,
    fallbackGradient: 'from-emerald-900 via-green-950 to-black',
    cta: 'Read Your Letter',
  },
];

