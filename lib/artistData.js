import media from "../docs/media.json";

export const artist = {
  name: media.artist.stage_name,
  realName: media.artist.real_name,
  origin: media.artist.origin,
  genre: media.artist.genre,
  biography: media.artist.bio,
  positioning: "Xhosa Trap. Akukho ukuzenzisa."
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Music", href: "/music" },
  { label: "Story", href: "/story" },
  { label: "Visuals", href: "/media" },
  { label: "Contact", href: "/connect" }
];

export const officialLinks = [
  {
    label: "Spotify",
    href: "https://open.spotify.com/artist/2XK36sugVIN5x79ytKdd6X"
  },
  {
    label: "YouTube",
    href: media.artist.platforms.youtube.channel_url
  },
  {
    label: "Deezer",
    href: media.artist.platforms.deezer.url
  },
  {
    label: "Audiomack",
    href: media.artist.platforms.audiomack.urls[0]
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/flashikumkani_tco/"
  }
].filter((link) => Boolean(link.href));

export const contactEmail = "Flashikumkani@gmail.com";

export const artistStatement = {
  quote:
    "I continue to make sure that my music embodies our culture, the African sound and be authentic to that.",
  source: "Soweto Urban",
  href:
    "https://www.citizen.co.za/soweto-urban/news-headlines/2022/10/18/xhosa-rapper-on-freestyling-his-way-into-international-stage/"
};

export const artistImages = {
  hero: "/assets/484069618_1676673089624415_2326808329189775660_n.jpg",
  portrait: "/assets/633713193_1939934896631565_8929544325976769849_n.jpg",
  story: "/assets/528019732_1784083778883345_2362117702569686540_n.jpg",
  visual: "/assets/514262749_1772263470065376_7909594435473802896_n.jpg",
  gallery: [
    "/assets/633713193_1939934896631565_8929544325976769849_n.jpg",
    "/assets/721626431_2036884263603294_3957054758066269365_n.jpg",
    "/assets/467296161_18024375794531941_8565473978933987779_n.jpg",
    "/assets/637407286_1940729286552126_905161530898098491_n.jpg",
    "/assets/514284201_1772242116734178_5421728496412119309_n.jpg",
    "/assets/528338446_1784084045549985_8073586155226784650_n.jpg"
  ]
};

export const milestones = [
  {
    year: "2019",
    title: "Ubizo",
    detail: "Debut distributed single"
  },
  {
    year: "2021",
    title: "IQhawe (Deluxe)",
    detail: "Breakthrough album featuring Mama with Emtee"
  },
  {
    year: "2022",
    title: "BET International Cypher",
    detail: "First Xhosa rapper selected for the BET Hip Hop Awards International Cypher"
  },
  {
    year: "2025",
    title: "Die Hard",
    detail: "Fifteen-track album"
  },
  {
    year: "2026",
    title: "Mama — 1M+",
    detail: "Mama featuring Emtee passed one million Spotify streams"
  }
];

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[()]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const releases = [...media.albums_and_eps, ...media.singles]
  .sort((a, b) => new Date(b.release_date) - new Date(a.release_date))
  .map((release) => ({ ...release, slug: slugify(release.title) }));

export const catalogueSummary = media.catalogue_summary;
export const latestRelease = releases[0];
export const featuredAlbum = releases.find((release) => release.title === "Die Hard");

export function getReleaseBySlug(slug) {
  return releases.find((release) => release.slug === slug);
}

const selectedReleaseTitles = [
  "Phethwe Sithi (Remix)",
  "Die Hard",
  "GOKU & VEGETA (Extended Version)",
  "IQhawe (Deluxe)"
];

export const selectedReleases = selectedReleaseTitles
  .map((title) => releases.find((release) => release.title === title))
  .filter(Boolean);

export const featuredVideo = media.youtube_music_videos.videos[0];

export function formatReleaseDate(date) {
  return new Intl.DateTimeFormat("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(`${date}T00:00:00`));
}
