import { $, press, grid, mx, step } from '../utils/dom.js';
import { mod, intDet, modInv, keyInverse, clean, hill } from '../math/hillCipher.js';

// Fitur tab "Sandi rahasia": Hill Cipher

const keys = {
  2: [3, 3, 2, 5],
  3: [6, 24, 1, 13, 16, 10, 20, 17, 15],
};
let kn = 2;

function drawKey() {
  grid($('#inK'), kn * kn, kn, keys[kn], 'K');
  press('[data-k]', 'k', kn);
  checkKey();
  $('#cipherOut').innerHTML =
    '<p class="note">Tekan tombol enkripsi untuk melihat prosesnya di sini.</p>';
}

function getKey() {
  const v = Array.from({ length: kn * kn }, (_, i) => $('#K' + i).value.trim());
  if (v.some((x) => !/^-?\d{1,6}$/.test(x))) return null;
  keys[kn] = v.map(Number);
  return Array.from({ length: kn }, (_, i) => keys[kn].slice(i * kn, i * kn + kn));
}

function checkKey() {
  const K = getKey();
  const m = $('#keyMsg');
  if (!K) {
    m.className = 'warn p';
    m.textContent = 'Isi semua kotak kunci dengan bilangan bulat.';
    return null;
  }

  const d = intDet(K);
  const ok = modInv(mod(d)) !== null;
  m.className = 'warn ' + (ok ? 'm' : 'p');
  m.textContent = `det K = ${d}, mod 26 = ${mod(d)}. ${
    ok
      ? 'Kunci sah, pesan bisa dibuka kembali.'
      : 'Kunci tidak bisa dipakai karena tidak punya invers mod 26. Ganti angkanya.'
  }`;
  return ok ? K : null;
}

function doCipher(decrypt) {
  const K = checkKey();
  const out = $('#cipherOut');
  const msg = $('#msg').value;

  if (!K) {
    out.innerHTML = '<p>Perbaiki kunci dulu.</p>';
    return;
  }
  if (!clean(msg)) {
    out.innerHTML = '<p class="warn p">Tulis pesan yang berisi huruf A–Z.</p>';
    return;
  }
  if (decrypt && clean(msg).length % kn) {
    out.innerHTML = `<p class="warn p">Panjang pesan sandi harus kelipatan ${kn}. Pakai hasil enkripsi dengan kunci yang sama.</p>`;
    return;
  }

  let h = '';
  let use = K;

  if (decrypt) {
    const k = keyInverse(K);
    use = k.inv;
    h += step(
      'Buat kunci pembuka K⁻¹',
      `<p>det = ${k.d}. Invers ${mod(k.d)} mod 26 adalah <b>${k.di}</b>, karena ${mod(
        k.d
      )} × ${k.di} = ${mod(k.d) * k.di} ≡ 1.</p><div class="eq">adj K = ${mx(
        k.adj
      )}</div><div class="eq">K⁻¹ = ${k.di} × adj K (mod 26) = ${mx(k.inv)}</div>`
    );
  }

  const r = hill(msg, use);
  h += step(
    'Proses per blok',
    r.blocks
      .slice(0, 6)
      .map(
        (b) =>
          `<div class="eq"><b>${b.in}</b> ${mx(use)} × ${mx(
            b.p.map((v) => [v])
          )} = ${mx(b.raw.map((v) => [v]))} mod 26 = ${mx(b.c.map((v) => [v]))} <b>${
            b.o
          }</b></div>`
      )
      .join('') +
      (r.blocks.length > 6
        ? `<p class="note">…dan ${r.blocks.length - 6} blok lain dengan cara yang sama.</p>`
        : '')
  );

  out.innerHTML = `<h2>${
    decrypt ? 'Pesan terbuka' : 'Pesan sandi'
  }</h2><p class="big y" style="overflow-wrap:anywhere">${r.out}</p>${
    decrypt
      ? '<p class="note">Huruf X di ujung mungkin hanya pengisi blok. Spasi tidak disimpan.</p>'
      : '<div class="row"><button id="use">Pindahkan ke kotak pesan</button></div>'
  }${h}`;

  if (!decrypt) {
    $('#use').onclick = () => {
      $('#msg').value = r.out;
      $('#msg').focus();
    };
  }
}

function randomizeKey() {
  do {
    keys[kn] = Array.from({ length: kn * kn }, () => Math.floor(Math.random() * 26));
  } while (
    modInv(
      mod(
        intDet(Array.from({ length: kn }, (_, i) => keys[kn].slice(i * kn, i * kn + kn)))
      )
    ) === null
  );
  drawKey();
}

export function setKeySize(size) {
  kn = size;
  drawKey();
}

export function initSandi() {
  $('#inK').addEventListener('input', checkKey);
  $('#enc').onclick = () => doCipher(false);
  $('#dec').onclick = () => doCipher(true);
  $('#rnd').onclick = randomizeKey;
  drawKey();
}
