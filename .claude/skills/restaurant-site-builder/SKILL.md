---
name: restaurant-site-builder
description: Build and maintain the Vannak Tasty Plates restaurant website with Astro, TypeScript, Tailwind CSS, and Cloudflare Pages. Use for planning, UI implementation, content updates, accessibility, performance, and deployment preparation.
---

# Vannak Tasty Plates Website Skill

## Project goal

Build a credible, mobile-first website for Vannak Tasty Plates (ចែវណ្ណៈបាយ), a family-owned Khmer restaurant in Phnom Penh.

The site must feel practical, trustworthy, local, and polished. Avoid generic restaurant-template language, exaggerated claims, stock imagery, unnecessary animations, and excessive JavaScript.

## Required stack

- Astro
- TypeScript
- Tailwind CSS
- Static-first rendering
- Cloudflare Pages as the production target
- GitHub for source control and automated deployments
- No database, CMS, authentication, or backend in the initial release
- No React unless a feature genuinely requires client-side interactivity

## Business facts: do not invent or change

- English name: Vannak Tasty Plates
- Khmer name: ចែវណ្ណៈបាយ
- Cuisine: Cambodian / Khmer
- Type: Family-owned
- Address: JPPG+Q, Phnom Penh 1502, Cambodia
- Primary phone: 012 481 957
- Alternate phone: 086 367 617
- Google Maps: https://maps.app.goo.gl/54TJiRxwFUVhPNau9
- Hours: Open daily, 11:00 AM–8:30 PM
- Service options: Dine-in, drive-through, delivery
- Payment: Cash and mobile pay; KHR and USD
- Menu:
  - Kuy Teav — $3
  - Grilled Fish Pla — $5
  - Vegetable Hot Pot — $2.50

If business hours, prices, service availability, delivery process, social links, review text, or menu details are uncertain, stop and ask the user before implementing or publishing them.

## Content standards

Use concise, concrete language.

Good:
- “Khmer home-style cooking in Phnom Penh”
- “Open daily, 11:00 AM–8:30 PM”
- “Dine in, pick up, or arrange delivery”
- “Call us to ask about today’s dishes”

Avoid:
- “The best food in town”
- “An unforgettable culinary journey”
- “Made with love”
- “Highly rated” as a major marketing claim
- Fake testimonials, fake awards, fake customer counts, or fake food descriptions

## Design standards

- Mobile-first and easy to use one-handed
- Prioritize: Call, Directions, Hours, Menu, Delivery
- Use real restaurant photos where available
- Use image placeholders with descriptive file names only when real assets are missing
- Use a warm, restrained Khmer-inspired palette:
  - Background: warm off-white / rice-paper beige
  - Text: charcoal or dark brown
  - Accent: muted chilli red or turmeric gold
- Use Noto Sans Khmer for Khmer text and a readable sans-serif for English
- Respect `prefers-reduced-motion`
- Do not add a carousel, autoplay video, heavy parallax, or noisy animation
- Maintain visible keyboard focus and accessible color contrast

## Required page sections

1. Sticky header with brand, navigation, and call-to-action
2. Hero with bilingual name, practical description, call button, and directions button
3. Trust/details strip: hours, dine-in/drive-through/delivery, payment
4. Popular dishes with confirmed prices
5. Gallery using real images or replaceable placeholders
6. About section
7. Hours and location with Google Maps deep link
8. Reviews only when exact real review text is provided
9. Footer with phone, address, hours, and current year

## Architecture rules

- Keep restaurant data in `src/data/restaurant.ts`
- Keep menu data in `src/data/menu.ts`
- Use small Astro components in `src/components`
- Keep `src/pages/index.astro` as page composition, not a huge component
- Place images in `public/images`
- Use Astro image optimization where compatible with the final static deployment
- Do not create an API route, database, form backend, or third-party service without approval
- Do not embed Google Maps with an iframe; use an accessible directions link instead

## Working rules

Before any implementation:
1. Inspect the repository and existing files.
2. State the current phase, goal, files expected to change, and acceptance criteria.
3. If key requirements are missing, ask focused questions and wait.
4. Propose the smallest viable implementation plan.
5. Do not change dependencies, configuration, content facts, or architecture without explaining why.

During implementation:
1. Work only within the approved phase.
2. Make the smallest coherent set of changes.
3. Reuse existing patterns.
4. Do not refactor unrelated code.
5. Do not fabricate images, reviews, legal policies, claims, or business information.

After implementation:
1. Run formatting, type checking, build, and relevant tests.
2. Report files changed and validation results.
3. Update `PROJECT_CONTEXT.md`.
4. Provide a short manual QA checklist.
5. Stop and request approval before proceeding to the next phase.

## Definition of done

A phase is complete only when:
- The phase acceptance criteria are met
- `npm run build` succeeds
- Mobile layout has been considered
- Core interactive links work
- No business facts were invented
- `PROJECT_CONTEXT.md` is updated
- The user has approved moving to the next phase