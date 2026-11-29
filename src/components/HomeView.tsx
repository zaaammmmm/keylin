import {
  ART_URLS,
  PLAYLIST_TRACKS,
} from '../data/musicData';
import { GALLERY_PLACEHOLDERS } from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

interface HomeViewProps {
  currentTrackIndex: number;
  isPlaying: boolean;
  onSelectTrack: (index: number) => void;
  onOpenWrapped: () => void;
  onOpenNote: (index: number) => void;
}

export function HomeView({
  currentTrackIndex,
  isPlaying,
  onSelectTrack,
  onOpenWrapped,
  onOpenNote,
}: HomeViewProps) {
  // Desktop 3x2 grid order from design: [4, 0, 1, 2, 3] + Birthday Wrapped Story
  const desktopQuickOrder = [4, 0, 1, 2, 3];
  // Mobile 2x2 quick tiles order from design: [4, 0, 1, 2]
  const mobileQuickOrder = [4, 0, 1, 2];
  // Mobile Made for You 2x2 grid: [0, 1, 2, 3]
  const mobileMadeForYouOrder = [0, 1, 2, 3];

  return (
    <>
      {/* Mobile Header (shown below md) */}
      <header className="md:hidden sticky top-0 z-20 bg-surface px-4 pt-6 pb-4 flex items-center justify-between border-b border-outline-variant">
        <div className="flex items-center gap-2">
          <img
            src={`${import.meta.env.BASE_URL}images/profile.webp`}
            alt="Profile"
            className="w-9 h-9 rounded-full object-cover shrink-0"
          />
          <div>
            {/* <p className="font-label text-label-sm text-primary uppercase">
              Birthday Edition
            </p> */}
            <h1 className="font-title text-title-md text-on-surface">
              kyslhyn
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenWrapped}
          className="inline-flex items-center gap-1 rounded-full bg-secondary text-on-secondary px-4 py-2 whitespace-nowrap hover:bg-primary hover:text-on-primary transition-colors duration-150"
        >
          <span
            className="material-symbols-outlined text-title-md material-fill"
            aria-hidden="true"
          >
            auto_awesome
          </span>
          <span className="font-label text-label-md">Wrapped</span>
        </button>
      </header>

      {/* Mobile Content */}
      <div className="md:hidden px-4 pt-4 flex flex-col gap-6 pb-4">
        {/* Quick-Access 2-Column Compact Tiles */}
        <section aria-label="Recently played">
          <div className="grid grid-cols-2 gap-2">
            {mobileQuickOrder.map((trackIdx) => {
              const t = PLAYLIST_TRACKS[trackIdx];
              const isCurrent = currentTrackIndex === t.index;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTrack(t.index)}
                  className={`flex items-center gap-2 rounded overflow-hidden text-left transition-colors duration-150 min-h-[56px] ${
                    isCurrent
                      ? 'bg-outline ring-1 ring-primary/50'
                      : 'bg-surface-container-high active:bg-outline'
                  }`}
                >
                  <ArtworkImage
                    src={t.art}
                    alt={t.title}
                    fallbackGradient={t.fallbackGradient}
                    className="w-14 h-14 shrink-0 object-cover"
                  />
                  <span className="font-label text-label-md text-on-surface pr-2 line-clamp-2">
                    {t.shortTitleMobile ?? t.title}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Made for You: Two-Column Gallery Cards */}
        <section aria-labelledby="mobile-playlists-title">
          <div className="flex items-baseline justify-between mb-2">
            <h2
              id="mobile-playlists-title"
              className="font-title text-title-lg text-on-surface"
            >
              Made for You
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant">
              5 memories
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {GALLERY_PLACEHOLDERS.slice(0, 5).map((photo) => (
              <div key={photo.id} className="group min-w-0 overflow-hidden">
                <div className="relative aspect-square w-full overflow-hidden">
                  <ArtworkImage
                    src={photo.image}
                    alt={photo.title}
                    fallbackGradient={photo.gradient}
                    iconName={photo.icon}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* <div className="pt-2">
                  <h3 className="font-title text-title-md text-on-surface truncate w-full">{photo.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant line-clamp-2">{photo.caption}</p>
                </div> */}
              </div>
            ))}
          </div>
        </section>
        {/* Featured Notes & Birthday Wrapped (mobile) */}
        <section className="flex flex-col gap-4" aria-labelledby="mobile-notes-heading">
          <div className="flex items-center justify-between gap-2">
            <h2
              id="mobile-notes-heading"
              className="font-title text-title-lg text-on-surface"
            >
              Featured Notes
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {[
              { id: 'birthday-letter', eyebrow: 'A LITTLE NOTE FOR YOU', title: 'Happy Birthday!', meta: 'A letter from the heart', description: 'A few words to make your day a little brighter.', icon: 'mail' },
              { id: 'birthday-wish', eyebrow: 'A WISH FOR YOU', title: 'For the Year Ahead', meta: 'A new chapter begins', description: 'Little wishes for all the beautiful things ahead.', icon: 'auto_awesome' },
            ].map((note, index) => (
              <button
                key={note.id}
                type="button"
                onClick={() => onOpenNote(index)}
                aria-label={`Open note: ${note.title}`}
                className="text-left rounded-md bg-surface-container p-4 flex flex-col justify-between gap-3 active:bg-surface-container-high transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex items-start gap-3 min-w-0 w-full">
                  <span className="w-14 h-14 rounded bg-gradient-to-br from-emerald-900 via-green-950 to-neutral-900 text-primary shrink-0 flex items-center justify-center shadow-inner">
                    <span className="material-symbols-outlined text-2xl material-fill">{note.icon}</span>
                  </span>
                  <div className="min-w-0">
                    <span className="font-label text-label-sm text-primary uppercase block">{note.eyebrow}</span>
                    <h3 className="font-title text-title-md text-on-surface">{note.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">{note.meta}</p>
                  </div>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">{note.description}</p>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="mobile-birthday-wrapped-heading">
          <div className="flex items-center justify-between mb-3">
            <h2
              id="mobile-birthday-wrapped-heading"
              className="font-title text-title-lg text-on-surface"
            >
              Birthday Wrapped
            </h2>
          </div>
          <article className="rounded-md bg-secondary p-4 text-on-secondary flex flex-col gap-4 relative overflow-hidden">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-title text-title-lg text-on-secondary">
                  Your Journey in Bloom
                </h3>
                <p className="font-body text-body-sm text-on-secondary opacity-90 mt-2 text-pretty">
                  365 days of life, 4 journey, and one final birthday note waiting at the end.
                </p>
              </div>
              <ArtworkImage
                src={ART_URLS.wrapped}
                alt="Birthday Wrapped cover"
                fallbackGradient="from-emerald-900 to-green-950"
                className="w-20 h-24 rounded object-cover shrink-0 shadow-lg"
              />
            </div>
            <footer className="flex items-center justify-between gap-3 flex-wrap">
              <button
                type="button"
                onClick={onOpenWrapped}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2 min-h-[40px] whitespace-nowrap transition-transform duration-150 ease-out active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
              >
                <span className="font-label text-label-md">Start Story</span>
                <span className="material-symbols-outlined text-title-md">arrow_forward</span>
              </button>
              <span className="font-label text-label-sm text-on-secondary opacity-80 tabular-nums whitespace-nowrap">
                4 chapters
              </span>
            </footer>
          </article>
        </section>

      </div>

      {/* Desktop Content */}
      <div className="hidden md:flex px-6 pt-6 pb-12 flex-col gap-8 max-w-6xl">
        {/* Personalized Greeting & Recently Played Quick Grid */}
        <section aria-labelledby="greeting-heading">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              {/* <p className="font-label text-label-md text-primary uppercase mb-1">
                Made for Your Birthday
              </p> */}
              <h1
                id="greeting-heading"
                className="font-headline text-headline-lg text-on-surface"
              >
                Good evening, Kyslhyn
              </h1>
            </div>
            <span className="font-body text-body-sm text-on-surface-variant">
              Recently played • 5 personal mixes
            </span>
          </div>

          {/* 3x2 Quick-Access Recently Played Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {desktopQuickOrder.map((trackIdx) => {
              const t = PLAYLIST_TRACKS[trackIdx];
              const isCurrent = currentTrackIndex === t.index;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTrack(t.index)}
                  className={`group flex items-center justify-between gap-4 rounded overflow-hidden transition-colors duration-200 ease-out cursor-pointer pr-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isCurrent
                      ? 'bg-outline'
                      : 'bg-surface-container-high hover:bg-outline'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <ArtworkImage
                      src={t.art}
                      alt={t.title}
                      fallbackGradient={t.fallbackGradient}
                      className="w-16 h-16 shrink-0 object-cover"
                    />
                    <h3 className="font-title text-title-md text-on-surface truncate">
                      {t.title}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary transition-opacity duration-200 shrink-0 ${
                      isCurrent && isPlaying
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-lg material-fill">
                      {isCurrent && isPlaying ? 'pause' : 'play_arrow'}
                    </span>
                  </span>
                </button>
              );
            })}

            {/* 6th Quick-Access Tile: Birthday Wrapped Story */}
            <button
              type="button"
              onClick={onOpenWrapped}
              className="group flex items-center justify-between gap-4 rounded bg-surface-container-high overflow-hidden transition-colors duration-200 ease-out hover:bg-outline cursor-pointer pr-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="flex items-center gap-4 min-w-0">
                <ArtworkImage
                  src={ART_URLS.wrapped}
                  alt="Birthday Wrapped"
                  fallbackGradient="from-emerald-900 to-green-950"
                  className="w-16 h-16 shrink-0 object-cover"
                />
                <h3 className="font-title text-title-md text-on-surface truncate">
                  Birthday Wrapped Story
                </h3>
              </div>
              <span className="material-symbols-outlined text-title-lg text-primary shrink-0 material-fill">
                auto_awesome
              </span>
            </button>
          </div>
        </section>

        {/* Made for You: 5 Gallery Memories Grid */}
        <section aria-labelledby="made-for-you-heading">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2
              id="made-for-you-heading"
              className="font-headline text-headline-md text-on-surface"
            >
              Made for You
            </h2>
            <span className="font-label text-label-md text-on-surface-variant whitespace-nowrap">
              5 memories
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
            {GALLERY_PLACEHOLDERS.slice(0, 5).map((photo) => (
              <div
                key={photo.id}
                className="group flex flex-col h-full min-w-0 text-left overflow-hidden"
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <ArtworkImage
                    src={photo.image}
                    alt={photo.title}
                    fallbackGradient={photo.gradient}
                    iconName={photo.icon}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* <div className="flex flex-col gap-1 w-full">
                  <h3 className="font-title text-title-md truncate text-on-surface group-hover:text-primary transition-colors">{photo.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant line-clamp-2">{photo.caption}</p>
                </div> */}
              </div>
            ))}
          </div>
        </section>

        {/* Featured Notes & Birthday Wrapped Split */}
        <section
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          aria-labelledby="notes-heading"
        >
          {/* Featured Notes (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2
                id="notes-heading"
                className="font-headline text-headline-md text-on-surface"
              >
                Featured Notes
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {[
                { id: 'birthday-letter', eyebrow: 'A LITTLE NOTE FOR YOU', title: 'Happy Birthday!', meta: 'A letter from the heart', description: 'A few words to make your day a little brighter.', icon: 'mail' },
                { id: 'birthday-wish', eyebrow: 'A WISH FOR YOU', title: 'For the Year Ahead', meta: 'A new chapter begins', description: 'Little wishes for all the beautiful things ahead.', icon: 'auto_awesome' },
              ].map((note, index) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => onOpenNote(index)}
                  aria-label={`Open note: ${note.title}`}
                  className="group text-left rounded-md bg-surface-container p-4 flex flex-col justify-between gap-4 hover:bg-surface-container-high transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="flex items-start gap-4 min-w-0 w-full">
                    <span className="w-16 h-16 rounded bg-gradient-to-br from-emerald-900 via-green-950 to-neutral-900 text-primary shrink-0 flex items-center justify-center shadow-inner">
                      <span className="material-symbols-outlined text-3xl material-fill">{note.icon}</span>
                    </span>
                    <div className="min-w-0">
                      <span className="font-label text-label-sm text-primary uppercase block">{note.eyebrow}</span>
                      <h3 className="font-title text-title-md text-on-surface truncate">{note.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">{note.meta}</p>
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">{note.description}</p>
                    <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-opacity shrink-0">open_in_new</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Birthday Wrapped Feature Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">
                Birthday Wrapped
              </h2>
            </div>

            <article className="flex-1 rounded-md bg-secondary p-6 text-on-secondary flex flex-col justify-between gap-4 relative overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  {/* <span className="font-label text-label-sm text-primary uppercase block">
                    Interactive Story
                  </span> */}
                  <h3 className="font-headline text-headline-md text-on-secondary mt-1">
                    Your Journey in Bloom
                  </h3>
                  <p className="font-body text-body-md text-on-secondary opacity-90 mt-2 text-pretty">
                    365 days of life, 4 journey, and one final
                    birthday note waiting at the end.
                  </p>
                </div>
                <ArtworkImage
                  src={ART_URLS.wrapped}
                  alt="Birthday Wrapped cover"
                  fallbackGradient="from-emerald-900 to-green-950"
                  className="w-20 h-24 rounded object-cover shrink-0 shadow-lg"
                />
              </div>
              <footer className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenWrapped}
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2 whitespace-nowrap transition-transform duration-150 ease-out hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
                >
                  <span className="font-label text-label-lg">Start Story</span>
                  <span className="material-symbols-outlined text-title-md">
                    arrow_forward
                  </span>
                </button>
                <span className="font-label text-label-md text-on-secondary opacity-80 tabular-nums whitespace-nowrap">
                  4 chapters
                </span>
              </footer>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
