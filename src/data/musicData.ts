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
  searchQuery: string;
  chords: number[][]; // Frequencies in Hz for Web Audio ambient synth
  tempoMs: number;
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
  searchQuery: string;
}

export interface CategoryCard {
  id: string;
  title: string;
  art: string;
  fallbackGradient: string;
  accentBg: boolean;
  filterTerm?: string;
  linkedTrackIndex?: number;
  opensWrapped?: boolean;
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

export const ART_URLS = {
  stardust: '/images/right before i call my therapist.webp',
  universe: '/images/were happily ever after.webp',
  remind: '/images/therapy session.webp',
  moments: '/images/cloudly evenings.webp',
  feel: '/images/Gyaruuu.webp',
  wrapped: '/images/birthday-wrapped.webp',
};

export const PLAYLIST_TRACKS: PlaylistTrack[] = [
  {
    id: 'our-little-universe',
    index: 0,
    title: 'we are happily ever after',
    subtitle: 'Late-night drives • Chapter I',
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
    searchQuery: 'we are happily ever after late night drives stargazing together',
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
    index: 1,
    title: 'therapy session',
    shortTitleMobile: 'therapy session',
    subtitle: 'Every melody • Chapter II',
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
    searchQuery: 'therapy session melodies smile quiet mornings',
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
    index: 2,
    title: 'cloudly evenings',
    shortTitleMobile: 'cloudly evenings',
    subtitle: 'Quiet mornings • Chapter III',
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
    searchQuery: 'cloudly evenings botanical walk coffee rainy walks',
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
    index: 3,
    title: 'Gyaruuu',
    subtitle: 'Golden hour • Chapter IV',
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
    searchQuery: 'gyaruuu golden hour warmth calm stillness',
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
    index: 4,
    title: 'right before i call my therapist',
    subtitle: 'Recorded for your birthday • Chapter V',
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
    searchQuery: 'right before i call my therapist birthday midnight rooftop first light signature mix',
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
    searchQuery: 'we are happily ever after midnight rooftop oct 14 city lights stars',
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
    searchQuery: 'botanical walk may 22 cloudly evenings rain headphones',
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
    searchQuery: 'first light in bloom birthday track from stardust to bloom',
  },
];

export const SEARCH_SUGGESTIONS = [
  { label: 'we are happily ever after', query: 'Universe', accent: false },
  { label: 'Midnight Rooftop', query: 'Midnight', accent: false },
  { label: 'cloudly evenings', query: 'Moments', accent: false },
  { label: 'right before i call my therapist', query: 'Stardust', accent: true },
  { label: 'Botanical Walk', query: 'Botanical', accent: false },
];

export const SEARCH_CATEGORIES: CategoryCard[] = [
  {
    id: 'birthday-mixes',
    title: 'Birthday Mixes',
    art: ART_URLS.stardust,
    fallbackGradient: 'from-emerald-900 to-green-950',
    accentBg: true,
    filterTerm: 'Stardust',
  },
  {
    id: 'late-night-drives',
    title: 'Late-Night Drives',
    art: ART_URLS.universe,
    fallbackGradient: 'from-neutral-800 to-neutral-900',
    accentBg: false,
    filterTerm: 'Universe',
  },
  {
    id: 'quiet-mornings',
    title: 'Quiet Mornings',
    art: ART_URLS.remind,
    fallbackGradient: 'from-neutral-800 to-neutral-900',
    accentBg: false,
    filterTerm: 'melody',
  },
  {
    id: 'golden-hour',
    title: 'Golden Hour',
    art: ART_URLS.feel,
    fallbackGradient: 'from-neutral-800 to-neutral-900',
    accentBg: false,
    filterTerm: 'Golden',
  },
  {
    id: 'botanical-walks',
    title: 'Botanical Walks',
    art: ART_URLS.moments,
    fallbackGradient: 'from-neutral-800 to-neutral-900',
    accentBg: false,
    filterTerm: 'Botanical',
  },
  {
    id: 'wrapped-stories',
    title: 'Wrapped Stories',
    art: ART_URLS.wrapped,
    fallbackGradient: 'from-emerald-900 to-green-950',
    accentBg: true,
    opensWrapped: true,
  },
];

export const WRAPPED_SLIDES: WrappedSlide[] = [
  {
    chapter: 'Chapter 1 of 4',
    eyebrow: '365 Days of Soundtrack',
    title: 'A year written in shared songs.',
    body: 'Every late-night drive, quiet morning coffee, and unplanned laugh found its way into these five playlists.',
    statLabel: 'Most Played Memory',
    statValue: 'we are happily ever after',
    art: ART_URLS.wrapped,
    fallbackGradient: 'from-emerald-900 via-green-950 to-black',
    cta: 'Next Chapter',
  },
  {
    chapter: 'Chapter 2 of 4',
    eyebrow: 'Top Sound',
    title: 'therapy session',
    body: 'Played 48 times on rainy evenings—because every chorus still sounds like your voice.',
    statLabel: 'Signature Track',
    statValue: 'Midnight Rooftop • 3:42',
    art: ART_URLS.remind,
    fallbackGradient: 'from-teal-950 via-emerald-950 to-black',
    cta: 'Next Chapter',
  },
  {
    chapter: 'Chapter 3 of 4',
    eyebrow: 'Collected Moments',
    title: 'cloudly evenings.',
    body: 'From stargazing in October to botanical walks in May, each track holds a timestamp we lived.',
    statLabel: 'Total Listening Time',
    statValue: '1,420 minutes together',
    art: ART_URLS.moments,
    fallbackGradient: 'from-green-950 via-stone-900 to-black',
    cta: 'Reveal Final Note',
  },
  {
    chapter: 'Chapter 4 of 4',
    eyebrow: 'Happy Birthday',
    title: 'right before i call my therapist.',
    body: 'Thank you for making ordinary days feel luminous. Press play whenever you want to hear how much you mean to me.',
    statLabel: 'Final Gift',
    statValue: 'right before i call my therapist Mix',
    art: ART_URLS.stardust,
    fallbackGradient: 'from-emerald-900 via-green-950 to-black',
    cta: 'Play Our Song',
  },
];
