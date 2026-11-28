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
  stardust:
    'https://lh3.googleusercontent.com/aida/ALJJyrCMI89KkvDiGyvz8u4D_4CZp9dbws32ZO5hdn0yUp_RmvVuGnK3Obh5ZzhCfklPI00u-R3TkyeTSFT4MpmFWuXfcGxk6ocmnEtKmkxb1V1dJ-uO5Be7kcqt-vxkkzDpiPyYWIBlWZeqQJD06JpLy9G55jRYPH7iXph10ab-d0uPgwgDucKFrXTsdSetLPMFwquvZJyLGbrqV2-Msrvonewoh6mroSysMnN9gAESkhvoB_0vYsvh5DnLHEvS6fmc',
  universe:
    'https://lh3.googleusercontent.com/aida/ALJJyrDv7BWsKq-BhfC746ClPddavCwFHG290esY6lPs6sntXjuVPvj-F3vAUCVzFySlT4-xCTf8uBrTRn5zEGrTFqiLKWN5lO21AaqCvizWBhAn5ERH9sufh0Jj7f5JWTGQl5ns0YM-8uGRiOSO8n0bVrKAKlcWGJv7OyViSCyT-s26e27wwzUrfbkhKWU-dC6S10LRxa4pZEU2a5ZSGWBhuh99JHgXS2d4AS5uRgdSYpd31DeGftDc1eY4nAr3PuyvU6Y',
  remind:
    'https://lh3.googleusercontent.com/aida/ALJJyrAy1tLCitzsZUgG4E66ncSKKFGVLthTxuNOiYZm6Ifhj2kSYCroudOW5m5txzPCX9vMrQ_2OALxjVc2YX7Sz7N6IVAZVwUVMUaZpacLShRNBw3D75i7ZGK7N7t9Gn7oDsFMhGFtihg4E6iOjFWlBuhxTTsuXsd8tzupOhz-OXk_tv1JD_iXDxQNiAmu_eaC1hmDKSHOdOpVcFaUn0bKiuTq33WJa1NeAYw45Jrnky3HFX3zvHDCikfzOCEo',
  moments:
    'https://lh3.googleusercontent.com/aida/ALJJyrB25_hXZ7UlBAHOJWxDiwhxqOzlNFf6biA3QHSRM0GNZtXZGz0IPAH6sEy5htRMrBj4QAXrTjfMHTNhG28laKmTEcmSeJ3D-FDJE6zr8puK-E2DslpPITINdMP6yZfLbXcolEjvrwwDcXw6_5kuRVPDlR5ndbetMOuP4Yb39J2zplayjEuTfdPnXjHUMrQ4dEi2_N7ukOvyf3goCcEG_koh6tJufk_7-4seBbEMFXt43WkBsWqJc1w8kHZXu88',
  feel:
    'https://lh3.googleusercontent.com/aida/ALJJyrBBMg95Q6FscsFR2DVmmOyfrR6RrI4yWU6LxB2r5L7B7XE_y8lqD1gzIQIxTNjq64Q9Z_puAjM5K2DuMkA4rQ91B9kStzoJrJyIez8eVSWu0eyd5y8Y1afdfVSboWBBweuL3dxHJyubwrqSOpRmnBX9Hqz3VSLIdskxGK8fSFJYubj51GwQL0kpRSh2ac4H125dzHsZwp7sxRS5uSEELw4gScYaRwAehQGbq_3xJZHsZfbUvZcGhOrE2glRbiIhqFbY',
  wrapped:
    'https://lh3.googleusercontent.com/aida/ALJJyrAJHvWbVHuK4TTxI4HP8gLgWscfBVNqtmVhC55jc9Ni8DG0xzqr9sEg60u-rvrk_3ne7ZiuVf2H2mAtBF6O8Gl5brcOl6cMwJX_coAuOofPBb53OMMcggUdc5i2JTDyXlxbxzp6C-dxBX6-xMhPLx2n4er49Mnp4CW9wQ0ubugvaqC-_vhz8WJV737lI1wasBxmAPh6E2AitpxNQyf5ABeOY1PIv5GlbbIkHk25MtvnQREEAORTkO-moSbaBg',
};

export const PLAYLIST_TRACKS: PlaylistTrack[] = [
  {
    id: 'our-little-universe',
    index: 0,
    title: 'Our Little Universe',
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
    searchQuery: 'our little universe stargazing late night midnight rooftop drives',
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
    title: 'Songs That Remind Me of You',
    shortTitleMobile: 'Songs That Remind Me',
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
    searchQuery: 'songs that remind me of you melody smile quiet mornings',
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
    title: 'A Thousand Little Moments',
    shortTitleMobile: 'A Thousand Moments',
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
    searchQuery: 'a thousand little moments botanical walk coffee rainy walks',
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
    title: 'The Way You Make Me Feel',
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
    searchQuery: 'the way you make me feel golden hour warmth calm stillness',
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
    title: 'From Stardust to Bloom',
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
    searchQuery: 'from stardust to bloom birthday midnight rooftop first light signature mix',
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
    playlistName: 'Our Little Universe',
    duration: '03:42',
    description: 'The night we stayed up watching city lights fade into quiet stars.',
    art: ART_URLS.universe,
    fallbackGradient: 'from-emerald-950 via-slate-900 to-indigo-950',
    linkedTrackIndex: 0,
    searchQuery: 'midnight rooftop oct 14 our little universe city lights stars',
  },
  {
    id: 'botanical-walk',
    trackNumberLabel: 'Track 07',
    title: 'Botanical Walk',
    dateLabel: 'May 22',
    playlistName: 'A Thousand Little Moments',
    duration: '04:11',
    description: 'Warm afternoon rain, shared headphones, and unhurried conversation.',
    art: ART_URLS.moments,
    fallbackGradient: 'from-green-950 via-stone-900 to-emerald-950',
    linkedTrackIndex: 2,
    searchQuery: 'botanical walk may 22 a thousand little moments rain headphones',
  },
  {
    id: 'first-light-in-bloom',
    trackNumberLabel: 'Track 12',
    title: 'First Light in Bloom',
    dateLabel: 'Birthday Track',
    playlistName: 'From Stardust to Bloom',
    duration: '03:58',
    description: 'A quiet morning sunrise dedicated to every chapter still ahead of us.',
    art: ART_URLS.stardust,
    fallbackGradient: 'from-emerald-900 via-green-950 to-neutral-950',
    linkedTrackIndex: 4,
    searchQuery: 'first light in bloom birthday track from stardust to bloom',
  },
];

export const SEARCH_SUGGESTIONS = [
  { label: 'Our Little Universe', query: 'Universe', accent: false },
  { label: 'Midnight Rooftop', query: 'Midnight', accent: false },
  { label: 'Thousand Moments', query: 'Moments', accent: false },
  { label: 'From Stardust to Bloom', query: 'Stardust', accent: true },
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
    statValue: 'Our Little Universe',
    art: ART_URLS.wrapped,
    fallbackGradient: 'from-emerald-900 via-green-950 to-black',
    cta: 'Next Chapter',
  },
  {
    chapter: 'Chapter 2 of 4',
    eyebrow: 'Top Sound',
    title: 'Songs That Remind Me of You.',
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
    title: 'A Thousand Little Moments.',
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
    title: 'From Stardust to Bloom.',
    body: 'Thank you for making ordinary days feel luminous. Press play whenever you want to hear how much you mean to me.',
    statLabel: 'Final Gift',
    statValue: 'From Stardust to Bloom Mix',
    art: ART_URLS.stardust,
    fallbackGradient: 'from-emerald-900 via-green-950 to-black',
    cta: 'Play Our Song',
  },
];
