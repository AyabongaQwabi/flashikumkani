"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

function formatYear(date) {
  return date ? new Date(`${date}T00:00:00`).getFullYear() : "";
}

export default function MusicPlatform({ releases }) {
  const [filter, setFilter] = useState("all");

  const visibleReleases = useMemo(() => {
    return filter === "all"
      ? releases
      : releases.filter((release) => release.type === filter);
  }, [filter, releases]);

  return (
    <div className="catalogue">
      <div className="filter-row" aria-label="Filter releases">
        {["all", "album", "ep", "single"].map((item) => (
          <button
            className={`filter ${filter === item ? "active" : ""}`}
            type="button"
            key={item}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item === "all" ? "All releases" : `${item}s`}
          </button>
        ))}
      </div>

      <p className="catalogue-count" aria-live="polite">
        {visibleReleases.length} {visibleReleases.length === 1 ? "release" : "releases"}
      </p>

      <div className="release-grid">
        {visibleReleases.map((release) => (
          <article className="release-card" key={`${release.title}-${release.release_date}`}>
            <Link href={`/music/${release.slug}`} aria-label={`${release.title} — release details and tracklist`}>
              <div className="release-card-art">
                <Image
                  src={release.thumbnails.xl_1000}
                  alt={`${release.title} cover artwork`}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 30vw"
                />
              </div>
              <div className="release-card-copy">
                <p>{release.type} · {formatYear(release.release_date)}</p>
                <h3>{release.title}</h3>
                <span>View release ↗</span>
              </div>
            </Link>
            <a
              className="release-card-external"
              href={release.deezer_url}
              target="_blank"
              rel="noreferrer"
            >
              Listen on Deezer ↗
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
