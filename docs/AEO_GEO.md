# AEO / GEO — AI Answer Engine Optimization

This document records what was implemented on flashikumkani.co.za to optimize for
AI answer engines (ChatGPT, Perplexity, Google AI Overviews, Claude, Copilot) in
addition to traditional search, and why.

## Why this matters for Flash Ikumkani

Flash Ikumkani is an independent artist promoting his own music. Unlike a
business protecting proprietary content, visibility — being the source an AI
assistant cites when someone asks "who is Flash Ikumkani" or "isiXhosa rappers
to know" — is pure upside. There is no competitive reason to block AI
crawlers here, so the site deliberately opts to be maximally crawlable and
citable rather than defensive.

## What was implemented

### 1. AI crawler access (`app/robots.js`)
Explicitly allows, alongside standard search engines:
- **GPTBot**, **ChatGPT-User**, **OAI-SearchBot** (OpenAI/ChatGPT)
- **ClaudeBot**, **Claude-User**, **Claude-SearchBot**, **anthropic-ai** (Anthropic/Claude)
- **PerplexityBot**, **Perplexity-User** (Perplexity)
- **Google-Extended** (Gemini/AI Overviews training — separate from Googlebot)
- **Applebot**, **Applebot-Extended** (Siri/Apple Intelligence)
- **meta-externalagent**, **Bytespider**, **CCBot** (Meta AI, ByteDance, Common Crawl / open datasets used by many downstream LLMs)

The sitemap is referenced from robots.txt so crawlers (AI and traditional)
can discover every release page without needing to follow internal links.

### 2. Single, disambiguated entity across the site
`app/layout.js` emits `Person` (`/#person`) and `MusicGroup` (`/#musicgroup`)
JSON-LD with a stable `@id` on every page, plus a `WebSite` node that points
`publisher` at the MusicGroup. Every other page's structured data (releases,
videos, contact) references these `@id`s instead of repeating loose facts.
This gives AI systems one canonical, consistent entity to resolve — real
name (Hlumile Mangoloti), stage name, birthplace, genre, and every official
profile via `sameAs` (Spotify, YouTube, Deezer, Audiomack, Instagram) — so a
query like "who is Flash Ikumkani" and "who is Hlumile Mangoloti" both
resolve to the same record.

### 3. Citation-friendly, factual, answer-first content
Per-page copy leads with direct, checkable facts (birthplace, release dates,
track counts, milestones such as the BET International Cypher and the 1M+
Spotify stream mark for "Mama") rather than burying them in marketing
language — this matches the Princeton GEO research findings that statistics,
citations and an authoritative-but-plain tone measurably increase LLM
citation rates. The existing press citation (Soweto Urban / The Citizen
interview) is kept as a linked, attributed quote on the homepage and story
page for the same reason.

### 4. Structured data extraction targets
Every release now has machine-readable `MusicAlbum`/`MusicRecording` and
`BreadcrumbList` JSON-LD (see Programmatic SEO below), and every video has
`VideoObject` markup. This gives AI crawlers structured facts to lift
directly rather than having to infer them from prose, which the seo-schema
and seo-geo skills both flag as a primary lever for AI Overview / Perplexity
citation.

### 5. Clean, semantic, server-rendered HTML
All content (including the new release pages) is server-rendered by default
in the Next.js App Router (no client-side-only content gating text), so AI
crawlers that do not execute JavaScript still see full content, titles,
descriptions and structured data in the initial response.

## Deliberately skipped

- **`llms.txt`**: There is no formal adoption of `llms.txt` by any major AI
  crawler as of this writing (it is not read by GPTBot, ClaudeBot, or
  PerplexityBot) — robots.txt + sitemap.xml + structured data cover
  discoverability more reliably. Revisit if that changes.
- **FAQPage schema**: Per current Google/schema guidance, `FAQPage` rich
  results are restricted to government/health authority sites, so no FAQ
  JSON-LD was added even though the seo-geo skill notes FAQ schema can help
  Perplexity citation — a plain, well-structured "About this release" prose
  block was used instead to avoid a markup type Google explicitly does not
  want here.
