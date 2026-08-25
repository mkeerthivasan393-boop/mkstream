// Sample/demo data so the template renders fully before Supabase is connected.
// Shape mirrors the Supabase schema in /supabase/schema.sql — swap this file
// out for live queries (see src/lib/api.js) once your tables are populated.

export const categories = [
  { slug: "all", label: "All" },
  { slug: "anime", label: "Anime" },
  { slug: "donghua", label: "Donghua" },
  { slug: "cartoon", label: "Cartoon" },
  { slug: "series", label: "Series" },
  { slug: "serial", label: "Serial" }
];

export const subcategories = {
  donghua: [
    { slug: "all-donghua", label: "All Donghua" },
    { slug: "2d-donghua", label: "2D Donghua" },
    { slug: "3d-donghua", label: "3D Donghua" }
  ],
  anime: [
    { slug: "all-anime", label: "All Anime" },
    { slug: "tv", label: "TV" },
    { slug: "movie", label: "Movie" }
  ]
  // Categories not listed here simply show the language filter instead
  // (see CategoryPage.jsx) — this matches "if no subcategory, fill that
  // space with the language category" from the spec notes.
};

export const languageFilters = [
  { slug: "sub", label: "Sub" },
  { slug: "dub", label: "Dub" },
  { slug: "eng", label: "Eng" }
];

const thumb = (seed, w = 300, h = 420) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const series = [
  {
    id: "hell-mode",
    title: "HELL MODE: The Hardcore Gamer Dominates in Another World with Garbage Balancing",
    nativeTitle: "Hell Mode: Yarikomi Suki no Gamer wa Haisettei no Isekai de Musou Suru",
    category: "anime",
    subcategory: "all-anime",
    genres: ["Action", "Adventure", "Fantasy"],
    officialSite: "hellmode-anime.com",
    format: "TV",
    status: "Finished",
    rating: 71,
    startDate: "2026-01-10",
    endDate: "2026-03-28",
    totalEpisodes: 12,
    duration: 23,
    season: "Winter",
    country: "JP",
    adult: false,
    studios: ["Yokohama Animation Lab"],
    alId: "AL",
    malId: "MAL",
    thumbnail: thumb("hellmode"),
    trending: true,
    newest: false,
    completed: true,
    continueWatching: { progress: 89 },
    seasons: ["Season 1"],
    episodes: buildEpisodes("hell-mode", 12, "2026-01-10")
  },
  {
    id: "shield-hero",
    title: "The Rising of the Shield Hero",
    nativeTitle: "Tate no Yuusha no Nariagari",
    category: "anime",
    subcategory: "all-anime",
    genres: ["Action", "Adventure", "Fantasy"],
    officialSite: "shieldhero-anime.jp",
    format: "TV",
    status: "Finished",
    rating: 76,
    startDate: "2019-01-09",
    endDate: "2019-06-26",
    totalEpisodes: 25,
    duration: 24,
    season: "Winter",
    country: "JP",
    adult: false,
    studios: ["Kinema Citrus"],
    alId: "AL",
    malId: "MAL",
    thumbnail: thumb("shieldhero"),
    trending: false,
    newest: false,
    completed: false,
    continueWatching: { progress: 15 },
    seasons: ["Season 1", "Season 2", "Season 3", "Season 4"],
    episodes: buildEpisodes("shield-hero", 25, "2019-01-09")
  },
  {
    id: "mortals-journey",
    title: "Record of a Mortal's Journey",
    nativeTitle: "Fan Ren Xiu Xian Chuan",
    category: "donghua",
    subcategory: "2d-donghua",
    genres: ["Action", "Adventure", "Fantasy"],
    officialSite: "",
    format: "TV",
    status: "Ongoing",
    rating: 91,
    startDate: "2020-07-25",
    endDate: "",
    totalEpisodes: 160,
    duration: 20,
    season: "Summer",
    country: "CN",
    adult: false,
    studios: ["Wan Wei Mobile"],
    alId: "AL",
    malId: "MAL",
    thumbnail: thumb("mortal"),
    trending: true,
    newest: true,
    completed: false,
    continueWatching: null,
    seasons: ["Season 1"],
    episodes: buildEpisodes("mortals-journey", 160, "2023-01-01")
  },
  {
    id: "will-eternal",
    title: "A Will Eternal",
    nativeTitle: "Yi Nian Yong Heng",
    category: "donghua",
    subcategory: "2d-donghua",
    genres: ["Action", "Comedy", "Fantasy"],
    officialSite: "",
    format: "TV",
    status: "Ongoing",
    rating: 91,
    startDate: "2020-08-16",
    endDate: "",
    totalEpisodes: 90,
    duration: 20,
    season: "Summer",
    country: "CN",
    adult: false,
    studios: ["Colored Pencil Animation"],
    alId: "AL",
    malId: "MAL",
    thumbnail: thumb("willeternal"),
    trending: true,
    newest: false,
    completed: false,
    continueWatching: null,
    seasons: ["Season 1"],
    episodes: buildEpisodes("will-eternal", 90, "2023-05-01")
  },
  {
    id: "soul-land-2",
    title: "Soul Land 2",
    nativeTitle: "Dou Luo Da Lu 2",
    category: "donghua",
    subcategory: "3d-donghua",
    genres: ["Action", "Fantasy", "Romance"],
    officialSite: "",
    format: "TV",
    status: "Ongoing",
    rating: 91,
    startDate: "2022-01-01",
    endDate: "",
    totalEpisodes: 60,
    duration: 20,
    season: "Winter",
    country: "CN",
    adult: false,
    studios: ["Original Force"],
    alId: "AL",
    malId: "MAL",
    thumbnail: thumb("soulland2"),
    trending: true,
    newest: false,
    completed: false,
    continueWatching: null,
    seasons: ["Season 1"],
    episodes: buildEpisodes("soul-land-2", 60, "2022-01-01")
  },
  {
    id: "throne-of-seal",
    title: "Throne of Seal",
    nativeTitle: "Feng Shen Ji",
    category: "donghua",
    subcategory: "3d-donghua",
    genres: ["Action", "Fantasy"],
    officialSite: "",
    format: "TV",
    status: "Ongoing",
    rating: 91,
    startDate: "2021-01-01",
    endDate: "",
    totalEpisodes: 170,
    duration: 20,
    season: "Winter",
    country: "CN",
    adult: false,
    studios: ["Tencent Penguin Pictures"],
    alId: "AL",
    malId: "MAL",
    thumbnail: thumb("throneofseal"),
    trending: true,
    newest: true,
    completed: false,
    continueWatching: null,
    seasons: ["Season 1"],
    episodes: buildEpisodes("throne-of-seal", 170, "2021-01-01")
  },
  {
    id: "isekai-quartet-movie",
    title: "Isekai Quartet Movie",
    nativeTitle: "Isekai Quartet: Another World",
    category: "anime",
    subcategory: "all-anime",
    genres: ["Comedy", "Fantasy"],
    officialSite: "",
    format: "Movie",
    status: "Finished",
    rating: 74,
    startDate: "2021-01-01",
    endDate: "2021-01-01",
    totalEpisodes: 1,
    duration: 120,
    season: "Winter",
    country: "JP",
    adult: false,
    studios: ["Studio Puyukai"],
    alId: "AL",
    malId: "MAL",
    thumbnail: thumb("isekaiquartet"),
    trending: false,
    newest: false,
    completed: true,
    continueWatching: null,
    seasons: ["Movie"],
    episodes: buildEpisodes("isekai-quartet-movie", 1, "2021-01-01")
  },
  {
    id: "mushoku-tensei-s1",
    title: "Mushoku Tensei: Jobless Reincarnation",
    nativeTitle: "Mushoku Tensei: Isekai Ittara Honki Dasu",
    category: "anime",
    subcategory: "all-anime",
    genres: ["Adventure", "Drama", "Fantasy"],
    officialSite: "",
    format: "TV",
    status: "Finished",
    rating: 88,
    startDate: "2021-01-11",
    endDate: "2021-03-29",
    totalEpisodes: 23,
    duration: 24,
    season: "Winter",
    country: "JP",
    adult: false,
    studios: ["Studio Bind"],
    alId: "AL",
    malId: "MAL",
    thumbnail: thumb("mushoku"),
    trending: false,
    newest: false,
    completed: true,
    continueWatching: null,
    seasons: ["Season 1", "Season 2"],
    episodes: buildEpisodes("mushoku-tensei-s1", 23, "2021-01-11")
  }
];

function buildEpisodes(seriesId, count, startDate) {
  const eps = [];
  const start = new Date(startDate);
  for (let i = 1; i <= count; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + (i - 1) * 7);
    eps.push({
      seriesId,
      epNo: i,
      title: i === count ? "The Escape" : `Episode ${i}`,
      description:
        i === count
          ? "Allen and Cecil have a long, dangerous road ahead of them. Reaching safety means facing more than just one threat."
          : "Synopsis for this episode will appear here once uploaded from the admin dashboard.",
      thumbnail: thumb(`${seriesId}-ep${i}`, 200, 120),
      date: d.toISOString().slice(0, 10),
      duration: 23,
      languages: ["Sub", "Dub"],
      servers: [
        { type: "Server A (VidHide)", label: "kiwi", quality: "1080p", active: true },
        { type: "Server B (DoodStream)", label: "nova", quality: "720p", active: true }
      ],
      subtitles: [
        { language: "English", format: "srt" },
        { language: "Spanish", format: "srt" }
      ],
      downloads: [
        { quality: "1080p", sizeMb: 420 },
        { quality: "720p", sizeMb: 260 },
        { quality: "480p", sizeMb: 140 }
      ]
    });
  }
  return eps;
}

export function getContinueWatching() {
  return series.filter((s) => s.continueWatching);
}
export function getTrending() {
  return series.filter((s) => s.trending);
}
export function getNewest() {
  return series.filter((s) => s.newest);
}
export function getCompleted() {
  return series.filter((s) => s.completed);
}
export function getRecommendations(currentId, count = 3) {
  return series.filter((s) => s.id !== currentId).slice(0, count);
}
export function getSeriesById(id) {
  return series.find((s) => s.id === id);
}
export function searchSeries(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return series.filter(
    (s) =>
      s.title.toLowerCase().includes(q) || s.nativeTitle.toLowerCase().includes(q)
  );
}
