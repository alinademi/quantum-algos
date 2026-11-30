import { makeGuess } from '../guess.ts';
// Exact rectangular outer products and sums of rank-one matrices.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { columnText, parseVector, vectorScale, zadd, zconj, zmul, ztext, type ZComplex, type ZVector } from './vectors.ts';
import { innerProduct } from './inner-product.ts';

export function outerProduct(a: ZVector, b: ZVector): ZComplex[][] {
  if (!a.length || !b.length) throw new InputError('Each vector needs at least one entry.');
  return a.map(x=>b.map(y=>zmul(x,zconj(y))));
}

export function outerAction(a: ZVector, b:ZVector, x:ZVector): ZComplex[] {
  if (!a.length) throw new InputError('Vector a needs at least one entry.');
  return vectorScale(innerProduct(b,x),a);
}

export const basisCases = {
  standard:{label:'Standard unit basis',divisor:1n,columns:[[[1n,0n],[0n,0n]],[[0n,0n],[1n,0n]]] as ZVector[]},
  complex:{label:'Complex orthonormal basis',divisor:2n,columns:[[[1n,0n],[0n,1n]],[[0n,1n],[1n,0n]]] as ZVector[]},
  nonorthogonal:{label:'Two nonorthogonal unit columns',divisor:2n,columns:[[[1n,0n],[1n,0n]],[[1n,0n],[0n,1n]]] as ZVector[]},
  unnormalized:{label:'Orthogonal but not unit columns',divisor:1n,columns:[[[2n,0n],[0n,0n]],[[0n,0n],[1n,0n]]] as ZVector[]},
} as const;

type BasisCase = keyof typeof basisCases;
/** Each column stands for the listed numerator divided by sqrt(divisor). */
export function basisSum(key:string): {columns: ZVector[]; sum: ZComplex[][]; divisor: bigint; identity:boolean} {
  if (!Object.hasOwn(basisCases,key)) throw new InputError('Choose one of the listed bases.');
  const {columns,divisor}=basisCases[key as BasisCase];
  const matrices=columns.map(v=>outerProduct(v,v));
  const sum=matrices[0].map((row,j)=>row.map((z,k)=>zadd(z,matrices[1][j][k])));
  const identity=sum.every((row,j)=>row.every(([r,i],k)=>r===(j===k?divisor:0n)&&i===0n));
  return {columns,sum,divisor,identity};
}

function quotientText(z:ZComplex,d:bigint):string{
  if(z[0]%d===0n && z[1]%d===0n) return ztext([z[0]/d,z[1]/d]);
  return '('+ztext(z)+')/'+d;
}

const matrixText=(m:ZComplex[][],divisor=1n):string=>m.map(row=>'['+row.map(z=>quotientText(z,divisor)).join(', ')+']').join(' ; ');

export const mathLab: MathLab = {
  controls: [
    {key:'a',label:'Ket a',initial:'1, i',hint:'One to six whole-number complex entries, separated by commas.'},
    {key:'b',label:'Ket b (bra uses its conjugates)',initial:'i, 1',hint:'One to six whole-number complex entries.'},
    {key:'x',label:'Input ket x',initial:'1, -i',hint:'Use the same number of entries as b.'},
    {key:'basis',label:'Basis for the identity check',initial:'complex',options:Object.entries(basisCases).map(([value,row])=>({value,label:row.label}))},
  ],
  run:values=>{
    const a=parseVector(values.a,'Ket a'),b=parseVector(values.b,'Ket b'),x=parseVector(values.x,'Input ket x');
    const A=outerProduct(a,b), Ax=outerAction(a,b,x);
    const {columns,sum,divisor,identity}=basisSum(values.basis);
    return [
      {label:'Bra ⟨b|',value:'['+b.map(zconj).map(ztext).join(', ')+']'},
      {label:'Outer product |a⟩⟨b| ('+a.length+' × '+b.length+')',value:matrixText(A)},
      {label:'⟨b|x⟩',value:ztext(innerProduct(b,x))},
      {label:'Matrix times x',value:columnText(Ax)},
      {label:'Columns for the identity check',value:columns.map(v=>columnText(v)+(divisor===1n?'':' / √'+divisor)).join('; ')},
      {label:'Sum of the two outer products',value:matrixText(sum,divisor)},
      {label:'Sum is the identity?',value:identity?'Yes.':'No. The chosen columns are not an orthonormal basis.'},
      {label:'Arithmetic',value:'Exact complex integers and fractions.'},
    ];
  }
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "⟨b|x⟩")?.value;
const guessChoices = ["-2i", "0", "2i"] as const;
export const guess = makeGuess({
  question: "For the starting b = (i, 1)ᵀ and x = (1, −i)ᵀ, what is ⟨b|x⟩?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At these starting columns, the bra is (−i, 1), giving −i − i rather than i − i.",
});
