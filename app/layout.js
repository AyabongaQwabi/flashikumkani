import "./globals.css";
import { Anton, Archivo, Space_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { artist, artistImages, contactEmail, officialLinks } from "../lib/artistData";
import { SITE_URL, absoluteUrl } from "../lib/seo";

const displayFont = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap"
});

const bodyFont = Archivo({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const utilityFont = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-utility",
  display: "swap"
});

const defaultTitle =
  "Flash Ikumkani | isiXhosa Hip Hop Artist from Peelton, Eastern Cape";
const defaultDescription =
  "Flash Ikumkani (Hlumile Mangoloti) is a South African rapper from Peelton, Eastern Cape, known for isiXhosa hip hop / Xhosa trap. Stream Die Hard, IQhawe and 50+ releases, watch official videos, and book Flash for shows.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | Flash Ikumkani"
  },
  description: defaultDescription,
  applicationName: "Flash Ikumkani",
  authors: [{ name: artist.name, url: SITE_URL }],
  generator: "Next.js",
  keywords: [
    "Flash Ikumkani",
    "Hlumile Mangoloti",
    "Xhosa rapper",
    "isiXhosa Hip Hop",
    "isiXhosa rap artist",
    "Xhosa trap",
    "Eastern Cape Hip Hop",
    "Peelton rapper",
    "South African rapper",
    "South African hip hop artist"
  ],
  alternates: {
    canonical: "/"
  },
  category: "Music",
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    type: "website",
    url: SITE_URL,
    siteName: "Flash Ikumkani",
    locale: "en_ZA",
    images: [
      {
        url: absoluteUrl(artistImages.hero),
        width: 1200,
        height: 1200,
        alt: "Flash Ikumkani — isiXhosa hip hop artist from Peelton, Eastern Cape"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: "From Peelton. In isiXhosa. For everywhere.",
    images: [absoluteUrl(artistImages.hero)]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export default function RootLayout({ children }) {
  const sameAs = officialLinks.map((link) => link.href);

  // Person is the primary entity (Flash Ikumkani the individual artist);
  // MusicGroup models his recording/performing act. Both @id-linked so
  // search engines and AI answer engines can disambiguate the entity and
  // connect it consistently across every page (see AEO_GEO.md).
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: artist.name,
    alternateName: artist.realName,
    description: artist.biography,
    url: SITE_URL,
    image: absoluteUrl(artistImages.portrait),
    birthPlace: {
      "@type": "Place",
      name: artist.origin
    },
    nationality: {
      "@type": "Country",
      name: "South Africa"
    },
    jobTitle: "Rapper / Songwriter",
    knowsLanguage: ["isiXhosa", "English"],
    sameAs
  };

  const musicGroupSchema = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    "@id": absoluteUrl("/#musicgroup"),
    name: artist.name,
    alternateName: artist.realName,
    description: artist.biography,
    genre: artist.genre,
    foundingLocation: {
      "@type": "Place",
      name: artist.origin
    },
    url: SITE_URL,
    image: absoluteUrl(artistImages.hero),
    member: { "@id": absoluteUrl("/#person") },
    sameAs
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: "Flash Ikumkani",
    url: SITE_URL,
    description: artist.biography,
    publisher: { "@id": absoluteUrl("/#musicgroup") },
    inLanguage: "en-ZA"
  };

  const structuredData = [personSchema, musicGroupSchema, websiteSchema];

  return (
    <html lang="en">
      <body
        className={`${bodyFont.variable} ${displayFont.variable} ${utilityFont.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
        <GoogleAnalytics gaId="G-27MR567F8F" />
      </body>
    </html>
  );
}
