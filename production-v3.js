(() => {
  const ready = (fn) => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn, {once:true}) : fn();
  ready(() => {
    // Final public copy cleanup: remove stale price/review language from the rendered page.
    const replacements = [
      [/clear starting prices/gi,'custom quotes for every order'],
      [/starting prices?/gi,'custom quotes'],
      [/latest tray prices/gi,'latest tray options'],
      [/pickup pricing/gi,'pickup details'],
      [/prices? shown/gi,'menu details shown'],
      [/final pricing/gi,'final custom quote'],
      [/custom price/gi,'custom quote'],
      [/verified customer reviews are coming soon\.?/gi,'Read genuine customer feedback on Google.'],
      [/we only publish genuine customer feedback with permission\.[^]*?appear here\./gi,'Read genuine customer feedback on Google and share your own experience after a completed order.']
    ];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const parent = node.parentElement;
      if (!parent || ['SCRIPT','STYLE'].includes(parent.tagName)) return;
      let text = node.nodeValue || '';
      replacements.forEach(([rx,value]) => { text = text.replace(rx,value); });
      text = text.replace(/from\s*\$[\d,.]+/gi,'Call for quote').replace(/\$[\d,.]+(?:\s*[-–]\s*\$?[\d,.]+)?/g,'Call for quote');
      node.nodeValue = text;
    });

    document.querySelectorAll('.price,.package-price,.ceviche-price strong').forEach(el => {
      el.textContent = 'Call for quote';
      el.classList.add('quote-only-price');
    });

    // Refresh ABARCALYST promo without removing the existing commercial/video.
    const ad = document.querySelector('.abarcalyst-ad');
    if (ad) {
      const badge = ad.querySelector('.ab-badge');
      const status = ad.querySelector('.ab-status');
      const wordmark = ad.querySelector('.ab-wordmark');
      const tagline = ad.querySelector('.ab-tagline');
      const heading = ad.querySelector('h2');
      const paragraphs = [...ad.querySelectorAll('.ab-copy p')];
      const pills = ad.querySelector('.ab-pills');
      const disclaimer = ad.querySelector('.ab-disclaimer');
      if (badge) badge.textContent = 'ABARCALYST • Early Access Preview';
      if (status) status.textContent = 'Soft-launch build in progress';
      if (wordmark) wordmark.textContent = 'ABARCALYST';
      if (tagline) tagline.textContent = 'ONE WORLD. TRUSTED COMMERCE.';
      if (heading) heading.textContent = 'Trust-first commerce for a worldwide marketplace.';
      if (paragraphs[0]) paragraphs[0].textContent = 'Buy, sell, rent, hire, work, request and discover opportunities through a worldwide live-map experience, with protected commerce features enabled only where the required trust, wallet and support rails are ready.';
      if (paragraphs[1]) paragraphs[1].textContent = 'Bladimir Abarca and Fatima Trinidad Abarca built ABARCALYST to help people turn trust into opportunity.';
      if (pills) pills.innerHTML = '<span>Buy</span><span>Sell</span><span>Rent</span><span>Hire</span><span>Work</span><span>Request</span><span>Tasks</span><span>Worldwide Live Map</span><span>USDC on Solana</span>';
      if (disclaimer) disclaimer.textContent = 'Early Access preview. Worldwide browsing and posting are being built broadly; protected transaction features are capability-gated and may not be available in every location.';
      const explore = ad.querySelector('.ab-cta');
      const wait = ad.querySelector('.ab-waitlist');
      if (explore) { explore.href='https://abarcalyst.com'; explore.textContent='Explore ABARCALYST →'; }
      if (wait) { wait.href='https://abarcalyst.com/?v=early-access-funnel'; wait.textContent='Join Early Access →'; }
    }

    // Add a clear operations-console link without exposing any customer data.
    const footer = document.querySelector('footer');
    if (footer && !footer.querySelector('.ops-link')) {
      const link = document.createElement('a');
      link.className = 'ops-link';
      link.href = '/admin.html';
      link.textContent = 'Staff Order Console';
      link.setAttribute('rel','nofollow');
      footer.appendChild(link);
    }

    // Add structured request IDs to quote submissions so staff can track requests consistently.
    const form = document.getElementById('form');
    if (form && !form.dataset.v3RequestId) {
      const makeId = () => {
        const d = new Date();
        const ymd = `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
        const tail = Math.random().toString(36).slice(2,6).toUpperCase();
        return `DD-${ymd}-${tail}`;
      };
      form.dataset.v3RequestId = makeId();
      const note = form.querySelector('.form-note');
      if (note) note.textContent = `Request ID ${form.dataset.v3RequestId} • Sending this form prepares a text or email; it is not a confirmed booking.`;
      const originalSubmit = form.onsubmit;
      form.addEventListener('submit', () => {
        form.dataset.v3RequestId = form.dataset.v3RequestId || makeId();
      }, {capture:true});
    }
  });
})();
