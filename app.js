// v2 — Inject shared nav + footer into every page.
// Each page sets <body data-page="home|menu|about|locations|contact|gallery">

(function () {
  const PAGES = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'menu', label: 'Menu', href: 'menu.html' },
    { id: 'about', label: 'Our Story', href: 'about.html' },
    { id: 'locations', label: 'Find Us', href: 'locations.html' },
    { id: 'gallery', label: 'Gallery', href: 'gallery.html' },
    { id: 'catering', label: 'Catering', href: 'catering.html' },
    { id: 'faq', label: 'FAQ', href: 'faq.html' },
    { id: 'press', label: 'Press', href: 'press.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' },
  ];

  const current = document.body.dataset.page || 'home';

  // -------- NAV --------
  const navMount = document.querySelector('[data-mount="nav"]');
  if (navMount) {
    const linksHtml = PAGES
      .map(p => `<li><a href="${p.href}" class="${p.id === current ? 'active' : ''}">${p.label}</a></li>`)
      .join('');
    const mobileHtml = PAGES
      .map(p => `<a href="${p.href}" class="${p.id === current ? 'active' : ''}">${p.label}</a>`)
      .join('');

    navMount.innerHTML = `
      <nav class="nav">
        <div class="nav-inner">
          <a class="nav-logo" href="index.html" aria-label="Brownie & Brew home">
            <img src="assets/logo.jpg" alt="Brownie & Brew Co. logo" />
            <span>
              <span class="nl-name">Brownie&amp;Brew</span>
              <span class="nl-tag">Sweet Treats &amp; Coffee</span>
            </span>
          </a>
          <ul class="nav-links">${linksHtml}</ul>
          <a class="nav-cta" href="https://instagram.com/brownieandbrewco" target="_blank" rel="noopener">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            @brownieandbrewco
          </a>
          <button class="nav-burger" aria-label="Open menu" id="navBurger">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
        <div class="nav-mobile" id="navMobile">${mobileHtml}</div>
      </nav>
    `;

    const burger = document.getElementById('navBurger');
    const mobile = document.getElementById('navMobile');
    if (burger && mobile) {
      burger.addEventListener('click', () => mobile.classList.toggle('open'));
    }
  }

  // -------- MARQUEE STRIP (optional) --------
  document.querySelectorAll('[data-mount="marquee"]').forEach(el => {
    const phrases = [
      'fresh batch daily',
      'pop-up cafe',
      'sweet treats &amp; coffee',
      'follow us on instagram',
      'baked with love',
      'pink &amp; cocoa forever',
    ];
    const seg = phrases.map(p => `<span>${p} <span class="heart"></span></span>`).join('');
    el.innerHTML = `<div class="marquee"><div class="marquee-track">${seg}${seg}${seg}${seg}</div></div>`;
  });

  // -------- FOOTER --------
  const footMount = document.querySelector('[data-mount="footer"]');
  if (footMount) {
    footMount.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div>
            <div class="f-script">Brownie&amp;Brew</div>
            <p>A pop-up cafe serving small-batch brownies and cosy coffee at events around town. Catch us when you can — and follow along for the next drop.</p>
          </div>
          <div>
            <h4>Wander over</h4>
            <ul>
              ${PAGES.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <h4>Stay in the loop</h4>
            <ul>
              <li><a href="https://instagram.com/brownieandbrewco" target="_blank" rel="noopener">Instagram &nbsp;@brownieandbrewco</a></li>
              <li>Email coming soon <span class="hand" style="font-family: var(--font-hand); font-size:18px; color: var(--pink-soft)">— promise!</span></li>
              <li>Pop-up alerts via DM</li>
            </ul>
          </div>
        </div>
        <div class="copy">
          © ${new Date().getFullYear()} Brownie &amp; Brew Co.
          <span class="hearts"><span class="heart"></span></span>
          baked with love &amp; a little caffeine
        </div>
      </footer>
    `;
  }
})();
