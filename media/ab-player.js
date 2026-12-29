(() => {
  'use strict';
  const ad = document.querySelector('#abarcalyst');
  if (!ad) return;
  if (location.hash === '#abarcalyst') {
    // Font swaps above the ad can shift a direct visit under the sticky header.
    function alignEntry() {
      if (location.hash !== '#abarcalyst') return;
      const header = document.querySelector('body > header');
      if (!header || getComputedStyle(header).position !== 'sticky') return;
      const gap = ad.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
      if (gap < 0 && gap > -80) ad.scrollIntoView({block:'start',behavior:'instant'});
    }
    window.addEventListener('load', () => {
      Promise.resolve(document.fonts?.ready).then(() => requestAnimationFrame(alignEntry));
    }, {once:true});
  }
  const get = selector => ad.querySelector(selector);
  const source = get('#ac-player')?.content?.querySelector('video');
  const slot = get('.ac-dock'), reel = get('.ac-reel');
  if (!source || !slot || !reel || get('#abarcalyst-video')) return;

  // Mount once, after the independent catering player has initialized.
  const video = source.cloneNode(true);
  const play = get('#abarcalyst-play'), sound = get('#abarcalyst-sound');
  const replay = get('.ac-replay'), overlay = get('.ac-start');
  const seek = get('.ac-scrub'), time = get('.ac-clock');
  const expand = get('.ac-expand'), viewer = get('#ac-cinema');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const automatic = () => !reduced.matches && !navigator.connection?.saveData;
  const fullscreen = () => document.fullscreenElement || document.webkitFullscreenElement;
  let visible = false, manual = false, held = false, native = false;
  const enlarged = () => native || fullscreen() === reel || viewer?.open;
  const audible = () => !video.muted && video.volume > 0;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.autoplay = false;
  video.preload = 'none';
  get('.ac-frame').prepend(video);

  function sync() {
    const paused = video.paused || video.ended;
    get('.ac-play').hidden = !paused;
    get('.ac-pause').hidden = paused;
    get('.ac-unmute').hidden = audible();
    get('.ac-mute').hidden = !audible();
    get('.ac-enter').hidden = !!enlarged();
    get('.ac-exit').hidden = !enlarged();
    get('.ac-direct').hidden = !video.error;
    get('.ac-deck').hidden = !!video.error;
    overlay.hidden = !paused || !!video.error;
  }
  const clock = n => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0');
  function update() {
    const duration = video.duration, now = video.currentTime;
    if (!Number.isFinite(duration) || !duration) return;
    seek.disabled = false;
    seek.max = duration;
    seek.value = now;
    seek.style.setProperty('--pct', (100 * now / duration) + '%');
    time.textContent = clock(now);
    seek.setAttribute('aria-valuetext', clock(now) + ' / ' + clock(duration));
  }
  function start(intentional) {
    if (intentional) {
      held = false;
      manual = true;
    } else video.muted = true;
    if (video.ended) video.currentTime = 0;
    // Denied autoplay leaves a real keyboard/touch play button over the poster.
    try { video.play()?.catch(sync); } catch { sync(); }
  }
  function suspend() {
    manual = false;
    video.pause();
    video.muted = true;
    sync();
  }
  function check() {
    if (document.hidden || (!enlarged() && !visible)) return suspend();
    if (!manual && !automatic()) return suspend();
    if (video.paused && !held && !video.error) start(manual);
    sync();
  }
  function toggle() {
    if (video.paused || video.ended) start(true);
    else {
      held = true;
      manual = false;
      video.pause();
    }
  }
  for (const name of ['playing','play','pause','volumechange','ended','error','loadeddata']) {
    video.addEventListener(name, sync);
  }
  for (const name of ['timeupdate','loadedmetadata','durationchange']) {
    video.addEventListener(name, update);
  }
  play.addEventListener('click', toggle);
  overlay.addEventListener('click', () => {
    if (document.activeElement === overlay) play.focus({preventScroll:true});
    start(true);
  });
  video.addEventListener('click', toggle);
  replay.addEventListener('click', () => {
    if (video.readyState) video.currentTime = 0;
    start(true);
  });
  sound.addEventListener('click', () => {
    const enable = !audible();
    if (!video.volume) video.volume = 1;
    video.muted = !enable;
    if (enable && video.paused && !held) start(true);
    sync();
  });
  seek.addEventListener('input', () => {
    if (Number.isFinite(video.duration)) video.currentTime = Number(seek.value);
    update();
  });

  // Retain the same media element, position and controls in every viewing mode.
  function openDialog() {
    if (!viewer?.showModal) {
      get('.ac-direct').hidden = false;
      get('.ac-direct').focus();
      return;
    }
    const resume = !video.paused;
    slot.style.minHeight = slot.getBoundingClientRect().height + 'px';
    viewer.showModal();
    get('.ac-screen').append(reel);
    viewer.scrollTop = 0;
    sync();
    if (resume && video.paused) start(true);
  }
  if (viewer) {
    get('.ac-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
      if (event.target !== viewer) return;
      const r = viewer.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom) viewer.close();
    });
    viewer.addEventListener('close', () => {
      slot.append(reel);
      slot.style.removeProperty('min-height');
      video.muted = true;
      expand.focus({preventScroll:true});
      check();
    });
  }
  async function changeSize() {
    if (viewer?.open) return viewer.close();
    if (fullscreen() === reel) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      return exit.call(document);
    }
    const request = reel.requestFullscreen || reel.webkitRequestFullscreen;
    if (request && document.fullscreenEnabled !== false) {
      try { await request.call(reel); return; } catch { /* Embedded view without fullscreen permission. */ }
    }
    if (video.webkitEnterFullscreen && video.readyState > 0) {
      try { video.webkitEnterFullscreen(); return; } catch { /* Use the in-page viewer. */ }
    }
    openDialog();
  }
  expand.addEventListener('click', () => changeSize().catch(sync));
  document.addEventListener('fullscreenchange', check);
  document.addEventListener('webkitfullscreenchange', check);
  video.addEventListener('webkitbeginfullscreen', () => { native = true; sync(); });
  video.addEventListener('webkitendfullscreen', () => {
    native = false;
    held = video.paused;
    check();
  });
  document.addEventListener('visibilitychange', check);
  window.addEventListener('pagehide', suspend);
  window.addEventListener('pageshow', check);
  reduced.addEventListener?.('change', check);
  navigator.connection?.addEventListener?.('change', check);
  function visibilityChanged(next) {
    if (visible === next) return;
    visible = next;
    check();
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      visibilityChanged(entry.isIntersecting && entry.intersectionRatio >= .2);
    }, {threshold: [0, .2]});
    observer.observe(slot);
  } else {
    const measure = () => {
      const r = slot.getBoundingClientRect();
      visibilityChanged(Math.min(r.bottom, innerHeight) - Math.max(0, r.top) >= r.height * .2);
    };
    window.addEventListener('scroll', measure, {passive:true});
    window.addEventListener('resize', measure);
    measure();
  }
  sync();
})();
