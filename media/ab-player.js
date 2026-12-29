(() => {
  'use strict';
  const section = document.querySelector('#abarcalyst');
  const get = selector => section.querySelector(selector);
  const watch = get('.ac-watch'), viewer = get('#ac-cinema');
  if (!viewer || typeof viewer.showModal !== 'function' || !get('#ac-player').content) return;
  const play = get('#abarcalyst-play'), sound = get('#abarcalyst-sound');
  let video;
  function sync() {
    const muted = video.muted || video.volume === 0;
    get('.ac-play').hidden = !video.paused;
    get('.ac-pause').hidden = video.paused;
    get('.ac-unmute').hidden = !muted;
    get('.ac-mute').hidden = muted;
  }
  function start() {
    if (video.error) video.load();
    if (video.ended) video.currentTime = 0;
    const attempt = video.play();
    if (attempt) attempt.catch(sync);
  }
  watch.addEventListener('click', e => {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (!video) {
      video = get('#ac-player').content.querySelector('video').cloneNode(true);
      get('.ac-screen').append(video);
      for (const event of ['play','pause','volumechange','ended','error']) video.addEventListener(event, sync);
    }
    viewer.showModal();
    e.preventDefault();
    viewer.scrollTop = 0;
    sync();
    start();
  });
  play.addEventListener('click', () => video.paused ? start() : video.pause());
  sound.addEventListener('click', () => {
    const muted = video.muted || video.volume === 0;
    if (!video.volume) video.volume = 1;
    video.muted = !muted;
    sync();
  });
  get('.ac-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const r = viewer.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    video.pause();
    watch.focus({preventScroll:true});
  });
  document.addEventListener('visibilitychange', () => {
    if (video && document.hidden && !document.pictureInPictureElement) video.pause();
  });
  window.addEventListener('pagehide', () => {if (video) video.pause()});
})();
