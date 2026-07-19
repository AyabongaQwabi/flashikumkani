import Image from "next/image";
import Link from "next/link";

function HeroAction({ action, primary }) {
  const className = primary ? "button primary" : "button text";

  if (action.href.startsWith("/")) {
    return (
      <Link className={className} href={action.href}>
        {action.label}
      </Link>
    );
  }

  return (
    <a
      className={className}
      href={action.href}
      target="_blank"
      rel="noreferrer"
    >
      {action.label}
    </a>
  );
}

export default function PlatformHero({
  eyebrow,
  title,
  copy,
  image,
  portrait,
  release,
  actions = []
}) {
  const mediaImage = portrait || image;

  return (
    <section className="platform-hero" aria-labelledby="page-title">
      <div className="hero-graphic" aria-hidden="true">
        XHOSA / TRAP / EASTERN CAPE
      </div>
      <div className="hero-mark" aria-hidden="true">FI</div>

      <div className="platform-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title">{title}</h1>
        <p>{copy}</p>
        <div className="hero-actions">
          {actions.map((action, index) => (
            <HeroAction action={action} key={action.href} primary={index === 0} />
          ))}
        </div>
      </div>

      {mediaImage ? (
        <div className="hero-media">
          <div className="hero-photo">
            <Image
              src={mediaImage}
              alt="Flash Ikumkani"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 40vw"
            />
          </div>
          <span className="hero-photo-tag">PEELTON / EC</span>
          {release ? (
            <div className="hero-release-note">
              <Image
                src={release.thumbnails.xl_1000}
                alt={`${release.title} cover artwork`}
                width={240}
                height={240}
                sizes="160px"
              />
              <div>
                <span>Latest pressure</span>
                <strong>{release.title}</strong>
                <small>{release.type} · {release.release_date}</small>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {release ? (
        <div className="hero-release-line" aria-label="Latest release details">
          <span>01 / {release.title}</span>
          <span>Bars from Peelton</span>
          <span>isiXhosa first</span>
          <span>Play it loud</span>
        </div>
      ) : null}
    </section>
  );
}
