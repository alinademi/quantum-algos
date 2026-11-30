import { makeGuess } from '../guess.ts';
// Polar coordinates and Euler's formula, compared to exact complex multiplication.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { type Gaussian, parseGaussian, mulGaussian, exactModulus, formatGaussian } from './complex-numbers.ts';

export type Cartesian = { re: number; im: number };
export type Polar = { radius: number; angle: number | null };
export const unitPolar = (theta: number): Cartesian => ({ re: Math.cos(theta), im: Math.sin(theta) });

export function toPolar(z: Gaussian): Polar {
  const re = Number(z.re), im = Number(z.im);
  return {
    radius: Math.hypot(re, im),
    // BigInt zero converts to +0, so the negative real axis has argument +π.
    angle: z.re === 0n && z.im === 0n ? null : Math.atan2(im, re),
  };
}

export function polarProduct(z: Gaussian, w: Gaussian) {
  if ([z.re, z.im, w.re, w.im].some(x => x < -100n || x > 100n))
    throw new InputError('Each real or imaginary part must be between −100 and 100.');
  const a = toPolar(z), b = toPolar(w);
  const product = mulGaussian(z, w);
  const p = toPolar(product);
  const radiusProduct = a.radius * b.radius;
  const angleSum = a.angle === null || b.angle === null ? null : a.angle + b.angle;
  const direction = angleSum === null ? null : unitPolar(angleSum);
  const reconstructed = direction === null ? { re: 0, im: 0 } : {
    re: radiusProduct * direction.re, im: radiusProduct * direction.im,
  };
  return { a, b, product, p, radiusProduct, angleSum, reconstructed };
}

const fmt = (x: number) => (Number(x.toFixed(10))).toString();
const angle = (x: number | null) => x === null ? 'Undefined at zero' : '≈ ' + fmt(x) + ' rad';

export const mathLab: MathLab = {
  controls: [
    { key: 'z', label: 'Complex number z', initial: '2i', hint: 'Use complex integers such as 2i or 3-2i; parts from −100 to 100.' },
    { key: 'w', label: 'Complex number w', initial: 'i', hint: 'Use complex integers such as i; parts from −100 to 100.' },
  ],
  run: values => {
    const z = parseGaussian(values.z, 'z', 100n), w = parseGaussian(values.w, 'w', 100n);
    const s = polarProduct(z, w);
    const q = s.reconstructed;
    return [
      { label: 'Modulus of z', value: exactModulus(z) },
      { label: 'Principal angle of z', value: angle(s.a.angle) },
      { label: 'Modulus of w', value: exactModulus(w) },
      { label: 'Principal angle of w', value: angle(s.b.angle) },
      { label: 'Multiply the moduli', value: '≈ ' + fmt(s.radiusProduct) },
      { label: 'Add the angles', value: s.angleSum === null ? 'No sum: a factor is zero' : angle(s.angleSum) },
      { label: 'Product modulus (exact)', value: exactModulus(s.product) },
      { label: 'Product principal angle', value: angle(s.p.angle) },
      { label: 'Product from the polar formula', value: '≈ ' + fmt(q.re) + (q.im < 0 && fmt(q.im) !== '0' ? ' - ' : ' + ') + fmt(Math.abs(q.im)) + 'i' },
      { label: 'Product from exact arithmetic', value: formatGaussian(s.product) },
      { label: 'Numerical precision', value: 'Rounded to 10 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).' },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Product from exact arithmetic")?.value;
const guessChoices = ["-2", "2", "2i"] as const;
export const guess = makeGuess({
  question: "What is the exact product of 2i and i?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "The starting numbers each have angle π/2, so the product has angle π and modulus 2.",
});
