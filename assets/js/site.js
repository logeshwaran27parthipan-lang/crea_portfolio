// Link handling shared by all pages: external links, short aliases, and the "shop opens soon" notice.
(function () {
  let toast, timer;
  const say = msg => {
    if (!toast) {
      toast = document.createElement('div'); toast.setAttribute('role', 'status');
      toast.style.cssText = 'position:fixed;left:50%;bottom:32px;transform:translateX(-50%);background:#1A1A47;color:#fff;font:400 15px Jost,sans-serif;padding:14px 26px;z-index:200;transition:opacity .3s';
      document.body.appendChild(toast);
    }
    toast.textContent = msg; toast.style.opacity = 1; clearTimeout(timer); timer = setTimeout(() => { toast.style.opacity = 0; }, 2600);
  };
  const ALIAS = { '/work': 'works.html', '/work/projects': 'works.html', '/work/categories': 'works.html', '/services': 'services.html', '/enquiry': 'enquiry.html' };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    const h = a.getAttribute('href');
    if (/^https?:/.test(h)) { a.target = '_blank'; a.rel = 'noopener'; return; }
    if (/^(#|tel:|mailto:)/.test(h) || /^[\w-]+\.html([?#].*)?$/.test(h)) return;
    e.preventDefault();
    const m = h.match(/^([^?#]*)(.*)$/);
    if (ALIAS[m[1]]) location.href = ALIAS[m[1]] + m[2];
    else say(m[1] === '/shop' ? 'The shop opens soon.' : 'This document is available on request.');
  }, true);
})();
