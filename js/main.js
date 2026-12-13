import { $, press } from './utils/dom.js';
import { initGeometri } from './features/geometri.js';
import {
  initKalkulator,
  applyPreset,
  setMatrixSize,
  setOperation,
  setRowPick,
} from './features/kalkulator.js';
import { initSandi, setKeySize } from './features/sandi.js';
import { initKuis } from './features/kuis.js';

// Entry point aplikasi: navigasi tab, menu responsif, dan inisialisasi fitur

const tabs = ['beranda', 'belajar', 'hitung', 'sandi', 'kuis'];

function show(t) {
  if (!tabs.includes(t)) t = 'beranda';
  $('#nav').classList.remove('open');
  $('#menu').setAttribute('aria-expanded', 'false');
  tabs.forEach((x) => {
    $('#t-' + x).hidden = x !== t;
  });
  press('[data-tab]', 'tab', t);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;

  const go = d.tab || d.go;
  if (go) {
    show(go);
    window.scrollTo(0, 0);
    try {
      history.replaceState(null, '', '#' + go);
    } catch (_) {}
  }

  if (d.preset) applyPreset(d.preset);
  if (d.n) setMatrixSize(+d.n);
  if (d.op) setOperation(d.op);
  if (d.r) setRowPick(+d.r);
  if (d.k) setKeySize(+d.k);
});

window.addEventListener('hashchange', () => show(location.hash.slice(1)));

$('#menu').onclick = () => {
  $('#menu').setAttribute('aria-expanded', String($('#nav').classList.toggle('open')));
};

$('#down').onclick = () => {
  $('#peta').scrollIntoView({ behavior: 'smooth' });
};

// Inisialisasi seluruh fitur
initGeometri();
initKalkulator();
initSandi();
initKuis();
show(location.hash.slice(1));
