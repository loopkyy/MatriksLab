import { str } from './fraction.js';

// Helper selektor dan pembangun tampilan DOM

export const $ = (s) => document.querySelector(s);
export const $$ = (s) => [...document.querySelectorAll(s)];

export const press = (sel, attr, val) => {
  $$(sel).forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset[attr] == val));
  });
};

export function grid(el, size, cols, vals, id) {
  el.style.gridTemplateColumns = `repeat(${cols},auto)`;
  el.innerHTML = Array.from(
    { length: size },
    (_, i) =>
      `<input id="${id}${i}" inputmode="text" autocomplete="off" aria-label="${id} elemen ${i + 1}" value="${vals[i] ?? 0}">`
  ).join('');
}

export const mx = (M, cls = '', hl) =>
  `<div class="mx ${cls}" style="grid-template-columns:repeat(${M[0].length},auto)">${M.map((r, i) =>
    r
      .map(
        (v, j) =>
          `<span class="${hl && hl(i, j) ? 'hl' : ''}">${typeof v === 'object' ? str(v) : v}</span>`
      )
      .join('')
  ).join('')}</div>`;

export const step = (title, body) => `<div class="step"><h3>${title}</h3>${body}</div>`;
