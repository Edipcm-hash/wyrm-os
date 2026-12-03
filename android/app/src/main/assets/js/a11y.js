/* WYRM OS - erişilebilirlik: klavye ile masaüstü ve menü */
'use strict';

(function () {
  function mark() {
    document.querySelectorAll('.dicon,.titem,.start-btn').forEach(el => {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
      if (!el.hasAttribute('aria-label')) {
        const t = (el.querySelector('.l') || el).textContent.trim();
        if (t) el.setAttribute('aria-label', t);
      }
    });
  }
  setInterval(mark, 1200);

  document.addEventListener('keydown', e => {
    const el = document.activeElement;
    if ((e.key === 'Enter' || e.key === ' ') && el && (el.classList.contains('dicon') || el.classList.contains('titem') || el.classList.contains('start-btn'))) {
      e.preventDefault();
      el.click();
    }
    if (e.key === 'Escape') {
      const sm = document.getElementById('startmenu');
      if (sm && !sm.classList.contains('hidden')) sm.classList.add('hidden');
    }
  });
})();
