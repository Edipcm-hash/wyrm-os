/* WYRM OS — marka: wyrm sigili (SVG) */
'use strict';

(function () {
  const SIG = '<svg class="wsig" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<circle cx="32" cy="32" r="29.5" fill="none" stroke="currentColor" stroke-opacity=".28" stroke-width="1" stroke-dasharray="3 7"/>' +
    '<circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width=".8" stroke-dasharray="1 6"/>' +
    '<path d="M16 54 L20 42 L24 34 L12 22 L26 30 L22 12 L32 28 L40 24 L54 30 L56 36 L48 38 L46 41 L44 38 L48 46 L40 46 L36 42 L34 52 L24 56 Z" fill="currentColor"/>' +
    '<path d="" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>' +
    '<path d="M40 31 L47 33 L43 37 Z" fill="#05070a"/>' +
    '<circle cx="43.5" cy="34" r="1.1" fill="#ffd166"/><circle cx="51" cy="33" r="0.8" fill="#05070a"/>' +
    '<path d="M36 42 L46 41" stroke="#05070a" stroke-width=".8" fill="none" opacity=".6"/>' +
    '</svg>';

  function inject() {
    if (document.getElementById('wyrm-brand-defs')) return;
    const d = document.createElement('div');
    d.id = 'wyrm-brand-defs';
    d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = SIG;
    document.body.appendChild(d);
    window.WYRM_BRAND_SVG = SIG;
  }

  function apply() {
    inject();

    /* Başlat düğmesi: sadece sigil */
    const start = document.querySelector('.start-btn');
    if (start) {
      start.innerHTML = '<span class="brand-mark"><img class="brand-img" src="img/logo.png" alt=""></span>';
      start.setAttribute('aria-label', tr('task.start'));
      start.classList.add('icon-only');
    }

    /* Auth logosu: yeni amblem + wordmark */
    const logo = document.querySelector('.auth-logo');
    if (logo && !logo.dataset.brand) {
      logo.dataset.brand = '1';
      logo.innerHTML = '<span class="brand-mark big"><img class="brand-img" src="img/logo.png" alt=""></span><span class="brand-word">WYRM</span>';
    }

    /* Auth duvarındaki eski ASCII ejderha yerine sigil */
    const dragon = document.querySelector('.auth-dragon');
    if (dragon && !dragon.dataset.brand) {
      dragon.dataset.brand = '1';
      dragon.innerHTML = '<span class="brand-mark watermark"><img class="brand-img" src="img/logo.png" alt=""></span>';
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();

  /* dil değişiminde yeniden uygula */
  window.addEventListener('wyrm:lang', apply);
})();
