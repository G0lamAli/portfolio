/* Builds the page from content.js. You don't need to edit this file. */
(function () {
  const S = window.SITE;
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const waLink = (msg) => `https://wa.me/${S.contact.whatsapp}` + (msg ? `?text=${encodeURIComponent(msg)}` : '');

  /* ---------- simple text bindings ---------- */
  document.querySelectorAll('[data-bind]').forEach((n) => { n.textContent = S[n.dataset.bind] || ''; });
  document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLink(`Hi ${S.name.split(' ')[0]}, I saw your portfolio.`); });
  $('#year').textContent = new Date().getFullYear();

  /* ---------- hero ---------- */
  const h1 = $('#headline');
  h1.append(document.createTextNode(S.headline[0]), el('span', '', S.headline[1]));
  $('#heroPhoto').src = S.photo;
  if (!S.available) $('#avail').remove();

  /* ---------- brands ---------- */
  S.brands.forEach((b) => $('#brands').append(el('li', '', b)));

  /* ---------- videos ---------- */
  // hover preview: a short silent clip plays while the mouse is on a card (desktop only)
  const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function addPreview(card, th, src) {
    if (!canHover || !src) return;
    let vid = null;
    card.addEventListener('mouseenter', () => {
      if (!vid) {
        vid = el('video', 'prev'); vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = 'auto';
        vid.setAttribute('aria-hidden', 'true'); vid.src = src;
        vid.addEventListener('playing', () => th.classList.add('previewing'));
        th.insertBefore(vid, th.querySelector('.shade'));
      }
      vid.currentTime = 0; vid.play().catch(() => {});
    });
    card.addEventListener('mouseleave', () => { if (vid) { vid.pause(); th.classList.remove('previewing'); } });
  }
  function videoCard(v, kind, eager) {
    const card = el('button', `vcard ${kind} reveal`);
    card.type = 'button';
    card.setAttribute('aria-label', `Play ${v.title}`);
    const th = el('div', 'vthumb');
    const img = el('img', 'main'); img.src = v.thumb; img.alt = ''; img.loading = eager ? 'eager' : 'lazy';
    th.append(img, el('span', 'shade'), el('span', 'play'));
    if (v.length) th.append(el('span', 'len', v.length));
    const cap = el('div', 'vcap');
    if (kind === 'featured') cap.append(el('span', 'tag', 'Featured'));
    cap.append(el('h3', '', v.title), el('p', '', v.client || ''));
    card.append(th);
    (v.longform ? card : th).append(cap); // long-form titles sit under the picture
    addPreview(card, th, v.preview);
    card.addEventListener('click', () => openVideo(v));
    return card;
  }
  const wide = S.videos.filter((v) => !v.vertical && !v.motion && !v.longform), tall = S.videos.filter((v) => v.vertical && !v.motion && !v.longform);
  const motion = S.videos.filter((v) => v.motion), longform = S.videos.filter((v) => v.longform);
  longform.forEach((v) => $('#longRow').append(videoCard(v, 'wide')));
  if (!longform.length) { $('#longHead').remove(); $('#longRow').remove(); }
  motion.forEach((v) => $('#motionRow').append(videoCard(v, v.vertical ? 'tall' : 'wide')));
  if (!motion.length) { $('#motionHead').remove(); $('#motionRow').remove(); }
  wide.slice(0, 3).forEach((v, i) => $('#bento').append(videoCard(v, i === 0 ? 'featured' : 'wide', true)));
  tall.forEach((v) => $('#reelRow').append(videoCard(v, 'tall')));
  wide.slice(3).forEach((v) => $('#wideRow').append(videoCard(v, 'wide')));
  const moreWide = $('#moreWide'), extra = wide.length - 3;
  if (extra > 0) {
    moreWide.textContent = `+ ${extra} more brand ${extra === 1 ? 'video' : 'videos'}`;
    moreWide.addEventListener('click', () => {
      $('#wideRow').hidden = false; moreWide.parentElement.remove();
      $('#wideRow').querySelectorAll('.vcard').forEach((c) => c.classList.add('in'));
    });
  } else moreWide.parentElement.remove();

  // ← → arrows for each scrolling row (Short-form, Motion Graphics); hidden when everything fits
  document.querySelectorAll('.row-head .arrows').forEach((box) => {
    const row = document.getElementById(box.dataset.row);
    if (!row) return;
    const [prev, next] = box.querySelectorAll('button');
    const step = () => row.clientWidth * 0.8;
    prev.addEventListener('click', () => row.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => row.scrollBy({ left: step(), behavior: 'smooth' }));
    const update = () => {
      prev.disabled = row.scrollLeft < 4;
      next.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 4;
      box.hidden = row.scrollWidth <= row.clientWidth + 4;
    };
    row.addEventListener('scroll', update, { passive: true }); new ResizeObserver(update).observe(row); update();
  });

  // showreel button (only when content.js has a showreel)
  if (S.showreel) {
    $('#reelBtn').hidden = false;
    $('#workBtn').classList.replace('solid', 'outline');
    $('#reelBtn').addEventListener('click', () => openVideo({ title: 'Showreel 2026', client: S.name, file: S.showreel, thumb: 'assets/thumbs/showreel.jpg?v=2', description: 'Highlights from brand films, ads, motion work and short-form edits.' }));
  }

  /* ---------- designs ---------- */
  S.designs.forEach((d) => {
    const card = el('button', 'dcard reveal' + (d.wide ? ' wide' : ''));
    card.type = 'button';
    card.setAttribute('aria-label', `View ${d.title}`);
    const img = el('img'); img.src = d.image; img.alt = d.title; img.loading = 'lazy';
    const cap = el('span', 'dcap'); cap.append(el('b', '', d.title), el('small', '', `${d.kind} · ${d.client}`));
    card.append(img, cap);
    card.addEventListener('click', () => openImage(d));
    $('#designGrid').append(card);
  });

  /* ---------- channel ---------- */
  const C = S.channel;
  $('#channelName').textContent = C.name;
  $('#channelAbout').textContent = C.about;
  $('#channelIg').href = C.instagram;
  $('#channelFb').href = C.facebook;
  C.videos.forEach((v) => {
    const card = el('button', 'vcard mini reveal');
    card.type = 'button';
    card.setAttribute('aria-label', `Play ${v.title}`);
    const th = el('div', 'vthumb');
    const img = el('img', 'main'); img.src = v.thumb; img.alt = ''; img.loading = 'lazy';
    th.append(img, el('span', 'shade'), el('span', 'play'));
    const cap = el('div', 'vcap'); cap.append(el('h3', '', v.title)); th.append(cap);
    card.append(th);
    card.addEventListener('click', () => openVideo({ ...v, client: `${C.name} · ${v.platform}` }));
    $('#reels').append(card);
  });

  /* ---------- services, process & tools ---------- */
  S.services.forEach((s, i) => {
    const c = el('article', 'svc reveal');
    c.append(el('span', 'num', String(i + 1).padStart(2, '0')), el('h3', '', s.title), el('p', '', s.text));
    $('#services-list').append(c);
    $('#serviceSelect').append(el('option', '', s.title));
  });
  ['Design work', 'Something else'].forEach((t) => $('#serviceSelect').append(el('option', '', t)));
  (S.process || []).forEach((p) => {
    const li = el('li', 'reveal'); li.append(el('b', '', p.title), el('p', '', p.text));
    $('#process').append(li);
  });
  if (!(S.process || []).length) $('.process').remove();
  // Timeline: a playhead sweeps the edit once when it scrolls into view; the step under it lights up
  const tl = $('#timeline');
  if (tl) {
    const head = $('#tlHead'), tc = $('#tlTc'), steps = [...document.querySelectorAll('#process li')];
    const FPS = 25, LEN = 45 * FPS, p2 = (n) => String(n).padStart(2, '0');
    const show = (t) => {
      head.style.left = (t * 100) + '%';
      const f = Math.round(t * LEN);
      tc.textContent = '00:' + p2(Math.floor(f / FPS / 60)) + ':' + p2(Math.floor(f / FPS) % 60) + ':' + p2(f % FPS);
      const k = Math.min(steps.length - 1, Math.floor(t * 3));
      steps.forEach((s, i) => s.classList.toggle('on', i === k));
    };
    let raf = 0;
    const play = (from, to, ms) => {
      cancelAnimationFrame(raf);
      const t0 = performance.now(), ease = (x) => 1 - Math.pow(1 - x, 2);
      const step = (now) => { const x = Math.min(1, (now - t0) / ms); show(from + (to - from) * ease(x)); if (x < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    let cur = 0;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    show(0);
    new IntersectionObserver((es, o) => {
      if (!es[0].isIntersecting) return; o.disconnect();
      if (still) { show(1); cur = 1; } else { play(0, 1, 6500); cur = 1; }
    }, { threshold: 0.5 }).observe(tl);
    steps.forEach((s, i) => s.addEventListener('mouseenter', () => { const to = (i + 0.5) / 3; if (still) show(to); else play(cur, to, 600); cur = to; }));
  }
  S.tools.forEach((g) => {
    const row = el('div', 'tool-group'), ul = el('ul');
    g.items.forEach((t) => ul.append(el('li', '', t)));
    row.append(el('span', 'eyebrow', g.group), ul);
    $('#tools').append(row);
  });

  /* ---------- about ---------- */
  S.experience.forEach((j) => {
    const job = el('div', 'job reveal');
    if (j.period) job.append(el('span', 'period', j.period));
    job.append(el('h3', '', j.role), el('span', 'org', j.org));
    const ul = el('ul'); j.points.forEach((p) => ul.append(el('li', '', p)));
    job.append(ul);
    $('#experience').append(job);
  });
  $('#eduDegree').textContent = S.education.degree;
  $('#eduSchool').textContent = `${S.education.school} · ${S.education.period}`;
  S.research.forEach((r) => {
    const li = el('li');
    if (typeof r === 'string') li.textContent = r;
    else { const a = el('a', '', r.title + ' ↗'); a.href = r.link; a.target = '_blank'; a.rel = 'noopener'; li.append(a); }
    $('#research').append(li);
  });
  $('#languages').textContent = S.languages.join(' · ');

  /* ---------- contact ---------- */
  const em = $('#emailLink'); em.href = `mailto:${S.contact.email}`; em.textContent = S.contact.email;
  const tg = $('#telegramBtn');
  if (tg) { if (S.contact.telegram) tg.href = S.contact.telegram; else tg.remove(); }
  const icons = {
    linkedin: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z',
    instagram: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1-4 .2-5.6 1.8-5.8 5.8C2 9 2 9.3 2 12s0 3 .1 4.1c.2 4 1.8 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c4-.2 5.6-1.8 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-4-1.8-5.6-5.8-5.8C15 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.8.1 3.9 1.3 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.2 2.8-1.3 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.8-.1-3.9-1.3-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4.1 5.2 5.2 4 8 3.9c1-.1 1.3-.1 4-.1z',
    facebook: 'M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.3 2 10 3.5 10 6v2H8v3h2v11h4V11h2.7l.3-3z',
    telegram: 'M21.9 4.3l-3.2 15.1c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13.1l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.9c.9-.3 1.7.2 1.4 1.4z'
  };
  ['linkedin', 'instagram', 'facebook', 'telegram'].forEach((k) => {
    if (!S.contact[k]) return;
    const a = el('a'); a.href = S.contact[k]; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', k);
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
    $('#socials').append(a);
  });
  $('#brief').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const msg = `Hi ${S.name.split(' ')[0]}! I'm ${f.get('name')}.\nI need: ${f.get('service')}\n${f.get('msg') || ''}`.trim();
    if (e.submitter && e.submitter.value === 'email') {
      const subject = `Project inquiry: ${f.get('service')}`;
      location.href = `mailto:${S.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    } else window.open(waLink(msg), '_blank', 'noopener');
  });

  /* ---------- viewer (video / image popup) ---------- */
  const viewer = $('#viewer'), body = $('#viewerBody'), info = $('#viewerInfo');
  let lastFocus = null;
  function openViewer(node, title, sub, tools, link) {
    lastFocus = document.activeElement;
    body.replaceChildren(node);
    info.replaceChildren(el('b', '', title));
    if (sub) info.append(el('p', '', sub));
    if (link) { const a = el('a', 'viewer-link', link.label + ' ↗'); a.href = link.url; a.target = '_blank'; a.rel = 'noopener'; info.append(a); }
    if (tools && tools.length) { const tl = el('div', 'tl'); tools.forEach((t) => tl.append(el('span', '', t))); info.append(tl); }
    viewer.hidden = false; document.body.style.overflow = 'hidden';
    $('#viewerClose').focus();
  }
  let activeHls = null;
  function closeViewer() {
    if (activeHls) { activeHls.destroy(); activeHls = null; }
    viewer.hidden = true; body.replaceChildren(); document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function openVideo(v) {
    const wrap = el('div', v.vertical ? 'frame9' : 'frame16');
    if (v.hls) {
      // long video split into small pieces (HLS). Safari/iPhone play it natively,
      // other browsers load the small hls.js player first.
      const vid = el('video'); vid.controls = true; vid.autoplay = true; vid.playsInline = true; vid.poster = v.thumb;
      wrap.append(vid);
      if (vid.canPlayType('application/vnd.apple.mpegurl')) vid.src = v.hls;
      else {
        const start = () => { if (window.Hls && Hls.isSupported()) { const h = new Hls(); h.loadSource(v.hls); h.attachMedia(vid); activeHls = h; } };
        if (window.Hls) start();
        else { const s = el('script'); s.src = 'js/hls.light.min.js'; s.onload = start; document.head.append(s); }
      }
    } else if (v.file) {
      const vid = el('video'); vid.src = v.file; vid.controls = true; vid.autoplay = true; vid.playsInline = true; vid.poster = v.thumb;
      wrap.append(vid);
      if (v.before) {
        // switch between the final edit and the before/after comparison
        const sw = el('div', 'ba-switch'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Choose version');
        [['Final edit', v.file], ['Before / After', v.before]].forEach(([label, src], i) => {
          const b = el('button', i === 0 ? 'on' : '', label); b.setAttribute('aria-pressed', i === 0);
          b.addEventListener('click', () => {
            if (vid.getAttribute('src') === src) return;
            vid.src = src; vid.play().catch(() => {});
            sw.querySelectorAll('button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
          });
          sw.append(b);
        });
        openViewer(wrap, v.title, [v.client, v.description].filter(Boolean).join(' — '), v.tools, v.clientLink && { url: v.clientLink, label: v.linkLabel || 'Visit ' + v.client });
        info.prepend(sw);
        return;
      }
    } else {
      const f = el('iframe');
      f.src = v.youtube ? `https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0` : `https://drive.google.com/file/d/${v.drive}/preview`;
      f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = v.title;
      wrap.append(f);
    }
    openViewer(wrap, v.title, [v.client, v.description].filter(Boolean).join(' — '), v.tools, v.clientLink && { url: v.clientLink, label: v.linkLabel || 'Visit ' + v.client });
  }
  function openImage(d) {
    const img = el('img'); img.src = d.image; img.alt = d.title;
    openViewer(img, d.title, `${d.kind} · ${d.client}`);
  }
  $('#viewerClose').addEventListener('click', closeViewer);
  viewer.addEventListener('click', (e) => { if (e.target === viewer) closeViewer(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !viewer.hidden) closeViewer(); });

  /* ---------- theme toggle ---------- */
  $('#themeToggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  });

  /* ---------- nav: mobile menu + border on scroll ---------- */
  const nav = $('.nav'), menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('.links a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', false); }));
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- reveal on scroll ---------- */
  document.querySelectorAll('.sec-head, .row-head, .channel-card, .contact-card, .tools, .facts').forEach((n) => n.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((n) => io.observe(n));
})();
