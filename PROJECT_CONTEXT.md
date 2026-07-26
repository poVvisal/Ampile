# Project Context — Vannak Tasty Plates Website

> Last updated: 2026-07-24  
> Current phase: Phase 4 — Quality and deployment readiness  
> Status: Complete  
> Next action: Phase 5 — Contact form (deferred, optional). Project ready for deployment.

---

## Project summary

Build a clean, fast, mobile-first marketing website for **Vannak Tasty Plates (ចែវណ្ណៈបាយ)**, a family-owned Khmer restaurant in Phnom Penh.

This is a static-first project intended to be deployed on **Cloudflare Pages Free**. The first release must be simple, credible, easy to update, and cost-free apart from an optional custom domain.

The website is not an online ordering platform. Its purpose is to help local customers call, get directions, understand opening hours and service options, and see popular dishes.

---

## Product goals

### Primary goals

- Make Call and Directions accessible within one tap on mobile
- Clearly display hours, location, service options, and payment methods
- Show a concise list of popular dishes with confirmed prices
- Use real food and storefront images
- Make the restaurant feel legitimate and locally grounded
- Keep the website lightweight and easy to maintain
- Deploy with zero recurring hosting cost on Cloudflare Pages

### Non-goals for version one

- Online ordering
- Reservation system
- User accounts
- Database
- CMS
- Admin dashboard
- Full menu management system
- Delivery tracking
- Loyalty program
- Live chat
- Paid third-party services
- Google Maps iframe embed
- Contact form backend

---

## Tech decisions

| Area | Decision | Reason |
|---|---|---|
| Framework | Astro | Static-first, fast, low JavaScript |
| Language | TypeScript | Safer shared business data and components |
| Styling | Tailwind CSS | Fast custom UI development and consistent design |
| Hosting | Cloudflare Pages Free | Commercial-friendly, static hosting, CDN, SSL, Git integration |
| Source control | GitHub | Version history and automatic deployments |
| Rendering | Static generation | No server cost or complexity |
| Content source | TypeScript data files | Simple, free, versioned, easy to update |
| Directions | Google Maps deep link | No API key, no iframe overhead |
| Forms | Not in v1 | Calls and directions are more reliable; backend adds complexity |
| Analytics | Not in v1 | Avoid scripts and privacy/cookie complexity |

### Deferred technical decisions

- Contact form: Cloudflare Pages Function + Turnstile, only after business need is confirmed
- Restaurant email inbox: not provided
- Custom domain: optional future purchase
- External social accounts: not provided
- Analytics: consider only after launch and owner approval

---

## Business facts

| Field | Value |
|---|---|
| English name | Vannak Tasty Plates |
| Khmer name | ចែវណ្ណៈបាយ |
| Cuisine | Cambodian / Khmer |
| Type | Family-owned |
| Price range | Affordable |
| Address | JPPG+Q, Phnom Penh 1502, Cambodia |
| Coordinates | 11.5564, 104.9282 |
| Primary phone | 012 481 957 |
| Alternate phone | 086 367 617 |
| Maps link | https://maps.app.goo.gl/54TJiRxwFUVhPNau9 |
| Hours | Open daily, 11:00 AM–8:30 PM |
| Services | Dine-in, drive-through, delivery |
| Payment | Cash and mobile pay |
| Currency | KHR and USD |
| Rating | 4.3 stars from 11 reviews |

### Confirmed popular dishes

| Dish | Price | Label |
|---|---:|---|
| Kuy Teav | $3 | Soup |
| Grilled Fish Pla | $5 | Grilled |
| Vegetable Hot Pot | $2.50 | Soup |

### Available assets

| Planned path | Description | Status |
|---|---|---|
| `public/images/logo.png` | Restaurant logo mark | Expected |
| `public/images/store-front.jpg` | Restaurant exterior | Expected |
| `public/images/kuy-teav.jpg` | Noodle beef soup | Expected |
| `public/images/grilled-fish.jpg` | Grilled fish on banana leaf | Expected |
| `public/images/vegetable-hot-pot.jpg` | Vegetable soup/hot pot | Expected |
| `public/images/full-meal.jpg` | Khmer dishes meal spread | Expected |
| `public/favicon.ico` | Browser favicon | Expected |

---

## Content strategy

### Approved hero direction

**Eyebrow**  
Khmer home-style cooking in Phnom Penh

**Headline**  
Vannak Tasty Plates  
ចែវណ្ណៈបាយ

**Supporting copy**  
Everyday Khmer dishes, noodle soups, and grilled favourites—served for lunch and dinner. Dine in, pick up, or arrange delivery.

**Primary actions**

- Call 012 481 957
- Get directions

**Practical detail line**  
Open daily, 11:00 AM–8:30 PM · Cash and mobile pay · KHR and USD accepted

### Approved about direction

> Vannak Tasty Plates is a family-owned Khmer restaurant in Phnom Penh. We serve familiar local dishes—from kuy teav noodle soup to grilled fish and vegetable hot pot—at accessible prices for lunch or dinner.
>
> Stop by for a quick meal, pick up food on the way home, or call to arrange delivery.

### Content restrictions

- Do not use generic claims such as “best in town”
- Do not claim awards or certifications
- Do not add unverified health, freshness, or ingredient claims
- Do not publish machine-translated Khmer marketing copy as final
- Do not publish reviews without exact approved source text and attribution
- Do not list menu dishes or prices not confirmed by the owner

---

## Design direction

### Brand feel

Warm, quiet, practical, credible, and local.

### Palette

| Token | Intended use |
|---|---|
| Warm off-white | Main page background |
| Deep charcoal / brown | Headings and body text |
| Muted chilli red | Primary action and accents |
| Turmeric gold | Supporting accent |
| Soft sage | Optional open-status indicator |

### Typography

- Khmer: Noto Sans Khmer
- English: DM Sans or Manrope
- Use a system font fallback
- Keep body text at least 16px
- Prioritize readability over decorative typography

### Interaction principles

- Sticky mobile action bar: Call and Directions
- No autoplay video
- No carousel in v1
- No parallax
- Minimal motion with `prefers-reduced-motion` support
- Strong visible keyboard focus
- Semantic HTML first

---

## Required page sections

1. Header and simple anchor navigation
2. Hero with bilingual name, practical description, Call, and Directions
3. Details strip: hours, services, payment
4. Popular dishes and prices
5. Photo gallery
6. About
7. Hours and location
8. Reviews only if exact review information is supplied
9. Footer with contact facts and dynamic current year
10. Sticky mobile actions

---

## Planned structure

```text
.
├── CLAUDE.md
├── PROJECT_CONTEXT.md
├── .claude/
│   └── skills/
│       └── restaurant-site-builder/
│           └── SKILL.md
├── public/
│   ├── favicon.ico
│   └── images/
│       ├── logo.png
│       ├── store-front.jpg
│       ├── kuy-teav.jpg
│       ├── grilled-fish.jpg
│       ├── vegetable-hot-pot.jpg
│       └── full-meal.jpg
└── src/
    ├── components/
    │   ├── Header.astro
    │   ├── MobileActions.astro
    │   ├── Hero.astro
    │   ├── DetailsStrip.astro
    │   ├── PopularDishes.astro
    │   ├── Gallery.astro
    │   ├── About.astro
    │   ├── LocationHours.astro
    │   └── Footer.astro
    ├── data/
    │   ├── menu.ts
    │   └── restaurant.ts
    ├── layouts/
    │   └── BaseLayout.astro
    ├── pages/
    │   └── index.astro
    └── styles/
        └── global.css
```

---

## Phase plan

### Phase 0 — Discovery

**Status:** Current  
**Goal:** Inspect the existing repository and confirm what can be reused before implementation.

**Tasks**

- Inspect project configuration and legacy site files
- Confirm whether Astro, TypeScript, and Tailwind already exist
- Locate actual image assets
- Identify legacy content worth retaining
- Identify content conflicts or missing data
- Confirm whether current hours are correct
- Draft the final file structure
- Create no application code

**Acceptance criteria**

- Repository inventory is documented
- Reusable assets are identified
- Content gaps and risks are recorded
- Phase 1 file plan is approved by the user

### Phase 1 — Foundation

**Goal:** Establish the static Astro foundation and central data layer.

**Scope**

- Set up Astro, TypeScript, and Tailwind if missing
- Create global CSS tokens
- Add font loading
- Create base layout
- Create typed restaurant and menu data files
- Create the minimal homepage shell
- Update project context

**Out of scope**

- Full homepage sections
- Forms
- Analytics
- Backend
- Deployment configuration

**Acceptance criteria**

- Project builds successfully
- Restaurant data exists in one central location
- Base layout and design tokens exist
- No duplicated business facts in components

### Phase 2 — Core customer journey

**Goal:** Let customers call, get directions, confirm hours, and see popular dishes.

**Scope**

- Header/navigation
- Hero
- Call and directions actions
- Details strip
- Popular dishes
- Sticky mobile action bar

**Out of scope**

- Gallery
- Full about/location blocks
- Reviews
- Contact form
- Backend

**Acceptance criteria**

- `tel:` links work
- Maps deep link works
- Core business details are visible without excessive scrolling
- Mobile actions are clear and accessible
- Build passes

### Phase 3 — Trust and local detail

**Goal:** Add visual proof and complete practical information.

**Scope**

- Gallery
- About section
- Hours and location section
- Footer
- Reviews only when exact approved review content exists

**Out of scope**

- Google Maps iframe
- Contact form
- Backend
- Fake reviews or placeholder claims

**Acceptance criteria**

- Real images or clearly identified local placeholders are used
- Images have appropriate alt text
- Address, hours, and contact information are easy to find
- Build passes

### Phase 4 — Quality and deployment readiness

**Goal:** Make the site accessible, fast, searchable, and ready for Cloudflare Pages.

**Scope**

- Responsive QA
- Keyboard and focus-state QA
- Image loading and layout-shift improvements
- Page title, description, Open Graph metadata
- Favicon
- Sitemap and robots.txt
- Cloudflare Pages deployment documentation

**Cloudflare Pages settings**

```text
Build command: npm run build
Build output directory: dist
```

**Out of scope**

- Pages Functions
- Forms
- Database
- SSR
- Paid services

**Acceptance criteria**

- Build passes
- Mobile/tablet/desktop layouts are checked
- Accessibility basics are checked
- Deployment steps are documented
- No paid infrastructure required

### Phase 5 — Optional contact form

**Status:** Deferred  
**Goal:** Add a simple contact form only if calling and directions are insufficient.

**Potential approach**

- Cloudflare Pages Function
- Cloudflare Turnstile
- Rate limiting
- Email delivery destination confirmed by user
- Minimal personal-data collection
- Clear success/failure states

**Blocking questions**

- Which email inbox receives submissions?
- Is WhatsApp or Telegram more useful than a form?
- What messages should customers be allowed to submit?
- Who is responsible for checking submissions?

---

## Known open questions

These must be answered before relevant features are implemented:

1. Are the confirmed hours, 11:00 AM–8:30 PM daily, correct for all days?
2. How should customers arrange delivery: direct call, a delivery app, WhatsApp, Telegram, or another method?
3. Are there active Facebook, Instagram, TikTok, Google Business, WhatsApp, or Telegram links?
4. Can the owner provide the full current menu and real food descriptions?
5. Are exact Google review quotes, reviewer names, dates, and ratings approved for the website?
6. Are real image files already available in the repository?
7. Does the restaurant have an email address for a future contact form?
8. Should the site be English-first, Khmer-first, or bilingual with equal prominence?

---

## Change log

### 2026-07-24

- Created initial project context
- Chose Astro + TypeScript + Tailwind CSS
- Chose Cloudflare Pages Free as hosting target
- Defined static-first scope
- Defined five-phase delivery plan
- Added confirmed business facts, menu entries, links, and expected image assets
- Deferred contact form and all backend work

### 2026-07-24 (Phase 3)

- Added Gallery.astro with real image grid and Google Maps photo link
- Added LocationHours.astro with address, hours, services, payment, directions link
- Added Footer.astro with contact info and dynamic year
- Fixed About.astro review count numeral
- Wired all sections into index.astro with mobile sticky bar bottom padding

### 2026-07-24 (Phase 4)

- Created robots.txt and sitemap.xml
- Switched favicon to real logo.png
- Created DEPLOY.md with Cloudflare Pages instructions
- Verified production build succeeds