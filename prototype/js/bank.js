/* WYRM OS — hayali banka: güvenli kasa */
'use strict';

(function () {
  function bk() {
    if (!S.bank) S.bank = { balance: 0, log: [], day: 0 };
    if (!S.bank.log) S.bank.log = [];
    return S.bank;
  }

  function today() { return Math.floor(Date.now() / 86400000); }

  function interest() {
    const b = bk();
    const t = today();
    if (b.day === t) return;
    b.day = t;
    if (b.balance > 0) {
      const gain = Math.floor(b.balance * 0.005);
      if (gain > 0) {
        b.balance += gain;
        b.log.unshift({ t: Date.now(), k: 'interest', v: gain });
        save();
      }
    }
  }

  function deposit(n) {
    const b = bk();
    n = Math.floor(n);
    if (!n || n <= 0) return tr('bank.err');
    if (n > S.money) return tr('bank.err');
    S.money -= n;
    b.balance += n;
    b.log.unshift({ t: Date.now(), k: 'in', v: n });
    save(); renderStatus();
    if (window.Sfx) Sfx.coin();
    return null;
  }

  function withdraw(n) {
    const b = bk();
    n = Math.floor(n);
    if (!n || n <= 0) return tr('bank.err');
    if (n > b.balance) return tr('bank.err');
    b.balance -= n;
    S.money += n;
    b.log.unshift({ t: Date.now(), k: 'out', v: n });
    save(); renderStatus();
    if (window.Sfx) Sfx.coin();
    return null;
  }

  function renderBank(body) {
    interest();
    body.innerHTML = '';
    const b = bk();
    const wrap = el('div', 'bank');
    wrap.innerHTML =
      '<div class="bk-head"><b>' + tr('bank.title') + '</b><span class="muted">' + tr('bank.safe') + '</span></div>' +
      '<div class="bk-cards">' +
      '  <div class="bk-card"><span>' + tr('bank.wallet') + '</span><b>₿' + S.money + '</b></div>' +
      '  <div class="bk-card vault"><span>' + tr('bank.vault') + '</span><b>₿' + b.balance + '</b></div>' +
      '</div>' +
      '<div class="bk-form"><label>' + tr('bank.amount') + '<input id="bkAmt" type="number" min="1" placeholder="1000" /></label>' +
      '  <div class="bk-btns"><button id="bkIn">' + tr('bank.deposit') + '</button>' +
      '  <button id="bkOut">' + tr('bank.withdraw') + '</button></div>' +
      '  <div class="bk-quick"><button data-q="0.25">25%</button><button data-q="0.5">50%</button><button data-q="1">100%</button></div>' +
      '</div>' +
      '<div class="bk-note">' + tr('bank.note') + '</div>' +
      '<div class="bk-log"><div class="bk-h">' + tr('bank.log') + '</div>' + (b.log.length ? b.log.slice(0, 8).map(e =>
        '<div class="bk-row"><span>' + (e.k === 'in' ? '→ ' + tr('bank.deposit') : e.k === 'out' ? '← ' + tr('bank.withdraw') : '＋ ' + tr('bank.interest')) + '</span>' +
        '<em>₿' + e.v + '</em><i>' + new Date(e.t).toLocaleTimeString() + '</i></div>'
      ).join('') : '<div class="muted">' + tr('bank.empty') + '</div>') + '</div>';
    body.appendChild(wrap);

    const amt = wrap.querySelector('#bkAmt');
    const doDep = () => {
      const n = parseInt(amt.value, 10);
      const err = deposit(n);
      if (err) toast(err); else renderBank(body);
    };
    const doWit = () => {
      const n = parseInt(amt.value, 10);
      const err = withdraw(n);
      if (err) toast(err); else renderBank(body);
    };
    wrap.querySelector('#bkIn').addEventListener('click', doDep);
    wrap.querySelector('#bkOut').addEventListener('click', doWit);
    wrap.querySelectorAll('.bk-quick button').forEach(q => {
      q.addEventListener('click', () => {
        const ratio = parseFloat(q.dataset.q);
        amt.value = Math.max(1, Math.floor((S.money > 0 ? S.money : b.balance) * ratio));
      });
    });
  }

  if (!APPS.find(a => a.id === 'bank')) {
    APPS.splice(8, 0, { id: 'bank', icon: '¤', name: 'app.bank', sub: 'app.bank.s', w: 780, h: 560 });
    RENDERERS.bank = renderBank;
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }

  const EXT = window.EXT || (window.EXT = {});
  EXT.bank = ctx => {
    const b = bk();
    interest();
    const sub = ctx.a0 || 'status';
    const n = parseInt(ctx.a1, 10);
    if (sub === 'deposit') {
      const err = deposit(n);
      if (err) ctx.print('[!] ' + err, 'err');
      else ctx.print('[+] kasaya yatırıldı: ₿' + n + ' · kasa: ₿' + b.balance, 'ok');
      return;
    }
    if (sub === 'withdraw') {
      const err = withdraw(n);
      if (err) ctx.print('[!] ' + err, 'err');
      else ctx.print('[+] çekildi: ₿' + n + ' · cüzdan: ₿' + S.money, 'ok');
      return;
    }
    ctx.print('BANKA · ' + tr('bank.title'));
    ctx.print('  cüzdan: ₿' + S.money);
    ctx.print('  kasa  : ₿' + b.balance + '  (' + tr('bank.safe') + ')');
    ctx.print('  bank deposit <n> · bank withdraw <n>', 'dim');
  };

  window.WYRM_BANK = { bk, deposit, withdraw, interest };
})();
