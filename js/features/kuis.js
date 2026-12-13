import { $, mx } from '../utils/dom.js';
import { mod } from '../math/hillCipher.js';

// Fitur tab "Main kuis": soal hitungan acak & bank soal konsep

const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const soal = (q, a, wrong, e, m = '') => ({
  q,
  a: String(a),
  o: shuffle([String(a), ...wrong.map(String)]),
  e,
  m,
});

// Pilihan salah berupa angka, selalu berbeda dari jawaban
const near = (a, c = []) => {
  const s = new Set(c.filter((x) => x !== a));
  while (s.size < 3) {
    const x = a + rand(-9, 9);
    if (x !== a) s.add(x);
  }
  return [...s].slice(0, 3);
};

// Soal hitungan: angkanya dibuat baru setiap kali
const generators = [
  () => {
    const a = rand(2, 9);
    const b = rand(1, 7);
    const c = rand(1, 7);
    const d = rand(2, 9);
    const D = a * d - b * c;
    return soal(
      'Berapa determinan matriks ini?',
      D,
      near(D, [a * d + b * c, -D]),
      `${a}·${d} − ${b}·${c} = ${D}`,
      mx(
        [
          [a, b],
          [c, d],
        ],
        'det'
      )
    );
  },
  () => {
    const a = rand(2, 5);
    const b = rand(2, 5);
    const c = rand(2, 5);
    const D = a * b * c;
    return soal(
      'Matriks segitiga. Berapa determinannya?',
      D,
      near(D, [a + b + c, 0]),
      `Untuk matriks segitiga, cukup kalikan diagonal: ${a}·${b}·${c} = ${D}`,
      mx(
        [
          [a, rand(1, 9), rand(1, 9)],
          [0, b, rand(1, 9)],
          [0, 0, c],
        ],
        'det'
      )
    );
  },
  () => {
    const a = rand(2, 4);
    const b = rand(2, 5);
    const k = rand(2, 3);
    const x = b * k;
    return soal(
      'Berapa nilai x supaya matriks ini TIDAK punya invers?',
      x,
      near(x, [b + k, a * b]),
      `det = 0, jadi ${a}·x − ${b}·${a * k} = 0, maka x = ${x}`,
      mx([
        [a, b],
        [a * k, 'x'],
      ])
    );
  },
  () => {
    const x = rand(1, 9);
    const y = rand(1, 9);
    return soal(
      `Detektif angka: x + y = ${x + y} dan x − y = ${x - y}. Berapa x?`,
      x,
      near(x, [y, x + y]),
      `Dengan Cramer: det A = −2, det A₁ = ${-2 * x}, jadi x = ${x}`
    );
  },
  () => {
    const i = rand(0, 25);
    const k = rand(2, 9);
    const L = (n) => String.fromCharCode(65 + n);
    const r = mod(i + k);
    return soal(
      `Mata-mata! Huruf ${L(i)} digeser ${k} langkah (mod 26). Jadi huruf apa?`,
      L(r),
      [L(mod(r + 1)), L(mod(r - 1)), L(mod(i - k))],
      `${L(i)} = ${i}, lalu (${i} + ${k}) mod 26 = ${r} = ${L(r)}`
    );
  },
  () => {
    const a = rand(2, 6);
    const d = rand(2, 6);
    const D = a * d;
    return soal(
      `Panah (${a}, 0) dan (0, ${d}) membentuk persegi panjang. Berapa |det|-nya?`,
      D,
      near(D, [a + d, 2 * (a + d)]),
      `|det| sama dengan luas: ${a} × ${d} = ${D}`
    );
  },
  () => {
    const D = rand(2, 6);
    const k = rand(2, 4);
    const r = D * k;
    return soal(
      `det A = ${D}. Satu baris A dikali ${k}. Berapa determinan barunya?`,
      r,
      near(r, [D, D + k, D * k * k]),
      `Satu baris dikali k membuat det ikut dikali k: ${D}·${k} = ${r}`
    );
  },
];

// Soal konsep: [pertanyaan, jawaban benar, salah, salah, salah, pembahasan]
const bank = [
  ['Matriks tidak punya invers kalau…', 'det = 0', 'det negatif', 'ada angka 0', 'ukurannya 3×3', 'det = 0 berarti bidangnya gepeng.'],
  ['Tanda kofaktor baris 1 kolom 2 adalah…', 'negatif', 'positif', 'nol', 'tergantung angkanya', '(−1)^(1+2) = −1.'],
  ['Pada aturan Cramer, A₂ dibuat dengan…', 'mengganti kolom 2 dengan b', 'mengganti baris 2 dengan b', 'menghapus kolom 2', 'mengalikan kolom 2 dengan b', 'Yang diganti kolomnya.'],
  ['A × A⁻¹ menghasilkan…', 'matriks identitas', 'matriks nol', 'matriks A', 'matriks adjoin', 'Invers membatalkan efek A.'],
  ['Dua baris matriks sama persis. Determinannya…', '0', '1', '2', 'tidak bisa dihitung', 'Bidangnya kehilangan satu arah.'],
  ['Dua baris ditukar. Determinannya…', 'berubah tanda', 'tetap', 'jadi nol', 'jadi dua kali', 'Menukar baris membalik orientasi.'],
  ['Adjoin adalah…', 'transpose matriks kofaktor', 'invers kali det nol', 'matriks identitas', 'kebalikan tiap angka', 'adj A = Cᵀ.'],
  ['det dari matriks identitas adalah…', '1', '0', '−1', 'sesuai ukurannya', 'Identitas tidak mengubah luas.'],
  ['Kunci Hill Cipher sah kalau det-nya…', 'relatif prima dengan 26', 'bilangan genap', 'kelipatan 13', 'lebih besar dari 26', 'Supaya det punya invers mod 26.'],
  ['det negatif artinya…', 'orientasi bidang terbalik', 'tidak punya invers', 'luasnya negatif', 'hitungannya salah', 'Luas tetap |det|, hanya arahnya terbalik.'],
].map((x) => () => ({ ...soal(x[0], x[1], x.slice(2, 5), x[5]), id: x[0] }));

const TOTAL = 8;
let round;
let qi;
let score;
let lives;
let streak;
let right;
let lastAsked = [];
let best = 0;

try {
  best = +localStorage.getItem('matrikslab-poin') || 0;
} catch (e) {}

function hud() {
  return `<div class="hud"><span class="pill">Soal ${qi + 1}/${TOTAL}</span><span class="pill hearts" aria-label="${lives} nyawa">${'♥'.repeat(
    lives
  )}${'♡'.repeat(3 - lives)}</span><span class="pill">Poin ${score}</span><span class="pill y">Combo ${streak}×</span></div>`;
}

function confetti() {
  const c = ['#1f8f52', '#ffc83d', '#f47b36', '#f9a0b0', '#4a6fd4'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('i');
    p.className = 'confetti';
    p.style.cssText = `left:${rand(0, 100)}vw;background:${
      c[i % 5]
    };animation-delay:${Math.random() * 0.6}s`;
    document.body.append(p);
    setTimeout(() => p.remove(), 3200);
  }
}

function finish() {
  const el = $('#quiz');
  $('#bar').style.width = '100%';
  const record = score > best;
  best = Math.max(best, score);
  try {
    localStorage.setItem('matrikslab-poin', best);
  } catch (e) {}

  const title = !lives
    ? 'Coba lagi, kamu pasti bisa!'
    : right === TOTAL
    ? 'Master Matriks'
    : right >= 5
    ? 'Jago Determinan'
    : 'Pejuang Baris & Kolom';

  el.innerHTML = `<h3>${title}</h3><p class="big y">${score} poin</p><p>Benar ${right} dari ${TOTAL} soal. ${
    record ? 'Rekor baru!' : 'Rekor terbaikmu: ' + best
  }</p><button class="go" id="again">Main lagi (soal baru)</button>`;
  $('#again').onclick = newRound;
  if (lives && right >= 5) confetti();
}

function renderQuiz() {
  const el = $('#quiz');
  const q = round[qi];
  $('#bar').style.width = (qi / TOTAL) * 100 + '%';

  el.innerHTML = `${hud()}<h3 class="ask">${q.q}</h3>${
    q.m ? `<div class="eq center">${q.m}</div>` : ''
  }<div class="answers">${q.o
    .map((o, i) => `<button class="opt c${i}" data-v="${o}">${o}</button>`)
    .join('')}</div><div id="fb" aria-live="polite"></div>`;

  const opts = [...el.querySelectorAll('.opt')];
  opts.forEach((b) => {
    b.onclick = () => {
      const ok = b.dataset.v === q.a;
      if (ok) {
        right++;
        streak++;
        score += 10 + (streak - 1) * 5;
      } else {
        lives--;
        streak = 0;
      }

      opts.forEach((x) => {
        x.disabled = true;
        x.classList.add(x.dataset.v === q.a ? 'benar' : x === b ? 'salah' : 'redup');
      });

      el.querySelector('.hud').outerHTML = hud();
      const last = !lives || qi === TOTAL - 1;
      const cheer = ok
        ? shuffle(['Mantap!', 'Keren!', 'Tepat sekali!', 'Gas terus!'])[0]
        : 'Ups, belum tepat.';

      $('#fb').innerHTML = `<p class="warn ${ok ? 'm' : 'p'}">${cheer} ${
        q.e
      }</p><button class="go" id="next">${last ? 'Lihat hasil' : 'Lanjut →'}</button>`;

      $('#next').onclick = () => {
        if (last) {
          finish();
        } else {
          qi++;
          renderQuiz();
        }
      };
    };
  });
}

function newRound() {
  // 5 soal hitungan + 3 soal konsep yang tidak muncul di ronde sebelumnya
  const hitung = shuffle(generators).slice(0, 5).map((f) => f());
  const konsep = shuffle(bank.map((f) => f()).filter((s) => !lastAsked.includes(s.id))).slice(
    0,
    TOTAL - 5
  );
  lastAsked = konsep.map((s) => s.id);
  round = shuffle([...hitung, ...konsep]);
  qi = score = streak = right = 0;
  lives = 3;
  renderQuiz();
}

export function initKuis() {
  newRound();
}
