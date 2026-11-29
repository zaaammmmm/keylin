# Local image assets

Place the original image files in this directory using these exact names.
Vite serves files inside `public/` from the site root, so components refer
to them as `/images/<filename>` (not `/public/images/<filename>`).

| File | Used for |
| --- | --- |
| `stardust-to-bloom.jpg` | From Stardust to Bloom signature playlist |
| `our-little-universe.jpg` | Our Little Universe playlist |
| `songs-that-remind-me.jpg` | Songs That Remind Me of You playlist |
| `thousand-little-moments.jpg` | A Thousand Little Moments playlist |
| `way-you-make-me-feel.jpg` | The Way You Make Me Feel playlist |
| `birthday-wrapped.jpg` | Birthday Wrapped / story / birthday notes artwork |

Recommended: use optimized `.webp` or `.jpg` images, preferably square
(1:1) for playlist artwork. If you use different filenames or extensions,
update `ART_URLS` in `src/data/musicData.ts` accordingly.
