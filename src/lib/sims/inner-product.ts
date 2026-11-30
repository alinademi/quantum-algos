import { makeGuess } from '../guess.ts';
// Exact standard inner products and symbolic normalization on integer complex vectors.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { columnText, lengthSquared, parseVector, sqrtExact, sqrtDenominator, primitiveColumn, vectorAdd, vectorScale, zabs2, zadd, zconj, zmul, ztext, type ZComplex, type ZVector } from './vectors.ts';

export function innerProduct(u: ZVector, v: ZVector): ZComplex {
  if (!u.length || u.length !== v.length) throw new InputError('Both vectors must have the same positive number of entries.');
  return u.reduce<ZComplex>((z,a,j)=>zadd(z,zmul(zconj(a),v[j])),[0n,0n]);
}

/** For nonzero u, this is ||u||² times the component of v orthogonal to u. */
export function orthogonalRemainder(u: ZVector, v: ZVector): ZComplex[] {
  const h=innerProduct(u,v), m=lengthSquared(u);
  if (!m) throw new InputError('The first vector must not be zero to take its orthogonal remainder.');
  return vectorAdd(vectorScale([m,0n],v),vectorScale([-h[0],-h[1]],u));
}

/** Return nonzero, mutually orthogonal columns whose normalizations span u and v. */
export function orthogonalColumns(u: ZVector, v: ZVector): ZVector[] {
  if (!u.length || u.length !== v.length) throw new InputError('Both vectors must have the same positive number of entries.');
  if (!lengthSquared(u)) return lengthSquared(v)?[v]:[];
  const w=orthogonalRemainder(u,v);
  return lengthSquared(w)?[u,w]:[u];
}

export const normalizedColumnText=(v:ZVector):string=>{
  const primitive=primitiveColumn(v), n=lengthSquared(primitive);
  if (!n) throw new InputError('The zero vector cannot be normalized.');
  return n===1n?columnText(primitive):columnText(primitive)+' / '+sqrtDenominator(n);
};

export const mathLab: MathLab = {
  controls: [
    {key:'u',label:'First vector u',initial:'1, i',hint:'One to six whole-number complex entries, separated by commas.'},
    {key:'v',label:'Second vector v',initial:'i, 1',hint:'Use the same number of entries as u. Try 2, 2i for a dependent pair.'},
  ],
  run: values=>{
    const u=parseVector(values.u,'First vector'), v=parseVector(values.v,'Second vector');
    const h=innerProduct(u,v), U=lengthSquared(u), V=lengthSquared(v), m=zabs2(h), bound=U*V;
    const basis=orthogonalColumns(u,v);
    return [
      {label:'u and v (columns)',value:columnText(u)+' and '+columnText(v)},
      {label:'⟨u|v⟩ (exact)',value:ztext(h)},
      {label:'⟨v|u⟩ (exact)',value:ztext(innerProduct(v,u))},
      {label:'Lengths (exact)',value:sqrtExact(U)+' and '+sqrtExact(V)},
      {label:'Orthogonal?',value:m===0n?'Yes. Inner product is zero.':'No. Inner product is not zero.'},
      {label:'Cauchy-Schwarz, squared',value:m+' ≤ '+bound+(m===bound?' (equality)':' (strict)')},
      {label:'Orthonormal basis of the span (exact)',value:basis.length?basis.map(normalizedColumnText).join('; '):'Empty basis (zero span).'},
      {label:'Arithmetic',value:'Exact; square roots and fractions are not rounded.'},
    ];
  }
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "⟨u|v⟩ (exact)")?.value;
const guessChoices = ["2", "0", "2i"] as const;
export const guess = makeGuess({
  question: "What is ⟨u|v⟩ for u = (1, i)ᵀ and v = (i, 1)ᵀ?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With the starting columns, conjugating u gives the row (1, −i), so the terms i and −i cancel.",
});
