import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
export type Bit=0|1;
const MAX_DIM=12;
const zeroes=(n:number):Bit[]=>Array<Bit>(n).fill(0);
const bitText=(v:Bit[]):string=>v.join('');
function xor(a:Bit,b:Bit):Bit{return a===b?0:1;}
function bitString(text:string):Bit[]{
  if(!/^[01]+$/.test(text))throw new InputError('Each row and the right side must contain only bits 0 and 1.');
  return [...text].map(c=>c==='1'?1:0);
}
export function parseSystem(rows:string,right:string):{a:Bit[][];b:Bit[]}{
  const a=rows.split(';').map(s=>bitString(s.trim())), b=bitString(right.trim());
  if(a.length>MAX_DIM||a[0].length>MAX_DIM)throw new InputError('Use at most 12 rows and 12 columns.');
  if(a.some(row=>row.length!==a[0].length))throw new InputError('Every row needs the same number of bits.');
  if(b.length!==a.length)throw new InputError('The right side needs one bit for each equation.');
  return {a,b};
}

export type Solution = {
  reduced: Bit[][];
  pivots:number[];
  free:number[];
  particular:Bit[]|null;
  kernel:Bit[][];
  count:bigint;
};

/** Reduced row echelon form of [A|b], using exact row XORs over GF(2). */
export function solveGF2(A:Bit[][],b:Bit[]):Solution{
  const m=A.length,n=A[0]?.length??0;
  if(!m||!n||b.length!==m||A.some(row=>row.length!==n || row.some(x=>x!==0&&x!==1))||b.some(x=>x!==0&&x!==1))
    throw new InputError('Enter equal-length bit rows and one right-side bit for each row.');
  const reduced=A.map((row,j)=>[...row,b[j]]);
  const pivots:number[]=[];
  for(let col=0;col<n&&pivots.length<m;col++){
    const row=pivots.length;
    const p=reduced.findIndex((r,j)=>j>=row&&r[col]===1);
    if(p<0)continue;
    [reduced[row],reduced[p]]=[reduced[p],reduced[row]];
    for(let j=0;j<m;j++)if(j!==row&&reduced[j][col]===1){
      for(let k=0;k<=n;k++)reduced[j][k]=xor(reduced[j][k],reduced[row][k]);
    }
    pivots.push(col);
  }
  const free=Array.from({length:n},(_,j)=>j).filter(j=>!pivots.includes(j));
  const contradiction=reduced.findIndex(row=>row.slice(0,n).every(x=>x===0)&&row[n]===1);
  // In an inconsistent system, the augmented column has its own pivot.
  // Clear that column too, so even the contradictory result is full RREF.
  if(contradiction>=0){
    const row=pivots.length;
    [reduced[row],reduced[contradiction]]=[reduced[contradiction],reduced[row]];
    for(let j=0;j<m;j++)if(j!==row)reduced[j][n]=0;
  }
  const kernel=free.map(j=>{
    const v=zeroes(n);v[j]=1;
    pivots.forEach((pivot,i)=>v[pivot]=reduced[i][j]);
    return v;
  });
  if(contradiction>=0)return {reduced,pivots,free,particular:null,kernel,count:0n};
  const particular=zeroes(n);
  pivots.forEach((pivot,i)=>particular[pivot]=reduced[i][n]);
  return {reduced,pivots,free,particular,kernel,count:2n**BigInt(free.length)};
}

export const mathLab:MathLab={
  controls:[
    {key:'rows',label:'Coefficient matrix A',initial:'110;101',hint:'One bit string per row, separated by semicolons. At most 12 rows and columns.'},
    {key:'right',label:'Right side b',initial:'10',hint:'One bit per equation, no separators.'},
  ],
  run:({rows,right})=>{
    const {a,b}=parseSystem(rows,right),out=solveGF2(a,b);
    const n=a[0].length;
    const summary=[
      {label:'Reduced augmented matrix [A|b]',value:out.reduced.map(r=>r.slice(0,n).join('')+' | '+r[n]).join('; ')},
      {label:'Rank of A',value:String(out.pivots.length)},
      {label:'Free columns (counted from left, starting at 1)',value:out.free.length?out.free.map(j=>j+1).join(', '):'None'},
      {label:'Number of solutions',value:String(out.count)}
    ];
    if(out.particular===null)return [...summary,{label:'Solution',value:'None: a zero coefficient row has right side 1.'}];
    if(!out.kernel.length)return [...summary,{label:'Unique solution',value:bitText(out.particular)}];
    return [...summary,
      {label:'One solution',value:bitText(out.particular)},
      {label:'Null-space basis',value:out.kernel.map(bitText).join('; ')},
      {label:'Every solution',value:bitText(out.particular)+' XOR any subset of the listed basis vectors'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Number of solutions")?.value;
const guessChoices = ["4", "2", "1"] as const;
export const guess = makeGuess({
  question: "How many solutions does the starting system over GF(2) have?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "The starting two independent rows have rank 2 and three columns; the consistent system has one free bit, giving two solutions.",
});
