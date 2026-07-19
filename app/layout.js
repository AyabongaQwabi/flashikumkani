import "./globals.css";
import { Anton, Archivo, Space_Mono } from "next/font/google";
import { artist, artistImages, officialLinks } from "../lib/artistData";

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

export const metadata = {
  metadataBase: new URL("https://www.flashikumkani.com"),
  title: {
    default: "Flash Ikumkani | isiXhosa Hip Hop",
    template: "%s | Flash Ikumkani"
  },
  description:
    "Music, videos and the story of Flash Ikumkani, an isiXhosa hip hop artist from Peelton in the Eastern Cape.",
  keywords: [
    "Flash Ikumkani",
    "Xhosa rapper",
    "isiXhosa Hip Hop",
    "Eastern Cape Hip Hop",
    "South African rapper"
  ],
  openGraph: {
    title: "Flash Ikumkani | isiXhosa Hip Hop",
    description:
      "Eastern Cape stories, isiXhosa lyricism and the music of Flash Ikumkani.",
    type: "website",
    images: [{ url: artistImages.hero, alt: "Flash Ikumkani" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Flash Ikumkani | isiXhosa Hip Hop",
    description: "From Peelton. In isiXhosa. For everywhere.",
    images: [artistImages.hero]
  }
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: artist.name,
    alternateName: artist.realName,
    genre: artist.genre,
    foundingLocation: artist.origin,
    url: "https://www.flashikumkani.com",
    sameAs: officialLinks.map((link) => link.href)
  };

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
      </body>
    </html>
  );
}
