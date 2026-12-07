/* Motion layer v3 — reveal diagrams, particles, cursor, counters, page wipe */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  var qsa = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  document.documentElement.classList.add('js');

  /* diagrams reveal */
  var viz = qsa('.viz');
  if (viz.length) {
    if (!('IntersectionObserver' in window) || reduce) {
      viz.forEach(function (el) { el.classList.add('in'); });
    } else {
      var vo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); vo.unobserve(e.target); }
        });
      }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
      viz.forEach(function (el) { vo.observe(el); });
    }
  }

  /* split hero heading into words */
  function splitWords(el) {
    if (!el || el.classList.contains('split')) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while ((n = walker.nextNode())) { if (n.nodeValue.trim()) nodes.push(n); }
    if (!nodes.length) return;
    var i = 0;
    nodes.forEach(function (node) {
      var parent = node.parentNode;
      var frag = document.createDocumentFragment();
      node.nodeValue.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var s = document.createElement('span');
        s.className = 'w';
        s.textContent = part;
        s.style.setProperty('--wd', (0.08 + i * 0.055).toFixed(2) + 's');
        i += 1;
        frag.appendChild(s);
      });
      parent.replaceChild(frag, node);
    });
    el.classList.add('split');
  }
  if (!reduce) { qsa('.hero h1, .art-hero h1').forEach(splitWords); }

  /* stagger rows / cards */
  if (!reduce) {
    ['.work', '.bento', '.posts'].forEach(function (sel) {
      var group = document.querySelector(sel);
      if (!group) return;
      var kids = Array.prototype.slice.call(group.querySelectorAll('.rv'));
      kids.forEach(function (el, idx) {
        if (!idx) return;
        el.style.transitionDelay = (Math.min(idx, 4) * 70) + 'ms';
        el.addEventListener('transitionend', function handler(ev) {
          if (ev.target !== el) return;
          if (ev.propertyName === 'opacity') {
            el.style.transitionDelay = '';
            el.removeEventListener('transitionend', handler);
          }
        });
      });
    });
  }

  /* count work metrics */
  var metrics = qsa('.metric b[data-count]');
  if (metrics.length && !reduce && 'IntersectionObserver' in window) {
    var mio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        mio.unobserve(e.target);
        var el = e.target;
        var target = parseInt(el.getAttribute('data-count'), 10) || 0;
        var pre = el.getAttribute('data-prefix') || '';
        var suf = el.getAttribute('data-suffix') || '';
        var t0 = 0;
        var step = function (t) {
          if (!t0) t0 = t;
          var k = Math.min(1, (t - t0) / 850);
          var eased = 1 - Math.pow(1 - k, 3);
          el.textContent = pre + Math.round(target * eased) + suf;
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.55 });
    metrics.forEach(function (el) { mio.observe(el); });
  }

  var hero = document.querySelector('.hero');

  /* gentle parallax on the dossier */
  if (hero && fine && !reduce) {
    var dossier = hero.querySelector('.dossier');
    if (dossier) {
      var pTick = false;
      var onParallax = function () {
        if (pTick) return;
        pTick = true;
        requestAnimationFrame(function () {
          dossier.style.setProperty('--py', (Math.min(window.scrollY, 900) * 0.055).toFixed(1) + 'px');
          pTick = false;
        });
      };
      window.addEventListener('scroll', onParallax, { passive: true });
      onParallax();
    }
  }

  /* ambient particle field in the hero */
  if (hero && !reduce) {
    var canvas = document.createElement('canvas');
    canvas.className = 'hero-particles';
    canvas.setAttribute('aria-hidden', 'true');
    hero.insertBefore(canvas, hero.firstChild);
    var ctx = canvas.getContext('2d');
    if (ctx) {
      var W = 1, H = 1, parts = [], active = true;
      var mouse = { x: -999, y: -999 }, dpr = 1;
      var resize = function () {
        var r = hero.getBoundingClientRect();
        W = Math.max(1, Math.round(r.width));
        H = Math.max(1, Math.round(r.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        canvas.style.width = W + 'px';
        canvas.style.height = H + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var count = W < 700 ? 16 : 34;
        parts = [];
        for (var i = 0; i < count; i++) {
          parts.push({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.22,
            vy: (Math.random() - 0.5) * 0.22,
            r: 0.7 + Math.random() * 1.5,
            a: 0.22 + Math.random() * 0.34
          });
        }
      };
      var frame = function () {
        if (active && !document.hidden) {
          ctx.clearRect(0, 0, W, H);
          var i, j, p, q, dx, dy, d;
          for (i = 0; i < parts.length; i++) {
            p = parts[i];
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > W) p.vx *= -1;
            if (p.y < 0 || p.y > H) p.vy *= -1;
            p.x = Math.max(0, Math.min(W, p.x));
            p.y = Math.max(0, Math.min(H, p.y));
          }
          for (i = 0; i < parts.length; i++) {
            p = parts[i];
            for (j = i + 1; j < parts.length; j++) {
              q = parts[j];
              dx = p.x - q.x; dy = p.y - q.y; d = Math.sqrt(dx * dx + dy * dy);
              if (d < 118) {
                ctx.beginPath();
                ctx.lineWidth = 0.6;
                ctx.strokeStyle = 'rgba(124,196,255,' + (0.15 * (1 - d / 118)).toFixed(3) + ')';
                ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
              }
            }
            if (mouse.x >= 0) {
              dx = p.x - mouse.x; dy = p.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
              if (d < 145) {
                ctx.beginPath();
                ctx.lineWidth = 0.7;
                ctx.strokeStyle = 'rgba(124,196,255,' + (0.24 * (1 - d / 145)).toFixed(3) + ')';
                ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
              }
            }
            ctx.beginPath();
            ctx.fillStyle = 'rgba(124,196,255,' + p.a.toFixed(2) + ')';
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        requestAnimationFrame(frame);
      };
      var setMouse = function (e) {
        var r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
      };
      hero.addEventListener('pointermove', setMouse, { passive: true });
      hero.addEventListener('pointerleave', function () { mouse.x = -999; mouse.y = -999; });
      window.addEventListener('resize', resize, { passive: true });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { active = es[0].isIntersecting; }, { threshold: 0 }).observe(hero);
      }
      resize();
      frame();
    }
  }

  /* cursor ring */
  if (fine && !reduce) {
    var ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring);
    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var x = tx, y = ty, shown = false;
    var ringFrame = function () {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      ring.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) translate(-50%,-50%)';
      requestAnimationFrame(ringFrame);
    };
    document.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; ring.classList.add('on'); }
      var t = e.target, hot = false;
      try { hot = !!(t && t.closest && t.closest('a,button,.job,.card,.post,.btn')); } catch (err) { hot = false; }
      ring.classList.toggle('hot', hot);
    }, { passive: true });
    document.addEventListener('pointerleave', function () { shown = false; ring.classList.remove('on'); });
    window.addEventListener('blur', function () { shown = false; ring.classList.remove('on'); });
    ringFrame();
  }

  /* mobile menu: close on link, Escape, or outside click */
  var mnav = document.querySelector('.mnav');
  if (mnav) {
    mnav.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('a')) mnav.open = false;
    });
    document.addEventListener('click', function (e) {
      if (mnav.open && !mnav.contains(e.target)) mnav.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mnav.open) mnav.open = false;
    });
  }

  /* page wipe on internal navigation */
  var wipe = document.createElement('div');
  wipe.className = 'wipe';
  wipe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(wipe);
  if (!reduce) {
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var t = e.target, a = null;
      try { a = t && t.closest ? t.closest('a[href]') : null; } catch (err) { a = null; }
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|https?:|javascript:|\/\/)/i.test(href)) return;
      if (a.target && a.target !== '_self') return;
      if (a.hasAttribute('download')) return;
      if (!/\.html(?:[?#]|$)/i.test(href)) return;
      if (document.body.classList.contains('leaving')) return;
      e.preventDefault();
      document.body.classList.add('leaving');
      setTimeout(function () { window.location.href = href; }, 230);
    }, false);
    window.addEventListener('pageshow', function () { document.body.classList.remove('leaving'); });
  }
})();
