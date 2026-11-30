(() => {
  const stage = document.getElementById('stage');
  const host = document.getElementById('slides');
  const curtain = document.getElementById('curtain');
  const NS = 'http://www.w3.org/2000/svg';

  const fit = () => {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `scale(${s}) translate(-50%,-50%)`;
  };
  addEventListener('resize', fit); fit();

  // marca opcional: BRAND = {logo: 'assets/logo.png'}; cada slide puede llevar `who` (nombre del orador)
  const slides = SLIDES.map((s, i) => {
    const el = document.createElement('section');
    el.className = 'slide';
    const head = s.title
      ? `<div class="head"><div class="kicker a" data-at="0">${s.ch ? `<b>${s.ch}</b>` : ''}${s.kicker}</div><h1 class="a" data-at="0" style="--d:.08s">${s.title}</h1></div>`
      : '';
    const brand = typeof BRAND !== 'undefined' && (BRAND.logo || s.who)
      ? `<div class="brand${i === 0 ? ' cover' : ''}">${s.who ? `<span class="who">${s.who}</span>` : ''}${BRAND.logo ? `<img src="${BRAND.logo}" alt="">` : ''}</div>`
      : '';
    el.innerHTML = head + s.html + brand;
    host.appendChild(el);
    let max = 0;
    el.querySelectorAll('[data-at],[data-cls],[data-move],[data-hide]').forEach((n) => {
      const d = n.dataset;
      const nums = [d.at, d.hide];
      (d.cls || '').split(' ').filter(Boolean).forEach((c) => nums.push(...c.split(':')[0].split('-')));
      (d.move || '').split(' ').filter(Boolean).forEach((c) => nums.push(c.split(':')[0]));
      nums.forEach((v) => { if (v !== undefined && v !== '') max = Math.max(max, +v); });
    });
    return { el, steps: max, ch: s.ch || 0 };
  });

  // 7 segmentos de progreso, uno por capítulo
  const segs = document.getElementById('segs');
  CHAPTERS.forEach((name, i) => segs.insertAdjacentHTML('beforeend', `<div class="seg"><i></i>${i + 1} ${name}</div>`));

  let cur = -1, step = 0;

  function apply(slide, n, instant) {
    slide.el.querySelectorAll('[data-at]').forEach((e) => {
      const on = n >= +e.dataset.at && (e.dataset.hide === undefined || n < +e.dataset.hide);
      // el retardo de entrada solo vale para el paso en que aparece
      if (!instant && +e.dataset.at !== n) e.style.transitionDelay = '0s';
      else e.style.transitionDelay = '';
      const was = e.classList.contains('on');
      e.classList.toggle('on', on);
      if (on && !was) e.querySelectorAll('[data-count]').forEach(count);
      if (on && !was && e.dataset.count !== undefined) count(e);
    });
    // videos: arrancan desde el principio cuando aparece su caja; data-rate = velocidad
    slide.el.querySelectorAll('video').forEach((v) => {
      const box = v.closest('[data-at]');
      const on = n >= 0 && (!box || box.classList.contains('on'));
      if (on && !v.dataset.playing) {
        if (v.currentTime > 0) v.load();
        v.defaultPlaybackRate = v.playbackRate = +(v.dataset.rate || 1);
        v.play().catch(() => {});
        v.dataset.playing = '1';
      } else if (!on) stopVideo(v);
    });
    slide.el.querySelectorAll('[data-cls]').forEach((e) => {
      const want = new Map();
      e.dataset.cls.split(' ').filter(Boolean).forEach((rule) => {
        const [range, name] = rule.split(':');
        const [from, to] = range.split('-');
        const active = n >= +from && (to === undefined || n <= +to);
        want.set(name, want.get(name) || active);
      });
      want.forEach((v, name) => e.classList.toggle(name, v));
    });
    slide.el.querySelectorAll('[data-move]').forEach((e) => {
      let t = '';
      e.dataset.move.split(' ').filter(Boolean).forEach((rule) => {
        const [from, xy] = rule.split(':');
        if (n >= +from) { const [x, y] = xy.split(','); t = `translate(${x}px,${y}px)`; }
      });
      e.style.transform = t;
    });
  }

  function count(e) {
    const to = +e.dataset.count, dec = +(e.dataset.dec || 0), t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0 - 250) / 1100));
      e.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(dec).replace('.', ',');
      if (k < 1) requestAnimationFrame(tick);
    };
    e.textContent = (0).toFixed(dec).replace('.', ',');
    requestAnimationFrame(tick);
  }

  function stopVideo(v) {
    v.pause();
    delete v.dataset.playing;
  }

  function reset(slide) {
    slide.el.querySelectorAll('[data-at]').forEach((e) => e.classList.remove('on'));
    apply(slide, -1, true);
  }

  function show(i, n = 0) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    const slide = slides[i];
    n = Math.max(0, Math.min(slide.steps, n));
    if (i !== cur) {
      const prev = slides[cur];
      if (prev) {
        prev.el.classList.remove('active');
        prev.el.querySelectorAll('video').forEach(stopVideo);
      }
      const forward = i > cur;
      const newChapter = prev && forward && slide.ch && slide.ch !== prev.ch;
      cur = i; step = n;
      reset(slide);
      slide.el.classList.add('active');
      curtain.classList.remove('play');
      let wait = 30;
      if (newChapter) {
        curtain.querySelector('.c-num').textContent = slide.ch;
        curtain.querySelector('.c-name').textContent = CHAPTERS[slide.ch - 1];
        void curtain.offsetWidth;
        curtain.classList.add('play');
        wait = 1100;
      }
      clearTimeout(show.t);
      show.t = setTimeout(() => apply(slide, step, true), wait);
    } else {
      step = n;
      apply(slide, step, false);
    }
    history.replaceState(null, '', `#${cur + 1}.${step}`);
    document.getElementById('page').textContent = `${cur + 1}/${slides.length}`;
    [...segs.children].forEach((seg, k) => {
      const ch = k + 1;
      const mine = slides.map((s, idx) => [s.ch, idx]).filter(([c]) => c === ch).map(([, idx]) => idx);
      const done = mine.filter((idx) => idx <= cur).length;
      seg.style.setProperty('--p', `${(100 * done) / mine.length}%`);
      seg.classList.toggle('cur', slides[cur].ch === ch);
    });
  }

  const next = () => (step < slides[cur].steps ? show(cur, step + 1) : cur < slides.length - 1 && show(cur + 1, 0));
  const prev = () => (step > 0 ? show(cur, step - 1) : cur > 0 && show(cur - 1, slides[cur - 1].steps));

  let typed = '', started = null;
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') show(0);
    else if (e.key === 'End') show(slides.length - 1);
    else if (/^\d$/.test(e.key)) typed += e.key;
    else if (e.key === 'Enter') { if (typed) show(+typed - 1); else next(); typed = ''; }
    else if (e.key === 'f' || e.key === 'F') {
      document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    } else if (e.key === 't' || e.key === 'T') {
      const t = document.getElementById('timer');
      t.hidden = !t.hidden;
      started = t.hidden ? null : Date.now();
      t.textContent = '0:00';
    }
  });
  setInterval(() => {
    if (!started) return;
    const s = Math.floor((Date.now() - started) / 1000);
    document.getElementById('timer').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }, 500);
  addEventListener('click', (e) => (e.clientX < innerWidth * 0.2 ? prev() : next()));
  let idle;
  addEventListener('mousemove', () => {
    document.body.classList.remove('idle');
    clearTimeout(idle);
    idle = setTimeout(() => document.body.classList.add('idle'), 2000);
  });

  // paquetes que viajan por los cables visibles: data-flow="cantidad,segundos[,color]"
  const dots = new WeakMap();
  function frame(t) {
    const slide = slides[cur];
    if (slide) slide.el.querySelectorAll('path[data-flow]').forEach((path) => {
      const [n, secs, color] = path.dataset.flow.split(',');
      let list = dots.get(path);
      if (!list) {
        list = Array.from({ length: +n }, () => {
          const c = document.createElementNS(NS, 'circle');
          c.setAttribute('r', 8);
          c.setAttribute('class', `pkt ${color || ''}`);
          path.parentNode.appendChild(c);
          return c;
        });
        dots.set(path, list);
      }
      const visible = (!path.classList.contains('a') || path.classList.contains('on'))
        && !['cut', 'dim', 'gone', 'stop'].some((c) => path.classList.contains(c));
      const len = path.getTotalLength();
      list.forEach((c, k) => {
        c.style.display = visible ? '' : 'none';
        if (!visible) return;
        const p = path.getPointAtLength((((t / 1000 / +secs) + k / list.length) % 1) * len);
        c.setAttribute('cx', p.x); c.setAttribute('cy', p.y);
      });
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.deck = { show, info: () => slides.map((s) => s.steps) };
  const [h, hs] = location.hash.slice(1).split('.').map(Number);
  show((h || 1) - 1, hs || 0);
})();
