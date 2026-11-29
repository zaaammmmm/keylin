import type { MouseEvent } from 'react';
import { PLAYLIST_TRACKS } from '../data/musicData';
import { ArtworkImage } from './ArtworkImage';
import type { AppRoute } from './Sidebar';

interface PlayerBarProps {
  currentTrackIndex: number;
  isPlaying: boolean;
  elapsedSeconds: number;
  volume: number;
  isMuted: boolean;
  shuffle: boolean;
  repeat: boolean;
  isFavorite: boolean;
  activeRoute: AppRoute;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (pct: number) => void;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
  onToggleFavorite: () => void;
  onOpenWrapped: () => void;
  onNavigate: (route: AppRoute) => void;
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export function PlayerBar({
  currentTrackIndex,
  isPlaying,
  elapsedSeconds,
  volume,
  isMuted,
  shuffle,
  repeat,
  isFavorite,
  activeRoute,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onToggleRepeat,
  onToggleFavorite,
  onOpenWrapped,
  onNavigate,
}: PlayerBarProps) {
  const track = PLAYLIST_TRACKS[currentTrackIndex] ?? PLAYLIST_TRACKS[4];
  const progressPct = Math.min(
    100,
    Math.max(0, (elapsedSeconds / track.durationSeconds) * 100)
  );

  const handleProgressClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(pct);
  };

  const handleVolumeClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const vol = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onVolumeChange(vol);
  };

  return (
    <>
      {/* Desktop Persistent Bottom Music Player (#000000) */}
      <footer className="hidden md:block mt-auto z-30 bg-sidebar border-t border-outline-variant px-4 py-2">
        <div className="grid grid-cols-12 items-center gap-4">
          {/* Now Playing */}
          <div className="col-span-4 flex items-center gap-4 min-w-0">
            <ArtworkImage
              src={track.art}
              alt={`${track.title} artwork`}
              fallbackGradient={track.fallbackGradient}
              className="w-14 h-14 rounded-sm object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="font-title text-title-md text-on-surface truncate">
                {track.title}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant truncate">
                {track.subtitle}
              </p>
            </div>
            <button
              type="button"
              aria-label={isFavorite ? 'Remove from favorites' : 'Favorite track'}
              onClick={onToggleFavorite}
              className={`hover:scale-105 transition-transform duration-150 shrink-0 ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                isFavorite ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-title-lg ${
                  isFavorite ? 'material-fill' : 'material-outline'
                }`}
              >
                favorite
              </span>
            </button>
          </div>

          {/* Center Transport Controls + Progress Bar */}
          <div className="col-span-5 flex flex-col items-center gap-1">
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Shuffle"
                aria-pressed={shuffle}
                onClick={onToggleShuffle}
                className={`inline-flex transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                  shuffle
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-title-md">
                  shuffle
                </span>
              </button>
              <button
                type="button"
                aria-label="Previous track"
                onClick={onPrev}
                className="text-on-surface-variant hover:text-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                <span className="material-symbols-outlined text-headline-md">
                  skip_previous
                </span>
              </button>
              <button
                type="button"
                aria-label={isPlaying ? 'Pause' : 'Play'}
                onClick={onTogglePlay}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-on-surface text-sidebar hover:scale-105 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg material-fill">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>
              <button
                type="button"
                aria-label="Next track"
                onClick={onNext}
                className="text-on-surface-variant hover:text-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                <span className="material-symbols-outlined text-headline-md">
                  skip_next
                </span>
              </button>
              <button
                type="button"
                aria-label="Repeat"
                aria-pressed={repeat}
                onClick={onToggleRepeat}
                className={`inline-flex transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                  repeat
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-title-md">
                  repeat
                </span>
              </button>
            </div>

            <div className="flex w-full max-w-md items-center gap-2">
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums w-8 text-right">
                {formatTime(elapsedSeconds)}
              </span>
              <div
                role="slider"
                tabIndex={0}
                aria-label="Track progress"
                aria-valuemin={0}
                aria-valuemax={track.durationSeconds}
                aria-valuenow={Math.floor(elapsedSeconds)}
                onClick={handleProgressClick}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    onSeek(Math.min(1, (elapsedSeconds + 10) / track.durationSeconds));
                  } else if (e.key === 'ArrowLeft') {
                    onSeek(Math.max(0, (elapsedSeconds - 10) / track.durationSeconds));
                  }
                }}
                className="flex-1 h-1.5 rounded-full bg-surface-container-high cursor-pointer overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums w-8">
                {track.duration}
              </span>
            </div>
          </div>

          {/* Right Volume & Story Controls */}
          <div className="col-span-3 flex items-center justify-end gap-2">
            <button
              type="button"
              aria-label="Open liner notes"
              onClick={onOpenWrapped}
              className="text-on-surface-variant hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1"
            >
              <span className="material-symbols-outlined text-title-lg">
                menu_book
              </span>
            </button>
            <button
              type="button"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              onClick={onToggleMute}
              className="text-on-surface-variant hover:text-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1"
            >
              <span className="material-symbols-outlined text-title-lg">
                {isMuted || volume === 0 ? 'volume_off' : 'volume_up'}
              </span>
            </button>
            <div
              role="slider"
              tabIndex={0}
              aria-label="Volume"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round((isMuted ? 0 : volume) * 100)}
              onClick={handleVolumeClick}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') onVolumeChange(Math.min(1, volume + 0.1));
                if (e.key === 'ArrowLeft') onVolumeChange(Math.max(0, volume - 0.1));
              }}
              className="w-24 h-1.5 rounded-full bg-surface-container-high overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div
                className="h-full rounded-full bg-on-surface transition-[width] duration-150"
                style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Compact Bottom Mini-Player + Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 flex flex-col">
        {/* Compact Mini-Player */}
        <div className="mx-2 mb-1 rounded-md bg-surface-container-high p-2 flex items-center justify-between gap-2 shadow-lg border border-outline relative overflow-hidden">
          <div className="flex items-center gap-2 min-w-0">
            <ArtworkImage
              src={track.art}
              alt={`${track.title} now playing`}
              fallbackGradient={track.fallbackGradient}
              className="w-11 h-11 rounded-sm object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="font-label text-label-lg text-on-surface truncate">
                {track.title}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant truncate">
                {track.index === 4 ? 'Yours • Raiden, CHANYEOL, LEEHI, CHANGMO' : track.subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Previous track"
              onClick={onPrev}
              className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-headline-sm">
                skip_previous
              </span>
            </button>
            <button
              type="button"
              aria-label={isPlaying ? 'Pause' : 'Play'}
              onClick={onTogglePlay}
              className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
            >
              <span className="material-symbols-outlined text-title-lg material-fill">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>
            <button
              type="button"
              aria-label="Next track"
              onClick={onNext}
              className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-headline-sm">
                skip_next
              </span>
            </button>
          </div>
          {/* Subtle progress hairline along bottom edge of mini player */}
          <div className="absolute bottom-0 inset-x-0 h-0.5 bg-outline">
            <div
              className="h-full bg-primary transition-[width] duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        <nav
          aria-label="Mobile navigation"
          className="bg-sidebar border-t border-outline-variant px-4 py-2"
        >
          <ul className="grid grid-cols-4 items-center">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-current={activeRoute === 'home' ? 'page' : undefined}
                className={`w-full min-h-[44px] flex flex-col items-center justify-center gap-1 ${
                  activeRoute === 'home'
                    ? 'text-on-sidebar'
                    : 'text-on-surface-variant'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-headline-md ${
                    activeRoute === 'home' ? 'material-fill' : 'material-outline'
                  }`}
                >
                  home
                </span>
                <span className="font-label text-label-sm">Home</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('library')}
                aria-current={activeRoute === 'library' ? 'page' : undefined}
                className={`w-full min-h-[44px] flex flex-col items-center justify-center gap-1 ${
                  activeRoute === 'library'
                    ? 'text-on-sidebar'
                    : 'text-on-surface-variant'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-headline-md ${
                    activeRoute === 'library' ? 'material-fill' : 'material-outline'
                  }`}
                >
                  library_music
                </span>
                <span className="font-label text-label-sm">Library</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('birthday')}
                aria-current={activeRoute === 'birthday' ? 'page' : undefined}
                className={`w-full min-h-[44px] flex flex-col items-center justify-center gap-1 ${
                  activeRoute === 'birthday'
                    ? 'text-primary'
                    : 'text-on-surface-variant'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-headline-md ${
                    activeRoute === 'birthday' ? 'material-fill' : 'material-outline'
                  }`}
                  aria-hidden="true"
                >
                  cake
                </span>
                <span className="font-label text-label-sm">Birthday</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenWrapped}
                className="w-full min-h-[44px] flex flex-col items-center justify-center gap-1 text-primary"
              >
                <span className="material-symbols-outlined text-headline-md material-fill">
                  auto_awesome
                </span>
                <span className="font-label text-label-sm">Wrapped</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
