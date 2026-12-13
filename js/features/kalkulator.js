import { $, press, grid, mx, step } from '../utils/dom.js';
import { F, parse, add, mul, div, str, par } from '../utils/fraction.js';
import { minor, det, adjoint, gaussJordan, replaceCol, cramer } from '../math/matrix.js';

// Fitur tab "Hitung": kalkulator determinan, invers, dan SPL Cramer

let n = 2;
let rowPick = 0;
let op = 'det';

const presets = {
  dua: {
    A: [
      [4, 3],
      [2, 5],
    ],
    b: [11, 9],
    s: 'Latihan dasar: 4x + 3y = 11 dan 2x + 5y = 9.',
  },
  kantin: {
    A: [
      [2, 1, 1],
      [1, 3, 2],
      [3, 2, 1],
    ],
    b: [30000, 28000, 46000],
    s: 'Kantin: x = nasi goreng, y = es teh, z = gorengan. 2x+y+z = 30.000, x+3y+2z = 28.000, 3x+2y+z = 46.000.',
  },
  tiket: {
    A: [
      [1, 1],
      [15000, 25000],
    ],
    b: [200, 3800000],
    s: 'Pensi sekolah: terjual 200 tiket, pemasukan Rp3.800.000. Tiket reguler Rp15.000 (x), VIP Rp25.000 (y).',
  },
  nol: {
    A: [
      [1, 2, 3],
      [2, 4, 6],
      [1, 0, 1],
    ],
    b: [1, 2, 3],
    s: 'Baris 2 adalah dua kali baris 1, jadi det = 0. Lihat apa yang terjadi.',
  },
};

function detSteps(M, r = 0, name = 'A') {
  if (M.length === 2) {
    const [[a, b], [c, d]] = M;
    return `<div class="eq">det ${name} = ${mx(M, 'det')} = ${par(a)}·${par(d)} − ${par(b)}·${par(
      c
    )} = <b>${str(det(M))}</b></div>`;
  }

  let h = `<div class="eq">det ${name}, ekspansi baris ${r + 1}: ${mx(
    M,
    'det',
    (i) => i === r
  )}</div>`;

  const terms = M[r].map((v, c) => {
    const m = minor(M, r, c);
    const dm = det(m);
    const s = (r + c) % 2 ? -1n : 1n;
    h += `<div class="eq">${s < 0n ? '−' : '+'} ${par(v)} × ${mx(m, 'det')} = ${
      s < 0n ? '−' : '+'
    } ${par(v)} × ${par(dm)}</div>`;
    return mul(F(s), mul(v, dm));
  });

  return (
    h +
    `<div class="eq">det ${name} = ${terms.map(par).join(' + ')} = <b>${str(det(M))}</b></div>`
  );
}

function load(A, b) {
  n = A.length;
  grid($('#inA'), n * n, n, A.flat(), 'A');
  grid($('#inB'), n, 1, b, 'b');
  if (rowPick >= n) rowPick = 0;
  run();
}

function read() {
  const A = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => parse($('#A' + (i * n + j)).value))
  );
  return {
    A,
    b: Array.from({ length: n }, (_, i) => parse($('#b' + i).value)),
  };
}

function run() {
  press('[data-n]', 'n', n);
  press('[data-op]', 'op', op);
  press('[data-r]', 'r', rowPick);
  $('#rowPick').hidden = !(n === 3 && op === 'det');

  const out = $('#out');
  try {
    const { A, b } = read();
    const D = det(A);
    let h = '';
    const singular = '<p class="warn p">det = 0, matriks singular. Tidak ada invers.</p>';

    if (op === 'det') {
      h =
        '<h2>Determinan</h2>' +
        step('Hitung', detSteps(A, n === 3 ? rowPick : 0)) +
        `<p class="big y">det A = ${str(D)}</p><p>${
          D.n ? 'Tidak nol, jadi A punya invers.' : 'Nol, jadi A tidak punya invers.'
        }</p>`;
    } else if (op === 'adj') {
      h = '<h2>Invers dengan adjoin</h2>' + step('1. Cari determinan', detSteps(A));
      if (!D.n) {
        h += singular;
      } else {
        const { C, adj } = adjoint(A);
        const inv = adj.map((r) => r.map((v) => div(v, D)));
        const check = A.map((r) =>
          inv[0].map((_, j) => r.reduce((s, v, k) => add(s, mul(v, inv[k][j])), F(0n)))
        );

        h +=
          step(
            '2. Matriks kofaktor',
            `<p>Tiap posisi: (−1)<sup>i+j</sup> × determinan minornya.</p><div class="eq">C = ${mx(
              C
            )}</div>`
          ) +
          step('3. Adjoin = transpose kofaktor', `<div class="eq">adj A = ${mx(adj)}</div>`) +
          step(
            '4. Bagi dengan det',
            `<div class="eq">A⁻¹ = 1/${par(D)} × ${mx(adj)} = ${mx(inv)}</div>`
          ) +
          step('5. Cek: A × A⁻¹ harus I', `<div class="eq">${mx(check)}</div>`);
      }
    } else if (op === 'gj') {
      const { inv, log } = gaussJordan(A);
      h =
        '<h2>Invers dengan eliminasi baris</h2><p>Tulis [A | I], lalu ubah sisi kiri menjadi I. Sisi kanan berubah jadi A⁻¹.</p>';
      h += log
        .map((s, i) =>
          step(`${i + 1}. ${s.t}`, `<div class="eq">${mx(s.M, '', (r, c) => c >= n)}</div>`)
        )
        .join('');
      h += inv
        ? `<div class="eq"><b>A⁻¹ =</b> ${mx(inv)}</div>`
        : singular + '<p>Ada kolom tanpa pivot, sisi kiri tidak bisa menjadi I.</p>';
    } else {
      const { Di, x } = cramer(A, b);
      const vars = ['x', 'y', 'z'];
      h = '<h2>SPL dengan aturan Cramer</h2>' + step('1. det A', detSteps(A));

      if (!x) {
        h += `<p class="warn p">det A = 0, aturan Cramer tidak bisa dipakai. ${
          Di.some((d) => d.n)
            ? 'Sistem ini tidak punya solusi.'
            : 'Sistem ini bisa punya tak hingga solusi atau tidak punya solusi. Periksa dengan eliminasi baris.'
        }</p>`;
      } else {
        h += x
          .map((val, k) =>
            step(
              `${k + 2}. Ganti kolom ${k + 1} dengan b`,
              detSteps(replaceCol(A, b, k), 0, 'A' + '₁₂₃'[k]) +
                `<div class="eq">${vars[k]} = ${par(Di[k])} / ${par(D)} = <b>${str(
                  val
                )}</b></div>`
            )
          )
          .join('');
        h += `<p class="big m">${x.map((q, k) => `${vars[k]} = ${str(q)}`).join(', ')}</p>`;
      }
    }

    out.innerHTML = h;
  } catch (e) {
    out.innerHTML = `<p class="warn p">${e.message} Perbaiki lalu hitung lagi.</p>`;
  }
}

export function applyPreset(k) {
  const p = presets[k];
  $('#story').textContent = p.s;
  if (k === 'kantin' || k === 'tiket') op = 'cramer';
  load(p.A, p.b);
}

export function setMatrixSize(m) {
  if (m !== n) {
    $('#story').textContent = '';
    const p = presets[m === 2 ? 'dua' : 'kantin'];
    load(p.A, p.b);
  }
}

export function setOperation(nextOp) {
  op = nextOp;
  run();
}

export function setRowPick(r) {
  rowPick = r;
  run();
}

export function initKalkulator() {
  $('#t-hitung').addEventListener('input', run);
  load(presets.dua.A, presets.dua.b);
  $('#story').textContent = presets.dua.s;
}
