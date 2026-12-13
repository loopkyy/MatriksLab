// Aritmatika pecahan eksak berbasis BigInt

export const gcd = (a, b) => {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
};

export const F = (n, d = 1n) => {
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d) || 1n;
  return { n: n / g, d: d / g };
};

export const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
export const neg = (a) => F(-a.n, a.d);
export const sub = (a, b) => add(a, neg(b));
export const mul = (a, b) => F(a.n * b.n, a.d * b.d);
export const div = (a, b) => F(a.n * b.d, a.d * b.n);

export const str = (a) => (a.d === 1n ? String(a.n) : `${a.n}/${a.d}`);
export const par = (a) => (a.n < 0n ? `(${str(a)})` : str(a));

export function parse(s) {
  s = String(s).trim().replace(/,/g, '.').replace('−', '-');

  const one = (t) => {
    const m = t.trim().match(/^([+-])?(\d*)(?:\.(\d*))?$/);
    if (!m || !(m[2] || m[3])) {
      throw Error(`Isian "${s}" bukan angka.`);
    }
    const dec = m[3] || '';
    const digits = (m[2] || '') + dec || '0';
    const num = BigInt((m[1] === '-' ? '-' : '') + digits);
    return F(num, 10n ** BigInt(dec.length));
  };

  const p = s.split('/');
  if (p.length > 2) {
    throw Error(`Pecahan "${s}" tidak valid.`);
  }

  const a = one(p[0]);
  if (p.length < 2) return a;

  const b = one(p[1]);
  if (!b.n) {
    throw Error('Penyebut tidak boleh 0.');
  }
  return div(a, b);
}
