# Flash Ikumkani Artist Site Redesign Prompt

## Goal

Turn the current speculative platform prototype into a premium, credible artist website where fans can discover Flash Ikumkani, open his latest music, explore verified releases and videos, understand his Eastern Cape story, and reach official channels.

## Context

Existing:

- Next.js 15 App Router application with a large custom CSS system.
- Detailed catalogue and video metadata in `docs/media.json`.
- Forty local artist photographs in `public/assets`.
- Public pages for Home, Music, Experience, Shop, Connect, Media, and AI.

Missing or incorrect:

- Public copy talks about an “artist operating system,” iKumkani OS, docs, product capabilities, and FlashGPT.
- Shop products, events, fan features, AI, dashboards, and booking automation are non-functional placeholders.
- The site lacks a focused fan journey and credible artist voice.

## Scope

In scope:

- `app/`, `components/`, `lib/`, `public/assets`, and verified content from `docs/media.json`.
- Home, Music, Story, Visuals, and Contact.
- Responsive design, metadata, accessibility, and production-build verification.

Out of scope:

- AI, ecommerce, ticketing, authentication, community features, CMS integration, fake events, fake products, and unverified statistics.

## Plan link

`docs/plans/2026-07-19-artist-site-redesign.md`

## Implementation instructions

1. Centralize verified artist navigation, links, biography facts, and imagery.
2. Replace the shared shell and metadata with a music-first artist identity.
3. Rebuild the homepage around the latest release, selected catalogue, artist story, visuals, and contact.
4. Rebuild Music, Story, Visuals, and Contact pages using real data and direct links.
5. Replace the existing dashboard-like CSS with an asymmetric editorial visual system.
6. Delete AI, Shop, Experience, FlashGPT, and speculative platform data.
7. Use Server Components by default and isolate only necessary interaction.
8. Run a production build and search the public source for prohibited prototype language.

### Revised visual and voice direction

9. Replace the refined editorial-serif treatment with a raw Eastern Cape modernist hip-hop system.
10. Use deep brown, umber, black, cream, and substantially more metallic gold.
11. Use heavy condensed sans-serif and mono utility typography with hard frames, clipped corners, stamps, track numbers, gold bars, and poster graphics.
12. Keep photography at medium scale, preserve complete subjects, and avoid full-viewport crops.
13. Expand public copy with grounded biography, release context, collaborators, track highlights, milestones, and Flash’s documented stance on isiXhosa authenticity.
14. Keep the voice natural, direct, bar-heavy, and slightly flamboyant without fabricating lyrics or quotes.

## Acceptance

- No public references to iKumkani OS, FlashGPT, AI features, docs, an operating system, fake products, or fake events.
- Navigation contains only Home, Music, Story, Visuals, and Contact.
- Catalogue and video content come from verified existing data.
- The interface is responsive, keyboard-accessible, reduced-motion aware, and visually coherent.
- `npm run build` succeeds.
