(() => {
  'use strict';
  const config = window.PORTFOLIO_CONFIG || {};
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  const email = String(config.email || '').trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.querySelectorAll('[data-email]').forEach(el => {
      const icon = el.querySelector('svg')?.cloneNode(true);
      const link = document.createElement('a');
      link.href = 'mailto:' + email;
      link.className = el.className;
      link.setAttribute('data-email', '');
      if (icon) link.append(icon);
      link.append(document.createTextNode(' ' + email));
      el.replaceWith(link);
    });
  }
  const phone = String(config.phone || '').trim();
  const dial = phone.replace(/[^+\d]/g, '');
  if (/^\+?\d{7,15}$/.test(dial)) {
    document.querySelectorAll('[data-phone]').forEach(el => {
      const icon = el.querySelector('svg')?.cloneNode(true);
      el.href = 'tel:' + dial;
      el.replaceChildren(...(icon ? [icon] : []), document.createTextNode(' ' + phone));
    });
  }
  if (config.availability) {
    const el = document.querySelector('[data-availability]');
    el.textContent = config.availability;
    el.hidden = false;
  }
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) {setMenu(false); toggle.focus();} });
  document.addEventListener('click', e => {if (!nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);});
  window.matchMedia('(min-width:801px)').addEventListener('change', () => setMenu(false));
  if ('IntersectionObserver' in window) {
    const links = [...nav.querySelectorAll('a')];
    const navObserver = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        links.forEach(a => {if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');});
      }
    }, {rootMargin:'-20% 0px -55% 0px'});
    document.querySelectorAll('main section[id]').forEach(s => navObserver.observe(s));
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const reveal = new IntersectionObserver(entries => {entries.forEach(e => {if (e.isIntersecting) {e.target.classList.add('reveal'); reveal.unobserve(e.target);}});},{threshold:.12});
      document.querySelectorAll('.section-heading,.featured,.skill-feature,.leadership-card,.award-card,.education-card,.contact-panel').forEach(e => reveal.observe(e));
    }
  }
})();
