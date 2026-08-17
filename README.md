# Brownie & Brew

Static marketing site for a pop-up cafe — nine pages, no build step, no
dependencies. Open `index.html` and it runs.

```
index.html  about.html  menu.html  locations.html  gallery.html
contact.html  catering.html  faq.html  press.html

site.css           shared styles and design tokens
app.js             injects the nav + footer into every page
assets/logo.jpg    the only real image in the project
```

**[HANDOVER.md](HANDOVER.md)** is the place to start: how the pages are wired,
the design tokens and alternate themes, known gaps, and deployment notes.

Two things that surprise people:

- The nav and footer are injected by `app.js` at runtime, so they don't appear
  in the HTML source. Adding a page means one entry in the `PAGES` array.
- Three `<body>` attributes are load-bearing — `data-page`, `data-hero-layout`,
  and `data-stripes`. The CSS keys off the last two.
