/* Scroll scrubs rendered artwork; the astronaut and frame registration stay fixed. */
(() => {
  const hero = document.querySelector('#top');
  const stage = hero.querySelector('.hero-stage');
  const poster = hero.querySelector('.hero-art img');
  const canvas = hero.querySelector('.hero-art canvas');
  const context = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 600px)');
  const desktop = matchMedia('(min-width: 851px)');
  const header = document.querySelector('.site-header');
  const artwork = hero.querySelector('.hero-image');
  const art = hero.querySelector('.hero-art');
  const heading = hero.querySelector('.manifest h1');
  const rail = hero.querySelector('.rail');

  function composeDesktop() {
    if (!desktop.matches) {
      hero.style.removeProperty('--hero-pin');
      art.style.removeProperty('--art-fit');
      art.style.removeProperty('--art-left');
      return;
    }
    hero.style.setProperty('--hero-pin', `${header.getBoundingClientRect().height}px`);
    const field = artwork.getBoundingClientRect();
    const title = heading.getBoundingClientRect();
    const panel = rail.getBoundingClientRect();
    // Registered desktop frames: helmet x ≈ 416–893 of 1200.
    // Reserve a small silhouette allowance; the ribbon may pass under the title.
    const helmetLeft = .34;
    const helmetCenter = .545;
    const gap = Math.max(12, field.width * .009);
    const rightEdge = panel.left - 1;
    const available = rightEdge - title.right - gap;
    art.style.setProperty('--art-fit', `${Math.max(1, available / (1 - helmetLeft))}px`);
    const width = art.getBoundingClientRect().width;
    const idealLeft = field.left + field.width / 2 - helmetCenter * width;
    const clearLeft = title.right + gap - helmetLeft * width;
    const left = Math.min(rightEdge - width, Math.max(field.left, idealLeft, clearLeft));
    art.style.setProperty('--art-left', `${left - field.left}px`);
  }

  const composition = new ResizeObserver(composeDesktop);
  for (const element of [header, artwork, heading, rail]) composition.observe(element);
  desktop.addEventListener('change', composeDesktop);
  composeDesktop();

  const connection = navigator.connection;
  const allowed = () => context && typeof createImageBitmap === 'function' &&
    !reduced.matches && !connection?.saveData && !/^(?:slow-2g|2g|3g)$/.test(connection?.effectiveType);
  const last = 97;
  const keyframes = Array.from({length: 24}, (_, i) => 5 + i * 4);
  const indices = Array.from({length: last - 1}, (_, i) => i + 2);
  // Phones warm a small, distributed seed after paint, then fill on first scroll.
  // Even a long pause at the top won't download the full mobile sequence.
  const seed = [13, 25, 37, 49, 61, 73, 85, 97];
  let sequence, painted = false, activated = false, raf = 0;

  function configure() {
    const width = mobile.matches ? 600 : 1200;
    if (allowed() && sequence?.width === width) return;
    if (sequence) {
      sequence.controller.abort();
      for (const bitmap of sequence.frames.values()) bitmap.close();
    }
    sequence = allowed() ? {width, controller: new AbortController(), frames: new Map(),
      pending: new Set(), target: 1, shown: 1, inFlight: 0} : null;
    canvas.hidden = true;
    hero.dataset.heroFrame = '1';
    hero.classList.toggle('has-hero-sequence', Boolean(sequence));
    schedule();
  }

  async function loadFrame(run, frame) {
    const signal = run.controller.signal;
    const started = performance.now();
    try {
      const response = await fetch(`assets/hero-seq/${run.width}/astro_${String(frame).padStart(4, '0')}.webp`,
        {signal, priority: 'low'});
      if (!response.ok) return;
      const bitmap = await createImageBitmap(await response.blob());
      if (signal.aborted) bitmap.close();
      else {
        run.frames.set(frame, bitmap);
        const elapsed = performance.now() - started;
        run.loadMs = run.loadMs === undefined ? elapsed : .75 * run.loadMs + .25 * elapsed;
      }
    } catch { /* Leave the nearest decoded image in place if offline. */ }
    finally {
      run.inFlight--;
      if (sequence === run) schedule();
    }
  }

  function pump(run) {
    const isMobile = run.width === 600;
    if (!run.started) {
      run.started = new Set(isMobile ? seed : keyframes);
      run.pending = new Set(run.started);
    }
    if (!run.filling && (isMobile ? activated : !run.pending.size)) {
      run.filling = true;
      for (const frame of indices) if (!run.started.has(frame)) run.pending.add(frame);
    }
    while (run.pending.size && run.inFlight < (isMobile ? 4 : 8)) {
      // On a slow link, request where the scroll will be when the frame arrives.
      // When the user stops, the current exact frame takes priority again.
      const lead = isMobile && activated && performance.now() - run.lastMotion < 125
        ? (run.velocity || 0) * Math.min(1400, run.loadMs ?? 250) : 0;
      const priority = Math.max(1, Math.min(last, run.target + lead));
      let next;
      for (const frame of run.pending) {
        if (next === undefined || Math.abs(frame - priority) < Math.abs(next - priority)) next = frame;
      }
      run.pending.delete(next);
      run.inFlight++;
      loadFrame(run, next);
      // Let the final coarse requests complete in parallel with the detail pass.
      if (!isMobile && !run.pending.size && !run.filling) schedule();
    }
  }

  function render(run) {
    let next = 1;
    for (const n of run.frames.keys()) {
      const distance = Math.abs(n - run.target);
      if (distance < Math.abs(next - run.target) || (distance === Math.abs(next - run.target) && n === run.shown)) next = n;
    }
    if (next === run.shown) return;
    if (next === 1) canvas.hidden = true;
    else {
      const bitmap = run.frames.get(next);
      if (canvas.width !== bitmap.width) canvas.width = bitmap.width;
      if (canvas.height !== bitmap.height) canvas.height = bitmap.height;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0);
      canvas.hidden = false;
    }
    run.shown = next;
    hero.dataset.heroFrame = String(next);
  }

  function update(now) {
    raf = 0;
    const run = sequence;
    if (!run || !painted) return;
    const bounds = hero.getBoundingClientRect();
    const distance = hero.offsetHeight - stage.offsetHeight;
    const traveled = Math.max(0, stage.getBoundingClientRect().top - bounds.top);
    const base = 1 + (last - 1) * Math.min(1, traveled / Math.max(1, distance));
    if (!drag.active && drag.offset) {
      // After a drag, ease back to the scroll-mapped frame while the page moves.
      if (base !== drag.base) drag.easing = true;
      if (drag.easing) {
        drag.offset *= .88;
        if (Math.abs(drag.offset) < .3) drag.offset = 0, drag.easing = false;
      }
    }
    drag.base = base;
    const position = Math.max(1, Math.min(last, base + drag.offset));
    if (position !== run.position) {
      const dt = now - run.lastMotion;
      if (dt > 0 && dt < 125) {
        const velocity = (position - run.position) / dt;
        run.velocity = .25 * (run.velocity || 0) + .75 * velocity;
      } else run.velocity = 0;
      run.position = position;
      run.lastMotion = now;
    }
    run.target = Math.round(position);
    if (run.started || bounds.bottom > 0) pump(run);
    render(run);
    if (drag.easing) schedule();
  }

  // Drag-to-scrub: horizontal drag over the astronaut adds an offset (in frames)
  // to the scroll-mapped frame. Vertical touch gestures stay with the browser (touch-action: pan-y).
  const drag = {active: false, offset: 0, base: 1, easing: false};
  let press;
  // Safari: pointerdown preventDefault does not cancel the mousedown default (native image drag /
  // selection), and a native drag fires pointercancel. So: kill native drag, listen on window
  // (no reliance on pointer capture) and keep a mouse-event fallback.
  art.addEventListener('dragstart', (event) => event.preventDefault());
  art.addEventListener('selectstart', (event) => event.preventDefault());
  for (const el of art.querySelectorAll('img')) el.draggable = false;
  const begin = (id, x, y, touch, via) => {
    if (!sequence) return;
    press = {id, x, y, touch, via, start: drag.offset, moved: false};
    drag.easing = false;
  };
  const track = (id, x, y, via) => {
    if (!press || press.via !== via || id !== press.id) return;
    const dx = x - press.x, dy = y - press.y;
    if (!press.moved) {
      if (Math.hypot(dx, dy) < 4) return;
      if (press.touch && Math.abs(dy) > Math.abs(dx)) { press = undefined; return; }
      press.moved = true;
      drag.active = true;
      activated = true;
      art.classList.add('is-dragging');
    }
    const perFrame = Math.max(1, hero.clientWidth * .6 / (last - 1));
    drag.offset = press.start - dx / perFrame;
    schedule();
  };
  const finish = (id, via) => {
    if (!press || press.via !== via || id !== press.id) return;
    press = undefined;
    drag.active = false;
    art.classList.remove('is-dragging');
  };
  art.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    begin(event.pointerId, event.clientX, event.clientY, event.pointerType !== 'mouse', 'pointer');
    if (press && !press.touch) event.preventDefault();
  });
  addEventListener('pointermove', (event) => track(event.pointerId, event.clientX, event.clientY, 'pointer'));
  addEventListener('pointerup', (event) => finish(event.pointerId, 'pointer'));
  // A mouse pointercancel (Safari native drag) hands over to the mouse-event fallback.
  addEventListener('pointercancel', (event) => {
    if (press?.via === 'pointer' && press.id === event.pointerId && !press.touch) {
      press.via = 'mouse'; press.id = 'mouse';
    } else finish(event.pointerId, 'pointer');
  });
  art.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    if (!press) begin('mouse', event.clientX, event.clientY, false, 'mouse');
  });
  addEventListener('mousemove', (event) => track('mouse', event.clientX, event.clientY, 'mouse'));
  addEventListener('mouseup', () => { if (press && !press.touch) finish(press.id, press.via); });

  let loaded = document.readyState === 'complete';
  if (!loaded) addEventListener('load', () => { loaded = true; schedule(); }, {once: true});
  function schedule() {
    if (loaded && !raf) raf = requestAnimationFrame(update);
  }

  addEventListener('scroll', () => {
    if (scrollY > 0 && hero.getBoundingClientRect().bottom > 0) activated = true;
    schedule();
  }, {passive: true});
  addEventListener('resize', schedule, {passive: true});
  reduced.addEventListener('change', configure);
  mobile.addEventListener('change', configure);
  connection?.addEventListener('change', configure);
  configure();
  poster.decode().catch(() => {}).then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
    painted = true;
    if (scrollY > 0 && hero.getBoundingClientRect().bottom > 0) activated = true;
    schedule();
  })));
})();
