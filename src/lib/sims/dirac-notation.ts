import { makeGuess } from '../guess.ts';
// Exact bra/ket conversion for complex integer coordinates; normalization is symbolic.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { parseComplex, zconj, ztext, columnText, lengthSquared, sqrtDenominator, primitiveColumn, type ZVector, type ZComplex } from './vectors.ts';

export const bra = (v: ZVector): ZComplex[] => v.map(zconj);
export const rowText = (v: ZVector): string => '[' + v.map(ztext).join(', ') + ']';
const divide = (text:string,denominator:string):string => denominator==='1'?text:text+' / '+denominator;

export function diracReadout(v: ZVector) {
  if(v.length!==2) throw new InputError('This lab uses two entries for a single qubit.');
  const b=bra(v), norm2=lengthSquared(v);
  const primitive=primitiveColumn(v), denominator=sqrtDenominator(lengthSquared(primitive));
  return {
    ket:columnText(v), bra:rowText(b),
    expansion:'('+ztext(v[0])+')|0⟩ + ('+ztext(v[1])+')|1⟩',
    norm2,
    normalizedKet: norm2===0n?null:divide(columnText(primitive),denominator),
    normalizedBra: norm2===0n?null:divide(rowText(bra(primitive)),denominator),
  };
}

export const mathLab:MathLab={
  controls:[
    {key:'a',label:'Coefficient of |0⟩',initial:'1',hint:'A real whole number or a complex number with whole-number parts (3-2i).'},
    {key:'b',label:'Coefficient of |1⟩',initial:'1',hint:'Try i, -i or 0.'},
  ],
  run:({a,b})=>{
    const result=diracReadout([parseComplex(a,'Coefficient of |0⟩'),parseComplex(b,'Coefficient of |1⟩')]);
    return [
      {label:'Ket |v⟩ (column)',value:result.ket},
      {label:'Expansion in basis kets',value:result.expansion},
      {label:'Bra ⟨v| (row)',value:result.bra},
      {label:'Squared length (exact)',value:String(result.norm2)},
      {label:'Normalized ket |ψ⟩',value:result.normalizedKet??'Undefined: the zero vector cannot be normalized.'},
      {label:'Normalized bra ⟨ψ|',value:result.normalizedBra??'Undefined: there is no normalized ket.'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Squared length (exact)")?.value;
const guessChoices = ["1", "4", "2"] as const;
export const guess = makeGuess({
  question: "What is the squared length of the starting ket (1, 1)ᵀ?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At a = b = 1, add the two squared magnitudes, not the amplitudes before squaring.",
});
