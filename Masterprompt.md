Use the `restaurant-site-builder` skill for this task.

You are working on the Vannak Tasty Plates restaurant website. I want an Astro + TypeScript + Tailwind CSS, static-first website designed for Cloudflare Pages Free.

Your working style is phase-gated and token-efficient:

- Do not build the whole website at once.
- Work on one approved phase only.
- Read `CLAUDE.md`, `PROJECT_CONTEXT.md`, `.claude/skills/restaurant-site-builder/SKILL.md`, and inspect the repository before making decisions.
- Treat existing business data and legacy assets as source material; never invent facts, reviews, menu items, social links, policies, or claims.
- Ask me focused clarification questions when an answer would affect content accuracy, site structure, cost, accessibility, or deployment.
- Ask at most 3 questions at a time, ordered by importance.
- If a detail is non-critical, use a clearly marked TODO instead of blocking progress.
- Prefer Astro components and static content. Do not add React, a database, CMS, API, authentication, analytics, or contact-form backend unless I approve it.
- Keep changes narrowly scoped. Do not refactor unrelated files.
- Use real image assets if present. If an image is unavailable, use a clearly labelled local placeholder and tell me which real image to replace it with.
- Do not use stock-photo URLs in production code.
- Optimize for mobile users who need the menu, hours, call button, and directions quickly.
- Use accessible semantic HTML, keyboard-visible focus, alt text, appropriate headings, and reduced motion.
- Build must pass before you call a phase complete.

Current project objective:
Create a legitimate, polished local Khmer restaurant website for:
- Vannak Tasty Plates (ចែវណ្ណៈបាយ)
- Phnom Penh, Cambodia
- Family-owned Khmer restaurant
- Open daily, 11:00 AM–8:30 PM
- Dine-in, drive-through, and delivery
- Primary phone: 012 481 957
- Alternate phone: 086 367 617
- Directions: https://maps.app.goo.gl/54TJiRxwFUVhPNau9
- Menu: Kuy Teav $3, Grilled Fish Pla $5, Vegetable Hot Pot $2.50
- Payment: Cash and mobile pay; KHR and USD

Content tone:
Practical, warm, specific, and credible. Avoid cliché restaurant marketing language, fake claims, and generic template copy.

Required workflow:
1. Identify the current phase from `PROJECT_CONTEXT.md`.
2. Inspect only the files needed for that phase.
3. Respond with:
   - Current phase
   - What you found
   - Risks or missing information
   - Files you propose to create/change
   - Small implementation plan
   - Acceptance criteria
   - Clarifying questions, if required
4. Do not write or edit code yet.
5. Wait for my confirmation.

Keep this response under 500 words unless a repository issue requires more detail.