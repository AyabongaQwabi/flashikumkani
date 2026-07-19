# Flash Ikumkani Artist Site Redesign

## Goal

Replace the speculative “artist operating system” prototype with a credible, premium fan website centred on Flash Ikumkani’s music, visual identity, Eastern Cape roots, and official public channels.

## Product Direction

The site is an editorial, album-era artist experience rather than a software product. Fans should immediately see who Flash is, hear or open the latest music, explore selected releases and videos, understand his story, and find official contact links.

## Information Architecture

- **Home** — latest release, selected catalogue, short artist statement, featured visuals, and official links.
- **Music** — verified albums, EPs, and singles from `docs/media.json`, with direct streaming links.
- **Story** — a concise biography focused on Peelton, isiXhosa lyricism, resilience, and independence.
- **Visuals** — official videos and selected photography.
- **Contact** — a direct booking/press email and verified social channels.

The AI, Shop, Experience, dashboard, gamification, fake event, fake product, and auto-quotation routes are removed from public navigation and deleted.

## Visual Direction

- Deep chocolate, umber, weathered cream, black, and assertive metallic gold.
- Raw Eastern Cape modernism: hard rectangular frames, clipped corners, road-line geometry, stamped labels, track numbers, and poster-scale outlined type.
- Compressed display sans, heavy grotesk, and mono utility type through `next/font`; no luxury editorial serif.
- Dense, grounded layouts with medium-format photography and complete subjects rather than full-screen crops.
- Earth texture, sharp gold rules, image cut-outs, release stickers, and controlled flamboyance; no glass dashboard panels or soft luxury styling.
- Mobile layouts collapse to a strict single-column flow with clear 44px touch targets.

## Content Direction

Copy is direct, confident, and music-led. English carries essential information while short isiXhosa phrases add identity where they make sense. Public claims must come from `docs/media.json`, official streaming pages, or reputable coverage. Unverified metrics, events, products, press downloads, and integrations are omitted.

Example positioning:

- “Xhosa Trap. Akukho ukuzenzisa.”
- “Bars from Peelton. Built for every speaker.”
- “Raw language. Real stories. Heavy music.”

## July 19 Direction Correction

The first implementation read as sophisticated editorial fashion and was rejected as a brand mismatch. The revised system must feel like a hip-hop release campaign rooted in rural Eastern Cape reality: more brown and gold, harder type, denser copy, visible bars and track context, stronger geometric graphics, and smaller images whose framing respects the original photograph.

## Technical Approach

Keep the existing Next.js App Router application and JavaScript codebase. Pages remain Server Components by default. Use `next/image`, `next/font`, semantic HTML, route-level metadata, and a small isolated Client Component only where navigation or catalogue filtering needs state. Avoid new runtime services and dependencies.

## Verification

- Production build succeeds.
- No public copy references iKumkani OS, FlashGPT, AI, docs, platform capabilities, fake events, fake products, or unfinished integrations.
- Navigation exposes only Home, Music, Story, Visuals, and Contact.
- All release and video links resolve from existing verified data.
- Keyboard focus is visible, contrast is WCAG AA-oriented, reduced motion is respected, and layouts work at 375px, 768px, 1024px, and 1440px.
