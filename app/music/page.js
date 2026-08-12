import MusicPlatform from "../../components/MusicPlatform";
import PlatformHero from "../../components/PlatformHero";
import PlatformShell from "../../components/PlatformShell";
import {
  artistImages,
  catalogueSummary,
  latestRelease,
  releases
} from "../../lib/artistData";
import { absoluteUrl, SITE_URL } from "../../lib/seo";

export const metadata = {
  title: "Music — Full Discography (Albums, EPs & Singles)",
  description: `Stream the full Flash Ikumkani discography: ${catalogueSummary.albums} albums, ${catalogueSummary.eps} EPs and ${catalogueSummary.singles} singles of isiXhosa hip hop, from Ubizo (2019) to Die Hard and beyond.`,
  alternates: {
    canonical: "/music"
  }
};

export default function MusicPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Music", item: absoluteUrl("/music") }
    ]
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Flash Ikumkani discography",
    numberOfItems: releases.length,
    itemListElement: releases.map((release, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/music/${release.slug}`),
      name: release.title
    }))
  };

  return (
    <PlatformShell>
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([breadcrumbSchema, itemListSchema])
          }}
        />

        <PlatformHero
          eyebrow="Discography · 2019—Now"
          title="The records speak first."
          copy="Albums, EPs and singles shaped by isiXhosa storytelling, hard-earned perspective and the sound of home."
          image={artistImages.hero}
          release={latestRelease}
          actions={[
            { label: "Play the latest", href: latestRelease.deezer_url },
            { label: "Browse every release", href: "#discography" }
          ]}
        />

        <section
          id="discography"
          className="editorial-section music-section"
          aria-labelledby="discography-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Full catalogue</p>
              <h2 id="discography-title">Choose an era.</h2>
            </div>
            <p>
              Move from the first call of <em>Ubizo</em> through the albums,
              collaborations and latest singles. {catalogueSummary.total_releases_on_deezer} releases,
              every one built on isiXhosa lyricism and Xhosa trap production.
            </p>
          </div>
          <MusicPlatform releases={releases} />
        </section>
      </main>
    </PlatformShell>
  );
}
