import { useEffect } from 'react';
import { ART_URLS } from '../data/musicData';
import { ArtworkImage } from './ArtworkImage';

export interface FeaturedNote {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  closing: string;
  art: string;
  fallbackGradient: string;
}

export const FEATURED_NOTES: FeaturedNote[] = [
  {
    id: 'birthday-letter',
    eyebrow: 'A little note for you',
    title: 'Happy Birthday!',
    body: 'I hope today reminds you how loved, appreciated, and wonderful you are. May the little things make you smile, the big things give you courage, and every moment bring a reason to feel grateful.',
    closing: 'You deserve a day as lovely as your heart.',
    art: ART_URLS.wrapped,
    fallbackGradient: 'from-emerald-900 via-green-950 to-neutral-900',
  },
  {
    id: 'birthday-wish',
    eyebrow: 'A wish for your next chapter',
    title: 'For the Year Ahead',
    body: 'May this new chapter be gentle with you and full of beautiful surprises. I wish you room to grow, courage to chase what matters, people who make you feel at home, and countless moments worth keeping.',
    closing: 'Here is to everything beautiful still waiting for you.',
    art: ART_URLS.wrapped,
    fallbackGradient: 'from-green-950 via-teal-950 to-neutral-900',
  },
];

interface FeaturedNotesModalProps {
  isOpen: boolean;
  noteIndex: number;
  onChangeNote: (index: number) => void;
  onClose: () => void;
}

export function FeaturedNotesModal({
  isOpen,
  noteIndex,
  onChangeNote,
  onClose,
}: FeaturedNotesModalProps) {
  const note = FEATURED_NOTES[noteIndex] ?? FEATURED_NOTES[0];

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChangeNote((noteIndex + 1) % FEATURED_NOTES.length);
      if (event.key === 'ArrowLeft') onChangeNote((noteIndex - 1 + FEATURED_NOTES.length) % FEATURED_NOTES.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, noteIndex, onChangeNote, onClose]);

  if (!isOpen) return null;

  const changeNote = (direction: number) => {
    onChangeNote((noteIndex + direction + FEATURED_NOTES.length) % FEATURED_NOTES.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Birthday notes"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-0 md:p-6 overflow-y-auto"
    >
      <div className="w-full min-h-screen md:min-h-0 md:max-w-lg md:rounded-lg bg-secondary text-on-secondary p-5 md:p-8 flex flex-col justify-between gap-6 relative md:shadow-2xl md:border md:border-outline">
        <header className="relative z-10 flex flex-col gap-4 pt-1">
          <div className="grid grid-cols-2 gap-1" aria-label="Choose a note">
            {FEATURED_NOTES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Open note ${index + 1}: ${item.title}`}
                aria-current={index === noteIndex ? 'step' : undefined}
                onClick={() => onChangeNote(index)}
                className={`h-1.5 rounded-full transition-opacity duration-150 ${index === noteIndex ? 'bg-on-surface opacity-100' : 'bg-on-surface/35 hover:bg-on-surface/60'}`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary">
                <span className="material-symbols-outlined text-title-md material-fill">mail</span>
              </span>
              <div>
                <p className="font-label text-label-sm text-primary uppercase">A note for you</p>
                <p className="font-label text-label-md text-on-secondary">{note.eyebrow}</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close notes"
              onClick={onClose}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-sidebar text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-lg">close</span>
            </button>
          </div>
        </header>

        <main className="relative z-10 flex-1 flex flex-col justify-center gap-6 py-2">
          <div className="w-full aspect-[4/3] max-w-sm mx-auto rounded-lg overflow-hidden shadow-2xl border border-outline bg-surface-container">
            <ArtworkImage
              src={note.art}
              alt="Birthday note artwork"
              fallbackGradient={note.fallbackGradient}
              className="w-full h-full object-cover"
              iconName="auto_awesome"
            />
          </div>
          <div className="flex flex-col gap-3 text-center px-2">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">{note.eyebrow}</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-secondary text-balance">{note.title}</h1>
            <p className="font-body text-body-md text-on-secondary opacity-90 max-w-prose mx-auto text-pretty leading-relaxed">{note.body}</p>
          </div>
          <div className="rounded-md bg-sidebar p-4 flex items-center gap-3 border border-outline">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary shrink-0">
              <span className="material-symbols-outlined text-title-lg material-fill">favorite</span>
            </span>
            <p className="font-title text-title-md text-on-surface">{note.closing}</p>
          </div>
        </main>

        <footer className="relative z-10 flex items-center justify-between gap-4 pt-2 pb-1">
          <button
            type="button"
            onClick={() => changeNote(-1)}
            aria-label="Previous note"
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-sidebar text-on-surface border border-outline hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-lg">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={() => changeNote(1)}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary py-3.5 px-6 hover:scale-[1.02] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
          >
            <span className="font-label text-label-lg">{noteIndex === FEATURED_NOTES.length - 1 ? 'Read Again' : 'Next Note'}</span>
            <span className="material-symbols-outlined text-title-md">{noteIndex === FEATURED_NOTES.length - 1 ? 'replay' : 'arrow_forward'}</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
