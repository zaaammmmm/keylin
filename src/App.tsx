import { useCallback, useEffect, useRef, useState } from 'react';
import { HomeView } from './components/HomeView';
import { FeaturedNotesModal } from './components/FeaturedNotesModal';
import { BirthdayView } from './components/BirthdayView';
import {
  DesktopBirthdayNotesPanel,
  MobileBirthdayNotesPanel,
} from './components/BirthdayNotesPanel';
import { LibraryView } from './components/LibraryView';
import { PlayerBar } from './components/PlayerBar';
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
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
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
  const audioRef = useRef<HTMLAudioElement>(null);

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
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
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
      if (audioRef.current) audioRef.current.currentTime = 0;
      setElapsedSeconds(0);
      return;
    }
    selectTrack(currentTrackIndex - 1);
  }, [currentTrackIndex, elapsedSeconds, selectTrack]);

  // Load the selected playlist's local audio file. The player stays mounted
  // at the app level, so playback continues while navigating between pages.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const track = PLAYLIST_TRACKS[currentTrackIndex] ?? PLAYLIST_TRACKS[4];
    audio.src = track.audioSrc;
    audio.load();
    setElapsedSeconds(0);
  }, [currentTrackIndex]);

  // Keep browser audio playback and React player state in sync.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      void audio.play().catch((error: unknown) => {
        console.error('Unable to play local playlist audio:', error);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.currentTime)) {
      setElapsedSeconds(audio.currentTime);
    }
  };

  const handleAudioEnded = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (repeat) {
      audio.currentTime = 0;
      void audio.play().catch((error: unknown) => {
        console.error('Unable to repeat local playlist audio:', error);
        setIsPlaying(false);
      });
      return;
    }
    handleNext();
  };

  const handleSeek = (pct: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = Math.max(0, Math.min(1, pct)) * audio.duration;
    setElapsedSeconds(audio.currentTime);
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
      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleAudioEnded}
        onError={() => {
          console.error('Playlist audio file could not be loaded:', PLAYLIST_TRACKS[currentTrackIndex]?.audioSrc);
          setIsPlaying(false);
        }}
      />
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
            canGoBack={canGoBack}
            canGoForward={canGoForward}
            onGoBack={handleGoBack}
            onGoForward={handleGoForward}
            onOpenWrapped={() => setIsWrappedOpen(true)}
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
          {activeRoute === 'home' && <MobileBirthdayNotesPanel />}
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
