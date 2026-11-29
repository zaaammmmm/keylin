export type GalleryMemory = {
  id: string;
  title: string;
  caption: string;
  image: string;
  gradient: string;
  icon: string;
};

/**
 * Local gallery artwork paths.
 * Place the matching image files in public/images/gallery/.
 * Example: public/images/gallery/golden-hour.jpg
 */
const BASE_URL = import.meta.env.BASE_URL;

export const GALLERY_PLACEHOLDERS: GalleryMemory[] = [
  { id: '1', title: 'Golden Hour', caption: 'A moment worth keeping', image: `${BASE_URL}images/gallery/1.webp`, icon: 'wb_twilight', gradient: 'from-amber-200/70 via-orange-500/50 to-rose-900' },
  { id: '2', title: 'Little Things', caption: 'The details that matter', image: `${BASE_URL}images/gallery/2.webp`, icon: 'local_florist', gradient: 'from-emerald-200/60 via-teal-700/70 to-slate-950' },
  { id: '3', title: 'Somewhere Together', caption: 'Our kind of adventure', image: `${BASE_URL}images/gallery/3.webp`, icon: 'photo_camera', gradient: 'from-sky-200/60 via-blue-700/70 to-indigo-950' },
  { id: '4', title: 'Soft Days', caption: 'Slow moments, warm hearts', image: `${BASE_URL}images/gallery/4.webp`, icon: 'cloud', gradient: 'from-violet-200/60 via-fuchsia-800/60 to-slate-950' },
  { id: '5', title: 'That Smile', caption: 'An instant favorite', image: `${BASE_URL}images/gallery/5.webp`, icon: 'favorite', gradient: 'from-rose-200/70 via-pink-700/60 to-red-950' },
  { id: '6', title: 'To Be Continued', caption: 'More memories ahead', image: `${BASE_URL}images/gallery/6.webp`, icon: 'auto_awesome', gradient: 'from-lime-200/60 via-green-700/70 to-emerald-950' },
  { id: '7', title: 'Somewhere Together', caption: 'Our kind of adventure', image: `${BASE_URL}images/gallery/7.webp`, icon: 'photo_camera', gradient: 'from-sky-200/60 via-blue-700/70 to-indigo-950' },
  { id: '8', title: 'Soft Days', caption: 'Slow moments, warm hearts', image: `${BASE_URL}images/gallery/8.webp`, icon: 'cloud', gradient: 'from-violet-200/60 via-fuchsia-800/60 to-slate-950' },
  { id: '9', title: 'That Smile', caption: 'An instant favorite', image: `${BASE_URL}images/gallery/9.webp`, icon: 'favorite', gradient: 'from-rose-200/70 via-pink-700/60 to-red-950' },
  { id: '10', title: 'To Be Continued', caption: 'More memories ahead', image: `${BASE_URL}images/gallery/10.webp`, icon: 'auto_awesome', gradient: 'from-lime-200/60 via-green-700/70 to-emerald-950' },
  { id: '11', title: 'Golden Hour', caption: 'A moment worth keeping', image: `${BASE_URL}images/gallery/11.webp`, icon: 'wb_twilight', gradient: 'from-amber-200/70 via-orange-500/50 to-rose-900' },
  { id: '12', title: 'Little Things', caption: 'The details that matter', image: `${BASE_URL}images/gallery/12.webp`, icon: 'local_florist', gradient: 'from-emerald-200/60 via-teal-700/70 to-slate-950' },
  { id: '13', title: 'Somewhere Together', caption: 'Our kind of adventure', image: `${BASE_URL}images/gallery/13.webp`, icon: 'photo_camera', gradient: 'from-sky-200/60 via-blue-700/70 to-indigo-950' },
  { id: '14', title: 'Soft Days', caption: 'Slow moments, warm hearts', image: `${BASE_URL}images/gallery/14.webp`, icon: 'cloud', gradient: 'from-violet-200/60 via-fuchsia-800/60 to-slate-950' },
  { id: '15', title: 'That Smile', caption: 'An instant favorite', image: `${BASE_URL}images/gallery/15.webp`, icon: 'favorite', gradient: 'from-rose-200/70 via-pink-700/60 to-red-950' },
  { id: '16', title: 'To Be Continued', caption: 'More memories ahead', image: `${BASE_URL}images/gallery/16.webp`, icon: 'auto_awesome', gradient: 'from-lime-200/60 via-green-700/70 to-emerald-950' },
  { id: '17', title: 'Golden Hour', caption: 'A moment worth keeping', image: `${BASE_URL}images/gallery/17.webp`, icon: 'wb_twilight', gradient: 'from-amber-200/70 via-orange-500/50 to-rose-900' },
  { id: '18', title: 'Little Things', caption: 'The details that matter', image: `${BASE_URL}images/gallery/18.webp`, icon: 'local_florist', gradient: 'from-emerald-200/60 via-teal-700/70 to-slate-950' },
  { id: '19', title: 'Somewhere Together', caption: 'Our kind of adventure', image: `${BASE_URL}images/gallery/19.webp`, icon: 'photo_camera', gradient: 'from-sky-200/60 via-blue-700/70 to-indigo-950' },
  { id: '20', title: 'Soft Days', caption: 'Slow moments, warm hearts', image: `${BASE_URL}images/gallery/20.webp`, icon: 'cloud', gradient: 'from-violet-200/60 via-fuchsia-800/60 to-slate-950' },
  { id: '21', title: 'That Smile', caption: 'An instant favorite', image: `${BASE_URL}images/gallery/21.webp`, icon: 'favorite', gradient: 'from-rose-200/70 via-pink-700/60 to-red-950' },
  { id: '22', title: 'To Be Continued', caption: 'More memories ahead', image: `${BASE_URL}images/gallery/22.webp`, icon: 'auto_awesome', gradient: 'from-lime-200/60 via-green-700/70 to-emerald-950' },
  { id: '23', title: 'Golden Hour', caption: 'A moment worth keeping', image: `${BASE_URL}images/gallery/23.webp`, icon: 'wb_twilight', gradient: 'from-amber-200/70 via-orange-500/50 to-rose-900' },
  { id: '24', title: 'Little Things', caption: 'The details that matter', image: `${BASE_URL}images/gallery/24.webp`, icon: 'local_florist', gradient: 'from-emerald-200/60 via-teal-700/70 to-slate-950' },
  { id: '25', title: 'Somewhere Together', caption: 'Our kind of adventure', image: `${BASE_URL}images/gallery/25.webp`, icon: 'photo_camera', gradient: 'from-sky-200/60 via-blue-700/70 to-indigo-950' },
];
