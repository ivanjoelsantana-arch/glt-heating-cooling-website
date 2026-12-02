// templates/service.mjs — long-form, conversion-first page for a local service business.
// Rides on the shared engine (_shared/premium2.css/js: Lenis, reveals, grain, cursor, footer FX)
// and adds its own layer (_site/site.css/js: boot loader, objection scroller, review carousel).

const stars = (n = 5) => `<span class="stars" role="img" aria-label="${n} out of 5 stars on Google">${'<i class="on">★</i>'.repeat(n)}${'<i>★</i>'.repeat(5 - n)}</span>`;
const initials = (n) => n.replace(/[^A-Za-z& ]/g, '').split(/\s+/).filter(w => w && w !== '&').map(w => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase();
const G = `<svg class="gmark" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
const I = {
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  left: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H6M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.6" fill="currentColor"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v5l3.2 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  fb: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2V2.2h-2.8C11.1 2.2 10 4.4 10 6.5v2H7.8V12H10v9.8h4V12h2.8l.4-3.5z" fill="currentColor"/></svg>`,
  ig: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>`,
  li: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.9 8.8H3.5V20h3.4zM5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM20.5 13.6c0-3-1.6-5-4.4-5a3.8 3.8 0 0 0-3.4 1.8V8.8H9.4V20h3.4v-5.8c0-1.6.6-2.8 2.1-2.8s2.1 1.2 2.1 2.9V20h3.5z" fill="currentColor"/></svg>`,
};

export const page = (c) => {
  const P = c.palette;
  const V = Date.now().toString(36); // cache-bust the site layer on every stamp
  const logoSVG = (cls, label = 'GLT') => `<svg class="${cls}" viewBox="${c.logo.vb}" role="img" aria-label="${label}"><path d="${c.logo.paths.join(' ')}"/></svg>`;
  const review = (r, cls = '') => `
      <figure class="rv ${cls}">
        <div class="rv-top">${stars(r.s || 5)}${G}</div>
        <blockquote>“${r.q}”</blockquote>
        <figcaption><span class="av" aria-hidden="true">${initials(r.n)}</span><span class="who"><b>${r.n}</b><small>Google review · ${r.where}</small></span></figcaption>
      </figure>`;

  return `<!DOCTYPE html>
<html lang="en-CA" class="no-js">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>${c.title}</title>
<meta name="description" content="${c.description}">
<meta property="og:title" content="${c.title}">
<meta property="og:description" content="${c.description}">
<meta property="og:image" content="assets/storefront.webp">
<meta name="theme-color" content="${P.night}">
<link rel="icon" href="assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/hero-tech.webp">
<link rel="stylesheet" href="_shared/premium2.css?v=${V}">
<link rel="stylesheet" href="_site/site.css?v=${V}">
<style>
  :root{
    --night:${P.night};--night2:${P.night2};--night3:${P.night3};
    --snow:${P.snow};--snow-dim:${P.snowDim};--paper:${P.paper};--paper2:${P.paper2};
    --coal:${P.coal};--coal-dim:${P.coalDim};--blue:${P.blue};--blue-lit:${P.blueLit};
    --ember:${P.ember};--ember-hot:${P.emberHot};
    /* engine hooks */
    --bg:var(--night);--ink:var(--snow);--accent:var(--ember);--disp:'Archivo',sans-serif;
  }
</style>
<script>document.documentElement.classList.replace('no-js','js');</script>
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'HVACBusiness', name: 'GLT Heating & Cooling', legalName: 'GLT Service Professionals',
    url: 'https://gltservice.ca/', telephone: c.tel, email: c.email, image: 'assets/storefront.webp', areaServed: 'Manitoba',
    department: c.locations.map(l => ({ '@type': 'HVACBusiness', name: `GLT Heating & Cooling ${l.city}`, telephone: c.tel, address: { '@type': 'PostalAddress', streetAddress: l.addr, addressLocality: l.city, addressRegion: 'MB', addressCountry: 'CA' } })),
    openingHours: 'Mo-Fr 08:00-16:30', sameAs: Object.values(c.social),
  })}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>

<!-- ============ BOOT: -35° outside -> 21° inside ============ -->
<div id="boot" aria-hidden="true">
  <canvas class="boot-snow"></canvas>
  <div class="boot-frost"></div>
  <div class="boot-glow"></div>
  <div class="boot-core">
    <svg class="boot-logo" viewBox="${c.logo.vb}">
      <defs>
        <clipPath id="bootClip">${c.logo.paths.map(d => `<path d="${d}"/>`).join('')}</clipPath>
        <linearGradient id="bootBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${P.ember}" stop-opacity="0"/>
          <stop offset=".35" stop-color="${P.ember}"/>
          <stop offset="1" stop-color="${P.emberHot}"/>
        </linearGradient>
        <linearGradient id="bootBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${P.blueLit}"/>
          <stop offset="1" stop-color="${P.blue}"/>
        </linearGradient>
      </defs>
      <path class="boot-ghost" d="${c.logo.paths.join(' ')}"/>
      <g clip-path="url(#bootClip)">
        <g class="boot-fill">
          <rect x="-50" y="70" width="1300" height="900" fill="url(#bootBody)"/>
          <path class="boot-wave" d="M-600 40 ${Array.from({ length: 12 }, (_, i) => `Q ${-525 + i * 300} 0 ${-450 + i * 300} 40 T ${-300 + i * 300} 40`).join(' ')} V 120 H -600 Z" fill="url(#bootBand)"/>
        </g>
      </g>
      <g class="boot-stroke">${c.logo.paths.map(d => `<path d="${d}"/>`).join('')}</g>
    </svg>
    <div class="boot-temp"><span class="t-num">−35</span><span class="t-deg">°C</span></div>
    <div class="boot-label"><span class="l-out">Outside · Manitoba in January</span><span class="l-in">Inside · with GLT</span></div>
    <div class="boot-bar"><i></i></div>
  </div>
</div>

<!-- ============ NAV ============ -->
<nav class="nav" aria-label="Main">
  <div class="nav-util">
    <span><i class="live-dot"></i>${c.emergency}</span>
    <span class="nav-util-r">${c.locations.map(l => l.city).join(' · ')} · ${c.hours}</span>
  </div>
  <div class="nav-main">
    <a class="brand" href="#top" aria-label="GLT Heating & Cooling, home">${logoSVG('brand-logo')}<span class="brand-sub">Heating<br>&amp; Cooling</span></a>
    <div class="nav-links">
      <a href="#worries">Why GLT</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#plus">Advantage Plus</a><a href="#visit">Locations</a><a href="#contact">Contact</a>
    </div>
    <div class="nav-cta">
      <a class="nav-phone" href="tel:${c.tel}">${I.phone}<span>${c.phone}</span></a>
      <a class="btn btn-ember btn-sm" href="#contact" data-magnetic>Book service</a>
      <button class="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button>
    </div>
  </div>
</nav>
<div class="menu" aria-hidden="true">
  <div class="menu-in">
    <a href="#worries">Why GLT</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#plus">Advantage Plus</a><a href="#contact">Contact</a>
    <a class="menu-phone" href="tel:${c.tel}">${c.phone}<small>24/7 emergency line</small></a>
  </div>
</div>

<main id="main">
<!-- ============ HERO ============ -->
<header class="hero" id="top">
  <canvas class="hero-snow" aria-hidden="true"></canvas>
  <div class="hero-mesh" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow"><i class="live-dot"></i>${c.hero.eye.split(' · ').map((t, i) => i ? `<span class="eb-x"> · ${t}</span>` : t).join('')}</p>
      <h1 class="h-hero">${c.hero.lines.map((l, i) => `<span class="ln"><span style="--d:${i}">${l}</span></span>`).join('')}</h1>
      <p class="lede hero-in" style="--d:3">${c.hero.lede}</p>
      <div class="cta-row hero-in" style="--d:4">
        <a class="btn btn-ember" href="tel:${c.tel}" data-magnetic>${I.phone}Call ${c.phone}<small>24/7</small></a>
        <a class="btn btn-line" href="#contact">Book a visit${I.arrow}</a>
      </div>
      <ul class="hero-proof hero-in" style="--d:5">
        ${c.locations.map(l => `<li><b data-count="${l.rating}" data-dec="1">${l.rating}</b>${stars(5)}<small>${l.city} · ${l.count} on Google</small></li>`).join('')}
        <li class="bbb"><img src="assets/bbb-logo.png" alt="BBB Accredited Business, A+ rating" width="360" height="158"><small>A+ rated · Accredited since 2005</small></li>
      </ul>
    </div>
    <div class="hero-visual" aria-hidden="false">
      <figure class="card card-main"><img src="assets/hero-tech.webp" alt="GLT technician beside a furnace he is servicing" width="970" height="728" data-crit fetchpriority="high"></figure>
      <figure class="card card-van"><img src="assets/hero-van.webp" alt="GLT Heating & Cooling 24 hour service van" width="1400" height="934" data-crit></figure>
      <div class="thermo">
        <div><small>Outside</small><b>−35°</b></div>
        <span class="thermo-line"></span>
        <div class="warm"><small>Inside</small><b>21°</b></div>
      </div>
      <figure class="chip-review">
        <div class="rv-top">${stars(5)}${G}</div>
        <blockquote>“${c.hero.chip.q}”</blockquote>
        <figcaption>${c.hero.chip.n} · ${c.hero.chip.where}</figcaption>
      </figure>
    </div>
  </div>
  <a class="hero-scroll" href="#truth"><span>The seven worries</span><i></i></a>
</header>

<!-- ============ PROOF MARQUEE ============ -->
<section class="marquee" aria-label="Credentials">
  <div class="mq-track">${[0, 1].map(k => `<div class="mq-set"${k ? ' aria-hidden="true"' : ''}>${c.marquee.map(m => `<span>${m}</span><i>✦</i>`).join('')}</div>`).join('')}</div>
</section>

<!-- ============ THE TRUTH ============ -->
<section class="truth paper" id="truth">
  <div class="wrap truth-grid">
    <div>
      <p class="lab">${c.truth.lab}</p>
      <h2 class="h-xl" data-split>${c.truth.h}</h2>
    </div>
    <div class="truth-body">
      <p class="truth-lead" data-reveal>${c.truth.lead}</p>
      <ul class="burns">${c.truth.burns.map((b, i) => `<li data-reveal style="transition-delay:${i * 70}ms"><span class="x" aria-hidden="true"></span>${b}</li>`).join('')}</ul>
      <p class="truth-turn" data-reveal>${c.truth.turn}</p>
    </div>
  </div>
</section>

<!-- ============ THE SEVEN WORRIES ============ -->
<section class="worries paper" id="worries">
  <div class="wrap">
    <div class="w-head">
      <p class="lab">${c.worriesHead.lab}</p>
      <h2 class="h-xl" data-split>${c.worriesHead.h}</h2>
    </div>
    <div class="w-grid">
      <aside class="w-media" aria-hidden="true">
        <div class="w-frame">
          ${c.worries.map((w, i) => `<img src="assets/${w.img}" alt="" loading="lazy" style="object-position:${w.pos}" class="${i ? '' : 'on'}" data-i="${i}">`).join('')}
          <div class="w-count"><b class="w-cur">01</b><span>/ ${String(c.worries.length).padStart(2, '0')}</span></div>
          <div class="w-bar"><i></i></div>
        </div>
      </aside>
      <div class="w-list">
        ${c.worries.map((w, i) => `
        <article class="worry" data-i="${i}">
          <p class="w-num"><span>Worry</span> ${String(i + 1).padStart(2, '0')}</p>
          <blockquote class="w-quote"><span class="strike">“${w.q}”</span></blockquote>
          <img class="w-inline" src="assets/${w.img}" alt="${w.alt}" loading="lazy" style="object-position:${w.pos}">
          <h3 class="w-answer">${w.a}</h3>
          <p class="w-copy">${w.p}</p>
          <div class="w-reviews">${w.reviews.map(r => review(r)).join('')}</div>
        </article>`).join('')}
      </div>
    </div>
    <div class="verdict">
      <h2 class="h-xl" data-split>${c.verdict.h}</h2>
      <p data-reveal>${c.verdict.p}</p>
      <div class="cta-row center" data-reveal>
        <a class="btn btn-ember" href="tel:${c.tel}" data-magnetic>${I.phone}Call ${c.phone}</a>
        <a class="btn btn-line dark" href="#contact">Book a visit${I.arrow}</a>
      </div>
    </div>
  </div>
</section>

<!-- ============ THE PEOPLE ============ -->
<section class="people" aria-label="The GLT team">
  <div class="people-media"><img src="assets/team.webp" alt="The GLT Heating & Cooling team, together" loading="lazy" width="2400" height="1550"></div>
  <div class="wrap people-in">
    <p class="lab">${c.people.lab}</p>
    <h2 class="h-xl" data-split>${c.people.h}</h2>
    <p class="people-p" data-reveal>${c.people.p}</p>
  </div>
  <div class="names" aria-label="GLT team members named in Google reviews">
    <div class="names-track">${[0, 1].map(k => `<div class="names-set"${k ? ' aria-hidden="true"' : ''}>${c.people.names.map(n => `<span>${n}</span><i></i>`).join('')}</div>`).join('')}</div>
  </div>
</section>

<!-- ============ SERVICES ============ -->
<section class="services" id="services">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="lab">${c.servicesHead.lab}</p><h2 class="h-xl" data-split>${c.servicesHead.h}</h2></div>
      <p class="sec-p" data-reveal>${c.servicesHead.p}</p>
    </div>
    <ol class="svc-list">
      ${c.services.map((s, i) => `<li data-reveal><a class="svc" href="${s.href}" data-img="${i}">
        <span class="svc-n">${String(i + 1).padStart(2, '0')}</span>
        <span class="svc-t">${s.t}</span>
        <span class="svc-d">${s.d}</span>
        <span class="svc-go">${I.arrow}</span>
        <img class="svc-thumb" src="assets/${s.img}" alt="" loading="lazy">
      </a></li>`).join('')}
    </ol>
    <div class="dealers" data-reveal>
      <span>Premier dealer for</span>
      <img src="assets/lennox-white.png" alt="Lennox" width="230" height="68" loading="lazy">
      <img src="assets/bryant-white.png" alt="Bryant" width="240" height="127" loading="lazy">
      <img src="assets/keeprite-white.png" alt="KeepRite" width="200" height="81" loading="lazy">
    </div>
  </div>
  <div class="svc-float" aria-hidden="true">${c.services.map((s, i) => `<img src="assets/${s.img}" alt="" data-i="${i}" loading="lazy">`).join('')}</div>
</section>

<!-- ============ REVIEWS CAROUSEL ============ -->
<section class="reviews paper2" id="reviews">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="lab">${c.reviewsHead.lab}</p><h2 class="h-xl" data-split>${c.reviewsHead.h}</h2></div>
      <div class="scores" data-reveal>
        ${c.locations.map(l => `<a class="score" href="${l.map}" target="_blank" rel="noopener"><b data-count="${l.rating}" data-dec="1">${l.rating}</b><span>${stars(5)}<small>${l.count} reviews · ${l.city}</small></span></a>`).join('')}
      </div>
    </div>
  </div>
  <div class="rc" data-hot aria-roledescription="carousel" aria-label="Google reviews of GLT">
    <div class="rc-track">${c.reviews.map(r => review(r, 'rc-card')).join('')}</div>
  </div>
  <div class="wrap rc-foot">
    <div class="rc-ctrl">
      <button class="rc-btn" data-dir="-1" aria-label="Previous reviews">${I.left}</button>
      <button class="rc-btn" data-dir="1" aria-label="Next reviews">${I.arrow}</button>
      <span class="rc-hint">Drag, swipe or sit back. ${c.reviews.length} real reviews, unedited.</span>
    </div>
    <a class="link-u" href="${c.reviewsLink}" target="_blank" rel="noopener">Read all 530+ on Google${I.arrow}</a>
  </div>
</section>

<!-- ============ ADVANTAGE PLUS ============ -->
<section class="plus" id="plus">
  <div class="wrap plus-grid">
    <div class="plus-media" data-reveal>
      <img src="assets/cozy.webp" alt="A couple relaxing at home, warm and comfortable" loading="lazy" width="910" height="1016">
      <div class="plus-badge"><b>$0</b><span>after-hours<br>charges for members</span></div>
    </div>
    <div class="plus-body">
      <p class="lab">${c.plus.lab}</p>
      <h2 class="h-xl" data-split>${c.plus.h}</h2>
      <p class="plus-p" data-reveal>${c.plus.p}</p>
      <ul class="perks">${c.plus.perks.map(([t, d], i) => `<li data-reveal style="transition-delay:${i * 60}ms"><span class="ck">${I.check}</span><span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ul>
      <figure class="plus-quote" data-reveal><blockquote>“${c.plus.review.q}”</blockquote><figcaption>${stars(5)} ${c.plus.review.n} · Google review · ${c.plus.review.where}</figcaption></figure>
      <div class="cta-row" data-reveal>
        <a class="btn btn-ember" href="${c.plus.href}" target="_blank" rel="noopener" data-magnetic>See Advantage Plus plans${I.arrow}</a>
        <a class="btn btn-line" href="tel:${c.tel}">Ask on the phone</a>
      </div>
    </div>
  </div>
</section>

<!-- ============ CLOSE / CONTACT ============ -->
<section class="contact" id="contact">
  <div class="contact-media" aria-hidden="true"><img src="assets/storefront.webp" alt="" loading="lazy"></div>
  <div class="wrap contact-grid">
    <div class="contact-copy">
      <p class="lab">${c.close.lab}</p>
      <h2 class="h-xl" data-split>${c.close.h}</h2>
      <p class="contact-p" data-reveal>${c.close.p}</p>
      <a class="big-phone" href="tel:${c.tel}" data-reveal><small>24/7 emergency line</small>${c.phone}</a>
      <div class="locs" data-reveal>
        ${c.locations.map(l => `<a class="loc" href="${l.map}" target="_blank" rel="noopener">${I.pin}<span><b>${l.city}</b>${l.addr}</span></a>`).join('')}
        <div class="loc">${I.clock}<span><b>Office hours</b>${c.hours}<br>${c.emergency}</span></div>
      </div>
      <p class="ps" data-reveal>${c.close.ps}</p>
    </div>
    <form class="book" data-reveal novalidate>
      <h3>Request a visit</h3>
      <p class="book-sub">Tell us what’s going on. We’ll call you back to confirm a time.</p>
      <div class="f2">
        <label><span>Name</span><input name="name" autocomplete="name" required></label>
        <label><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required></label>
      </div>
      <label><span>Email</span><input name="email" type="email" autocomplete="email"></label>
      <div class="f2">
        <label><span>I need help with</span><select name="service">${['Furnace', 'Air conditioner', 'Heat pump', 'Water heater', 'Plumbing', 'Electrical', 'Indoor air quality', 'Advantage Plus'].map(o => `<option>${o}</option>`).join('')}</select></label>
        <label><span>City or town</span><input name="town" autocomplete="address-level2"></label>
      </div>
      <label><span>What’s happening?</span><textarea name="msg" rows="3"></textarea></label>
      <button class="btn btn-ember wide" type="submit">Request my visit${I.arrow}</button>
      <p class="book-note">No heat right now? Don’t wait on email. Call <a href="tel:${c.tel}">${c.phone}</a>.</p>
      <div class="book-done" role="status"><b>Almost done.</b> Your email app has the request ready to send to ${c.email}. Or skip it and call ${c.phone}.</div>
    </form>
  </div>
</section>

<!-- ============ MAP ============ -->
<section class="visit" id="visit">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="lab">${c.visit.lab}</p><h2 class="h-xl" data-split>${c.visit.h}</h2></div>
      <p class="sec-p" data-reveal>${c.visit.p}</p>
    </div>
    <div class="visit-grid" data-reveal>
      <div class="visit-list" role="tablist" aria-label="GLT locations">
        ${c.locations.map((l, i) => `<button class="vloc${i ? '' : ' on'}" role="tab" aria-selected="${i ? 'false' : 'true'}" data-i="${i}">
          <span class="vloc-top"><span class="vloc-n">${String(i + 1).padStart(2, '0')}</span><b>${l.city}</b><span class="vloc-r">${l.rating} ★</span></span>
          <span class="vloc-a">${I.pin}${l.addr}, ${l.city}, MB</span>
          <span class="vloc-h">${I.clock}${c.hours} · ${c.emergency}</span>
        </button>`).join('')}
        <a class="btn btn-ember wide vdir" href="${c.locations[0].map}" target="_blank" rel="noopener">Get directions${I.arrow}</a>
      </div>
      <div class="map-frame">
        ${c.locations.map((l, i) => `<iframe class="${i ? '' : 'on'}" title="Map of GLT Heating & Cooling, ${l.city}" data-src="https://maps.google.com/maps?q=${encodeURIComponent(l.embed)}&z=15&output=embed" data-dir="${l.map}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`).join('')}
        <div class="map-tint" aria-hidden="true"></div>
        <div class="map-tag" aria-hidden="true">${logoSVG('map-logo')}<span class="map-city">${c.locations[0].city}</span></div>
      </div>
    </div>
  </div>
</section>
</main>

<!-- ============ FOOTER ============ -->
<footer class="foot">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        ${logoSVG('foot-logo')}
        <p>Heating, cooling, plumbing, electrical and indoor air quality for Winnipeg, Steinbach and southern Manitoba.</p>
        <div class="social">
          <a href="${c.social.facebook}" target="_blank" rel="noopener" aria-label="GLT on Facebook">${I.fb}</a>
          <a href="${c.social.instagram}" target="_blank" rel="noopener" aria-label="GLT on Instagram">${I.ig}</a>
          <a href="${c.social.linkedin}" target="_blank" rel="noopener" aria-label="GLT on LinkedIn">${I.li}</a>
        </div>
      </div>
      <div class="foot-col"><b>Services</b>${c.services.map(s => `<a href="${s.href}">${s.t}</a>`).join('')}</div>
      <div class="foot-col"><b>Company</b><a href="#worries">Why GLT</a><a href="#reviews">Reviews</a><a href="${c.plus.href}">Advantage Plus</a><a href="https://gltservice.ca/careers/">Careers</a><a href="https://gltservice.ca/resources/">Resources</a></div>
      <div class="foot-col"><b>Contact</b><a href="tel:${c.tel}">${c.phone}</a><a href="mailto:${c.email}">${c.email}</a>${c.locations.map(l => `<span>${l.addr}, ${l.city}</span>`).join('')}</div>
    </div>
    <div class="foot-big" aria-hidden="true">${logoSVG('foot-mark')}</div>
    <div class="foot-bot">
      <span>© ${new Date().getFullYear()} GLT Service Professionals. GLT is part of the PennLite group.</span>
      <span>${c.emergency}</span>
    </div>
  </div>
</footer>

<!-- mobile call bar -->
<div class="callbar">
  <a class="btn btn-ember" href="tel:${c.tel}">${I.phone}Call 24/7</a>
  <a class="btn btn-line" href="#contact">Book a visit</a>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script src="_shared/premium2.js?v=${V}"></script>
<script>window.GLT={email:${JSON.stringify(c.email)},phone:${JSON.stringify(c.phone)}};</script>
<script src="_site/site.js?v=${V}"></script>
</body>
</html>`;
};
