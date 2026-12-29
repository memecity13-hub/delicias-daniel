// The event planner and partner video now live in fiesta/catering.js.
// Keep the staff entry accessible on older templates without overriding the ad.
(() => {
  const footer = document.querySelector('footer');
  if (!footer || footer.querySelector('.ops-link')) return;
  const a = document.createElement('a');
  a.className='ops-link';
  a.href='/admin.html';
  a.textContent='Staff console';
  a.setAttribute('rel','nofollow');
  footer.appendChild(a);
})();
