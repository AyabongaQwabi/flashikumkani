import PlatformHero from "../../components/PlatformHero";
import PlatformShell from "../../components/PlatformShell";
import {
  artistImages,
  contactEmail,
  officialLinks
} from "../../lib/artistData";
import { absoluteUrl, SITE_URL } from "../../lib/seo";

export const metadata = {
  title: "Contact — Bookings, Press & Collaborations",
  description:
    "Book Flash Ikumkani for live shows, press interviews or collaborations. Official contact and streaming channels for the isiXhosa hip hop artist from Peelton, Eastern Cape.",
  alternates: {
    canonical: "/connect"
  }
};

export default function ConnectPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Contact", item: absoluteUrl("/connect") }
    ]
  };

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Flash Ikumkani",
    url: absoluteUrl("/connect"),
    about: { "@id": absoluteUrl("/#person") },
    mainEntity: {
      "@type": "Person",
      "@id": absoluteUrl("/#person"),
      email: contactEmail
    }
  };

  return (
    <PlatformShell>
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([breadcrumbSchema, contactPageSchema])
          }}
        />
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
