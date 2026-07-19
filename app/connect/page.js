import PlatformHero from "../../components/PlatformHero";
import PlatformShell from "../../components/PlatformShell";
import {
  artistImages,
  contactEmail,
  officialLinks
} from "../../lib/artistData";

export const metadata = {
  title: "Contact",
  description:
    "Contact Flash Ikumkani for bookings, press and music collaborations."
};

export default function ConnectPage() {
  return (
    <PlatformShell>
      <main>
        <PlatformHero
          eyebrow="Bookings · Press · Collaborations"
          title="Make the right connection."
          copy="For live bookings, interviews, features and serious collaboration enquiries, use the official contact below."
          image={artistImages.portrait}
          portrait={artistImages.gallery[4]}
          actions={[
            { label: "Send an email", href: `mailto:${contactEmail}` },
            { label: "Official channels", href: "#channels" }
          ]}
        />

        <section
          className="editorial-section contact-page"
          aria-labelledby="contact-page-title"
        >
          <div>
            <p className="eyebrow">Official email</p>
            <h2 id="contact-page-title">Tell us what you are building.</h2>
          </div>
          <div className="contact-detail">
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <p>
              Include the date, city, venue or publication, the nature of the
              request, and the best way to reach you.
            </p>
            <a className="button primary" href={`mailto:${contactEmail}`}>
              Write an email
            </a>
          </div>
        </section>

        <section
          id="channels"
          className="editorial-section channel-section"
          aria-labelledby="channels-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Elsewhere</p>
              <h2 id="channels-title">Follow the official signal.</h2>
            </div>
          </div>
          <nav aria-label="Official artist channels">
            {officialLinks.map((link, index) => (
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                key={link.href}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{link.label}</strong>
                <span>Open ↗</span>
              </a>
            ))}
          </nav>
        </section>
      </main>
    </PlatformShell>
  );
}
