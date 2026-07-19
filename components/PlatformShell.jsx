import Link from "next/link";
import { artist, navigation, officialLinks } from "../lib/artistData";
import SiteHeader from "./SiteHeader";

export default function PlatformShell({ children }) {
  const youtubeUrl = officialLinks.find((link) => link.label === "YouTube")?.href;

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <SiteHeader navigation={navigation} watchUrl={youtubeUrl} />
      {children}
      <footer className="site-footer">
        <div className="footer-identity">
          <Link href="/">{artist.name}</Link>
          <p>isiXhosa hip hop from Peelton, Eastern Cape.</p>
        </div>
        <nav className="footer-navigation" aria-label="Official channels">
          {officialLinks.map((link) => (
            <a
              href={link.href}
              key={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </footer>
    </>
  );
}
