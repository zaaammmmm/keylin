import { useState } from 'react';
import { FEATURED_MEMORIES, PLAYLIST_TRACKS } from '../data/musicData';
import { ArtworkImage } from './ArtworkImage';

type LibraryFilter = 'all' | 'playlists' | 'memories' | 'favorites';
type LibrarySort = 'Recently Added' | 'Alphabetical';
type LibraryViewMode = 'grid' | 'list';

interface LibraryViewProps {
  currentTrackIndex: number;
  isPlaying: boolean;
  favoriteTrackIds: string[];
  onSelectTrack: (index: number) => void;
  onToggleTrackFavorite: (trackId: string) => void;
}

export function LibraryView({
  currentTrackIndex,
  isPlaying,
  favoriteTrackIds,
  onSelectTrack,
  onToggleTrackFavorite,
}: LibraryViewProps) {
  const [filter, setFilter] = useState<LibraryFilter>('all');
  const [sortMode, setSortMode] = useState<LibrarySort>('Recently Added');
  const [viewMode, setViewMode] = useState<LibraryViewMode>('grid');

  const toggleSort = () => {
    setSortMode((prev) =>
      prev === 'Recently Added' ? 'Alphabetical' : 'Recently Added'
    );
  };

  const sortedPlaylists = [...PLAYLIST_TRACKS].sort((a, b) => {
    if (sortMode === 'Alphabetical') {
      return a.title.localeCompare(b.title);
    }
    return a.index - b.index;
  });

  const visiblePlaylists =
    filter === 'memories'
      ? []
      : filter === 'favorites'
      ? sortedPlaylists.filter((t) => favoriteTrackIds.includes(t.id))
      : sortedPlaylists;

  const listOrderTracks =
    sortMode === 'Alphabetical'
      ? [...PLAYLIST_TRACKS].sort((a, b) => a.title.localeCompare(b.title))
      : [
          PLAYLIST_TRACKS[4],
          PLAYLIST_TRACKS[0],
          PLAYLIST_TRACKS[1],
          PLAYLIST_TRACKS[2],
          PLAYLIST_TRACKS[3],
        ];

  const visibleListTracks =
    filter === 'favorites'
      ? listOrderTracks.filter((t) => favoriteTrackIds.includes(t.id))
      : listOrderTracks;

  const mobilePlaylistOrder =
    sortMode === 'Alphabetical'
      ? [...PLAYLIST_TRACKS]
          .filter((t) =>
            filter === 'favorites' ? favoriteTrackIds.includes(t.id) : true
          )
          .sort((a, b) => a.title.localeCompare(b.title))
      : [
          PLAYLIST_TRACKS[4],
          PLAYLIST_TRACKS[0],
          PLAYLIST_TRACKS[1],
          PLAYLIST_TRACKS[2],
        ].filter((t) =>
          filter === 'favorites' ? favoriteTrackIds.includes(t.id) : true
        );

  const showPlaylistsSection = filter !== 'memories';
  const showBottomSplit = filter === 'all' || filter === 'memories' || filter === 'favorites';

  return (
    <>
      {/* Mobile Library Header */}
      <header className="md:hidden sticky top-0 z-20 bg-surface px-4 pt-6 pb-4 flex flex-col gap-4 border-b border-outline-variant">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary font-label text-label-lg">
              L
            </span>
            <h1 className="font-headline text-headline-lg text-on-surface">
              Your Library
            </h1>
          </div>
          <button
            type="button"
            onClick={() =>
              setViewMode((prev) => (prev === 'grid' ? 'list' : 'grid'))
            }
            aria-label="Toggle list or grid view"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-high text-on-surface"
          >
            <span className="material-symbols-outlined text-title-lg">
              {viewMode === 'grid' ? 'view_list' : 'grid_view'}
            </span>
          </button>
        </div>

        {/* Filter & Sort Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(['all', 'playlists', 'memories'] as LibraryFilter[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-1.5 font-label text-label-sm whitespace-nowrap capitalize transition-colors duration-150 ${
                  filter === f
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high text-on-surface'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleSort}
            className="font-label text-label-sm text-on-surface-variant whitespace-nowrap px-2 py-1"
          >
            {sortMode === 'Recently Added' ? 'Recent' : 'A–Z'}
          </button>
        </div>
      </header>

      {/* Mobile Content */}
      <div className="md:hidden px-4 pt-4 flex flex-col gap-6 pb-36">
        {showPlaylistsSection && (
          <section aria-labelledby="m-collection-heading">
            <h2
              id="m-collection-heading"
              className="font-title text-title-lg text-on-surface mb-2"
            >
              Playlist Collection
            </h2>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-2 gap-4">
                {mobilePlaylistOrder.map((t) => (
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
                      {t.trackCount} tracks •{' '}
                      {t.isSignature ? 'Birthday' : 'Playlist'}
                    </p>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {mobilePlaylistOrder.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTrack(t.index)}
                    className="flex items-center justify-between gap-3 rounded bg-surface-container p-2 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ArtworkImage
                        src={t.art}
                        alt={t.title}
                        fallbackGradient={t.fallbackGradient}
                        className="w-12 h-12 rounded object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <h3 className="font-title text-title-md text-on-surface truncate">
                          {t.title}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {t.trackCount} tracks • {t.totalMinutes} min
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Favorite Memories */}
        <section aria-labelledby="m-favorites-heading">
          <h2
            id="m-favorites-heading"
            className="font-title text-title-lg text-on-surface mb-2"
          >
            Favorite Memories
          </h2>
          <div className="rounded-md bg-surface-container p-2 flex flex-col gap-1">
            {FEATURED_MEMORIES.slice(0, 2).map((mem) => (
              <button
                key={mem.id}
                type="button"
                onClick={() => onSelectTrack(mem.linkedTrackIndex)}
                className="flex items-center justify-between gap-2 p-1.5 rounded text-left cursor-pointer hover:bg-surface-container-high"
              >
                <div className="flex items-center gap-2 min-w-0">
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
                      {mem.dateLabel} •{' '}
                      {mem.id === 'botanical-walk'
                        ? 'A Thousand Moments'
                        : mem.playlistName}
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-title-lg text-primary material-fill shrink-0">
                  favorite
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Desktop Content */}
      <div className="hidden md:flex px-6 pt-6 pb-12 flex-col gap-8 max-w-6xl">
        {/* Library Header + Filter / Sort / View Controls */}
        <section
          aria-labelledby="library-heading"
          className="flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-label text-label-md text-primary uppercase mb-1">
                Your Collection
              </p>
              <h1
                id="library-heading"
                className="font-headline text-headline-lg text-on-surface"
              >
                Your Library
              </h1>
            </div>

            {/* Sort & View Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleSort}
                className="inline-flex items-center gap-1 rounded-full bg-surface-container-high px-4 py-1.5 font-label text-label-md text-on-surface hover:bg-outline transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-title-md">
                  sort
                </span>
                <span>{sortMode}</span>
              </button>
              <div className="inline-flex items-center rounded-full bg-surface-container-high p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-150 cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md">
                    grid_view
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-150 cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md">
                    view_list
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'playlists', label: 'Playlists' },
                { id: 'memories', label: 'Memories' },
                { id: 'favorites', label: 'Favorites' },
              ] as { id: LibraryFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1 font-label text-label-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  filter === tab.id
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high text-on-surface hover:bg-outline'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Playlist Collection (Grid & List Views) */}
        {showPlaylistsSection && (
          <section aria-labelledby="collection-heading">
            <div className="flex items-center justify-between mb-4">
              <h2
                id="collection-heading"
                className="font-headline text-headline-md text-on-surface"
              >
                Playlist Collection
              </h2>
              <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                {visiblePlaylists.length} personal{' '}
                {visiblePlaylists.length === 1 ? 'mix' : 'mixes'}
              </span>
            </div>

            {visiblePlaylists.length === 0 ? (
              <div className="rounded-md bg-surface-container p-8 text-center flex flex-col items-center gap-3">
                <p className="font-body text-body-md text-on-surface-variant">
                  No favorited playlists yet. Click the heart icon on any
                  playlist to save it here.
                </p>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="rounded-full bg-primary text-on-primary px-5 py-2 font-label text-label-md cursor-pointer"
                >
                  Browse all
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
                {visiblePlaylists.map((t) => {
                  const isCurrent = currentTrackIndex === t.index;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onSelectTrack(t.index)}
                      className="group flex flex-col h-full text-left rounded bg-surface-container p-4 hover:bg-surface-container-high transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <div className="relative aspect-square w-full rounded bg-surface-container-high mb-4 overflow-hidden">
                        <ArtworkImage
                          src={t.art}
                          alt={t.title}
                          fallbackGradient={t.fallbackGradient}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute bottom-2 right-2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary shadow-lg transition-opacity duration-200 ${
                            isCurrent && isPlaying
                              ? 'opacity-100'
                              : 'opacity-0 group-hover:opacity-100'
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
                        {t.trackCount} tracks • {t.addedLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col gap-1 bg-surface-container rounded-md p-4">
                {visibleListTracks.map((t) => {
                  const isCurrent = currentTrackIndex === t.index;
                  const isFav = favoriteTrackIds.includes(t.id);
                  return (
                    <div
                      key={t.id}
                      className="flex items-center justify-between p-2 rounded hover:bg-surface-container-high transition-colors duration-150"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectTrack(t.index)}
                        className="flex items-center gap-4 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <ArtworkImage
                          src={t.art}
                          alt={t.title}
                          fallbackGradient={t.fallbackGradient}
                          className="w-12 h-12 rounded object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p
                            className={`font-title text-title-md truncate ${
                              isCurrent ? 'text-primary' : 'text-on-surface'
                            }`}
                          >
                            {t.title}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {t.isSignature
                              ? 'Signature Birthday Mix'
                              : 'Playlist'}{' '}
                            • {t.trackCount} tracks
                          </p>
                        </div>
                      </button>
                      <div className="flex items-center gap-4 shrink-0">
                        <button
                          type="button"
                          aria-label={
                            isFav ? 'Remove from favorites' : 'Add to favorites'
                          }
                          onClick={() => onToggleTrackFavorite(t.id)}
                          className={`p-1 rounded cursor-pointer ${
                            isFav
                              ? 'text-primary'
                              : 'text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-title-lg ${
                              isFav ? 'material-fill' : 'material-outline'
                            }`}
                          >
                            favorite
                          </span>
                        </button>
                        <span
                          className={`font-label text-label-md tabular-nums ${
                            t.isSignature
                              ? 'text-primary'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {t.totalMinutes} min
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Recently Added & Favorite Memories */}
        {showBottomSplit && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                Recently Added
              </h2>
              <div className="rounded-md bg-surface-container p-4 flex flex-col gap-2 flex-1">
                <button
                  type="button"
                  onClick={() => onSelectTrack(4)}
                  className="flex items-center justify-between gap-4 p-2 rounded hover:bg-surface-container-high cursor-pointer text-left transition-colors duration-150"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <ArtworkImage
                      src={PLAYLIST_TRACKS[4].art}
                      alt={PLAYLIST_TRACKS[4].title}
                      fallbackGradient={PLAYLIST_TRACKS[4].fallbackGradient}
                      className="w-12 h-12 rounded object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-on-surface truncate">
                        From Stardust to Bloom
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Added today • Birthday Edition
                      </p>
                    </div>
                  </div>
                  <span className="font-label text-label-sm text-primary uppercase shrink-0">
                    New
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTrack(3)}
                  className="flex items-center justify-between gap-4 p-2 rounded hover:bg-surface-container-high cursor-pointer text-left transition-colors duration-150"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <ArtworkImage
                      src={PLAYLIST_TRACKS[3].art}
                      alt={PLAYLIST_TRACKS[3].title}
                      fallbackGradient={PLAYLIST_TRACKS[3].fallbackGradient}
                      className="w-12 h-12 rounded object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-on-surface truncate">
                        The Way You Make Me Feel
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Added 2 days ago • 10 tracks
                      </p>
                    </div>
                  </div>
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                    36 min
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                Favorite Memories
              </h2>
              <div className="rounded-md bg-surface-container p-4 flex flex-col gap-2 flex-1">
                {FEATURED_MEMORIES.slice(0, 2).map((mem) => (
                  <button
                    key={mem.id}
                    type="button"
                    onClick={() => onSelectTrack(mem.linkedTrackIndex)}
                    className="flex items-center justify-between gap-4 p-2 rounded hover:bg-surface-container-high cursor-pointer text-left transition-colors duration-150"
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
                        <p className="font-body text-body-sm text-on-surface-variant">
                          Saved memory • {mem.dateLabel}
                        </p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-title-lg text-primary material-fill shrink-0">
                      favorite
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
