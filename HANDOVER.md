# Brownie & Brew — handover

A 9-page static marketing site for a pop-up cafe. No build step, no framework, no
dependencies to install — open `index.html` and it runs. Everything is plain
HTML, one stylesheet, and one script.

Next step is a CMS layer and a deploy to Google Cloud. This file covers how the
site is wired and the things that will bite during that work.

---

## Structure

```
index.html  about.html  menu.html  locations.html  gallery.html
contact.html  catering.html  faq.html  press.html
site.css            shared styles — design tokens, nav, footer, buttons, layout
app.js              injects the nav + footer into every page at runtime
assets/logo.jpg     1080×1080, the only real image in the project
```

Each page follows the same shape:

```html
<head>
  <link rel="icon" href="assets/logo.jpg" />
  <link rel="stylesheet" href="site.css" />   <!-- shared -->
  <style> … </style>                          <!-- page-specific CSS -->
</head>
<body data-page="menu" data-hero-layout="scallop" data-stripes="on">
  <div data-mount="nav"></div>
  …page content…
  <div data-mount="footer"></div>
  <script src="app.js"></script>              <!-- shared -->
  <script> … </script>                        <!-- page-specific JS, optional -->
</body>
```

Three `<body>` attributes are load-bearing:

| attribute          | read by  | notes |
| ------------------ | -------- | ----- |
| `data-page`        | `app.js` | picks which nav link renders as active — must match an `id` in the `PAGES` array |
| `data-hero-layout` | CSS      | `scallop` (current), `editorial`, or `stripes` — all three are implemented |
| `data-stripes`     | CSS      | `on` enables the striped section backgrounds |

## The nav and footer are injected by JavaScript

`app.js` holds a `PAGES` array and writes the markup into the two `data-mount`
divs on load. Adding a page means adding one entry there — not editing nine
files. This is the single most important thing to know before restructuring.

It also means **the nav and footer are not in the HTML source**. Two consequences
for the CMS/deploy work:

- Crawlers that don't execute JS see no internal links. If SEO matters, either
  server-render the nav at build time or accept the tradeoff deliberately.
- Anything that parses the static HTML (a scraper-based CMS importer, a link
  checker) will not see the navigation.

## Design tokens

`site.css` defines the palette and type as custom properties on `:root`. Change
them there and the whole site follows.

```
--pink #F090A0   --pink-deep #E47A8E   --pink-soft #F8C8D2
--pink-blush #FCDDE3   --pink-whisper #FDEEF1
--cream #FBF4E4   --cream-soft #FBF4E4   --cream-deep #F4E8CE
--cocoa #702020   --cocoa-warm #703020   --cocoa-soft #8B4A3D
--coral #C06070   --ink #3B1414

--font-script  'Pinyon Script'      --font-display 'Playfair Display'
--font-body    'Inter'              --font-hand    'Caveat'
```

The design originally shipped with a theme switcher offering three more palettes
and three more type pairings. The switcher itself was Claude-Design-editor
tooling and has been removed, but the combinations are real design intent and
are good candidates for CMS-configurable themes:

| palette | pink | deep | soft | whisper | cream | cocoa | coral |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Blush *(active)* | `#F090A0` | `#E47A8E` | `#F8C8D2` | `#FDEEF1` | `#FBF4E4` | `#702020` | `#C06070` |
| Dusty Rose | `#E89BAD` | `#D17A92` | `#F2C9D5` | `#FBE9EE` | `#FAF1E0` | `#5A2424` | `#B5556B` |
| Cocoa & Cream | `#D9A5A5` | `#B07171` | `#EAC9C9` | `#F6E6E1` | `#F4E2C8` | `#4A1F12` | `#8E4836` |
| Cherry Pop | `#F77B96` | `#E25577` | `#FAB5C5` | `#FCDFE6` | `#FFF6E8` | `#5A1320` | `#B83352` |

Type pairings (script / display / body): Pinyon Script · Playfair Display · Inter
*(active)* — Allura · Fraunces · Inter — Parisienne · DM Serif Display · Manrope
— Sacramento · Cormorant Garamond · Nunito.

## Known gaps

**Photography is not done.** There are 16 placeholder blocks (`class="ph"`)
across the site — striped boxes captioned with the intended shot and dimensions,
e.g. `HERO IMAGE / fudgy brownie stack / 800 × 1000`. `assets/logo.jpg` is the
only real image. The original Claude Design project has an `uploads/` folder with
25 photos that were never wired in; they may be the intended assets.

**The contact form does nothing.** `contact.html` has
`<form id="contactForm">` with no action and no backend. It needs an endpoint
before launch.

**Copy is placeholder-ish in places** and assumes a 2026 launch.

## External dependencies

Only two, both non-blocking:

- Google Fonts, via `@import` at the top of `site.css`. If the CMS or a CSP
  blocks it, self-host the four families instead. Note the `@import` is
  render-blocking — moving it to a `<link rel="preconnect">` plus `<link>` in
  each `<head>` would be faster.
- `instagram.com` links in the nav CTA and footer. No embed, no SDK.

No analytics, no trackers, no cookies, no third-party scripts.

## Deploying to Google Cloud

It's a fully static site, so the simplest options work:

- **Cloud Storage bucket + Cloud CDN** — upload the directory, set
  `index.html` as the main page suffix. Cheapest.
- **Firebase Hosting** — `firebase init hosting` with this directory as the
  public root. Gets you HTTPS, a CDN, and previews for free.

Links between pages are relative and include the `.html` extension
(`href="menu.html"`), so the site works from any subdirectory without a rewrite
rule. If you configure clean URLs, those links need updating.

Cache headers worth setting: long-lived immutable for `assets/`, short for the
HTML, and versioned or revalidated for `site.css` / `app.js` since every page
depends on them.

---

## What was cleaned up before handover

The export from Claude Design carried editor tooling and heavy duplication. It
was **4.06 MB across 9 pages**; it is now **295 KB total**, a 93% reduction, and
renders identically — verified by comparing computed styles, CSS variables,
data attributes, nav/footer injection, and the loaded logo on all nine pages
before and after.

- **The logo was inlined as base64 19 times** — one 137 KB image, repeated as
  both a favicon and a nav avatar in every page, accounting for 88% of the total
  bytes. All 19 now reference `assets/logo.jpg`.
- **Removed the Tweaks panel** — a theming widget that only worked inside the
  Claude Design editor, driven by `postMessage` from the host frame. It could
  never activate on a public site. This also removed **React, ReactDOM, and
  Babel Standalone loaded from unpkg on every page**, which existed solely to
  render that panel and were doing in-browser JSX transpilation on each load.
  Deleted `tweaks.jsx` and `tweaks-panel.jsx` with it.
  - The panel set two things at runtime that the CSS depends on, so they were
    baked in statically first: `--cream-soft` (`#FFF7E8` → `#FBF4E4`, the value
    the panel actually applied) and the `data-hero-layout` / `data-stripes`
    attributes on `<body>`. Without this the background colour and hero spacing
    would have shifted.
- **De-duplicated the shared CSS and the nav injector.** Both were verified
  byte-identical across all nine pages, then hoisted into `site.css` and
  `app.js` — which previously existed in the export but were dead files that
  nothing loaded, with `app.js` stale at a 6-entry nav while the pages carried 9.
- **Dropped inert editor metadata** — 15 `data-screen-label` attributes and a
  `ResizeObserver` error suppressor that only existed for the panel.
