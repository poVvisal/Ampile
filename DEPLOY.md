# Deploy — Vannak Tasty Plates

## Cloudflare Pages (Free)

### 1. Push to GitHub

```bash
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Connect Cloudflare Pages

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Go to **Workers & Pages** → **Pages** → **Connect to Git**
3. Authorize GitHub and select the repository
4. Configure build settings:

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | 18 (or newer, whatever Cloudflare offers) |

5. Click **Save and Deploy**

### 3. Custom domain (optional)

After first deploy, go to the project's **Custom domains** tab and add a domain. Cloudflare handles SSL automatically.

### 4. Post-deploy checks

- [ ] Site loads at `<your-domain>.pages.dev`
- [ ] Phone links (`tel:`) work on mobile
- [ ] Google Maps link opens correct location
- [ ] Images load
- [ ] Favicon appears
- [ ] `robots.txt` and `sitemap.xml` are accessible

## Local preview

```bash
npm run build
npm run preview
```

Serves `dist/` locally to verify the production output.
