(() => {
  'use strict';
  const section = document.querySelector('#abarcalyst');
  if (!section) return;
  const get = selector => section.querySelector(selector);
  const template = get('#ac-player'), slot = get('.ac-dock');
  if (!template?.content || !slot) return;
  // Mount after the legacy catering player has initialized. The two never share controls.
  const clip = template.content.querySelector('video').cloneNode(true);
  const viewer = get('#ac-cinema'), reel = get('.ac-reel');
  const play = get('#abarcalyst-play'), sound = get('#abarcalyst-sound');
  const watch = get('.ac-watch'), expand = get('.ac-expand');
  const seek = get('.ac-scrub'), time = get('.ac-clock');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = () => navigator.connection?.saveData;
  const large = () => viewer.open;
  let visible = false, pausedByUser = false, manuallyStarted = false, lastTrigger;
  clip.muted = true;
  get('.ac-frame').append(clip);
  function sync() {
    const silent = clip.muted || clip.volume === 0;
    get('.ac-play').hidden = !clip.paused;
    get('.ac-pause').hidden = clip.paused;
    get('.ac-unmute').hidden = !silent;
    get('.ac-mute').hidden = silent;
    get('.ac-direct').hidden = !clip.error;
    get('.ac-deck').hidden = !!clip.error;
  }
  function update() {
    const length = clip.duration;
    if (!Number.isFinite(length) || !length) return;
    const now = clip.currentTime;
    seek.disabled = false;
    seek.max = length;
    seek.value = now;
    seek.style.setProperty('--pct', (100 * now / length) + '%');
    const clock = n => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2,'0');
    time.textContent = clock(now);
    seek.setAttribute('aria-valuetext', clock(now) + ' / ' + clock(length));
  }
  function start(manual) {
    if (manual) {
      manuallyStarted = true;
      pausedByUser = false;
    }
    if (clip.error) clip.load();
    if (clip.ended) clip.currentTime = 0;
    clip.play()?.catch(sync);
  }
  function check() {
    if (document.hidden || (!large() && !visible)) {
      clip.pause();
      clip.muted = true;
      manuallyStarted = false;
    } else if (clip.paused && !pausedByUser && !clip.error &&
        (manuallyStarted || (!motion.matches && !saveData()))) start(false);
  }
  function toggle(){
    if (clip.paused) start(true);
    else { pausedByUser = true; clip.pause(); }
  }
  for (const event of ['play','playing','pause','volumechange','ended','error','loadeddata']) clip.addEventListener(event, sync);
  for (const event of ['timeupdate','loadedmetadata','durationchange']) clip.addEventListener(event, update);
  play.addEventListener('click', toggle);
  clip.addEventListener('click', toggle);
  sound.addEventListener('click', () => {
    const silent = clip.muted || !clip.volume;
    if (!clip.volume) clip.volume = 1;
    clip.muted = !silent;
    if (silent && clip.paused) start(true);
    sync();
  });
  seek.addEventListener('input', () => {
    if (Number.isFinite(clip.duration)) clip.currentTime = Number(seek.value);
  });
  if (typeof viewer.showModal === 'function') {
    function open(event) {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      lastTrigger = event.currentTarget;
      viewer.showModal();
      get('.ac-screen').append(reel);
      viewer.scrollTop = 0;
      if (lastTrigger === watch) {
        if (clip.readyState) clip.currentTime = 0;
        clip.muted = false;
      }
      start(true);
    }
    watch.addEventListener('click',open);
    expand.addEventListener('click',open);
    get('.ac-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', e => {
      if (e.target !== viewer) return;
      const r = viewer.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) viewer.close();
    });
    viewer.addEventListener('close', () => {
      clip.muted = true;
      slot.append(reel);
      lastTrigger?.focus({preventScroll:true});
      manuallyStarted = false;
      check();
    });
  } else expand.hidden = true;
  document.addEventListener('visibilitychange',check);
  window.addEventListener('pagehide', () => { clip.pause(); clip.muted=true; });
  window.addEventListener('pageshow',check);
  motion.addEventListener?.('change', () => {
    if (motion.matches && !manuallyStarted) clip.pause();
    else check();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const current = entries[entries.length-1];
      visible = current.isIntersecting && current.intersectionRatio >= .22;
      check();
    },{threshold:[0,.22]});
    observer.observe(slot);
  } else {
    const screen = () => {
      const r=slot.getBoundingClientRect();
      const seen = r.top < innerHeight && r.bottom > 0;
      if (seen !== visible) { visible=seen; check(); }
    };
    window.addEventListener('scroll',screen,{passive:true});
    window.addEventListener('resize',screen);
    screen();
  }
  sync();
})();
