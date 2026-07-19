"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function SiteHeader({ navigation, watchUrl }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const firstLinkRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    firstLinkRef.current?.focus();

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <Link className="site-brand" href="/" aria-label="Flash Ikumkani home">
        <span>Flash</span>
        <strong>Ikumkani</strong>
      </Link>

      <button
        ref={menuButtonRef}
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="sr-only">{menuOpen ? "Close" : "Open"} navigation</span>
        <span aria-hidden="true">{menuOpen ? "Close" : "Menu"}</span>
      </button>

      <nav
        id="primary-navigation"
        className="primary-navigation"
        aria-label="Primary navigation"
        data-open={menuOpen ? "true" : "false"}
      >
        {navigation.map((item, index) => (
          <Link
            ref={index === 0 ? firstLinkRef : undefined}
            href={item.href}
            key={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <a
        className="header-cta"
        href={watchUrl}
        target="_blank"
        rel="noreferrer"
      >
        Watch
      </a>
    </header>
  );
}
