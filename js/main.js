/* TD-02 Ishir Vantekar (from a teardown study): motion. Only colours changed in the remix.
   GSAP 3.13 (core, ScrollTrigger, SplitText) + Lenis smooth scroll, all free.
   Everything that hides content before animating is set here in JS, so the page still reads if scripts fail. */
(function () {
  'use strict';

  var body = document.body;
  var loader = document.querySelector('.loader');
  var hasGsap = typeof window.gsap !== 'undefined';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Image slots: drop images/<data-img>.jpg in and it shows; otherwise the placeholder stays ---------- */
  document.querySelectorAll('.ph[data-img]').forEach(function (el) {
    var src = 'images/' + el.getAttribute('data-img') + '.jpg';
    var img = new Image();
    img.onload = function () { el.style.backgroundImage = 'url("' + src + '")'; el.classList.add('has-img'); };
    img.src = src;
  });

  /* ---------- Loader plays once per session (Manestream quality bar) ---------- */
  var seenIntro = false;
  try { seenIntro = sessionStorage.getItem('ln-intro') === '1'; sessionStorage.setItem('ln-intro', '1'); } catch (e) {}
  if (seenIntro && loader) { loader.parentNode.removeChild(loader); loader = null; }

  function removeLoader() {
    if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
    loader = null;
  }

  /* ---------- Character roll: works without GSAP ---------- */
  document.querySelectorAll('.roll .roll-text').forEach(function (el) {
    var text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    Array.prototype.forEach.call(text, function (c, i) {
      var s = document.createElement('span');
      s.className = 'ch';
      s.setAttribute('aria-hidden', 'true');
      s.setAttribute('data-ch', c);
      s.style.setProperty('--i', i);
      s.textContent = c;
      el.appendChild(s);
    });
  });

  /* ---------- Menu: works without GSAP ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  var lenis = null;

  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    menu.setAttribute('aria-hidden', String(!open));
    if (lenis) { open ? lenis.stop() : lenis.start(); }
    if (open && hasGsap && !reduce) {
      gsap.fromTo('.menu-links a', { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .8, stagger: .06, ease: 'expo.out', delay: .25 });
      gsap.fromTo('.menu-grid .ph', { scale: 1.15, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, stagger: .07, ease: 'expo.out', delay: .2 });
    }
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); }
    });
  }

  /* Anchor links: close the menu, then scroll smoothly */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    var target = id === '#top' ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (body.classList.contains('menu-open')) setMenu(false);
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : target, { duration: 1.4 });
    else if (target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Without GSAP: drop the loader and stop here ---------- */
  if (!hasGsap) { removeLoader(); return; }

  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  /* ---------- Lenis on the GSAP ticker ---------- */
  if (typeof window.Lenis !== 'undefined' && !reduce) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- Helpers ---------- */
  function pathLen(p) { try { return p.getTotalLength(); } catch (e) { return 2000; } }
  function prepDraw(p) { var l = pathLen(p); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }); return l; }

  /* Block reveal. Headings built from .sans/.serif spans use each span as a line;
     paragraphs are split into lines with SplitText. Each line hides under a lime block that wipes in, then away. */
  function lineize(el) {
    var lines;
    var parts = el.querySelectorAll(':scope > .sans, :scope > .serif');
    if (parts.length && !el.querySelector('br')) {
      lines = Array.prototype.slice.call(parts);
    } else if (window.SplitText) {
      lines = new SplitText(el, { type: 'lines', linesClass: 'line-split' }).lines;
    } else {
      lines = [el];
    }
    return lines.map(function (line) {
      if (line === el) return { inner: el, block: null };
      var mask = document.createElement('span');
      mask.className = 'line-mask';
      var block = document.createElement('span');
      block.className = 'line-block';
      line.parentNode.insertBefore(mask, line);
      mask.appendChild(line);
      line.classList.add('line-in');
      mask.appendChild(block);
      return { inner: line, block: block };
    });
  }

  function blockReveal(el) {
    var lines = lineize(el);
    var tl = gsap.timeline({ paused: true });
    lines.forEach(function (l, i) {
      var t = i * .11;
      if (!l.block) { tl.fromTo(l.inner, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .8, ease: 'expo.out' }, t); return; }
      gsap.set(l.inner, { autoAlpha: 0 });
      gsap.set(l.block, { scaleX: 0, transformOrigin: 'left center' });
      tl.to(l.block, { scaleX: 1, duration: .42, ease: 'power3.inOut' }, t)
        .set(l.inner, { autoAlpha: 1 }, t + .42)
        .set(l.block, { transformOrigin: 'right center' }, t + .42)
        .to(l.block, { scaleX: 0, duration: .48, ease: 'power3.inOut' }, t + .42);
    });
    ScrollTrigger.create({ trigger: el, start: 'top 86%', once: true, onEnter: function () { tl.play(); } });
  }

  /* Parallax for anything with data-speed inside a section */
  function parallax(scope) {
    scope.querySelectorAll('[data-speed]').forEach(function (el) {
      var s = parseFloat(el.getAttribute('data-speed')) || 1;
      var d = (s - 1) * 420;
      gsap.fromTo(el, { y: -d }, { y: d, ease: 'none', scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* ---------- Build, once fonts are in (so line splits are right) ---------- */
  var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  var timeout = new Promise(function (r) { setTimeout(r, 2200); });

  Promise.race([fontsReady, timeout]).then(function () {
    if (reduce) { removeLoader(); return; }
    build();
    intro();
    ScrollTrigger.refresh();
  });

  function intro() {
    gsap.set('.hero-h1 > span', { yPercent: 110, autoAlpha: 0 });
    gsap.set(['.hero-h2', '.race-card', '.scroll-hint', '.header'], { autoAlpha: 0 });
    gsap.set('.hero-head', { scale: .85, autoAlpha: 0 });

    var tl = gsap.timeline({ onComplete: removeLoader });
    var skip = document.querySelector('.loader-skip');
    if (skip) skip.addEventListener('click', function () { tl.progress(1); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && loader) tl.progress(1); });
    if (loader) {
      tl.fromTo('.loader-mark', { scale: .6, rotate: -8 }, { scale: 1, rotate: 0, duration: .7, ease: 'back.out(2)' })
        .to('.loader-mark', { scale: .9, duration: .25, ease: 'power2.in' }, '+=.2')
        .to(loader, { clipPath: 'inset(0% 0% 100% 0%)', duration: .9, ease: 'expo.inOut' });
    }
    tl.to('.hero-head', { scale: 1, autoAlpha: 1, duration: 1.4, ease: 'expo.out' }, '-=.45')
      .to('.hero-h1 > span', { yPercent: 0, autoAlpha: 1, duration: 1.1, stagger: .08, ease: 'expo.out' }, '<.1')
      .to(['.hero-h2', '.header'], { autoAlpha: 1, duration: .8 }, '<.35')
      .fromTo('.race-card', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .9, ease: 'expo.out' }, '<')
      .to('.scroll-hint', { autoAlpha: 1, duration: .6 }, '<.2');
    /* Belt and braces: never let the loader outlive 3.5s */
    setTimeout(removeLoader, 3500);
  }

  function build() {
    /* Hero: titles drift up and fade as you scroll away; head follows the pointer slightly */
    gsap.to('.hero-titles', { yPercent: -60, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-figure', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    var head = document.querySelector('.hero-head');
    if (head && window.matchMedia('(pointer:fine)').matches) {
      var qx = gsap.quickTo(head, 'x', { duration: .9, ease: 'power3' });
      var qy = gsap.quickTo(head, 'rotationY', { duration: .9, ease: 'power3' });
      document.querySelector('.hero').addEventListener('mousemove', function (e) {
        var r = (e.clientX / window.innerWidth) - .5;
        qx(r * 30); qy(r * 18);
      });
    }

    /* Message: signature draws as the section scrolls past (pinned with CSS sticky) */
    var sig = document.querySelector('.sig-path');
    if (sig) {
      prepDraw(sig);
      gsap.to(sig, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.message', start: 'top top', end: 'bottom bottom', scrub: .6 } });
      gsap.fromTo('.message-head', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, scrollTrigger: { trigger: '.message', start: 'top 60%', toggleActions: 'play none none reverse' } });
    }

    /* Header: dark logo and menu button over light sections */
    var header = document.querySelector('.header');
    document.querySelectorAll('section[data-bg]').forEach(function (sec) {
      var light = /^#f/i.test(sec.getAttribute('data-bg'));
      ScrollTrigger.create({ trigger: sec, start: 'top 60px', end: 'bottom 60px',
        onToggle: function (self) { if (self.isActive) header.classList.toggle('on-light', light); } });
    });
    ScrollTrigger.create({ trigger: '.footer', start: 'top 60px', onToggle: function (self) { if (self.isActive) header.classList.remove('on-light'); } });

    /* Block reveals */
    document.querySelectorAll('.block-reveal').forEach(blockReveal);

    /* Collage: page colour runs dark → olive → grey → cream, photos move at their own speeds */
    var bg = gsap.timeline({ scrollTrigger: { trigger: '.collage', start: 'top 70%', end: 'bottom bottom', scrub: true } });
    bg.to(body, { backgroundColor: '#3a3f5c', ease: 'none', duration: 1 })
      .to(body, { backgroundColor: '#bcbfcc', color: '#0e101a', ease: 'none', duration: 1 })
      .to(body, { backgroundColor: '#f6f2ea', ease: 'none', duration: 1 });

    document.querySelectorAll('.collage [data-speed]').forEach(function (el) {
      gsap.set(el, { x: 0, xPercent: -50 });
    });
    parallax(document.querySelector('.collage'));
    document.querySelectorAll('.cimg').forEach(function (el) {
      ScrollTrigger.create({ trigger: el, start: 'top 72%', end: 'bottom 20%', toggleClass: 'in-view' });
      gsap.fromTo(el.querySelector('.ph'), { clipPath: 'inset(18% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });

    /* On / Off track: scribble draws on hover, cut-outs drift */
    document.querySelectorAll('.track-col').forEach(function (col) {
      var p = col.querySelector('.scribble path');
      if (!p) return;
      var l = prepDraw(p);
      /* Hidden while undrawn: with several strokes in one path, round caps leave lime dots at each stroke start */
      gsap.set(p, { autoAlpha: 0 });
      function on() { gsap.set(p, { autoAlpha: 1 }); gsap.to(p, { strokeDashoffset: 0, duration: .9, ease: 'power2.out', overwrite: true }); }
      function off() { gsap.to(p, { strokeDashoffset: l, duration: .6, ease: 'power2.in', overwrite: true, onComplete: function () { gsap.set(p, { autoAlpha: 0 }); } }); }
      col.addEventListener('mouseenter', on); col.addEventListener('focus', on);
      col.addEventListener('mouseleave', off); col.addEventListener('blur', off);
    });
    gsap.fromTo('.cutout-left', { y: 120, rotate: -6 }, { y: -80, rotate: 0, ease: 'none', scrollTrigger: { trigger: '.on-off', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.cutout-right', { y: 160, rotate: 6 }, { y: -60, rotate: 0, ease: 'none', scrollTrigger: { trigger: '.on-off', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.band-img', { clipPath: 'inset(0% 7% 0% 7% round 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'top 20%', scrub: true } });

    /* Helmets: cards rise in batches (CSS keeps the staggered column offset) */
    gsap.set('.helmet > *', { autoAlpha: 0, y: 50 });
    ScrollTrigger.batch('.helmet', {
      start: 'top 90%', once: true,
      onEnter: function (els) {
        var kids = [];
        els.forEach(function (el) { kids.push(el.children[0], el.children[1]); });
        gsap.to(kids, { autoAlpha: 1, y: 0, duration: 1, stagger: .05, ease: 'expo.out' });
      }
    });

    /* Store: curved top flattens as it arrives; product collage in parallax */
    gsap.fromTo('.store-curve', { scaleY: 1 }, { scaleY: .2, transformOrigin: 'center bottom', ease: 'none', scrollTrigger: { trigger: '.store', start: 'top bottom', end: 'top 30%', scrub: true } });
    parallax(document.querySelector('.store'));

    /* Partners: Collabs scribble draws on scroll */
    var collabs = document.querySelector('.collabs-path');
    if (collabs) {
      prepDraw(collabs);
      gsap.to(collabs, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.partners', start: 'top 75%', end: 'center 45%', scrub: .6 } });
    }

    /* Marquees: duplicate the row once, then loop it */
    document.querySelectorAll('.marquee-track').forEach(function (track, i) {
      Array.prototype.slice.call(track.children).forEach(function (c) {
        var d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); track.appendChild(d);
      });
      gsap.to(track, { xPercent: -50, duration: i ? 26 : 32, ease: 'none', repeat: -1 });
    });

    /* Socials: stacked deck fans out as you scroll in */
    var cards = gsap.utils.toArray('.deck .card');
    var mid = (cards.length - 1) / 2;
    var spread = Math.min(window.innerWidth * .13, 150);
    cards.forEach(function (c, i) {
      var k = i - mid;
      gsap.fromTo(c, { x: k * 6, y: 40, rotate: k * 2 }, {
        x: k * spread, y: Math.abs(k) * 16, rotate: k * 7, ease: 'none',
        scrollTrigger: { trigger: '.socials', start: 'top 75%', end: 'center 55%', scrub: true }
      });
    });

    /* Footer: card slides up over the lime frame, signature draws */
    gsap.fromTo('.footer-card', { y: 80, scale: .96 }, { y: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'top 30%', scrub: true } });
    var fsig = document.querySelector('.footer-sig path');
    if (fsig) {
      prepDraw(fsig);
      gsap.to(fsig, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: '.footer', start: 'top 40%', once: true } });
    }
    document.querySelectorAll('.mini-sig path').forEach(function (p) {
      prepDraw(p);
      gsap.to(p, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', scrollTrigger: { trigger: p, start: 'top 85%', once: true } });
    });
  }
})();
