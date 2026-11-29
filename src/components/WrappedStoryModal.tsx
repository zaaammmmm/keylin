import { useEffect, useState } from 'react';
import { WRAPPED_SLIDES } from '../data/musicData';
import { ArtworkImage } from './ArtworkImage';

interface WrappedStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlayOurSong: () => void;
}

export function WrappedStoryModal({
  isOpen,
  onClose,
  onPlayOurSong,
}: WrappedStoryModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setCurrentSlide((prev) => (prev + 1) % WRAPPED_SLIDES.length);
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide(
          (prev) => (prev - 1 + WRAPPED_SLIDES.length) % WRAPPED_SLIDES.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const slide = WRAPPED_SLIDES[currentSlide];
  const isFinalSlide = currentSlide === WRAPPED_SLIDES.length - 1;

  const handlePrimaryAction = () => {
    if (isFinalSlide) {
      onPlayOurSong();
      onClose();
      setCurrentSlide(0);
    } else {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + WRAPPED_SLIDES.length) % WRAPPED_SLIDES.length
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Birthday Wrapped Story"
      className="fixed inset-0 z-50 bg-secondary md:bg-sidebar/90 flex items-center justify-center md:p-6 overflow-y-auto"
    >
      {/* Full-Screen on Mobile / Centered Story Card on Desktop */}
      <div className="w-full min-h-screen md:min-h-0 md:max-w-lg md:rounded-lg bg-secondary text-on-secondary p-4 md:p-8 flex flex-col justify-between gap-6 relative md:shadow-2xl md:border md:border-outline">
        {/* Top Story Progress Bars & Header */}
        <header className="relative z-10 flex flex-col gap-4 pt-1">
          {/* 4-Segment Progress Indicator */}
          <div
            className="grid grid-cols-4 gap-1"
            role="tablist"
            aria-label="Story chapters"
          >
            {WRAPPED_SLIDES.map((s, idx) => (
              <button
                key={s.chapter}
                type="button"
                role="tab"
                aria-selected={idx === currentSlide}
                aria-label={`Chapter ${idx + 1}`}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-opacity duration-150 cursor-pointer ${
                  idx <= currentSlide
                    ? 'bg-on-surface opacity-100'
                    : 'bg-on-surface/35 hover:bg-on-surface/60'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary">
                <span className="material-symbols-outlined text-title-md material-fill">
                  graphic_eq
                </span>
              </span>
              <div>
                <p className="font-label text-label-sm text-primary uppercase">
                  Birthday Wrapped
                </p>
                <p className="font-label text-label-md text-on-secondary">
                  {slide.chapter}
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close story"
              onClick={onClose}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-sidebar text-on-surface hover:bg-surface-container-high transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-lg">
                close
              </span>
            </button>
          </div>
        </header>

        {/* Story Centerpiece */}
        <main className="relative z-10 flex-1 flex flex-col justify-center gap-6 py-2">
          {/* Featured Artwork Frame */}
          <div className="w-full aspect-square max-w-xs mx-auto rounded-lg overflow-hidden shadow-2xl border border-outline bg-surface-container">
            <ArtworkImage
              src={slide.art}
              alt={`${slide.title} artwork`}
              fallbackGradient={slide.fallbackGradient}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Editorial Headline & Copy */}
          <div className="flex flex-col gap-2 text-center px-2">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">
              {slide.eyebrow}
            </span>
            <h1 className="font-display text-display-lg-mobile text-on-secondary text-balance">
              {slide.title}
            </h1>
            <p className="font-body text-body-md text-on-secondary opacity-90 max-w-prose mx-auto text-pretty">
              {slide.body}
            </p>
          </div>

          {/* Highlight Stat Card */}
          {/* <div className="rounded-md bg-sidebar p-4 flex items-center justify-between border border-outline">
            <div>
              <p className="font-label text-label-sm text-on-surface-variant uppercase">
                {slide.statLabel}
              </p>
              <p className="font-title text-title-lg text-on-surface">
                {slide.statValue}
              </p>
            </div>
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary shrink-0">
              <span className="material-symbols-outlined text-title-lg material-fill">
                headphones
              </span>
            </span>
          </div> */}
        </main>

        {/* Touch-Friendly Bottom Navigation Controls */}
        <footer className="relative z-10 flex items-center justify-between gap-4 pt-2 pb-1">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous chapter"
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-sidebar text-on-surface border border-outline hover:bg-surface-container-high transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-lg">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={handlePrimaryAction}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary py-3.5 px-6 hover:scale-[1.02] transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
          >
            <span className="font-label text-label-lg">{slide.cta}</span>
            <span className="material-symbols-outlined text-title-md">
              {isFinalSlide ? 'play_arrow' : 'arrow_forward'}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
