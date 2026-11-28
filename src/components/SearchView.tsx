import {
  FEATURED_MEMORIES,
  PLAYLIST_TRACKS,
  SEARCH_CATEGORIES,
  SEARCH_SUGGESTIONS,
} from '../data/musicData';
import { ArtworkImage } from './ArtworkImage';

interface SearchViewProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  currentTrackIndex: number;
  isPlaying: boolean;
  onSelectTrack: (index: number) => void;
  onOpenWrapped: () => void;
}

export function SearchView({
  searchQuery,
  onSearchChange,
  currentTrackIndex,
  isPlaying,
  onSelectTrack,
  onOpenWrapped,
}: SearchViewProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredPlaylists = PLAYLIST_TRACKS.filter((t) => {
    if (!q) return true;
    const hay = `${t.title} ${t.subtitle} ${t.description} ${t.searchQuery}`.toLowerCase();
    return hay.includes(q);
  });

  // Mobile design shows 4 collections by default ([0, 1, 2, 4]) when unfiltered, or all matching when searching
  const mobileCollections = q
    ? filteredPlaylists
    : [
        PLAYLIST_TRACKS[0],
        PLAYLIST_TRACKS[1],
        PLAYLIST_TRACKS[2],
        PLAYLIST_TRACKS[4],
      ];

  const mobileSuggestions = [
    { label: 'Our Little Universe', query: 'Universe', accent: false },
    { label: 'Midnight Rooftop', query: 'Midnight', accent: false },
    { label: 'Stardust to Bloom', query: 'Stardust', accent: true },
  ];

  const mobileCategories = [
    SEARCH_CATEGORIES[0],
    SEARCH_CATEGORIES[1],
    SEARCH_CATEGORIES[2],
    SEARCH_CATEGORIES[5],
  ];

  return (
    <>
      {/* Mobile Search Header */}
      <header className="md:hidden sticky top-0 z-20 bg-surface px-4 pt-6 pb-4 flex flex-col gap-4 border-b border-outline-variant">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-lg text-on-surface">
            Search
          </h1>
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary font-label text-label-lg">
            L
          </span>
        </div>

        <div className="relative">
          <span className="material-symbols-outlined text-title-lg text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Playlists, tracks, or memories..."
            aria-label="Search playlists, tracks, or memories"
            className="w-full rounded-full bg-surface-container-high text-on-surface placeholder:text-on-surface-variant pl-11 pr-4 py-2 border border-transparent focus:border-on-surface focus:outline-none font-body text-body-md"
          />
        </div>
      </header>

      {/* Mobile Content */}
      <div className="md:hidden px-4 pt-4 flex flex-col gap-6 pb-36">
        {/* Search Suggestions */}
        <section aria-label="Search suggestions">
          <div className="flex flex-wrap gap-2">
            {mobileSuggestions.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() =>
                  onSearchChange(
                    searchQuery.toLowerCase() === s.query.toLowerCase()
                      ? ''
                      : s.query
                  )
                }
                className={`rounded-full px-4 py-1.5 font-label text-label-md min-h-[36px] transition-colors duration-150 ${
                  s.accent
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface-container-high text-on-surface'
                }`}
              >
                {s.label}
              </button>
            ))}
            {q && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="rounded-full px-4 py-1.5 font-label text-label-md text-primary bg-surface-container"
              >
                Clear
              </button>
            )}
          </div>
        </section>

        {/* Playlist & Album Results */}
        <section aria-labelledby="m-results-heading">
          <div className="flex items-center justify-between mb-2">
            <h2
              id="m-results-heading"
              className="font-title text-title-lg text-on-surface"
            >
              Collections
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {mobileCollections.length}{' '}
              {mobileCollections.length === 1 ? 'mix' : 'mixes'}
            </span>
          </div>

          {mobileCollections.length === 0 ? (
            <div className="rounded-md bg-surface-container p-6 text-center flex flex-col items-center gap-3">
              <p className="font-body text-body-md text-on-surface-variant">
                No playlists match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="rounded-full bg-primary text-on-primary px-4 py-2 font-label text-label-md"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {mobileCollections.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTrack(t.index)}
                  className="flex flex-col text-left rounded bg-surface-container p-2"
                >
                  <ArtworkImage
                    src={t.art}
                    alt={t.title}
                    fallbackGradient={t.fallbackGradient}
                    className="aspect-square w-full rounded object-cover mb-2"
                  />
                  <h3 className="font-title text-title-md text-on-surface truncate w-full">
                    {t.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {t.isSignature ? 'Signature' : 'Playlist'} • {t.trackCount}{' '}
                    tracks
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Browse by Category */}
        <section aria-labelledby="m-browse-heading">
          <h2
            id="m-browse-heading"
            className="font-title text-title-lg text-on-surface mb-2"
          >
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {mobileCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  if (cat.opensWrapped) {
                    onOpenWrapped();
                  } else if (cat.filterTerm) {
                    onSearchChange(cat.filterTerm);
                  }
                }}
                className={`rounded-md p-4 h-24 relative overflow-hidden text-left ${
                  cat.accentBg
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface-container-high text-on-surface'
                }`}
              >
                <h3 className="font-title text-title-md relative z-10">
                  {cat.title}
                </h3>
                <ArtworkImage
                  src={cat.art}
                  alt=""
                  fallbackGradient={cat.fallbackGradient}
                  className="w-14 h-14 rounded object-cover absolute -bottom-2 -right-2 rotate-12"
                />
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Desktop Content */}
      <div className="hidden md:flex px-6 pt-6 pb-12 flex-col gap-8 max-w-6xl">
        {/* Search Suggestions */}
        <section aria-labelledby="suggestions-heading">
          <div className="flex items-center justify-between mb-2">
            <h1
              id="suggestions-heading"
              className="font-title text-title-lg text-on-surface"
            >
              Search Suggestions
            </h1>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 cursor-pointer"
            >
              Clear filter
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {SEARCH_SUGGESTIONS.map((s) => {
              const isSelected = q === s.query.toLowerCase();
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={() =>
                    onSearchChange(isSelected ? '' : s.query)
                  }
                  className={`rounded-full px-4 py-1 font-label text-label-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : s.accent
                      ? 'bg-secondary hover:bg-primary hover:text-on-primary text-on-secondary'
                      : 'bg-surface-container-high hover:bg-outline text-on-surface'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Playlist & Album Search Results */}
        <section aria-labelledby="results-heading">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2
              id="results-heading"
              className="font-headline text-headline-md text-on-surface"
            >
              Personalized Collections &amp; Results
            </h2>
            <span className="font-label text-label-md text-on-surface-variant tabular-nums">
              {filteredPlaylists.length}{' '}
              {filteredPlaylists.length === 1 ? 'result' : 'results'}
            </span>
          </div>

          {filteredPlaylists.length === 0 ? (
            <div className="rounded-md bg-surface-container p-8 text-center flex flex-col items-center gap-4 border border-outline-variant">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant">
                search_off
              </span>
              <div>
                <p className="font-title text-title-md text-on-surface">
                  No results found for &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  Try searching for Universe, Midnight, Moments, Golden, or
                  Stardust.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="rounded-full bg-primary text-on-primary px-6 py-2 font-label text-label-lg cursor-pointer"
              >
                Show all playlists
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
              {filteredPlaylists.map((t) => {
                const isCurrent = currentTrackIndex === t.index;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTrack(t.index)}
                    className="group flex flex-col h-full text-left rounded bg-surface-container p-4 transition-colors duration-200 ease-out hover:bg-surface-container-high cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="relative aspect-square w-full rounded bg-surface-container-high mb-4 overflow-hidden">
                      <ArtworkImage
                        src={t.art}
                        alt={t.title}
                        fallbackGradient={t.fallbackGradient}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute bottom-2 right-2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary shadow-lg transition-all duration-200 ${
                          isCurrent && isPlaying
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'
                        }`}
                      >
                        <span className="material-symbols-outlined text-title-lg material-fill">
                          {isCurrent && isPlaying ? 'pause' : 'play_arrow'}
                        </span>
                      </span>
                    </div>
                    <h3
                      className={`font-title text-title-md truncate w-full ${
                        isCurrent ? 'text-primary' : 'text-on-surface'
                      }`}
                    >
                      {t.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {t.isSignature ? 'Signature Mix' : 'Playlist'} •{' '}
                      {t.trackCount} tracks
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Browse by Category & Featured Memories */}
        <section
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          aria-labelledby="browse-heading"
        >
          {/* Browse by Category (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2
              id="browse-heading"
              className="font-headline text-headline-md text-on-surface"
            >
              Browse by Category
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {SEARCH_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    if (cat.opensWrapped) {
                      onOpenWrapped();
                    } else if (cat.filterTerm) {
                      onSearchChange(cat.filterTerm);
                    }
                  }}
                  className={`rounded-md p-4 h-28 relative overflow-hidden flex flex-col justify-between text-left cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    cat.accentBg
                      ? 'bg-secondary text-on-secondary hover:opacity-95'
                      : 'bg-surface-container-high text-on-surface hover:bg-outline'
                  }`}
                >
                  <h3 className="font-title text-title-md relative z-10">
                    {cat.title}
                  </h3>
                  <ArtworkImage
                    src={cat.art}
                    alt=""
                    fallbackGradient={cat.fallbackGradient}
                    className="w-16 h-16 rounded object-cover absolute -bottom-2 -right-2 rotate-12 shadow-md"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Featured Memories (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              Featured Memories
            </h2>
            <ul className="flex flex-col gap-2 bg-surface-container rounded-md p-4 flex-1">
              {FEATURED_MEMORIES.map((mem) => (
                <li key={mem.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTrack(mem.linkedTrackIndex)}
                    className="w-full text-left flex items-center justify-between gap-4 p-2 rounded hover:bg-surface-container-high cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <ArtworkImage
                        src={mem.art}
                        alt={mem.title}
                        fallbackGradient={mem.fallbackGradient}
                        className="w-12 h-12 rounded object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-title text-title-md text-on-surface truncate">
                          {mem.title}
                        </p>
                        <p className="font-body text-body-sm text-on-surface-variant truncate">
                          {mem.dateLabel} • {mem.playlistName}
                        </p>
                      </div>
                    </div>
                    <span className="font-label text-label-md text-on-surface-variant tabular-nums shrink-0">
                      {mem.duration}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
