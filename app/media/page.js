import Image from "next/image";
import PlatformHero from "../../components/PlatformHero";
import PlatformShell from "../../components/PlatformShell";
import media from "../../docs/media.json";
import { artist, artistImages, officialLinks } from "../../lib/artistData";
import { absoluteUrl, SITE_URL } from "../../lib/seo";

export const metadata = {
  title: "Visuals — Official Music Videos & Photography",
  description:
    "Watch official Flash Ikumkani music videos, performance footage and behind-the-scenes photography from Peelton, Eastern Cape and beyond.",
  alternates: {
    canonical: "/media"
  }
};

export default function MediaPage() {
  const videos = media.youtube_music_videos?.videos || [];
  const youtubeUrl = officialLinks.find(
    (link) => link.label === "YouTube"
  )?.href;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Visuals", item: absoluteUrl("/media") }
    ]
  };

  const videoSchemas = videos.map((video) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${video.title} — ${artist.name} (Official Music Video)`,
    description: video.description || `Official music video by ${artist.name}.`,
    thumbnailUrl: absoluteUrl(artistImages.visual),
    uploadDate: video.approx_release ? `${video.approx_release}-01` : undefined,
    contentUrl: video.youtube_search_url || video.channel_url,
    embedUrl: video.channel_url,
    creator: { "@id": absoluteUrl("/#musicgroup") }
  }));

  return (
    <PlatformShell>
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([breadcrumbSchema, ...videoSchemas])
          }}
        />
        <PlatformHero
          eyebrow="Official visuals"
          title="See the records in motion."
          copy="Music videos, performance energy and selected frames from the world around the music."
          image={artistImages.visual}
          portrait={artistImages.gallery[0]}
          actions={[
            { label: "Watch on YouTube", href: youtubeUrl },
            { label: "Browse videos", href: "#videos" }
          ]}
        />

        <section
          id="videos"
          className="editorial-section video-section"
          aria-labelledby="videos-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Watch</p>
              <h2 id="videos-title">Official releases.</h2>
            </div>
            <p>
              Open each title on YouTube and continue on the official Flash
              Ikumkani channel.
            </p>
          </div>

          <div className="video-list">
            {videos.map((video, index) => (
              <a
                href={video.youtube_search_url || video.channel_url}
                target="_blank"
                rel="noreferrer"
                key={video.title}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
                <strong>Watch ↗</strong>
              </a>
            ))}
          </div>
        </section>

        <section
          className="editorial-section gallery-section"
          aria-labelledby="gallery-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Frames</p>
              <h2 id="gallery-title">Away from the playback button.</h2>
            </div>
          </div>
          <div className="photo-grid">
            {artistImages.gallery.map((image, index) => (
              <figure key={image}>
                <Image
                  src={image}
                  alt={`Flash Ikumkani portrait ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </figure>
            ))}
          </div>
        </section>
      </main>
    </PlatformShell>
  );
}
