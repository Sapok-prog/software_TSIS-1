(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('open', !expanded);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.focus();
      }
    });
  }

  const list = document.getElementById('register-list');
  const filters = document.querySelectorAll('.filter-button');
  const items = window.PORTFOLIO_CONTENT?.requirements || [];
  function renderRegister(filter='all') {
    if (!list) return;
    const visible = filter === 'all' ? items : items.filter(item => item.type === filter);
    list.replaceChildren();
    visible.forEach(item => {
      const row = document.createElement('div');
      row.className = 'register-item';
      const id = document.createElement('span');
      id.className = 'register-id';
      id.textContent = item.id;
      const label = document.createElement('span');
      label.className = 'register-label';
      label.textContent = item.label;
      const status = document.createElement('span');
      status.className = 'register-pending';
      status.textContent = 'SOURCE CHECK';
      row.append(id, label, status);
      list.append(row);
    });
  }
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderRegister(button.dataset.filter);
  }));
  renderRegister();

  const backToTop = document.querySelector('.back-to-top');
  const updateTopButton = () => backToTop?.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', updateTopButton, {passive:true});
  updateTopButton();
  backToTop?.addEventListener('click', () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));

  // Close any open navigation if the viewport grows beyond the mobile breakpoint.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 800 && nav?.classList.contains('open')) {
      nav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded','false');
    }
  });
})();
