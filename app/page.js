import Image from "next/image";
import Link from "next/link";
import PlatformHero from "../components/PlatformHero";
import PlatformShell from "../components/PlatformShell";
import {
  artist,
  artistImages,
  artistStatement,
  catalogueSummary,
  featuredVideo,
  featuredAlbum,
  formatReleaseDate,
  latestRelease,
  officialLinks,
  selectedReleases
} from "../lib/artistData";

export default function Home() {
  const youtubeUrl = officialLinks.find(
    (link) => link.label === "YouTube"
  )?.href;

  const deezerUrl = officialLinks.find(
    (link) => link.label === "Deezer"
  )?.href;

  return (
    <PlatformShell>
      <main>
        <PlatformHero
          eyebrow={`${latestRelease.type} · ${formatReleaseDate(latestRelease.release_date)}`}
          title="Xhosa trap. No dilution."
          copy={`${latestRelease.title} is the newest entry in a catalogue built on bars, pressure, family and the language Flash heard at home. Rural roots. Modern drums. Nothing watered down.`}
          image={artistImages.hero}
          release={latestRelease}
          actions={[
            { label: `Play ${latestRelease.title}`, href: latestRelease.deezer_url },
            { label: "Run the catalogue", href: "/music" }
          ]}
        />

        <div className="trap-banner" aria-label="Flash Ikumkani — Xhosa Trap God">
          <span>XHOSA TRAP GOD</span>
          <span>IKUMKANI YETRAP</span>
          <span>PEELTON TO THE WORLD</span>
        </div>

        <section
          className="editorial-section selected-music"
          aria-labelledby="selected-music-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Heavy rotation / 01—04</p>
              <h2 id="selected-music-title">Start with the pressure.</h2>
            </div>
            <p>
              The newest music sits next to the records that made the name.
              Different years, same code: say it straight, keep the isiXhosa
              alive and let the beat carry the rest.
            </p>
          </div>

          <div className="release-rail">
            {selectedReleases.map((release, index) => (
              <article className="release-feature" key={release.deezer_album_id}>
                <a
                  href={release.deezer_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Listen to ${release.title} on Deezer`}
                >
                  <Image
                    src={release.thumbnails.xl_1000}
                    alt={`${release.title} cover artwork`}
                    width={1000}
                    height={1000}
                    sizes="(max-width: 640px) 82vw, (max-width: 1024px) 42vw, 25vw"
                  />
                  <span className="release-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="release-copy">
                    <p>
                      {release.type} ·{" "}
                      <time dateTime={release.release_date}>
                        {new Date(`${release.release_date}T00:00:00`).getFullYear()}
                      </time>
                    </p>
                    <h3>{release.title}</h3>
                    <span>Listen ↗</span>
                  </div>
                </a>
              </article>
            ))}
          </div>

          <Link className="text-link" href="/music">
            Run all {catalogueSummary.total_releases_on_deezer} releases
          </Link>
        </section>

        <section className="bars-section" aria-labelledby="bars-title">
          <div className="bars-heading">
            <p className="eyebrow">Inside {featuredAlbum.title}</p>
            <h2 id="bars-title">Fifteen tracks. No soft landing.</h2>
            <p>
              Survival, love, tomorrow, pressure and pride move through the
              record. These are six doors into the latest chapter.
            </p>
          </div>
          <ol>
            {featuredAlbum.tracks.slice(0, 6).map((track) => (
              <li key={track.isrc}>
                <span>{String(track.track_number).padStart(2, "0")}</span>
                <strong>{track.title}</strong>
                <span>{track.duration}</span>
                <a href={track.deezer_track_url} target="_blank" rel="noreferrer">
                  Play ↗
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="editorial-section artist-story"
          aria-labelledby="artist-story-title"
        >
          <div className="story-image">
            <Image
              src={artistImages.story}
              alt="Flash Ikumkani in a portrait from the Eastern Cape"
              width={1000}
              height={1250}
              sizes="(max-width: 768px) 100vw, 48vw"
            />
          </div>
          <div className="story-copy">
            <p className="eyebrow">Peelton raised / isiXhosa first</p>
            <h2 id="artist-story-title">{artist.positioning}</h2>
            <p>
              Flash does not use isiXhosa as a hook or a costume. It is the
              engine of the writing: the jokes land harder, the pain stays
              specific and the stories sound like the people and places that
              made him.
            </p>
            <p>
              The road runs from a rural village outside Qonce to Johannesburg,
              radio, collaborations and an international cypher—but the voice
              still points home.
            </p>
            <Link className="button text" href="/story">
              Know the full story
            </Link>
          </div>
        </section>

        <section className="artist-quote" aria-labelledby="quote-title">
          <div className="quote-stamp" aria-hidden="true">AUTHENTIC / 100</div>
          <p className="eyebrow" id="quote-title">In his own words</p>
          <blockquote>“{artistStatement.quote}”</blockquote>
          <a href={artistStatement.href} target="_blank" rel="noreferrer">
            {artistStatement.source} interview ↗
          </a>
        </section>

        <section
          className="visual-feature"
          aria-labelledby="visual-feature-title"
        >
          <Image
            className="visual-feature-image"
            src={artistImages.visual}
            alt="Flash Ikumkani performing for an audience"
            fill
            sizes="100vw"
          />
          <div className="visual-feature-overlay">
            <p className="eyebrow">Outside / on stage / in the cut</p>
            <h2 id="visual-feature-title">The bars need a body.</h2>
            <p>
              {featuredVideo.title} carries the latest era into motion.
              Performance, styling and the people around the music matter as
              much as the clean frame.
            </p>
            <a
              className="button primary"
              href={youtubeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Watch on YouTube
            </a>
          </div>
        </section>

        <section className="contact-strip" aria-labelledby="contact-title">
          <p className="eyebrow">Bookings / press / features</p>
          <h2 id="contact-title">Bring the King to the room.</h2>
          <div className="contact-actions">
            <Link className="button primary" href="/connect">
              Contact
            </Link>
            <a href={deezerUrl} target="_blank" rel="noreferrer">
              Follow on Deezer ↗
            </a>
            <a href={youtubeUrl} target="_blank" rel="noreferrer">
              Visit YouTube ↗
            </a>
          </div>
        </section>
      </main>
    </PlatformShell>
  );
}
