import MusicPlatform from "../../components/MusicPlatform";
import PlatformHero from "../../components/PlatformHero";
import PlatformShell from "../../components/PlatformShell";
import {
  artistImages,
  latestRelease,
  releases
} from "../../lib/artistData";

export const metadata = {
  title: "Music",
  description:
    "Explore albums, EPs and singles by Flash Ikumkani, from Ubizo to Die Hard and the latest releases."
};

export default function MusicPage() {
  return (
    <PlatformShell>
      <main>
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
              collaborations and latest singles.
            </p>
          </div>
          <MusicPlatform releases={releases} />
        </section>
      </main>
    </PlatformShell>
  );
}
