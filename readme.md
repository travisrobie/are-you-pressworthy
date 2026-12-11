# Are You Pressworthy?

A social commentary site that shows the disparity in media coverage of missing persons. Visitors answer a few questions about themselves and get an estimate of what percentage of Americans would hear their story if they went missing, along with a shareable result card.

Built with Node/Express, Twing (Twig templates), Sass, GSAP, Swiper, Mustache.js and html2canvas.

## Requirements

- Node 16 (`node-sass` 7 is pinned to this version)
- Grunt CLI: `npm install -g grunt-cli`
- A Google Maps JavaScript API key with the Places library enabled. Replace `YOUR_GOOGLE_MAPS_API_KEY` in `templates/index.twig`.

```bash
npm install
```

## Project Structure

```
app.js            Express server: renders templates, handles share routes
gruntfile.js      Build and dev tasks
templates/        Twig templates rendered server-side
src/sass/         Sass source, compiled to public/css/master.css
src/js/           App JS, compiled to public/js/master.min.js
src/js/vendor/    Third-party libraries, bundled to public/js/vendor_bundle.js
public/           Static files served by Express
```

## Development

```bash
grunt
```

The default task starts the Express server on port 3000 and watches for changes:

| Change | Task |
| --- | --- |
| `src/sass/**/*.scss` | Compiles Sass to `public/css/master.css` (compressed, with source map) |
| `src/js/**/*.js` | Lints with JSHint, then combines and minifies to `public/js/master.min.js` |
| `app.js`, `templates/*.twig` | Restarts the Express server |
| `public/**` | Triggers LiveReload in the browser |

Watched files compile only when they change, not on startup.

To rebuild the vendor bundle after adding or updating a library in `src/js/vendor/`:

```bash
grunt vendor
```

## Serving in Production

The site runs as a plain Node application. No build step is needed on the server because the compiled CSS and JS are committed.

```bash
npm install --omit=dev
NODE_PORT=8080 node app.js
```

- `NODE_PORT` sets the port (default `3000`).
- Run it under a process manager such as PM2 or systemd, behind a reverse proxy (nginx, a load balancer) that terminates SSL. The app sets `trust proxy` so `req.protocol` and `req.hostname` reflect the original request, which it uses to build Open Graph URLs.
- Images, the vendor bundle and social share images load from a CDN (`assets.areyoupressworthy.com`). Upload `public/` to the CDN when assets change.

### Routes

| Route | Behavior |
| --- | --- |
| `/` | Renders the main experience |
| `/:route` (e.g. `/2_45`) | Share link for a result. Renders the same page with Open Graph and Twitter tags pointing at the matching result image, so a shared link previews as "…2.45% of Americans would hear my story." Unknown values redirect to `/`. |
| anything else | Redirects to `/` |

## Share Images

Each result has its own pre-rendered social share image, so a shared link previews with that person's percentage.

The images were generated at build time with html2canvas, not on each visit:

1. `shareStep()` in `src/js/questions.js` steps through every possible result value (0.11%–92.5%).
2. For each value it fills in the hidden `#social_share_vertical` card, captures it with html2canvas, and POSTs the image to a `/social` endpoint that saved it as `public/images/social/<value>.png`.
3. The same loop outputs the full list of values, which became the `pArray` allowlist in `app.js`.

The images are served from the CDN. The generator code (`shareStep()` and the `/social` endpoint) is left commented out for reference.

An earlier version rendered and uploaded an image for each user on demand. Pre-rendering removed the need for the server to accept and store images, and made share previews instant.

## Fonts

The Larken and Manifold CF font files are commercially licensed and not included in this repo. Add your own licensed copies to `public/fonts/` to run locally.
