import { F } from '../utils/fraction.js';
import { det, adjoint } from './matrix.js';

// Logika Hill Cipher modulo 26

export const mod = (a, m = 26) => ((a % m) + m) % m;

export const intDet = (K) =>
  Number(det(K.map((r) => r.map((v) => F(BigInt(v))))).n);

export const modInv = (a) => {
  for (let x = 1; x < 26; x++) {
    if (mod(a * x) === 1) return x;
  }
  return null;
};

export function keyInverse(K) {
  const d = intDet(K);
  const di = modInv(mod(d));
  if (di === null) return null;

  const adj = adjoint(K.map((r) => r.map((v) => F(BigInt(v))))).adj.map((r) =>
    r.map((v) => Number(v.n))
  );

  return {
    d,
    di,
    adj,
    inv: adj.map((r) => r.map((v) => mod(v * di))),
  };
}

export const clean = (t) => t.toUpperCase().replace(/[^A-Z]/g, '');

export function hill(text, K) {
  const n = K.length;
  let t = clean(text);
  while (t.length % n) t += 'X';

  const blocks = [];
  let out = '';

  for (let i = 0; i < t.length; i += n) {
    const p = [...t.slice(i, i + n)].map((c) => c.charCodeAt(0) - 65);
    const raw = K.map((r) => r.reduce((s, v, j) => s + v * p[j], 0));
    const c = raw.map((v) => mod(v));
    const o = c.map((v) => String.fromCharCode(65 + v)).join('');

    out += o;
    blocks.push({ in: t.slice(i, i + n), p, raw, c, o });
  }

  return { out, blocks, text: t };
}
