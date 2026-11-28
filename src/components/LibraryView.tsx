import { useState } from 'react';
import { PLAYLIST_TRACKS } from '../data/musicData';
import { ArtworkImage } from './ArtworkImage';

type LibraryFilter = 'all' | 'playlists' | 'memories' | 'favorites';
type LibrarySort = 'Default' | 'Alphabetical';
type LibraryViewMode = 'grid' | 'list';

type GalleryPlaceholder = { id: string; title: string; caption: string; icon: string; gradient: string };

const GALLERY_PLACEHOLDERS: GalleryPlaceholder[] = [
  { id: 'golden-hour', title: 'Golden Hour', caption: 'A moment worth keeping', icon: 'wb_twilight', gradient: 'from-amber-200/70 via-orange-500/50 to-rose-900' },
  { id: 'little-things', title: 'Little Things', caption: 'The details that matter', icon: 'local_florist', gradient: 'from-emerald-200/60 via-teal-700/70 to-slate-950' },
  { id: 'somewhere', title: 'Somewhere Together', caption: 'Our kind of adventure', icon: 'photo_camera', gradient: 'from-sky-200/60 via-blue-700/70 to-indigo-950' },
  { id: 'soft-days', title: 'Soft Days', caption: 'Slow moments, warm hearts', icon: 'cloud', gradient: 'from-violet-200/60 via-fuchsia-800/60 to-slate-950' },
  { id: 'favorite-smile', title: 'That Smile', caption: 'An instant favorite', icon: 'favorite', gradient: 'from-rose-200/70 via-pink-700/60 to-red-950' },
  { id: 'forever', title: 'To Be Continued', caption: 'More memories ahead', icon: 'auto_awesome', gradient: 'from-lime-200/60 via-green-700/70 to-emerald-950' },
  { id: 'aa', title: 'Somewhere Together', caption: 'Our kind of adventure', icon: 'photo_camera', gradient: 'from-sky-200/60 via-blue-700/70 to-indigo-950' },
  { id: 'bb', title: 'Soft Days', caption: 'Slow moments, warm hearts', icon: 'cloud', gradient: 'from-violet-200/60 via-fuchsia-800/60 to-slate-950' },
  { id: 'cc', title: 'That Smile', caption: 'An instant favorite', icon: 'favorite', gradient: 'from-rose-200/70 via-pink-700/60 to-red-950' },
  { id: 'dd', title: 'To Be Continued', caption: 'More memories ahead', icon: 'auto_awesome', gradient: 'from-lime-200/60 via-green-700/70 to-emerald-950' },
];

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
  const [sortMode, setSortMode] = useState<LibrarySort>('Default');
  const [viewMode, setViewMode] = useState<LibraryViewMode>('grid');

  const toggleSort = () => {
    setSortMode((prev) =>
      prev === 'Default' ? 'Alphabetical' : 'Default'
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
            {sortMode === 'Default' ? 'Recent' : 'A–Z'}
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

        {/* Gallery Collection */}
        <section aria-labelledby="m-gallery-heading">
          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="font-label text-label-sm uppercase tracking-[0.18em] text-primary mb-1">Captured in little moments</p>
              <h2 id="m-gallery-heading" className="font-title text-title-lg text-on-surface">Gallery Collection</h2>
            </div>
            <span className="font-label text-label-sm text-on-surface-variant">06 memories</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {GALLERY_PLACEHOLDERS.map((photo) => (
              <div key={photo.id} className="group overflow-hidden rounded-xl border border-white/5 bg-surface-container">
                <div className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-br ${photo.gradient}`}>
                  <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 25% 20%, rgba(255,255,255,.5), transparent 35%), linear-gradient(145deg, transparent 35%, rgba(0,0,0,.5))' }} />
                  <span className="material-symbols-outlined absolute inset-0 flex items-center justify-center text-4xl text-white/65">{photo.icon}</span>
                  <span className="absolute bottom-2 left-2 rounded-full border border-white/20 bg-black/25 px-2 py-1 font-label text-[9px] uppercase tracking-widest text-white/80">Photo soon</span>
                </div>
                <div className="p-3">
                  <p className="font-title text-title-md text-on-surface truncate">{photo.title}</p>
                  <p className="mt-0.5 font-body text-body-sm text-on-surface-variant">{photo.caption}</p>
                </div>
              </div>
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

{/* Gallery Collection */}
<section aria-labelledby="collection-heading">
  <div className="flex items-center justify-between mb-4">
    <h2
      id="collection-heading"
      className="font-headline text-headline-md text-on-surface"
    >
      Gallery Collection
    </h2>
    <span className="font-label text-label-md text-on-surface-variant tabular-nums">
      {GALLERY_PLACEHOLDERS.length} {GALLERY_PLACEHOLDERS.length === 1 ? 'memory' : 'memories'}
    </span>
  </div>

  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
    {GALLERY_PLACEHOLDERS.map((photo) => (
      <button
        key={photo.id}
        type="button"
        onClick={() => onSelectPhoto?.(photo.id)}
        className="group flex flex-col h-full text-left rounded-xl bg-surface-container p-4 hover:bg-surface-container-high transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {/* Placeholder / Thumbnail Image */}
        <div className={`relative aspect-square w-full rounded-lg mb-4 overflow-hidden bg-gradient-to-br ${photo.gradient} flex items-center justify-center`}>
          <span className="material-symbols-outlined text-4xl text-white/80 select-none">
            {photo.icon}
          </span>
        </div>

        <h3 className="font-title text-title-md truncate w-full text-on-surface group-hover:text-primary transition-colors">
          {photo.title}
        </h3>
        <p className="font-body text-body-sm text-on-surface-variant line-clamp-1">
          {photo.caption}
        </p>
      </button>
    ))}
  </div>
</section>
      </div>
    </>
  );
}
