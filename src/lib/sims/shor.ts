import { makeGuess } from '../guess.ts';
import { defaults, choice,details,row,type Lab } from './gate-lab.ts';
import { gcd,orbit,powMod } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('N','Odd composite',['15','21','35','33']),choice('a','Base',['2','3','4','5','7','8','11','13'])],run:v=>{
 const N=+v.N,a=+v.a;
 if(![15,21,35,33].includes(N)||![2,3,4,5,7,8,11,13].includes(a))throw Error('Unsupported factoring lab input.');
 const g=gcd(a,N),start=[row('N',N),row('Base a',a),row('gcd(a,N)',g)];
 if(g>1)return [details('Classical shortcut','The selected base shares a factor with N.',[...start,row('Factor',g),row('Other factor',N/g)])];
 const r=orbit(a,N).length,steps=[details('Order-finding benchmark','The tiny order is enumerated classically, as a stand-in for order finding.',[...start,row('Order r',r)])];
 if(r%2)return [...steps,details('Retry','Odd order cannot be halved in this reduction.',[row('Order',r)])];
 const x=powMod(a,r/2,N),g1=gcd(x-1,N),g2=gcd(x+1,N);
 return [...steps,details(g1>1&&g1<N&&g2>1&&g2<N?'Factors':'Retry',x===N-1?'The half-order gives −1 modulo N; this split fails.':'The half-order is a nontrivial square root of 1.',[row('Half-order residue',x),row('gcd(x−1,N)',g1),row('gcd(x+1,N)',g2)])];}};

const choices=['2','3','4'] as const;
export const guess=makeGuess({question:'With the starting N = 15 and base 2, what is the modular order of 2?',choices,answer:choices.findIndex(x=>x===lab.run(defaults(lab))[0].rows!.find(r=>r.label==='Order r')?.value),why:'The starting orbit is 1, 2, 4, 8 and returns to 1 after four steps. That even order permits the classical split.'});
