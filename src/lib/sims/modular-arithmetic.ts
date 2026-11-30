import { makeGuess } from '../guess.ts';
// Integer arithmetic, with no conversion to floating point.
import { defaults, runMathLab, InputError, numericInput, type MathLab } from './math-lab.ts';

export const absInteger = (a: bigint): bigint => a < 0n ? -a : a;

export function parseInteger(value: string, label: string, maxDigits = 40): bigint {
  const s = numericInput(value);
  if (!new RegExp('^[+-]?\\d{1,' + maxDigits + '}$').test(s))
    throw new InputError(label + ' must be an integer of at most ' + maxDigits + ' digits.');
  return BigInt(s);
}

export function mod(a: bigint, N: bigint): bigint {
  if (N <= 0n) throw new InputError('The modulus N must be positive.');
  const r = a % N;
  return r < 0n ? r + N : r;
}

type EuclidStep = {dividend: bigint; divisor: bigint; quotient: bigint; remainder: bigint};

export function euclid(a: bigint, b: bigint): {gcd: bigint; steps: EuclidStep[]} {
  let x = absInteger(a), y = absInteger(b);
  const steps: EuclidStep[] = [];
  while (y !== 0n) {
    const q = x / y, r = x % y;
    steps.push({dividend:x, divisor:y, quotient:q, remainder:r});
    [x,y] = [y,r];
  }
  return {gcd:x, steps};
}

export function gcd(a: bigint, b: bigint): bigint {
  return euclid(a,b).gcd;
}

// Includes the starting identity and the first return to it.
export function orderOrbit(a: bigint, N: bigint): bigint[] {
  const e = mod(1n,N);
  if (gcd(a,N) !== 1n) throw new InputError('Multiplicative order needs gcd(a,N) = 1.');
  const base = mod(a,N), orbit = [e];
  let x = e;
  do {
    x = mod(x*base,N);
    orbit.push(x);
  } while (x !== e);
  return orbit;
}

export const mathLab: MathLab = {
  controls: [
    {key:'a',label:'Integer a',initial:'2',hint:'Try a negative number, such as -2.'},
    {key:'b',label:'Integer b',initial:'48',hint:'Used in the sum, product and gcd.'},
    {key:'N',label:'Modulus N',initial:'21',hint:'A positive integer from 1 to 256 for the orbit.'},
  ],
  run: values => {
    const a = parseInteger(values.a,'a'), b = parseInteger(values.b,'b'), N = parseInteger(values.N,'N');
    if (N < 1n || N > 256n) throw new InputError('Choose a modulus from 1 to 256.');
    const {gcd:d, steps} = euclid(a,b);
    const unit = gcd(a,N) === 1n;
    const orbit = unit ? orderOrbit(a,N) : null;
    return [
      {label:'a mod N',value:String(mod(a,N))},
      {label:'b mod N',value:String(mod(b,N))},
      {label:'(a + b) mod N',value:String(mod(a+b,N))},
      {label:'ab mod N',value:String(mod(a*b,N))},
      {label:'Euclid’s divisions (using absolute values)',value:steps.length ? steps.map(s=>s.dividend+' = '+s.quotient+' × '+s.divisor+' + '+s.remainder).join('; ') : 'No divisions needed.'},
      {label:'gcd(a,b)',value:String(d)},
      {label:'gcd(a,N)',value:String(gcd(a,N))},
      {label:'Multiplicative order of a',value:orbit ? String(orbit.length-1) : 'Undefined: a and N are not coprime.'},
      {label:'Powers from exponent 0 to first return',value:orbit ? orbit.join(' → ') : 'No return to the multiplicative identity.'},
      {label:'Arithmetic',value:N===1n?'Exact integers. Modulus 1 has only residue 0, also its multiplicative identity.':'Exact integers.'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Multiplicative order of a")?.value;
const guessChoices = ["6", "3", "21"] as const;
export const guess = makeGuess({
  question: "At a = 2 and N = 21, what is the multiplicative order?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At the starting a and N, the residues of powers 1 through 6 are 2, 4, 8, 16, 11, 1; the first return to 1 is at 6.",
});
