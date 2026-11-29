import { useState, type CSSProperties } from 'react';
import './BirthdayView.css';

const CAKE_PIXELS = [
  '....F.....F.....F....',
  '....Y.....Y.....Y....',
  '....Y.....Y.....Y....',
  '..WWWWWWWWWWWWWWWWW..',
  '.WPPPPPPPPPPPPPPPPPW.',
  '.WPPPPPPPPPPPPPPPPPW.',
  '.WPPPPPPPPPPPPPPPPPW.',
  '.WRRRRRRRRRRRRRRRRRW.',
  '.WRRRRRRRRRRRRRRRRRW.',
  '.WRRRRRRRRRRRRRRRRRW.',
  '.WOOOOOOOOOOOOOOOOOW.',
  '.WOOOOOOOOOOOOOOOOOW.',
  '..WWWWWWWWWWWWWWWWW..',
  '.....BBBBBBBBBBB.....',
  '...BBB.........BBB...',
];

const PIXEL_COLORS: Record<string, string> = {
  F: 'pixel-flame',
  Y: 'pixel-candle',
  W: 'pixel-icing',
  P: 'pixel-pink',
  R: 'pixel-berry',
  O: 'pixel-peach',
  B: 'pixel-plate',
};

const CONFETTI_COLORS = ['#ff6b9d', '#ffd166', '#7bdff2', '#b8f2a1', '#c7a6ff', '#ffffff'];

export function BirthdayView() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section className="birthday-page" aria-labelledby="birthday-title">
      <div className="birthday-scene" key={replayKey}>
        <div className="birthday-grain" aria-hidden="true" />
        <div className="birthday-glow birthday-glow-one" aria-hidden="true" />
        <div className="birthday-glow birthday-glow-two" aria-hidden="true" />

        <div className="birthday-confetti" aria-hidden="true">
          {Array.from({ length: 42 }, (_, index) => {
            const style = {
              '--confetti-left': `${(index * 37 + 11) % 100}%`,
              '--confetti-delay': `${1.8 + (index % 14) * 0.19}s`,
              '--confetti-duration': `${4.2 + (index % 5) * 0.7}s`,
              '--confetti-color': CONFETTI_COLORS[index % CONFETTI_COLORS.length],
              '--confetti-rotation': `${(index * 53) % 360}deg`,
              '--confetti-drift': `${((index * 19) % 120) - 60}px`,
            } as CSSProperties;
            return <span className="birthday-confetti-piece" style={style} key={index} />;
          })}
        </div>

        <header className="birthday-heading">
          <h1 id="birthday-title" className="birthday-title">
            <span>SELAMAT</span>
            <span>ULANG TAHUN!</span>
          </h1>
          <p className="birthday-subtitle">
            welcome 21+++. satu langkah lebih dewasa,,, SEMANGATT!!
          </p>
        </header>

        <div className="birthday-cake-stage" aria-label="Pixel art kue ulang tahun dengan tiga lilin menyala">
          <div className="birthday-orbit birthday-orbit-left" aria-hidden="true">✧</div>
          <div className="birthday-orbit birthday-orbit-right" aria-hidden="true">✦</div>
          <div className="birthday-cake-shadow" aria-hidden="true" />
          <div className="birthday-cake" aria-hidden="true">
            {CAKE_PIXELS.flatMap((line, row) =>
              [...line].map((pixel, column) => {
                const style = {
                  '--pixel-delay': `${0.72 + row * 0.055 + column * 0.012}s`,
                } as CSSProperties;
                return (
                  <span
                    key={`${row}-${column}`}
                    className={`birthday-pixel ${pixel === '.' ? 'pixel-empty' : PIXEL_COLORS[pixel]}`}
                    style={style}
                  />
                );
              })
            )}
          </div>
          <div className="birthday-cake-sparkle sparkle-one" aria-hidden="true">✦</div>
          <div className="birthday-cake-sparkle sparkle-two" aria-hidden="true">✧</div>
          <div className="birthday-cake-sparkle sparkle-three" aria-hidden="true">✦</div>
          <p className="birthday-cake-caption">kue virtual dulu, yg asli minta @ambtt.ee.</p>
        </div>

        <div className="birthday-wish-card">
          {/* <span className="birthday-card-icon" aria-hidden="true">♥</span> */}
          <div>
            {/* <p className="birthday-card-label">A WISH FOR YOU</p> */}
            <p className="birthday-wish">
              hidup lebih lama ya,.. semoga semesta selalu berpihak sama sidera's girl ini.
            </p>
          </div>
          {/* <span className="birthday-card-sparkle" aria-hidden="true">✧</span> */}
        </div>

        {/* <div className="birthday-mini-moments" aria-label="Birthday wishes">
          <div className="birthday-mini-moment">
            <span aria-hidden="true">✿</span>
            <p>More little joys</p>
          </div>
          <div className="birthday-mini-moment">
            <span aria-hidden="true">★</span>
            <p>Brighter tomorrows</p>
          </div>
          <div className="birthday-mini-moment">
            <span aria-hidden="true">♡</span>
            <p>Love, always</p>
          </div>
        </div> */}

        <footer className="birthday-footer">
          <button type="button" onClick={() => setReplayKey((key) => key + 1)}>
            <span aria-hidden="true">↻</span> REPLAY THE MAGIC
          </button>
        </footer>
      </div>
    </section>
  );
}
