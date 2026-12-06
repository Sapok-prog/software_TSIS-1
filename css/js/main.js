(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const menuLabel = (open) => { const lang = window.PORTFOLIO_I18N?.getLanguage?.() || 'en'; const labels = {en:['Open navigation','Close navigation'],kk:['Мәзірді ашу','Мәзірді жабу'],ru:['Открыть меню','Закрыть меню']}; return labels[lang][open ? 1 : 0]; };
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      menuButton.setAttribute('aria-label', menuLabel(!expanded));
      nav.classList.toggle('open', !expanded);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', menuLabel(false));
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', menuLabel(false));
        menuButton.focus();
      }
    });
  }

  const list = document.getElementById('register-list');
  const filters = document.querySelectorAll('.filter-button');
  const items = window.PORTFOLIO_CONTENT?.requirements || [];
  let currentFilter = 'all';
  function renderRegister(filter='all') {
    currentFilter = filter;
    const lang = window.PORTFOLIO_I18N?.getLanguage?.() || 'en';
    const labels = {en:{missing:'Source wording not supplied',status:'SOURCE CHECK'},kk:{missing:'Бастапқы мәтін берілмеген',status:'БАСТАПҚЫ МӘТІНДІ ТЕКСЕРУ'},ru:{missing:'Исходная формулировка не предоставлена',status:'ПРОВЕРКА ИСТОЧНИКА'}};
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
      label.textContent = item.label === 'Source wording not supplied' ? labels[lang].missing : item.label;
      const status = document.createElement('span');
      status.className = 'register-pending';
      status.textContent = labels[lang].status;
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
  window.addEventListener('portfolio:languagechange', () => renderRegister(currentFilter));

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
      menuButton?.setAttribute('aria-label', menuLabel(false));
    }
  });

  // Workflow register filter (moved out of inline <script> so the CSP can forbid inline scripts).
  const workflow = document.querySelector('#workflow');
  if (workflow) {
    const wfButtons = workflow.querySelectorAll('[data-workflow-filter]');
    const wfGroups = workflow.querySelectorAll('[data-workflow-category]');
    wfButtons.forEach(button => button.addEventListener('click', () => {
      const selected = button.dataset.workflowFilter;
      wfButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      wfGroups.forEach(group => { group.hidden = selected !== 'all' && group.dataset.workflowCategory !== selected; });
    }));
  }


  // Copy the same public Telegram handle shown in the contact card.
  const copyButton = document.getElementById('copy-contact-btn');
  const copyStatus = document.getElementById('copy-status');
  const telegramHandle = '@amigos030';
  if (copyButton && copyStatus) {
    let copyTimer;
    const feedback = (success) => {
      const lang = window.PORTFOLIO_I18N?.getLanguage?.() || 'en';
      const messages = {
        en: success ? 'Copied! @amigos030' : 'Copy failed. Please select the handle manually.',
        ru: success ? 'Скопировано! @amigos030' : 'Не удалось скопировать. Скопируйте ник вручную.',
        kk: success ? 'Көшірілді! @amigos030' : 'Көшіру мүмкін болмады. Никті қолмен көшіріңіз.'
      };
      copyStatus.textContent = messages[lang] || messages.en;
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => { copyStatus.textContent = ''; }, 3500);
    };
    const legacyCopy = () => {
      const field = document.createElement('textarea');
      field.value = telegramHandle;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
      field.remove();
      return copied;
    };
    copyButton.addEventListener('click', async () => {
      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try { await navigator.clipboard.writeText(telegramHandle); copied = true; }
        catch (_) { copied = legacyCopy(); }
      } else copied = legacyCopy();
      feedback(copied);
    });
  }

  // Graceful failure: show the monogram if the portrait is missing or corrupt (replaces inline onerror).
  const portrait = document.querySelector('.portrait-frame img');
  if (portrait) {
    const showFallback = () => {
      portrait.style.display = 'none';
      const fallback = portrait.nextElementSibling;
      if (fallback) fallback.style.display = 'grid';
    };
    portrait.addEventListener('error', showFallback);
    if (portrait.complete && portrait.naturalWidth === 0) showFallback();
  }
})();
