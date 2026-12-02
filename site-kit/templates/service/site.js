/* site.js — GLT service layer. Loads after the engine (_shared/premium2.js), which already set up
   Lenis (window.__lenis), GSAP ScrollTrigger sync, [data-reveal]/[data-split] reveals, cursor and footer FX. */
(function () {
  const D = document, H = D.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const lenis = () => window.__lenis;
  if (hasGSAP) ScrollTrigger.config({ ignoreMobileResize: true });
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
  };

  /* ---------------- snow (shared by loader + hero) ---------------- */
  function snow(canvas, opts = {}) {
    if (!canvas || reduce) return { stop() {}, start() {} };
    const ctx = canvas.getContext('2d');
    const warm = opts.warm || (() => 0);
    let w = 0, h = 0, run = true, flakes = [];
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size(); addEventListener('resize', size);
    const n = opts.count || Math.round(Math.min(140, w * h / 9000));
    for (let i = 0; i < n; i++) flakes.push({ x: Math.random() * w, y: Math.random() * h, r: .5 + Math.random() * 1.9, s: .35 + Math.random() * 1.1, d: Math.random() * 6.28, o: .2 + Math.random() * .6 });
    ctx.fillStyle = 'rgb(226,234,246)';
    function tick(t) {
      if (!run) return;
      const k = warm();
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.s * (1 - k * .55); f.x += Math.sin(t / 1700 + f.d) * .32;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.globalAlpha = f.o * (1 - k * .9);
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    return { stop() { run = false; }, start() { if (!run) { run = true; requestAnimationFrame(tick); } } };
  }

  /* ---------------- boot loader: -35° outside -> 21° inside ---------------- */
  let started = false;
  function start() {
    if (started) return; started = true;
    H.classList.remove('is-booting');
    lenis() && lenis().start();
    $('.hero') && $('.hero').classList.add('is-in');
    hasGSAP && ScrollTrigger.refresh();
  }

  function boot() {
    const el = $('#boot');
    if (!el) return start();
    if (reduce || !hasGSAP) { el.remove(); return start(); }
    H.classList.add('is-booting');
    lenis() && lenis().stop();
    const quick = store.get('glt-boot') === '1';
    store.set('glt-boot', '1');
    const failsafe = setTimeout(() => { el.remove(); start(); }, 9000);

    const num = $('.t-num', el), bar = $('.boot-bar i', el), fill = $('.boot-fill', el), wave = $('.boot-wave', el);
    const strokes = $$('.boot-stroke path', el);
    const state = { warm: 0 };
    const flakes = snow($('.boot-snow', el), { warm: () => state.warm });

    strokes.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    gsap.set(fill, { y: 560 });
    gsap.to(wave, { x: -300, duration: 1.6, ease: 'none', repeat: -1 });

    const imgs = $$('img[data-crit]').map(img => img.complete ? null : new Promise(r => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); })).filter(Boolean);
    const ready = Promise.race([Promise.all([...imgs, D.fonts ? D.fonts.ready : null]), new Promise(r => setTimeout(r, 5000))]);

    const dur = quick ? 1.15 : 2.7, at = quick ? .15 : .7;
    const T = { v: -35 };
    const tl = gsap.timeline();
    tl.to(strokes, { strokeDashoffset: 0, duration: quick ? .6 : 1.4, ease: 'power2.inOut', stagger: .14 }, 0)
      .to(fill, { y: -135, duration: dur, ease: 'power2.inOut' }, at)
      .to(T, {
        v: 21, duration: dur, ease: 'power2.inOut', onUpdate() {
          const v = Math.round(T.v);
          num.textContent = (v < 0 ? '−' : '') + Math.abs(v);
          state.warm = (T.v + 35) / 56;
          el.style.setProperty('--warm', state.warm.toFixed(3));
          bar.style.transform = `scaleX(${state.warm})`;
          el.classList.toggle('is-warm', T.v >= 0);
        }
      }, at)
      .to(strokes, { opacity: 0, duration: .6 }, at + dur - .3)
      .add(() => el.classList.add('is-done'), at + dur - .2);

    tl.then(() => ready).then(() => {
      const ex = gsap.timeline({ delay: quick ? .1 : .45, onComplete() { clearTimeout(failsafe); flakes.stop(); el.remove(); } });
      ex.to($('.boot-core', el), { y: -26, opacity: 0, duration: .55, ease: 'power2.in' })
        .to(el, { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, '-=.1')
        .add(start, '-=.8');
    });
  }

  /* ---------------- nav: solid on scroll, mobile menu, anchor scrolling ---------------- */
  function nav() {
    const n = $('.nav'), bar = $('.callbar'), hero = $('.hero');
    const onScroll = () => {
      const y = scrollY;
      n && n.classList.toggle('solid', y > 30);
      bar && bar.classList.toggle('on', hero ? y > hero.offsetHeight * .6 : y > 400);
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    const contact = $('#contact');
    if (bar && contact) new IntersectionObserver(([e]) => bar.classList.toggle('away', e.isIntersecting), { rootMargin: '0px 0px -40% 0px' }).observe(contact);

    const burger = $('.burger'), menu = $('.menu');
    const setMenu = (open) => {
      H.classList.toggle('menu-open', open);
      burger && burger.setAttribute('aria-expanded', String(open));
      menu && menu.setAttribute('aria-hidden', String(!open));
      if (lenis()) open ? lenis().stop() : lenis().start();
    };
    burger && burger.addEventListener('click', () => setMenu(!H.classList.contains('menu-open')));
    addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

    D.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const t = id.length > 1 ? $(id) : null;
      if (!t) return;
      e.preventDefault(); setMenu(false);
      if (lenis()) lenis().scrollTo(t, { offset: id === '#top' ? 0 : -70, duration: 1.4 });
      else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ---------------- hero: snow + parallax ---------------- */
  function hero() {
    const h = $('.hero'); if (!h) return;
    const fl = snow($('.hero-snow', h), { count: fine ? 110 : 50 });
    new IntersectionObserver(([e]) => e.isIntersecting ? fl.start() : fl.stop()).observe(h);
    if (!hasGSAP || reduce || !fine || innerWidth < 900) return;
    gsap.to('.card-main', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.card-van', { yPercent: 22, ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-copy', { yPercent: 12, opacity: .2, ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------------- counters ---------------- */
  function counters() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0;
      if (reduce || !hasGSAP) return;
      const o = { v: to - .5 };
      gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate() { el.textContent = o.v.toFixed(dec); } });
    }), { threshold: .6 });
    $$('[data-count]').forEach(el => io.observe(el));
  }

  /* ---------------- the seven worries: strike the fear, swap the photo ---------------- */
  function worries() {
    const items = $$('.worry'); if (!items.length) return;
    const imgs = $$('.w-frame img'), cur = $('.w-cur'), bar = $('.w-bar i');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('struck'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -30% 0px', threshold: 0 });
    items.forEach(i => io.observe(i));
    let active = 0;
    const set = (i) => {
      if (i === active) return; active = i;
      imgs.forEach((im, k) => im.classList.toggle('on', k === i));
      if (cur) cur.textContent = String(i + 1).padStart(2, '0');
      if (bar) bar.style.transform = `scaleX(${(i + 1) / items.length})`;
    };
    if (hasGSAP) {
      items.forEach((it, i) => ScrollTrigger.create({ trigger: it, start: 'top 55%', end: 'bottom 55%', onToggle: s => s.isActive && set(i) }));
    }
  }

  /* ---------------- people band parallax ---------------- */
  function people() {
    const s = $('.people'); if (!s || !hasGSAP || reduce || !fine) return;
    gsap.fromTo('.people-media img', { yPercent: -12, scale: 1.08 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.contact-media img', { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.02, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* ---------------- services: cursor-following photo ---------------- */
  function services() {
    const float = $('.svc-float'); if (!float || !fine) return;
    const pics = $$('img', float);
    let x = innerWidth / 2, y = innerHeight / 2, fx = x, fy = y, on = false;
    $$('.svc').forEach(a => {
      a.addEventListener('mouseenter', () => { on = true; float.classList.add('on'); pics.forEach(p => p.classList.toggle('on', p.dataset.i === a.dataset.img)); });
      a.addEventListener('mouseleave', () => { on = false; float.classList.remove('on'); });
    });
    addEventListener('mousemove', e => { x = e.clientX + 170; y = e.clientY; }, { passive: true });
    (function loop() {
      fx += (x - fx) * .14; fy += (y - fy) * .14;
      float.style.left = fx + 'px'; float.style.top = fy + 'px';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- reviews carousel: auto-drift + drag with inertia, infinite ---------------- */
  function carousel() {
    const root = $('.rc'); if (!root) return;
    const track = $('.rc-track', root);
    const originals = [...track.children];
    originals.forEach(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); track.appendChild(k); });
    let setW = 1, x = 0, v = 0, drag = false, moved = false, sx = 0, sp = 0, lx = 0, lt = 0, vel = 0, hover = false, idle = 0, visible = true;
    const AUTO = reduce ? 0 : -0.55;            // px per 60fps frame
    const measure = () => { setW = track.children[originals.length].offsetLeft - track.children[0].offsetLeft; };
    measure(); addEventListener('resize', measure); D.fonts && D.fonts.ready.then(measure);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(root);
    const wrap = () => { while (x <= -setW) x += setW; while (x > 0) x -= setW; };
    let last = performance.now();
    (function tick(t) {
      const dt = Math.min(48, t - last) / 16.67; last = t;
      if (!drag) {
        if (Math.abs(v) > .04) { x += v * dt; v *= Math.pow(.935, dt); }
        else if (!hover && t > idle && visible) x += AUTO * dt;
      }
      wrap();
      track.style.transform = `translate3d(${fine ? x.toFixed(2) : Math.round(x)}px,0,0)`;
      requestAnimationFrame(tick);
    })(last);

    root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
    root.addEventListener('pointerleave', () => { hover = false; });
    root.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      drag = true; moved = false; sx = lx = e.clientX; sp = x; lt = e.timeStamp; v = 0; vel = 0;
      try { root.setPointerCapture(e.pointerId); } catch (err) {} root.classList.add('is-drag');
    });
    root.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 4) moved = true;
      x = sp + dx;
      const dt = Math.max(1, e.timeStamp - lt) / 16.67;
      vel = vel * .5 + ((e.clientX - lx) / dt) * .5; lx = e.clientX; lt = e.timeStamp;
    });
    const end = () => { if (!drag) return; drag = false; v = Math.max(-60, Math.min(60, vel)); idle = performance.now() + 2600; root.classList.remove('is-drag'); };
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
    root.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    root.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); x -= e.deltaX; idle = performance.now() + 2600; }
    }, { passive: false });
    $$('.rc-btn').forEach(b => b.addEventListener('click', () => {
      const step = originals[0].offsetWidth + 18;
      v = -(+b.dataset.dir) * step * (1 - .935) * 1.02; idle = performance.now() + 3200;
    }));
  }

  /* ---------------- booking form -> composed email (wire to GLT's form backend in production) ---------------- */
  function form() {
    const f = $('.book'); if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      ['name', 'phone'].forEach(n => { const i = f.elements[n]; const bad = !i.value.trim(); i.classList.toggle('invalid', bad); if (bad) ok = false; });
      if (!ok) { f.elements[!f.elements.name.value.trim() ? 'name' : 'phone'].focus(); return; }
      const v = n => (f.elements[n].value || '').trim();
      const body = `Name: ${v('name')}\nPhone: ${v('phone')}\nEmail: ${v('email')}\nService: ${v('service')}\nCity/Town: ${v('town')}\n\n${v('msg')}`;
      location.href = `mailto:${window.GLT.email}?subject=${encodeURIComponent('Service request: ' + v('service'))}&body=${encodeURIComponent(body)}`;
      f.classList.add('is-sent');
    });
  }

  /* ---------------- map: lazy-load the embed, switch between locations ---------------- */
  function map() {
    const sec = $('.visit'); if (!sec) return;
    const frames = $$('.map-frame iframe'), tabs = $$('.vloc'), dir = $('.vdir'), city = $('.map-city');
    const load = (f) => { if (f && !f.getAttribute('src')) f.setAttribute('src', f.dataset.src); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { load(frames[0]); io.disconnect(); } }, { rootMargin: '600px 0px' });
    io.observe(sec);
    tabs.forEach((t, i) => t.addEventListener('click', () => {
      load(frames[i]);
      tabs.forEach((x, k) => { x.classList.toggle('on', k === i); x.setAttribute('aria-selected', String(k === i)); });
      frames.forEach((f, k) => f.classList.toggle('on', k === i));
      if (dir) dir.href = frames[i].dataset.dir;
      if (city) city.textContent = t.querySelector('b').textContent;
    }));
  }

  nav(); hero(); counters(); worries(); people(); services(); carousel(); form(); map();
  boot();
})();
