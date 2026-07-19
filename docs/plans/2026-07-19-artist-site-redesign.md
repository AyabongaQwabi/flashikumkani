# Flash Ikumkani Artist Site Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a premium, music-first Flash Ikumkani fan website using verified catalogue data and remove the speculative software-product experience.

**Architecture:** Keep Next.js App Router and server-render all editorial pages. Centralize verified navigation, links, selected releases, biography, and image choices in a small content module; isolate only mobile navigation and catalogue filtering as Client Components.

**Tech Stack:** Next.js 15 App Router, React 19, JavaScript, CSS, `next/image`, `next/font`.

---

### Task 1: Establish the artist content model

**Files:**
- Create: `lib/artistData.js`
- Modify: `docs/media.json`

1. Extract official platform URLs, biography facts, selected milestones, image paths, and navigation into `lib/artistData.js`.
2. Derive releases from `docs/media.json`; do not duplicate the full catalogue.
3. Exclude unverified event, product, audience, and achievement claims.
4. Verify every public link has a non-empty URL.

### Task 2: Rebuild the shared shell

**Files:**
- Modify: `app/layout.js`
- Replace: `components/PlatformShell.jsx`
- Create: `components/SiteHeader.jsx`

1. Load a distinctive display and body font with `next/font`.
2. Rewrite metadata around Flash Ikumkani’s music and Eastern Cape identity.
3. Replace platform navigation with Home, Music, Story, Visuals, and Contact.
4. Add an accessible mobile menu with correct focus and expanded state.
5. Replace “Digital Headquarters” footer copy with artist and official-channel links.

### Task 3: Build the editorial homepage

**Files:**
- Replace: `app/page.js`
- Replace: `components/PlatformHero.jsx`

1. Build an asymmetric latest-release hero with one primary streaming action.
2. Add a selected-release rail sourced from `docs/media.json`.
3. Add a concise story section with a direct route to `/story`.
4. Add a photographic visual feature and official YouTube call to action.
5. End with a direct contact strip rather than speculative conversion UI.

### Task 4: Rebuild supporting pages

**Files:**
- Replace: `app/music/page.js`
- Create: `app/story/page.js`
- Replace: `app/media/page.js`
- Replace: `app/connect/page.js`
- Replace: `components/MusicPlatform.jsx`

1. Present the catalogue as albums/EPs and singles with real release metadata and Deezer links.
2. Keep catalogue filtering limited to release types that exist in the data.
3. Write a concise biography using verified facts and careful attribution.
4. Present official videos and selected photography without fake archive functions.
5. Replace the fake booking form with a clear email contact and official social links.

### Task 5: Replace the visual system

**Files:**
- Replace: `app/globals.css`

1. Define a compact token system for colour, type, spacing, borders, and motion.
2. Implement asymmetric editorial grids without generic equal-card sections.
3. Add visible focus states, stable hover states, 44px minimum touch targets, and reduced-motion overrides.
4. Add responsive rules for 375px, 768px, 1024px, and 1440px.
5. Ensure decorative grain stays fixed and pointer-events-free.

### Task 6: Remove speculative public features

**Files:**
- Delete: `app/ai/page.js`
- Delete: `app/shop/page.js`
- Delete: `app/experience/page.js`
- Delete: `components/FlashAiConsole.jsx`
- Delete: `lib/platformData.js`

1. Remove the routes and components.
2. Search public application code for `iKumkani OS`, `FlashGPT`, `AI`, `operating system`, `docs`, fake products, and fake events.
3. Remove any remaining references.

### Task 7: Verify

**Files:**
- Modify only files requiring fixes.

1. Run `npm run build`; expect a successful production build.
2. Run the repository lint command if valid; fix introduced diagnostics.
3. Check edited files with IDE diagnostics.
4. Search generated/public source for prohibited prototype language.
5. Confirm all routes render and all images have meaningful alt text or are intentionally decorative.
