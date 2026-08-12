import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PlatformShell from "../../../components/PlatformShell";
import {
  artist,
  formatReleaseDate,
  getReleaseBySlug,
  releases
} from "../../../lib/artistData";
import { absoluteUrl, SITE_URL } from "../../../lib/seo";

export function generateStaticParams() {
  return releases.map((release) => ({ slug: release.slug }));
}

function releaseTypeLabel(type) {
  if (type === "ep") return "EP";
  if (type === "album") return "Album";
  return "Single";
}

export function generateMetadata({ params }) {
  const release = getReleaseBySlug(params.slug);
  if (!release) return {};

  const typeLabel = releaseTypeLabel(release.type);
  const year = new Date(`${release.release_date}T00:00:00`).getFullYear();
  const title = `${release.title} — Flash Ikumkani ${typeLabel} (${year})`;
  const trackCount = release.tracks?.length;
  const description = trackCount
    ? `Listen to "${release.title}", a ${trackCount}-track ${typeLabel.toLowerCase()} by Flash Ikumkani released ${formatReleaseDate(release.release_date)}. isiXhosa hip hop from Peelton, Eastern Cape. Stream on Deezer.`
    : `Listen to "${release.title}", a ${typeLabel.toLowerCase()} by Flash Ikumkani released ${formatReleaseDate(release.release_date)}. isiXhosa hip hop from Peelton, Eastern Cape. Stream on Deezer.`;

  const coverImage = release.thumbnails?.xl_1000;

  return {
    title,
    description,
    alternates: {
      canonical: `/music/${release.slug}`
    },
    openGraph: {
      title,
      description,
      type: "music.album",
      url: absoluteUrl(`/music/${release.slug}`),
      images: coverImage
        ? [{ url: coverImage, width: 1000, height: 1000, alt: `${release.title} cover artwork` }]
        : undefined
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: coverImage ? [coverImage] : undefined
    }
  };
}

export default function ReleasePage({ params }) {
  const release = getReleaseBySlug(params.slug);
  if (!release) notFound();

  const typeLabel = releaseTypeLabel(release.type);
  const isAlbumType = release.type === "album" || release.type === "ep";
  const releaseUrl = absoluteUrl(`/music/${release.slug}`);

  const trackSchemas = (release.tracks || []).map((track) => ({
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: track.title,
    isrc: track.isrc,
    duration: track.duration_seconds
      ? `PT${Math.floor(track.duration_seconds / 60)}M${track.duration_seconds % 60}S`
      : undefined,
    byArtist: { "@id": absoluteUrl("/#musicgroup") },
    url: track.deezer_track_url,
    inAlbum: isAlbumType
      ? { "@type": "MusicAlbum", name: release.title, "@id": `${releaseUrl}#release` }
      : undefined
  }));

  const releaseSchema = {
    "@context": "https://schema.org",
    "@type": isAlbumType ? "MusicAlbum" : "MusicRecording",
    "@id": `${releaseUrl}#release`,
    name: release.title,
    url: releaseUrl,
    datePublished: release.release_date,
    image: release.thumbnails?.xl_1000,
    isAccessibleForFree: false,
    byArtist: { "@id": absoluteUrl("/#musicgroup") },
    ...(isAlbumType
      ? { numTracks: release.total_tracks, albumProductionType: "https://schema.org/StudioAlbum" }
      : { isrc: release.tracks?.[0]?.isrc, inAlbum: undefined }),
    sameAs: [release.deezer_url].filter(Boolean)
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Music", item: absoluteUrl("/music") },
      { "@type": "ListItem", position: 3, name: release.title, item: releaseUrl }
    ]
  };

  const structuredData = [releaseSchema, breadcrumbSchema, ...trackSchemas];

  return (
    <PlatformShell>
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <section className="platform-hero" aria-labelledby="page-title">
          <div className="hero-graphic" aria-hidden="true">
            XHOSA / TRAP / EASTERN CAPE
          </div>
          <div className="hero-mark" aria-hidden="true">FI</div>

          <div className="platform-hero-copy">
            <p className="eyebrow">
              {typeLabel} · {formatReleaseDate(release.release_date)}
            </p>
            <h1 id="page-title">{release.title}</h1>
            <p>
              {release.title} is a {typeLabel.toLowerCase()} by {artist.name}, the isiXhosa hip hop
              artist from Peelton, Eastern Cape.
              {isAlbumType && release.total_tracks
                ? ` ${release.total_tracks} tracks of Xhosa trap, rooted in home and unapologetic in language.`
                : " Bars in isiXhosa, delivered straight, no dilution."}
            </p>
            <div className="hero-actions">
              <a className="button primary" href={release.deezer_url} target="_blank" rel="noreferrer">
                Play on Deezer
              </a>
              <Link className="button text" href="/music">
                Browse the full catalogue
              </Link>
            </div>
          </div>

          {release.thumbnails?.xl_1000 ? (
            <div className="hero-media">
              <div className="hero-photo">
                <Image
                  src={release.thumbnails.xl_1000}
                  alt={`${release.title} cover artwork`}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 40vw"
                />
              </div>
              <span className="hero-photo-tag">{typeLabel.toUpperCase()}</span>
            </div>
          ) : null}
        </section>

        {release.tracks?.length ? (
          <section className="bars-section" aria-labelledby="tracklist-title">
            <div className="bars-heading">
              <p className="eyebrow">Tracklist</p>
              <h2 id="tracklist-title">
                {release.tracks.length} track{release.tracks.length === 1 ? "" : "s"}. Every one credited.
              </h2>
              <p>
                Full tracklist for {release.title}, with runtime and direct links to stream each
                song on Deezer.
              </p>
            </div>
            <ol>
              {release.tracks.map((track) => (
                <li key={track.isrc || track.title}>
                  <span>{String(track.track_number).padStart(2, "0")}</span>
                  <strong>{track.title}</strong>
                  <span>{track.duration}</span>
                  {track.deezer_track_url ? (
                    <a href={track.deezer_track_url} target="_blank" rel="noreferrer">
                      Play ↗
                    </a>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <section className="editorial-section biography" aria-labelledby="release-about-title">
          <div className="biography-lead">
            <p className="eyebrow">About this release</p>
            <h2 id="release-about-title">isiXhosa hip hop, no translation required.</h2>
          </div>
          <div className="biography-copy">
            <p>
              {release.title} was released on {formatReleaseDate(release.release_date)} as a{" "}
              {typeLabel.toLowerCase()} from {artist.name} (Hlumile Mangoloti), the Xhosa trap
              artist from Peelton in the Eastern Cape. Like the rest of his catalogue, it carries
              isiXhosa lyricism, rural memory and modern production without watering down the
              language for a wider audience.
            </p>
            <p>
              Stream {release.title} on{" "}
              <a href={release.deezer_url} target="_blank" rel="noreferrer">
                Deezer
              </a>
              , explore the{" "}
              <Link href="/music">full discography</Link>, or read{" "}
              <Link href="/story">the Flash Ikumkani story</Link>.
            </p>
          </div>
        </section>
      </main>
    </PlatformShell>
  );
}
