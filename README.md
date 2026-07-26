# Vannak Tasty Plates — ចែវណ្ណៈបាយ

Website for a family-run Khmer restaurant in Phnom Penh.

## About the restaurant

Vannak Tasty Plates serves Cambodian home-style cooking in the Boeng Keng Kang area of Phnom Penh. Open daily from 11:00 AM to 8:30 PM. Dine in, drive through, or call to arrange delivery.

Popular dishes include Kuy Teav ($3), Grilled Fish Pla ($5), and Vegetable Hot Pot ($2.50). Cash and mobile pay accepted — KHR and USD both welcome.

- **Address:** JPPG+Q, Phnom Penh 1502, Cambodia
- **Phone:** 012 481 957 / 086 367 617
- **Google Maps:** https://maps.app.goo.gl/54TJiRxwFUVhPNau9
- **Rating:** 4.3 stars (11 Google reviews)

## About this website

A lightweight, mobile-first site built so customers can quickly find what matters: phone number, hours, location, menu, and photos.

### Stack

- Astro
- TypeScript
- Tailwind CSS
- Static-site generation
- Hosted on Cloudflare Pages

No database, no CMS, no client framework — just fast static HTML.

### Project structure

```
src/
├── components/     Page sections (Header, Hero, Menu, Gallery, etc.)
├── data/           Business and menu content (restaurant.ts, menu.ts)
├── layouts/        Base page layout (BaseLayout.astro)
├── pages/          Route pages (index.astro)
└── styles/         Global CSS

public/
├── images/         Restaurant and food photos
└── favicon.ico
```

### Local development

```bash
npm install
npm run dev        # starts dev server at localhost:4321
npm run build      # builds static site to dist/
npm run preview    # previews the production build
```

### Content

Business details live in `src/data/restaurant.ts` and `src/data/menu.ts`. Update those files to change hours, prices, phone numbers, or menu items — the rest of the site picks them up automatically.

### Deployment

The site is a static export. Deploy to any static host (Cloudflare Pages, Netlify, Vercel, etc.) by pointing it at the `dist/` directory.

## License

Source code and design: private — all rights reserved.

Photography: sourced from Unsplash under the Unsplash License.
