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
      className="md:hidden mx-4 mb-36 mt-2 rounded-2xl border border-[#315b3d] bg-gradient-to-br from-[#173b28] via-[#10251b] to-[#111713] p-5"
    >
      <BirthdayNoteContent />
    </section>
  );
}

function BirthdayNoteContent() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">
          A little note for you
        </span>
        <span className="material-symbols-outlined text-primary">auto_awesome</span>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#17231b] p-5">
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10 blur-2xl" />
        <p className="font-label text-label-sm uppercase tracking-widest text-primary/90">
          Dear you,
        </p>
        <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-white">
          Happy Birthday!
        </h2>
        <p className="mt-4 font-body text-sm leading-6 text-white/75">
          Semoga hari ini terasa sehangat lagu favoritmu. Terima kasih sudah hadir,
          membawa warna ke hal-hal sederhana, dan membuat banyak momen terasa
          lebih berarti.
        </p>
        <p className="mt-3 font-body text-sm leading-6 text-white/75">
          Semoga langkahmu ke depan dipenuhi hal baik, hati yang selalu punya
          alasan untuk bahagia, dan mimpi-mimpi yang satu per satu menemukan
          jalannya.
        </p>
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="font-display text-lg italic text-white">
            You deserve all the beautiful things.
          </p>
          <p className="mt-2 font-label text-label-sm text-primary">With love ♡</p>
        </div>
      </div>

      <div className="rounded-xl border border-outline-variant bg-surface-container p-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">flare</span>
          <h3 className="font-label text-label-md uppercase tracking-wider text-on-surface">
            A wish for this year
          </h3>
        </div>
        <ul className="mt-3 space-y-3 font-body text-sm leading-5 text-on-surface-variant">
          <li className="flex gap-3"><span className="text-primary">✦</span><span>More reasons to smile, even on ordinary days.</span></li>
          <li className="flex gap-3"><span className="text-primary">✦</span><span>Courage to chase every little and big dream.</span></li>
          <li className="flex gap-3"><span className="text-primary">✦</span><span>People who love you gently and genuinely.</span></li>
          <li className="flex gap-3"><span className="text-primary">✦</span><span>Peace in your heart, wherever life takes you.</span></li>
        </ul>
      </div>

      <div className="flex items-center gap-3 px-1">
        <span className="h-px flex-1 bg-outline-variant" />
        <span className="font-label text-label-sm tracking-widest text-on-surface-variant">MADE JUST FOR YOU</span>
        <span className="h-px flex-1 bg-outline-variant" />
      </div>
      <p className="text-center font-body text-xs leading-5 text-on-surface-variant">
        This little corner is a reminder: today, the whole playlist is celebrating you.
      </p>
    </div>
  );
}
