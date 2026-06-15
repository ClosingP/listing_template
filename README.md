# Listing Template — Vite + React + Tailwind v3

A standalone, single-listing landing page you can rebrand for any property.

## Run locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the built site locally
```

## Reskin for a new listing

Edit **one file**: `src/listing.config.js`.
Change the name, price, specs, story paragraphs, amenities, gallery image
URLs, neighborhood text, map bbox, and agency details. No component code
needs to be touched.

For the OpenStreetMap embed, set `mapBbox` to
`"<minLon>,<minLat>,<maxLon>,<maxLat>"` for your area.

## Stack

- React 18 + Vite 5
- Tailwind CSS v3 (classic `tailwind.config.js`)
- lucide-react icons
- No backend — contact form is a placeholder; wire it to your CRM / email
  provider in `ContactForm` inside `src/App.jsx`.

## Deploy

`npm run build` produces a static site in `dist/`. Drop it on any static
host: Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, nginx, etc.
