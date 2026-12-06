/* Editorial Index: marquee, visible-media playback, chapter sequence and archive. */
(() => {
'use strict';
const conserve = () => navigator.connection?.saveData || /^(slow-2g|2g|3g)$/.test(navigator.connection?.effectiveType || '');
const text = (key, fallback) => {const value = window.siteText?.(key); return value && value !== key ? value : fallback;};
const caseOpeners = {};
[1, 2, 3].forEach(n => {
  const art = document.getElementById('project-' + n);
  const det = art?.querySelector('details.case-expand'), brief = art?.querySelector('.brief'), op = art?.querySelector('.project-opening');
  if (!det || !brief || !op) return;
  det.open = true;
  const body = document.createElement('div'); body.className = 'pc-body'; body.id = 'pc-body-' + n;
  const inner = document.createElement('div'); inner.className = 'pc-inner';
  inner.append(brief, det); body.append(inner);
  const b = document.createElement('button'); b.type = 'button'; b.className = 'pc-btn';
  b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', body.id);
  b.innerHTML = '<span class="when-closed" data-i18n="copy_open_case">Open case</span><span class="when-open" data-i18n="copy_close_case">Close case</span>';
  b.querySelectorAll('[data-i18n]').forEach(s => {s.textContent = text(s.dataset.i18n, s.textContent);});
  op.append(b); op.after(body); inner.inert = true;
  /* Round N: from 601 px up the four summary blocks leave the collapsed part and sit under the
     image + title as one row, with the button after them; ≤600 px they stay inside «Open case». */
  const wide = matchMedia('(min-width:601px)');
  const place = () => {
    if (wide.matches) { op.after(brief); brief.after(b); b.after(body); }
    else { inner.append(brief, det); op.append(b); op.after(body); }
  };
  wide.addEventListener('change', place);
  place();
  const set = o => {b.setAttribute('aria-expanded', o); body.dataset.open = o; inner.inert = !o;};
  b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true'));
  caseOpeners[n] = set;
});
const openFromHash = () => {
  const id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
  const target = document.getElementById(id), art = target?.closest('.project');
  const set = art && caseOpeners[art.id.replace('project-', '')];
  if (!set) return;
  set(true); setTimeout(() => target.scrollIntoView(), 80);
};
addEventListener('hashchange', openFromHash);
openFromHash();
const film = document.querySelector('.film');
if (film) {
  const track = film.querySelector('.film-track');
  const run = track.querySelector('.film-run');
  const toggle = document.querySelector('.film-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let length = 0, offset = 0, previous = null, pointer = null;
  let paused = false, hovered = false;
  const render = () => {
    if (!length) return;
    offset = ((offset % length) + length) % length;
    track.style.transform = `translateX(${-offset}px)`;
  };
  function measure() {
    const next = run.getBoundingClientRect().width;
    if (!next) return;
    offset = length ? offset * next / length : 0;
    length = next;
    const count = 1 + Math.ceil(film.clientWidth / length);
    while (track.children.length > count) track.lastElementChild.remove();
    while (track.children.length < count) {
      const clone = run.cloneNode(true);
      clone.className = 'film-loop-copy';
      clone.setAttribute('aria-hidden', 'true');
      clone.inert = true;
      clone.querySelectorAll('img').forEach(image => { image.loading = 'lazy'; });
      track.append(clone);
    }
    render();
  }
  function tick(time) {
    if (previous !== null && !paused && !hovered && !pointer && !reduced.matches && !film.matches(':focus-visible')) {
      offset += Math.min(time - previous, 40) * .042;
      render();
    }
    previous = time;
    requestAnimationFrame(tick);
  }
  function paintToggle() {
    toggle.disabled = reduced.matches;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute('aria-label', reduced.matches ? text('copy_reduced_motion', 'Reduced motion') : paused ? text('copy_resume_motion', 'Resume motion') : text('copy_pause_motion', 'Pause motion'));
  }
  toggle.addEventListener('click', () => { paused = !paused; paintToggle(); });
  reduced.addEventListener('change', paintToggle);
  document.addEventListener('langchange', paintToggle);
  paintToggle();
  film.classList.add('is-looping');
  new ResizeObserver(measure).observe(film);
  measure();
  requestAnimationFrame(tick);
  film.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovered = true; });
  film.addEventListener('pointerleave', () => { hovered = false; });
  film.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    pointer = { id: e.pointerId, x: e.clientX, offset };
    try { film.setPointerCapture(e.pointerId); } catch {}
    film.classList.add('is-dragging');
  });
  film.addEventListener('pointermove', e => {
    if (pointer?.id !== e.pointerId) return;
    offset = pointer.offset + pointer.x - e.clientX;
    render();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    film.addEventListener(type, e => {
      if (pointer?.id !== e.pointerId) return;
      pointer = null;
      film.classList.remove('is-dragging');
    });
  }
  film.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    offset += e.key === 'ArrowLeft' ? -80 : 80;
    render();
  });
  let colored = null, down = null;
  const uncolor = () => { if (colored) colored.classList.remove('is-color'); colored = null; };
  film.addEventListener('pointerdown', e => { down = e.pointerType === 'mouse' ? null : { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  film.addEventListener('pointerup', e => {
    if (!down || down.id !== e.pointerId) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    down = null;
    if (moved > 8) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const fig = el && el.closest && el.closest('.film figure');
    const same = fig && fig === colored;
    uncolor();
    if (fig && !same) { fig.classList.add('is-color'); colored = fig; }
  });
  film.addEventListener('pointercancel', () => { down = null; });
  film.addEventListener('dragstart', e => e.preventDefault());
}

;
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tracks = new Map();
  const film = document.querySelector('.film');
  const toggle = document.querySelector('.film-toggle');

  function load(video) {
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
  }
  function sync(video, state) {
    const stopped = !state.visible || document.hidden;
    if (video.controls) {
      if (stopped && !video.paused) {
        state.resume = !conserve();
        video.pause();
      } else if (!stopped && state.resume) {
        state.resume = false;
        video.play().catch(() => {});
      }
      return;
    }
    if (stopped) state.manual = false;
    if (stopped || (!state.manual && (conserve() || reduced.matches || state.line && toggle?.getAttribute('aria-pressed') === 'true'))) {
      if (!video.paused) video.pause();
      return;
    }
    load(video);
    if (video.paused) video.play().catch(() => {});
  }

  function intersection(entries) {
    for (const entry of entries) {
      const video = entry.target;
      const state = tracks.get(video);
      if (!state) continue;

      state.visible = entry.isIntersecting && entry.intersectionRatio >= (state.line ? .03 : .25);
      if (state.line) video.toggleAttribute('data-playable', state.visible);
      sync(video, state);
    }
  }
  // Use the viewport as the root, so a marquee below the fold does not play.
  // The film element's overflow clips tiles outside the horizontal window.
  const observer = new IntersectionObserver(intersection, {threshold:[0, .03, .25]});
  function watch(video, line) {
    if (tracks.has(video)) return;
    const state = {line, visible:false, resume:false};
    tracks.set(video, state);
    observer.observe(video);
  }
  navigator.connection?.addEventListener('change', syncAll);
  function syncAll() {
    film?.classList.toggle('is-conserving', Boolean(conserve()));
    for (const [video, state] of tracks) sync(video,state);
  }
  reduced.addEventListener('change', syncAll);
  document.addEventListener('visibilitychange', syncAll);
  toggle?.addEventListener('click', syncAll);

  for (const wrapper of document.querySelectorAll('.case-clip')) {
    const video = wrapper.querySelector('video');
    const controls = wrapper.querySelector('button');
    watch(video, false);
    function enableControls() {
      if (video.controls) return;
      load(video);
      video.controls = true;
      video.tabIndex = 0;
      video.focus({preventScroll:true});
      controls.hidden = true;
      if (video.paused) video.play().catch(() => {});
    }
    video.addEventListener('click', enableControls);
    controls.addEventListener('click', enableControls);
    wrapper.closest('details').addEventListener('toggle', e => {
      if (e.currentTarget.open) return;
      const state = tracks.get(video);
      state.visible = false;
      sync(video,state);
    });
  }
  if (film) {
    const revealStripImage = new IntersectionObserver(records => {
      for (const {target, isIntersecting} of records) {
        if (!isIntersecting || !target.dataset.src) continue;
        target.srcset = target.dataset.srcset;
        target.src = target.dataset.src;
        delete target.dataset.srcset;
        delete target.dataset.src;
        revealStripImage.unobserve(target);
      }
    });
    function playStripVideo(event) {
      if (!conserve()) return;
      for (const [video, state] of tracks) {
        if (!state.line || !state.visible) continue;
        const box = video.getBoundingClientRect();
        if (event.type === 'click' && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) continue;
        if (event.type === 'keydown') event.preventDefault();
        state.manual = true;
        load(video);
        video.play().catch(() => {});
        break;
      }
    }
    film.addEventListener('click', playStripVideo);
    film.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') playStripVideo(event); });
    const track = film.querySelector('.film-track');
    const watchStrip = () => {
      for (const [video,state] of tracks) if (state.line && !film.contains(video)) {
        video.pause();
        observer.unobserve(video);
        tracks.delete(video);
      }
      for (const video of film.querySelectorAll('video[data-src]')) watch(video, true);
      revealStripImage.disconnect();
      film.querySelectorAll('img[data-src]').forEach(image => revealStripImage.observe(image));
    };
    watchStrip();
    new MutationObserver(watchStrip).observe(track, {childList:true});
    syncAll();
  }
})();

;
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('header');
  const index = header.querySelector('.chapter-index');
  const progress = header.querySelector('.chapter-progress');
  const chapters = [...document.querySelectorAll('main > section[data-chapter]')];
  const sequence = document.querySelector('.sequence-track');
  let updateSequence = () => {};
  let ticking = false, current;
  function update() {
    ticking = false;
    const line = header.offsetHeight + Math.min(120, innerHeight * .15);
    if (index) {
      const chapter = chapters.findLast(section => section.getBoundingClientRect().top <= line) || chapters[0];
      if (chapter !== current) {
        index.textContent = text(chapter.dataset.chapterKey, chapter.dataset.chapter);
        header.querySelectorAll('a[href^="#"]').forEach(link => {
          if (link.hash === '#' + chapter.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
        current = chapter;
      }
      if (!reduced.matches) {
        const distance = document.documentElement.scrollHeight - innerHeight;
        progress.style.transform = `scaleX(${distance > 0 ? Math.max(0, Math.min(1, scrollY / distance)) : 0})`;
      }
    }
    updateSequence();
  }
  function schedule() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  if (index) {
    const chaptersInView = new IntersectionObserver(records => records.forEach(({target, isIntersecting}) => {
      if (!isIntersecting || reduced.matches) return;
      target.classList.add('chapter-arrived');
      chaptersInView.unobserve(target);
    }), {threshold: .2});
    chapters.slice(1).forEach(chapter => {
      const lead = chapter.querySelector('.lead');
      if (lead) chaptersInView.observe(lead);
    });
    new ResizeObserver(schedule).observe(document.querySelector('main'));
  }
  if (sequence) {
    const stage = sequence.querySelector('.sequence');
    const image = sequence.querySelector('img');
    const range = sequence.querySelector('input');
    const counter = sequence.querySelector('.sequence-count');
    const buttons = [...sequence.querySelectorAll('[data-mode]')];
    const details = sequence.closest('details');
    let mode = 'render', frame = 0, near = false, active = false, requested, direction = 1;
    const url = (version, n) => `assets/forklift/${version}/${String(n).padStart(3, '0')}.webp`;
    const pool = new Map();
    function load(src) {
      if (pool.has(src)) return pool.get(src);
      const image = new Image();
      image.src = src;
      const pending = image.decode().then(() => true, () => { pool.delete(src); return false; });
      pool.set(src, pending);
      if (pool.size > 24) pool.delete(pool.keys().next().value);
      return pending;
    }
    function paint() {
      const src = url(mode, frame);
      if (src === requested) return;
      requested = src;
      range.value = frame;
      if (!image.hasAttribute('src')) image.src = url('render', 0);
      load(src).then(ok => {
        if (!ok) { if (requested === src) requested = null; return; }
        if (requested !== src) return;
        if (image.getAttribute('src') !== src) image.src = src;
        const view = mode === 'render' ? 'render' : 'wireframe';
        image.dataset.i18nAlt = `copy_industrial_forklift_${view}`;
        image.alt = text(image.dataset.i18nAlt, `Industrial forklift — ${view}`);
        counter.textContent = `${String(frame + 1).padStart(3, '0')} / 120`;
        if (active && !reduced.matches) {
          for (const offset of (conserve() ? [] : [1, 2, 4])) {
            const next = frame + direction * offset;
            if (next >= 0 && next < 120) load(url(mode, next));
          }
        }
      });
    }
    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      load(url('render', 0));
      if (!conserve() && !reduced.matches) {
        // Coarse pass: fetch every fourth frame at low priority, one at a time.
        // Fine frames are decoded on demand and warmed next to the active frame.
        (async () => {
          for (let n = 4; n < 120; n += 4) {
            if (details.open || conserve() || details.getBoundingClientRect().top > innerHeight + 520) break;
            const coarse = new Image();
            coarse.fetchPriority = 'low';
            coarse.src = url('render', n);
            await coarse.decode().catch(() => {});
          }
        })();
      }
      observer.disconnect();
    }, {rootMargin:'320px 0px'}).observe(details.closest('.project'));
    new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      schedule();
    }, {rootMargin:'160px 0px'}).observe(sequence);
    details.addEventListener('toggle', () => {
      if (details.open) { paint(); schedule(); }
      else active = false;
    });
    buttons.forEach(button => button.addEventListener('click', () => {
      mode = button.dataset.mode;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      paint();
    }));
    range.addEventListener('input', () => { frame = Number(range.value); paint(); });
    updateSequence = () => {
      active = details.open && near;
      if (!active || reduced.matches) return;
      const top = header.offsetHeight + 10;
      const distance = sequence.offsetHeight - stage.offsetHeight;
      const next = Math.round(119 * Math.max(0, Math.min(1, (top - sequence.getBoundingClientRect().top) / Math.max(1, distance))));
      if (next !== frame) direction = Math.sign(next - frame);
      frame = next;
      paint();
    };
    if (details.open) paint();
  }
  document.addEventListener('langchange', () => { current = null; schedule(); });
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  schedule();
})();

;
const archive = document.querySelector('.gallery');
if (archive) {
  const grid = archive.querySelector('.tiles');
  const filters = [...archive.querySelectorAll('[data-filter]')];
  const status = archive.querySelector('.archive-status');
  const dialog = archive.querySelector('.archive-lightbox');
  const close = dialog.querySelector('.archive-close');
  const hover = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let entries, active = 'all', opener, displayed, visible = [], position = 0;
  let scale = 1, x = 0, y = 0, gesture, suppressClick = false;
  const workTitle = item => text(`archive:${item.source}`, item.title);
  const pointers = new Map();
  const nav = document.createElement('div');
  nav.className = 'archive-nav';
  nav.innerHTML = '<button type="button" aria-label="Previous work" data-i18n-aria="copy_previous_work">←</button><span aria-live="polite"></span><button type="button" aria-label="Next work" data-i18n-aria="copy_next_work">→</button>';
  const [previous, next] = nav.querySelectorAll('button');
  const count = nav.querySelector('span');
  dialog.append(nav);
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));

  function paintZoom() {
    if (!(displayed instanceof HTMLImageElement)) return;
    const limitX = scale === 1 ? 0 : Math.max(0, (displayed.offsetWidth * scale - dialog.clientWidth) / 2);
    const limitY = scale === 1 ? 0 : Math.max(0, (displayed.offsetHeight * scale - dialog.clientHeight) / 2);
    x = clamp(x, -limitX, limitX);
    y = clamp(y, -limitY, limitY);
    displayed.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    displayed.toggleAttribute('data-zoomed', scale > 1);
    displayed.setAttribute('aria-pressed', String(scale > 1));
  }
  function zoomTo(value, fromX, fromY, toX = fromX, toY = fromY) {
    const ratio = value / scale;
    x = toX - (fromX - x) * ratio;
    y = toY - (fromY - y) * ratio;
    scale = value;
    paintZoom();
  }
  const point = event => ({x: event.clientX - dialog.clientWidth / 2, y: event.clientY - dialog.clientHeight / 2});
  function pinch() {
    const [a, b] = pointers.values();
    return {x:(a.x + b.x)/2, y:(a.y + b.y)/2, distance:Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))};
  }
  function bindViewer(node) {
    const image = node instanceof HTMLImageElement;
    node.tabIndex = 0;
    node.draggable = false;
    node.setAttribute('role', 'button');
    if (image) node.setAttribute('aria-pressed', 'false');
    node.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      if (!pointers.size) suppressClick = false;
      if (pointers.size === 2) return;
      const p = point(event);
      pointers.set(event.pointerId, p);
      node.setPointerCapture(event.pointerId);
      gesture = pointers.size === 2 ? {pinch:pinch()} : {start:p, last:p, type:event.pointerType};
      if (pointers.size === 2) suppressClick = true;
    });
    node.addEventListener('pointermove', event => {
      if (!pointers.has(event.pointerId)) return;
      const p = point(event);
      pointers.set(event.pointerId, p);
      if (gesture.pinch) {
        const a = gesture.pinch, b = pinch();
        if (image) zoomTo(clamp(scale * b.distance / a.distance, 1, 4), a.x, a.y, b.x, b.y);
        gesture.pinch = b;
        return;
      }
      if (Math.hypot(p.x - gesture.start.x, p.y - gesture.start.y) > 6) suppressClick = true;
      if (image && scale > 1 && suppressClick) {
        x += p.x - gesture.last.x;
        y += p.y - gesture.last.y;
        paintZoom();
      }
      gesture.last = p;
    });
    function end(event) {
      if (!pointers.delete(event.pointerId)) return;
      if (pointers.size) {
        const [p] = pointers.values();
        gesture = {start:p, last:p, type:event.pointerType, continued:true};
        return;
      }
      if (event.type === 'pointerup' && !gesture.continued && !gesture.pinch && scale === 1 && gesture.type === 'touch') {
        const p = point(event), dx = p.x - gesture.start.x, dy = p.y - gesture.start.y;
        if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.3) { suppressClick = true; step(dx < 0 ? 1 : -1); }
      }
      gesture = null;
    }
    ['pointerup','pointercancel','lostpointercapture'].forEach(type => node.addEventListener(type, end));
    function activate(event) {
      if (image) {
        const p = event.detail ? point(event) : {x:0, y:0};
        zoomTo(scale > 1 ? 1 : 2.5, p.x, p.y);
      } else if (node.paused) node.play().catch(() => {});
      else node.pause();
    }
    node.addEventListener('click', event => {
      if (!suppressClick || !event.detail) activate(event);
      suppressClick = false;
    });
    node.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      activate(event);
    });
  }
  addEventListener('resize', paintZoom);


  function media(item, preview) {
    if (item.type !== 'video') {
      const image = new Image();
      image.alt = '';
      if (preview) image.loading = 'lazy';
      image.decoding = 'async';
      image.src = preview ? item.thumb || item.src : item.src;
      return image;
    }
    const video = document.createElement('video');
    if (!preview) video.src = item.src;
    video.playsInline = true;
    video.preload = 'none';
    if (preview) video.setAttribute('loading', 'lazy');
    if (item.poster) video.poster = item.poster;
    video.muted = preview;
    video.loop = preview;
    if (preview) video.setAttribute('aria-hidden', 'true');
    return video;
  }

  function open(item, tile, thumb) {
    if (thumb instanceof HTMLVideoElement) thumb.pause();
    opener = tile;
    position = visible.indexOf(item);
    dialog.showModal();
    show();
  }

  function step(delta) {
    if (visible.length < 2) return;
    position = (position + delta + visible.length) % visible.length;
    show();
  }

  function show() {
    const refocus = document.activeElement === displayed;
    clearMedia();
    const item = visible[position];
    displayed = media(item, false);
    bindViewer(displayed);
    dialog.insertBefore(displayed, close);
    count.textContent = `${position + 1} / ${visible.length}`;
    nav.hidden = visible.length < 2;
    labelViewer();
    if (refocus) displayed.focus({preventScroll:true});
    if (displayed instanceof HTMLVideoElement && !conserve() && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const clip = displayed;
      clip.play().catch(() => {
        if (dialog.open && displayed === clip) {
          clip.muted = true;
          clip.play().catch(() => {});
        }
      });
    }
  }

  function labelViewer() {
    const title = workTitle(visible[position]);
    const image = displayed instanceof HTMLImageElement;
    if (image) displayed.alt = title;
    displayed.setAttribute('aria-label', (image
      ? text('archive_zoom', 'Zoom: {title}')
      : text('archive_play_pause', 'Play or pause: {title}')).replace('{title}', () => title));
    dialog.setAttribute('aria-label', `${title} — ${text('copy_work_preview', 'Work preview')}`);
  }

  const pauseOffscreen = new IntersectionObserver(records => {
    records.forEach(({target,isIntersecting}) => { if (!isIntersecting) target.pause(); });
  });
  function render() {
    if (!entries) return;

    pauseOffscreen.disconnect();
    grid.querySelectorAll('video').forEach(video => video.pause());
    status.removeAttribute('data-i18n');
    visible = entries.filter(item => active === 'all' || item.category === active);
    status.textContent = !visible.length ? text('copy_no_works_in_this_category_yet','No works in this category yet.') : '';
    grid.replaceChildren(...visible.map(item => {
      const tile = document.createElement('button');
      tile.className = 'tile';
      tile.type = 'button';
      tile.dataset.category = item.category;
      const thumb = media(item, true);
      if (item.type === 'video') {
        pauseOffscreen.observe(thumb);
        tile.addEventListener('pointerenter', event => {
          if (event.pointerType === 'mouse' && hover.matches && !conserve() && !matchMedia('(prefers-reduced-motion: reduce)').matches && !dialog.open && thumb.getBoundingClientRect().bottom > 0 && thumb.getBoundingClientRect().top < innerHeight) {
            if (!thumb.hasAttribute('src')) thumb.src = item.src;
            thumb.play().catch(() => {});
          }
        });
        tile.addEventListener('pointerleave', () => {
          thumb.pause();
          thumb.currentTime = 0;
        });
      }
      const caption = document.createElement('span');
      caption.className = 'archive-caption';
      const title = document.createElement('b');
      title.textContent = workTitle(item);
      const label = document.createElement('small');
      const category = filters.find(filter => filter.dataset.filter === item.category).textContent;
      const flags = [item.type === 'video' && text('copy_video','Video')].filter(Boolean).join(' / ');
      const categoryLabel = document.createElement('span');
      categoryLabel.className = 'archive-category';
      categoryLabel.textContent = flags ? ` / ${category}` : category;
      const type = text(`archive-type:${item.source}`, '');
      if (type) label.textContent = type;
      else {
        if (flags) label.append(flags);
        else label.className = 'archive-category-only';
        label.append(categoryLabel);
      }
      tile.setAttribute('aria-label', [workTitle(item), flags, category].filter(Boolean).join(' — '));
      caption.append(title, label);
      tile.append(thumb, caption);
      tile.addEventListener('click', () => open(item, tile, thumb));
      return tile;
    }));
  }

  filters.forEach(button => button.addEventListener('click', () => {
    active = button.dataset.filter;
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    render();
  }));
  close.addEventListener('click', dismiss);
  dialog.addEventListener('click', event => { if (event.target === dialog) dismiss(); });
  dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });
  function clearMedia() {
    if (displayed instanceof HTMLVideoElement) displayed.pause();
    displayed?.remove();
    displayed = null;
    pointers.clear();
    scale = 1;
    x = y = 0;
    gesture = null;
    suppressClick = false;
  }
  function dismiss() {
    dialog.close();
    clearMedia();
    opener?.focus({preventScroll: true});
    opener = null;
  }
  document.addEventListener('langchange', () => {
    const openerIndex = opener ? [...grid.children].indexOf(opener) : -1;
    const focusIndex = [...grid.children].indexOf(document.activeElement);
    render();
    if (openerIndex >= 0) opener = grid.children[openerIndex];
    if (dialog.open) labelViewer();
    else if (focusIndex >= 0) grid.children[focusIndex]?.focus({preventScroll:true});
  });
  fetch('gallery.json', {cache:'no-cache'}).then(response => {
    if (!response.ok) throw new Error('Archive unavailable');
    return response.json();
  }).then(data => {
    entries = data;
    render();
  }).catch(() => { status.dataset.i18n = 'copy_archive_unavailable'; status.textContent = text('copy_archive_unavailable', 'Archive unavailable.'); });
}

document.querySelector('.menu').addEventListener('click', event => { if (event.target.closest('a[href^="#"]')) event.currentTarget.open = false; });
})();
