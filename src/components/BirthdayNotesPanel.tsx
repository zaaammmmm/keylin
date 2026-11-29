import { useEffect, useMemo, useState } from 'react';

const NOTE_SEGMENTS = [
  { type: 'eyebrow', text: 'kata-kata kata' },
  { type: 'salutation', text: 'Dear you,' },
  { type: 'title', text: 'Happy Birthday!' },
  {
    type: 'paragraph',
    text: 'Semoga di usia yang bukan anak-anak ini lagi selalu diberikan kesehatan dan kebahagiaan dunia akhirat ya. 21thn! Dipermudah segala urusan, kerjaan & kesibukan yg banyak bgt itu. Goals 100 tahun kedepan secepatnya tercapai.',
  },
  {
    type: 'paragraph',
    text: 'Thx yaa, Makasih sudah menjadi bagian penting di hidup banyak orang. Terus jadi keylin yang kita kenal.. Senang kenal key yang dulu, yang sekarang, dan yang besok. Di kehidupan selanjutnya, mari selalu berteman ye..',
  },
  { type: 'signature', text: 'u deserve all the beautiful things.' },
  { type: 'signoff', text: 'With love ♡' },
  { type: 'wish-heading', text: 'A wish for this year' },
  { type: 'wish', text: 'Semoga selalu ada alasan buat senyum di tengah dunia yg amburadul ini.' },
  { type: 'wish', text: 'Semoga semua goals, sekecil atau sebesar apa pun, satu per satu bisa terwujud.' },
  { type: 'wish', text: 'Semoga selalu dikelilingi orang-orang baik.' },
  { type: 'wish', text: 'Semoga selalu punya tempat buat pulang (ingat masih ada JUST FRIEND)' },
  // { type: 'footer-label', text: 'MADE JUST FOR YOU' },
  // {
  //   type: 'footer',
  //   text: 'This little corner is a reminder: today, the whole playlist is celebrating you.',
  // },
] as const;

const TOTAL_CHARACTERS = NOTE_SEGMENTS.reduce((total, segment) => total + segment.text.length, 0);

function BirthdayNoteContent() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [typedCharacters, setTypedCharacters] = useState(0);

  useEffect(() => {
    if (!isRevealed || typedCharacters >= TOTAL_CHARACTERS) return;

    const interval = window.setInterval(() => {
      setTypedCharacters((current) => Math.min(current + 1, TOTAL_CHARACTERS));
    }, 17);

    return () => window.clearInterval(interval);
  }, [isRevealed, typedCharacters]);

  const renderedSegments = useMemo(() => {
    let offset = 0;

    return NOTE_SEGMENTS.map((segment, index) => {
      const start = offset;
      const end = start + segment.text.length;
      offset = end;

      const visibleText = segment.text.slice(0, Math.max(0, Math.min(segment.text.length, typedCharacters - start)));
      const isActive = typedCharacters > start && typedCharacters < end;
      const isVisible = typedCharacters > start;

      return { ...segment, index, visibleText, isActive, isVisible };
    });
  }, [typedCharacters]);

  const renderText = (type: (typeof NOTE_SEGMENTS)[number]['type']) => {
    const segment = renderedSegments.find((item) => item.type === type);
    if (!segment) return null;

    return (
      <span key={segment.index}>
        {segment.visibleText}
        {segment.isActive && <span className="birthday-note-caret" aria-hidden="true" />}
      </span>
    );
  };

  const wishes = renderedSegments.filter((segment) => segment.type === 'wish' && segment.isVisible);

  if (!isRevealed) {
    return (
      <button
        type="button"
        onClick={() => setIsRevealed(true)}
        className="group flex min-h-16 w-full items-center justify-center gap-3 rounded-xl border border-primary/30 bg-surface-container px-5 py-4 text-center transition-all duration-300 hover:border-primary/70 hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer"
        aria-label="Open your birthday letter"
      >
        <span className="material-symbols-outlined text-primary transition-transform duration-300 group-hover:scale-110">mail</span>
        <span className="font-label text-label-md font-semibold uppercase tracking-[0.16em] text-on-surface">
          A birthday letter for you
        </span>
        {/* <span className="material-symbols-outlined text-primary transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span> */}
      </button>
    );
  }

  return (
    <div className="birthday-note-reveal flex flex-col gap-5" aria-live="polite" aria-busy={typedCharacters < TOTAL_CHARACTERS}>
      <div className="flex items-center justify-between">
        <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">
          {renderText('eyebrow')}
        </span>
        <span className="material-symbols-outlined text-primary">auto_awesome</span>
      </div>

      <div className="birthday-note-card birthday-note-card--letter relative overflow-hidden rounded-xl border border-white/10 bg-[#17231b] p-5">
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10 blur-2xl" />
        {/* <p className="font-label text-label-sm uppercase tracking-widest text-primary/90">
          {renderText('salutation')}
        </p> */}
        <h2 className="mt-3 min-h-8 font-display text-2xl font-extrabold leading-tight tracking-tight text-white">
          {renderText('title')}
        </h2>
        <p className="mt-4 min-h-20 font-body text-sm leading-6 text-white/75">
          {renderText('paragraph')}
        </p>
        <p className="mt-3 min-h-20 font-body text-sm leading-6 text-white/75">
          {renderedSegments.filter((segment) => segment.type === 'paragraph')[1]?.visibleText}
          {renderedSegments.filter((segment) => segment.type === 'paragraph')[1]?.isActive && <span className="birthday-note-caret" aria-hidden="true" />}
        </p>
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="min-h-7 font-display text-lg italic text-white">
            {renderText('signature')}
          </p>
          <p className="mt-2 min-h-5 font-label text-label-sm text-primary">{renderText('signoff')}</p>
        </div>
      </div>

      <div className="birthday-note-card birthday-note-card--wishes rounded-xl border border-outline-variant bg-surface-container p-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">flare</span>
          <h3 className="font-label text-label-md uppercase tracking-wider text-on-surface">
            {renderText('wish-heading')}
          </h3>
        </div>
        <ul className="mt-3 space-y-3 font-body text-sm leading-5 text-on-surface-variant">
          {wishes.map((wish) => (
            <li key={wish.index} className="flex min-h-5 gap-3">
              <span className="text-primary">✦</span>
              <span>
                {wish.visibleText}
                {wish.isActive && <span className="birthday-note-caret" aria-hidden="true" />}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* <div className="birthday-note-footer flex items-center gap-3 px-1">
        <span className="h-px flex-1 bg-outline-variant" />
        <span className="font-label text-label-sm tracking-widest text-on-surface-variant">
          {renderText('footer-label')}
        </span>
        <span className="h-px flex-1 bg-outline-variant" />
      </div>
      <p className="birthday-note-footer-copy min-h-10 text-center font-body text-xs leading-5 text-on-surface-variant">
        {renderText('footer')}
      </p> */}
    </div>
  );
}

export function DesktopBirthdayNotesPanel() {
  return (
    <aside
      aria-label="Birthday wishes"
      className="hidden md:flex w-[310px] xl:w-[340px] shrink-0 flex-col gap-5 overflow-y-auto border-l border-outline-variant bg-[#101010] px-5 py-6"
    >
      <BirthdayNoteContent />
    </aside>
  );
}

export function MobileBirthdayNotesPanel() {
  return (
    <section
      aria-label="Birthday wishes"
      className="md:hidden mx-4 mb-36 mt-0 rounded-2xl border border-[#315b3d] bg-gradient-to-br from-[#173b28] via-[#10251b] to-[#111713] p-5"
    >
      <BirthdayNoteContent />
    </section>
  );
}
