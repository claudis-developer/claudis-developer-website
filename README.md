# Claudi's Developer

A responsive, bilingual indie app studio website built with React, Vite, and Tailwind CSS.

## Getting started

Install Node.js 20.19+ within the 20.x release line, or Node.js 22.12+, then run:

```sh
npm install
npm run dev
```

Run `npm run build` to create a production build and `npm run preview` to preview it locally.
Run `npm test` to build and check the prerendered pages and search metadata.

The production build prerenders German and English pages at `/` and `/en/`, with legal pages at `/impressum/` and `/datenschutz/` (and their `/en/` counterparts). Deploy the complete `dist` directory with directory-index support. All links, including language and navigation links, open in a new tab.

The logo sources are `src/assets/claudis-developer-logo-detailed.png` and `src/assets/claudis-developer-logo-minimized.png`. The detailed version is used in `public/logo.png` and the social preview; the minimized version is used in `public/favicon.png` and `public/favicon.ico`.
When updating the favicons, increment the version in both icon URLs in `index.html` to refresh browser caches.
The app logos and screenshots in `public/apps/` are sourced from the DILI and Claudi's Recipes websites.

## Before publishing

- Store and product website URLs are configured in the `apps` list in `src/App.jsx`.
- Review the imprint details copied from the Claudi's Recipes website for this site, and add appropriate privacy and social information before publishing.
- The privacy pages are placeholders and are marked `noindex` until actual website-specific privacy information is added. Add verified GitHub and LinkedIn links when available.
- The canonical domain, sitemap, and social preview assume deployment at `https://claudisdeveloper.com`; update them if the production domain changes.
- Review the supplied copy, app status, and features for accuracy. The portrait URL in the template requires a Google sign-in; replace the `null` `portrait` in `src/App.jsx` with an approved, accessible image.
- Fonts and icons are loaded from Google Fonts. Review the privacy implications, or host approved assets locally before publishing.
