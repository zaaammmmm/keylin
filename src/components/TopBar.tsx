import type { AppRoute } from './Sidebar';

interface TopBarProps {
  activeRoute: AppRoute;
  canGoBack: boolean;
  canGoForward: boolean;
  onGoBack: () => void;
  onGoForward: () => void;
  onOpenWrapped: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function TopBar({
  activeRoute,
  canGoBack,
  canGoForward,
  onGoBack,
  onGoForward,
  onOpenWrapped,
  searchQuery,
  onSearchChange,
}: TopBarProps) {
  return (
    <header className="hidden md:flex sticky top-0 z-20 items-center justify-between gap-4 px-4 md:px-6 py-4 bg-surface border-b border-outline-variant">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label="Go back"
            disabled={!canGoBack}
            onClick={onGoBack}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full bg-sidebar transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              canGoBack
                ? 'text-on-surface hover:text-primary cursor-pointer'
                : 'text-on-surface-variant/40 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined text-title-lg">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            aria-label="Go forward"
            disabled={!canGoForward}
            onClick={onGoForward}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full bg-sidebar transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              canGoForward
                ? 'text-on-surface hover:text-primary cursor-pointer'
                : 'text-on-surface-variant/40 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined text-title-lg">
              chevron_right
            </span>
          </button>
        </div>

        {activeRoute === 'search' && (
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined text-title-lg text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search playlists, songs, or memories..."
              aria-label="Search playlists, songs, or memories"
              autoFocus
              className="w-full rounded-full bg-surface-container-high text-on-surface placeholder:text-on-surface-variant pl-11 pr-4 py-2 border border-transparent focus:border-on-surface focus:outline-none font-body text-body-md"
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        <button
          type="button"
          onClick={onOpenWrapped}
          className="inline-flex items-center gap-2 rounded-full bg-secondary text-on-secondary px-4 py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface cursor-pointer"
        >
          <span
            className="material-symbols-outlined text-title-md material-fill"
            aria-hidden="true"
          >
            auto_awesome
          </span>
          <span className="font-label text-label-lg">Birthday Wrapped</span>
        </button>

        <div className="flex items-center gap-2 rounded-full bg-sidebar p-1 pr-4 shrink-0">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full overflow-hidden bg-primary shrink-0">
            <img
              src="/images/profile.webp"
              alt="Foto profil"
              className="w-full h-full object-cover"
            />
          </span>
          <span className="font-label text-label-md text-on-surface whitespace-nowrap">
            kyslhyn
          </span>
        </div>
      </div>
    </header>
  );
}
