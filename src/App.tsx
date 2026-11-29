import { useCallback, useEffect, useRef, useState } from 'react';
import { synthPlayer } from './audio/synthPlayer';
import { HomeView } from './components/HomeView';
import { FeaturedNotesModal } from './components/FeaturedNotesModal';
import { BirthdayView } from './components/BirthdayView';
import {
  DesktopBirthdayNotesPanel,
  MobileBirthdayNotesPanel,
} from './components/BirthdayNotesPanel';
import { LibraryView } from './components/LibraryView';
import { PlayerBar } from './components/PlayerBar';
import { SearchView } from './components/SearchView';
import { Sidebar, type AppRoute } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { WrappedStoryModal } from './components/WrappedStoryModal';
import { PLAYLIST_TRACKS } from './data/musicData';

const FAVORITES_STORAGE_KEY = 'stardust_to_bloom_favorites_v1';

export default function App() {
  const [history, setHistory] = useState<AppRoute[]>(['home']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const activeRoute = history[historyIndex] ?? 'home';

  const [currentTrackIndex, setCurrentTrackIndex] = useState(4); // Default: From Stardust to Bloom
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(102); // 1:42 matching Stitch design
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isWrappedOpen, setIsWrappedOpen] = useState(false);
  const [activeNoteIndex, setActiveNoteIndex] = useState(0);
  const [isFeaturedNoteOpen, setIsFeaturedNoteOpen] = useState(false);

  const [favoriteTrackIds, setFavoriteTrackIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return ['from-stardust-to-bloom', 'our-little-universe', 'thousand-little-moments'];
  });

  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteTrackIds));
    } catch {
      // Ignore storage write errors
    }
  }, [favoriteTrackIds]);

  const navigate = useCallback(
    (route: AppRoute) => {
      if (route === activeRoute) return;
      setHistory((prev) => [...prev.slice(0, historyIndex + 1), route]);
      setHistoryIndex((prev) => prev + 1);
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeRoute, historyIndex]
  );

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const handleGoBack = () => {
    if (!canGoBack) return;
    setHistoryIndex((prev) => prev - 1);
  };

  const handleGoForward = () => {
    if (!canGoForward) return;
    setHistoryIndex((prev) => prev + 1);
  };

  const selectTrack = useCallback((idx: number) => {
    const safeIdx = ((idx % PLAYLIST_TRACKS.length) + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length;
    setCurrentTrackIndex(safeIdx);
    setElapsedSeconds(0);
    setIsPlaying(true);
    synthPlayer.start(safeIdx);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        synthPlayer.start(currentTrackIndex);
      } else {
        synthPlayer.pause();
      }
      return next;
    });
  }, [currentTrackIndex]);

  const handleNext = useCallback(() => {
    if (shuffle) {
      const candidates = PLAYLIST_TRACKS.map((t) => t.index).filter(
        (i) => i !== currentTrackIndex
      );
      const randomIdx = candidates[Math.floor(Math.random() * candidates.length)];
      selectTrack(randomIdx ?? 0);
    } else {
      selectTrack(currentTrackIndex + 1);
    }
  }, [currentTrackIndex, selectTrack, shuffle]);

  const handlePrev = useCallback(() => {
    if (elapsedSeconds > 5) {
      setElapsedSeconds(0);
      return;
    }
    selectTrack(currentTrackIndex - 1);
  }, [currentTrackIndex, elapsedSeconds, selectTrack]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const track = PLAYLIST_TRACKS[currentTrackIndex] ?? PLAYLIST_TRACKS[4];
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= track.durationSeconds) {
          if (repeat) {
            return 0;
          }
          window.setTimeout(() => handleNext(), 0);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrackIndex, repeat, handleNext]);

  // Sync synth volume
  useEffect(() => {
    synthPlayer.setVolume(volume, isMuted);
  }, [volume, isMuted]);

  const handleSeek = (pct: number) => {
    const track = PLAYLIST_TRACKS[currentTrackIndex] ?? PLAYLIST_TRACKS[4];
    setElapsedSeconds(Math.round(pct * track.durationSeconds));
  };

  const handleVolumeChange = (vol: number) => {
    setVolume(vol);
    if (vol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleTrackFavorite = (trackId: string) => {
    setFavoriteTrackIds((prev) =>
      prev.includes(trackId)
        ? prev.filter((id) => id !== trackId)
        : [...prev, trackId]
    );
  };

  const currentTrack = PLAYLIST_TRACKS[currentTrackIndex] ?? PLAYLIST_TRACKS[4];
  const isCurrentFavorite = favoriteTrackIds.includes(currentTrack.id);

  return (
    <div className="h-screen flex flex-col bg-sidebar text-on-surface overflow-hidden">
      {/* Main 2-column workspace above persistent player */}
      <div className="flex flex-1 min-h-0">
        <Sidebar
          activeRoute={activeRoute}
          onNavigate={navigate}
          currentTrackIndex={currentTrackIndex}
          onSelectTrack={selectTrack}
          onOpenWrapped={() => setIsWrappedOpen(true)}
        />

        <main
          ref={mainRef}
          className="flex-1 bg-surface text-on-surface overflow-y-auto"
        >
          <TopBar
            activeRoute={activeRoute}
            canGoBack={canGoBack}
            canGoForward={canGoForward}
            onGoBack={handleGoBack}
            onGoForward={handleGoForward}
            onOpenWrapped={() => setIsWrappedOpen(true)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {activeRoute === 'home' && (
            <HomeView
              currentTrackIndex={currentTrackIndex}
              isPlaying={isPlaying}
              onSelectTrack={selectTrack}
              onOpenWrapped={() => setIsWrappedOpen(true)}
              onOpenNote={(index) => {
                setActiveNoteIndex(index);
                setIsFeaturedNoteOpen(true);
              }}
            />
          )}

          {activeRoute === 'search' && (
            <SearchView
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              currentTrackIndex={currentTrackIndex}
              isPlaying={isPlaying}
              onSelectTrack={selectTrack}
              onOpenWrapped={() => setIsWrappedOpen(true)}
            />
          )}

          {activeRoute === 'library' && (
            <LibraryView
              currentTrackIndex={currentTrackIndex}
              isPlaying={isPlaying}
              favoriteTrackIds={favoriteTrackIds}
              onSelectTrack={selectTrack}
              onToggleTrackFavorite={toggleTrackFavorite}
            />
          )}

          {activeRoute === 'birthday' && <BirthdayView />}

          {/* Mobile birthday letter: placed after the active page content. */}
          <MobileBirthdayNotesPanel />
        </main>

        {/* Persistent desktop right rail fills the unused workspace on every page. */}
        <DesktopBirthdayNotesPanel />
      </div>

      <PlayerBar
        currentTrackIndex={currentTrackIndex}
        isPlaying={isPlaying}
        elapsedSeconds={elapsedSeconds}
        volume={volume}
        isMuted={isMuted}
        shuffle={shuffle}
        repeat={repeat}
        isFavorite={isCurrentFavorite}
        activeRoute={activeRoute}
        onTogglePlay={handleTogglePlay}
        onPrev={handlePrev}
        onNext={handleNext}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleMute={() => setIsMuted((prev) => !prev)}
        onToggleShuffle={() => setShuffle((prev) => !prev)}
        onToggleRepeat={() => setRepeat((prev) => !prev)}
        onToggleFavorite={() => toggleTrackFavorite(currentTrack.id)}
        onOpenWrapped={() => setIsWrappedOpen(true)}
        onNavigate={navigate}
      />

      <FeaturedNotesModal
        isOpen={isFeaturedNoteOpen}
        noteIndex={activeNoteIndex}
        onChangeNote={setActiveNoteIndex}
        onClose={() => setIsFeaturedNoteOpen(false)}
      />

      <WrappedStoryModal
        isOpen={isWrappedOpen}
        onClose={() => setIsWrappedOpen(false)}
        onPlayOurSong={() => selectTrack(4)}
      />
    </div>
  );
}
