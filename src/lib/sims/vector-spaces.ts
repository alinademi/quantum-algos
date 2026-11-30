import { makeGuess } from '../guess.ts';
// Exact span calculations for two vectors in C², using whole-number complex entries.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { columnText, parseComplex, parseVector, vectorAdd, vectorScale, zmul, ztext, type ZComplex, type ZVector } from './vectors.ts';

const isZero = ([r, i]: ZComplex) => r === 0n && i === 0n;
const neg = ([r, i]: ZComplex): ZComplex => [-r,-i];
const sub = ([r, i]: ZComplex, [s, j]: ZComplex): ZComplex => [r-s,i-j];

export function combination(u: ZVector, v: ZVector, a: ZComplex, b: ZComplex): ZComplex[] {
  return vectorAdd(vectorScale(a,u), vectorScale(b,v));
}

export function spanData(u: ZVector, v: ZVector): {det: ZComplex; dimension: 0|1|2; relation: [ZComplex,ZComplex] | null} {
  if (u.length !== 2 || v.length !== 2) throw new InputError('Each vector must have exactly two entries.');
  const det = sub(zmul(u[0],v[1]),zmul(u[1],v[0]));
  if (!isZero(det)) return {det, dimension: 2, relation: null};
  const zeroU = u.every(isZero), zeroV = v.every(isZero);
  if (zeroU) return {det, dimension: zeroV ? 0 : 1, relation: [[1n,0n],[0n,0n]]};
  if (zeroV) return {det, dimension: 1, relation: [[0n,0n],[1n,0n]]};
  const j = u.findIndex(z => !isZero(z));
  // v[j] u - u[j] v = 0 if det = 0.
  return {det, dimension: 1, relation: [v[j],neg(u[j])]};
}

export const mathLab: MathLab = {
  controls: [
    {key:'u',label:'First vector u',initial:'1, i',hint:'Two whole-number complex entries, separated by a comma.'},
    {key:'v',label:'Second vector v',initial:'0, 1',hint:'Try 2, 2i to see a dependent pair.'},
    {key:'a',label:'Weight a',initial:'i',hint:'A whole-number complex value, like 3-2i.'},
    {key:'b',label:'Weight b',initial:'2',hint:'A whole-number complex value.'},
  ],
  run: values => {
    const u=parseVector(values.u,'First vector'), v=parseVector(values.v,'Second vector');
    const a=parseComplex(values.a,'Weight a'), b=parseComplex(values.b,'Weight b');
    const {det, dimension, relation}=spanData(u,v);
    return [
      {label:'au + bv',value:columnText(combination(u,v,a,b))},
      {label:'Determinant of the two columns (exact)',value:ztext(det)},
      {label:'Dimension of their span',value:String(dimension)},
      {label:'Basis of C²?',value:dimension===2?'Yes. Independent and span C².':'No. The pair is dependent.'},
      {label:'Nontrivial relation',value:relation ? '('+ztext(relation[0])+')u + ('+ztext(relation[1])+')v = 0':'None. Only both weights zero give the zero vector.'},
      {label:'Arithmetic',value:'Exact complex integer arithmetic.'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Dimension of their span")?.value;
const guessChoices = ["2", "1", "4"] as const;
export const guess = makeGuess({
  question: "What is the dimension of the span of the starting vectors (1, i)ᵀ and (0, 1)ᵀ over C?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "The two starting columns have determinant 1, so they are independent and span the two-dimensional complex space.",
});
