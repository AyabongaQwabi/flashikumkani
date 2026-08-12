import Image from "next/image";
import PlatformHero from "../../components/PlatformHero";
import PlatformShell from "../../components/PlatformShell";
import {
  artist,
  artistImages,
  artistStatement,
  contactEmail,
  milestones
} from "../../lib/artistData";
import { absoluteUrl, SITE_URL } from "../../lib/seo";

export const metadata = {
  title: "Story — Biography of Flash Ikumkani (Hlumile Mangoloti)",
  description:
    "Born in Peelton, Eastern Cape, Flash Ikumkani (Hlumile Mangoloti) became the first Xhosa rapper on the BET Hip Hop Awards International Cypher. Read his biography, milestones and career timeline.",
  alternates: {
    canonical: "/story"
  }
};

export default function StoryPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Story", item: absoluteUrl("/story") }
    ]
  };

  return (
    <PlatformShell>
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <PlatformHero
          eyebrow="Hlumile Mangoloti / Peelton / Eastern Cape"
          title="The bars know where home is."
          copy="Before the stages and playlists, there was a rural village, a mother tongue and a decision to rap without changing shape for the industry."
          image={artistImages.story}
          portrait={artistImages.portrait}
          actions={[
            { label: "Listen to the music", href: "/music" },
            { label: "Booking and press", href: `mailto:${contactEmail}` }
          ]}
        />

        <section className="editorial-section biography" aria-labelledby="bio-title">
          <div className="biography-lead">
            <p className="eyebrow">No translation required</p>
            <h2 id="bio-title">{artist.positioning}</h2>
          </div>
          <div className="biography-copy">
            <p>
              Born and raised in Peelton in the Eastern Cape, Flash Ikumkani is
              a South African rapper and songwriter known for making isiXhosa
              central to a modern hip hop sound.
            </p>
            <p>
              His records carry rural memory, family, pressure, pride and the
              decision to keep moving. The language is not decoration. It is
              the point of view.
            </p>
            <p>
              <em>Mhluzi</em> put the doubts, sacrifice and hunger into a song.
              <em> IQhawe</em> made the hero narrative bigger.
              <em> Utshintsho</em> dealt with change. <em>Die Hard</em> turned
              survival into a full-length statement.
            </p>
          </div>
        </section>

        <section className="story-spread" aria-labelledby="statement-title">
          <div className="story-spread-image">
            <Image
              src={artistImages.story}
              alt="Flash Ikumkani seated outdoors in the Eastern Cape"
              fill
              sizes="(max-width: 768px) 100vw, 46vw"
            />
          </div>
          <div className="story-statement">
            <span id="statement-title">The code</span>
            <p>“{artistStatement.quote}”</p>
            <a href={artistStatement.href} target="_blank" rel="noreferrer">
              Read the interview ↗
            </a>
          </div>
        </section>

        <section className="story-principles" aria-labelledby="principles-title">
          <div>
            <p className="eyebrow">What stays in the music</p>
            <h2 id="principles-title">Bars. Roots. Forward motion.</h2>
          </div>
          <article>
            <span>01 / Language</span>
            <h3>isiXhosa carries the weight.</h3>
            <p>
              Flash mixes isiXhosa and English, but never treats English as the
              price of entry. The mother tongue holds the humour, rhythm,
              memory and social commentary.
            </p>
          </article>
          <article>
            <span>02 / Place</span>
            <h3>Peelton is not a backstory.</h3>
            <p>
              The village is present tense: family, livestock, distance,
              ambition and the reality of building from somewhere the industry
              rarely centres.
            </p>
          </article>
          <article>
            <span>03 / Craft</span>
            <h3>Flow before polish.</h3>
            <p>
              The voice is direct and the writing is specific. Collaborations
              widen the frame, but the centre remains lyrical content, lived
              experience and delivery.
            </p>
          </article>
        </section>

        <section
          className="editorial-section career-line"
          aria-labelledby="career-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected chapters / 2019—Now</p>
              <h2 id="career-title">The work keeps receipts.</h2>
            </div>
          </div>
          <ol>
            {milestones.map((milestone) => (
              <li key={milestone.year}>
                <span>{milestone.year}</span>
                <h3>{milestone.title}</h3>
                <p>{milestone.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </PlatformShell>
  );
}
