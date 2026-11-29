import { PLAYLIST_TRACKS } from '../data/musicData';

export type AppRoute = 'home' | 'search' | 'library' | 'birthday';

interface SidebarProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  currentTrackIndex: number;
  onSelectTrack: (index: number) => void;
  onOpenWrapped: () => void;
}

export function Sidebar({
  activeRoute,
  onNavigate,
  currentTrackIndex,
  onSelectTrack,
  onOpenWrapped,
}: SidebarProps) {
  return (
    <aside className="hidden md:flex w-64 shrink-0 bg-sidebar text-on-sidebar flex-col justify-between p-4 border-r border-outline-variant select-none">
      <div className="flex flex-col gap-6">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 px-2 pt-1 text-left rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full overflow-hidden bg-primary shrink-0">
            <img
              src="/images/profile.webp"
              alt="Foto profil"
              className="w-full h-full object-cover"
            />
          </span>
          <div className="min-w-0">
            <p className="font-label text-label-md text-on-sidebar tracking-tight leading-tight whitespace-nowrap">
              kyslhyn
            </p>
          </div>
        </button>

        {/* Primary Navigation */}
        <nav aria-label="Main menu">
          <ul className="flex flex-col gap-1">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-current={activeRoute === 'home' ? 'page' : undefined}
                className={`w-full flex items-center gap-4 px-2 py-2 rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  activeRoute === 'home'
                    ? 'bg-surface-container text-on-sidebar'
                    : 'text-on-surface-variant hover:text-on-sidebar'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-headline-md ${
                    activeRoute === 'home' ? 'material-fill' : 'material-outline'
                  }`}
                  aria-hidden="true"
                >
                  home
                </span>
                <span className="font-label text-label-lg whitespace-nowrap">Home</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('search')}
                aria-current={activeRoute === 'search' ? 'page' : undefined}
                className={`w-full flex items-center gap-4 px-2 py-2 rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  activeRoute === 'search'
                    ? 'bg-surface-container text-on-sidebar'
                    : 'text-on-surface-variant hover:text-on-sidebar'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-headline-md ${
                    activeRoute === 'search' ? 'material-fill' : 'material-outline'
                  }`}
                  aria-hidden="true"
                >
                  search
                </span>
                <span className="font-label text-label-lg whitespace-nowrap">Search</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('library')}
                aria-current={activeRoute === 'library' ? 'page' : undefined}
                className={`w-full flex items-center gap-4 px-2 py-2 rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  activeRoute === 'library'
                    ? 'bg-surface-container text-on-sidebar'
                    : 'text-on-surface-variant hover:text-on-sidebar'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-headline-md ${
                    activeRoute === 'library' ? 'material-fill' : 'material-outline'
                  }`}
                  aria-hidden="true"
                >
                  library_music
                </span>
                <span className="font-label text-label-lg whitespace-nowrap">
                  Your Library
                </span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('birthday')}
                aria-current={activeRoute === 'birthday' ? 'page' : undefined}
                className={`w-full flex items-center gap-4 px-2 py-2 rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  activeRoute === 'birthday'
                    ? 'bg-surface-container text-primary'
                    : 'text-on-surface-variant hover:text-on-sidebar'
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
                <span className="font-label text-label-lg whitespace-nowrap">
                  Birthday
                </span>
                <span className="ml-auto text-[9px] leading-none text-primary" aria-hidden="true">
                  ✦
                </span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Personalized Playlists */}
        <div className="border-t border-outline-variant pt-4 flex flex-col gap-2">
          <div className="flex items-center justify-between px-2">
            <span className="font-label text-label-md text-on-surface-variant uppercase">
              Personal Playlists
            </span>
            <button
              type="button"
              onClick={onOpenWrapped}
              aria-label="Open Birthday Wrapped Story"
              className="text-on-surface-variant hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              <span className="material-symbols-outlined text-title-md">
                auto_awesome
              </span>
            </button>
          </div>
          <ul className="flex flex-col gap-1">
            {PLAYLIST_TRACKS.map((track) => {
              const isActive = currentTrackIndex === track.index;
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTrack(track.index)}
                    className={`w-full text-left px-2 py-1.5 rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'text-primary bg-surface-container font-label text-label-lg'
                        : 'text-on-surface-variant hover:text-on-sidebar hover:bg-surface-container font-body text-body-md'
                    }`}
                  >
                    <span className="block truncate">{track.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Subtle Dedication Note at Bottom of Sidebar */}
      <button
        type="button"
        onClick={onOpenWrapped}
        className="text-left rounded-md bg-surface-container p-4 border border-outline-variant hover:bg-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <p className="font-label text-label-sm text-primary uppercase mb-1">
          Birthday Edition
        </p>
        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
          A playlist made of memories, just for you.
        </p>
      </button>
    </aside>
  );
}
