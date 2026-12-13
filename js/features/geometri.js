import { $, mx } from '../utils/dom.js';

// Fitur tab "Pahami": visualisasi determinan sebagai luas jajar genjang

const values = [3, 1, 1, 2];
const names = ['a', 'b', 'c', 'd'];

function renderGeometry() {
  const [a, b, c, d] = values;
  const D = a * d - b * c;
  const f = (v) => +v.toFixed(2);

  let gridLines = '';
  for (let i = -7; i <= 7; i++) {
    gridLines += `<path d="M${i} -7V7M-7 ${i}H7" stroke="var(--line)" stroke-width="${
      i ? 0.02 : 0.07
    }" opacity="${i ? 0.35 : 1}"/>`;
  }

  const parallelogram = `<polygon points="0,0 ${a},${-c} ${a + b},${-c - d} ${b},${-d}" fill="${
    D < 0 ? 'var(--pink)' : 'var(--yellow)'
  }" opacity=".8" stroke="var(--line)" stroke-width=".08"/>`;

  const vectors = [
    [a, c, 'var(--pink)'],
    [b, d, 'var(--blue)'],
  ]
    .map(
      ([x, y, col]) =>
        `<line x1="0" y1="0" x2="${x}" y2="${-y}" stroke="${col}" stroke-width=".22"/><circle cx="${x}" cy="${-y}" r=".25" fill="${col}" stroke="var(--line)" stroke-width=".06"/>`
    )
    .join('');

  $('#geo').innerHTML = gridLines + parallelogram + vectors;
  $('#geoEq').innerHTML = `det ${mx(
    [
      [a, b],
      [c, d],
    ],
    'det'
  )} = (${a})(${d}) − (${b})(${c}) = <b class="big">${f(D)}</b>`;

  $('#geoMsg').textContent =
    D === 0
      ? 'Gepeng! Luasnya 0, jadi matriks ini tidak punya invers.'
      : D < 0
      ? `Bidangnya terbalik (det negatif). Luas = ${f(-D)}.`
      : `Luas jajar genjang = ${f(D)}.`;
}

export function initGeometri() {
  $('#sliders').innerHTML = names
    .map(
      (k, i) =>
        `<label for="s${i}"><b>${k} = <span id="v${i}">${values[i]}</span></b></label><input type="range" id="s${i}" min="-3" max="3" step="0.5" value="${values[i]}">`
    )
    .join('');

  $('#sliders').addEventListener('input', (e) => {
    const i = +e.target.id.slice(1);
    values[i] = +e.target.value;
    $('#v' + i).textContent = values[i];
    renderGeometry();
  });

  renderGeometry();
}
