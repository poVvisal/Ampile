# Phase 3 — Trust and Local Detail

## Context

Phase 2 built the core customer journey (header, hero, details strip, popular dishes, mobile actions). Phase 3 completes the page with trust-building and practical-info sections: gallery, about, location/hours, footer. All image assets exist in `public/images/`.

## Components to create (4 new)

All follow existing patterns: Astro, Tailwind with `rice`/`charcoal`/`chili`/`turmeric`/`sage` tokens, `font-sans`/`font-khmer`, mobile-first.

### 1. `src/components/Gallery.astro`
- Section `id="gallery"`
- Heading "Photo Gallery"
- Grid of `<img>` tags from `public/images/`:
  - `store-front.jpg`
  - `kuy-teav.jpg`
  - `grilled-fish.jpg`
  - `vegetable-hot-pot.jpg`
  - `full-meal.jpg`
- All have meaningful alt text, explicit width/height, rounded corners
- Link below: "See more photos on Google" → restaurant's Google Maps link (TBH if Google Photos page exists)

### 2. `src/components/About.astro`
- Section `id="about"`
- Uses approved about text from PROJECT_CONTEXT.md
- Warm, personal tone; restaurant data from `restaurant.ts`

### 3. `src/components/LocationHours.astro`
- Section `id="location"`
- Address, hours, services, payment from `restaurant.ts`
- Directions link using the confirmed `mapsLink`
- No Google Maps iframe

### 4. `src/components/Footer.astro`
- Phone (tel:), address, hours
- Dynamic current year
- Clean, minimal

## Files to modify

- `src/pages/index.astro` — import and place 4 new components in order, add bottom padding for mobile sticky bar

## Verification

```bash
npm run build
```
- Check all 4 sections render in order
- Check images load with correct alt text
- Check tel: and maps links work
- Check footer year is dynamic
- Check mobile bottom padding prevents content hiding behind sticky bar
