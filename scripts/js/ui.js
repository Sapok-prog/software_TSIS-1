/* Behavior: mobile menu, active-section highlight, copy-contact with localized feedback, portrait fallback. */
(function (P) {
  'use strict';
  var t = P.i18n.t;

  function initMenu() {
    var btn = document.getElementById('menu-btn'), nav = document.getElementById('nav');
    function close() { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open'); btn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); btn.focus(); } });
  }

  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    P.content.sectionsEls = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    P.content.sectionsEls.forEach(function (s) { io.observe(s); });
  }

  function initCopy() {
    var value = P.content.config.contact;
    var out = document.getElementById('contact-value'), status = document.getElementById('copy-status');
    out.textContent = value;
    var timer;
    function say(key) {
      status.textContent = t(key); clearTimeout(timer);
      timer = setTimeout(function () { status.textContent = ''; }, 3500);
    }
    function legacy() {
      var ta = document.createElement('textarea'); ta.value = value; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta); return ok;
    }
    document.getElementById('copy-btn').addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(function () { say('ui.copied'); }, function () { say(legacy() ? 'ui.copied' : 'ui.copyFail'); });
      } else { say(legacy() ? 'ui.copied' : 'ui.copyFail'); }
    });
  }

  function initPortrait() {
    var img = document.getElementById('portrait-img');
    function hide() { img.hidden = true; }
    img.addEventListener('error', hide);
    if (img.complete && img.naturalWidth === 0) hide(); // error fired before this script ran
  }

  P.ui = { init: function () { initMenu(); initScrollSpy(); initCopy(); initPortrait(); } };
})(window.Portfolio);
