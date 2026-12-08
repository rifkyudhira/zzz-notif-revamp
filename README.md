# Inter-knot Notifications Revamp

An interactive UI prototype by Rifky, inspired by the Inter-knot interface in Zenless Zone Zero. Built with React, TypeScript, and Vite.

**Site:** https://zzz-notif-revamp.pages.dev/

## Run locally

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The production output is `dist/`. For Cloudflare Pages, use `npm run build` as the build command and `dist` as the output directory.

## Features

- Three selectable tabs with animated yellow and green backgrounds.
- Notifications feed with a help-request filter and pressed-card outlines.
- Monster Shark inquiry with expandable description, comments, and request acceptance.
- Request acceptance saved locally in the browser.
- Scaled tablet layout with rounded scrolling regions.
- Favicon, social metadata, structured data, canonical URL, robots.txt, and sitemap.

Schedule and Inter-knot Level currently reuse the Notifications interface. Profile and other inquiry details are placeholders. This prototype has no backend or game connection.

## Project structure

- `src/`: React components, styles, and post data.
- `public/`: Runtime artwork, font, icons, favicon, and crawler files.
- `index.html`: Page metadata and application entry point.
- `wrangler.jsonc`: Optional Cloudflare Worker static-asset configuration.

## Collaboration

Contact Rifky at [mrifkyudhira@gmail.com](mailto:mrifkyudhira@gmail.com).
