import { F, add, sub, mul, div, str, par } from '../utils/fraction.js';

// Operasi inti matriks dengan pecahan eksak

export const minor = (M, r, c) =>
  M.filter((_, i) => i !== r).map((x) => x.filter((_, j) => j !== c));

export const det = (M, r = 0) =>
  M.length === 1
    ? M[0][0]
    : M[r].reduce(
        (s, v, c) =>
          add(s, mul(F((r + c) % 2 ? -1n : 1n), mul(v, det(minor(M, r, c))))),
        F(0n)
      );

export const adjoint = (M) => {
  const C = M.map((x, i) =>
    x.map((_, j) => mul(F((i + j) % 2 ? -1n : 1n), det(minor(M, i, j))))
  );
  return {
    C,
    adj: C[0].map((_, j) => C.map((x) => x[j])),
  };
};

export function gaussJordan(A) {
  const n = A.length;
  const M = A.map((r, i) => [...r, ...r.map((_, j) => F(i === j ? 1n : 0n))]);
  const log = [];
  const snap = (t) => log.push({ t, M: M.map((r) => [...r]) });

  for (let c = 0; c < n; c++) {
    const p = M.findIndex((r, i) => i >= c && r[c].n !== 0n);
    if (p < 0) return { inv: null, log };

    if (p !== c) {
      [M[p], M[c]] = [M[c], M[p]];
      snap(`Tukar B${c + 1} dengan B${p + 1}`);
    }

    const pv = M[c][c];
    if (str(pv) !== '1') {
      M[c] = M[c].map((v) => div(v, pv));
      snap(`B${c + 1} dibagi ${par(pv)}`);
    }

    for (let i = 0; i < n; i++) {
      const f = M[i][c];
      if (i !== c && f.n) {
        M[i] = M[i].map((v, j) => sub(v, mul(f, M[c][j])));
        snap(`B${i + 1} − ${par(f)} × B${c + 1}`);
      }
    }
  }

  return { inv: M.map((r) => r.slice(n)), log };
}

export const replaceCol = (A, b, k) =>
  A.map((r, i) => r.map((v, j) => (j === k ? b[i] : v)));

export function cramer(A, b) {
  const D = det(A);
  const Di = A.map((_, k) => det(replaceCol(A, b, k)));
  return {
    D,
    Di,
    x: D.n ? Di.map((d) => div(d, D)) : null,
  };
}
