import { makeGuess } from '../guess.ts';
import { choice,details,row,product,gate,cx,sequence,runOps,type Lab } from './gate-lab.ts';
const count=(n:number)=>{if(!Number.isInteger(n)||n<1||n>50)throw Error('Use 1–50 qubits');};
export const storage=(n:number)=>{count(n);return 16n*2n**BigInt(n);};
export function formatBytes(bytes:bigint):string {
 for(const [unit,power] of [['PiB',50],['TiB',40],['GiB',30],['MiB',20],['KiB',10]] as const){
  const size=2n**BigInt(power);
  if(bytes>=size)return (Number(bytes)/Number(size)).toLocaleString('en-US',{maximumFractionDigits:3})+' '+unit+' ('+bytes.toLocaleString('en-US')+' bytes)';
 }
 return bytes.toLocaleString('en-US')+' bytes';
}
// Open-boundary matrix-product states; count rectangular tensor slots, including zeros.
export const shapes=['Product','GHZ','Crossed Bell pairs','Neighbor Bell pairs','T product'];
const checkShape=(shape:string)=>{if(!shapes.includes(shape))throw Error('Unknown state pattern');};
export function bondDimension(n:number,k:number,shape:string){
 count(n);checkShape(shape);if(!Number.isInteger(k)||k<0||k>n||shape.endsWith('Bell pairs')&&n%2)throw Error('Invalid cut or paired qubit count');
 if(k===0||k===n||shape==='Product'||shape==='T product')return 1;
 return shape==='GHZ'?2:shape==='Neighbor Bell pairs'?(k%2?2:1):2**Math.min(k,n-k);
}
export const mpsSlots=(n:number,shape:string)=>{bondDimension(n,0,shape);return Array.from({length:n},(_,k)=>2*bondDimension(n,k,shape)*bondDimension(n,k+1,shape)).reduce((a,b)=>a+b,0);};
export const demonstration=(shape:string)=>{checkShape(shape);return sequence(product('0','0','0','0'),
 shape==='GHZ'?[gate('H'),cx(0,1),cx(1,2),cx(2,3)]:shape==='Crossed Bell pairs'?[gate('H'),gate('H',1),cx(0,2),cx(1,3)]:shape==='Neighbor Bell pairs'?[gate('H'),cx(0,1),gate('H',2),cx(2,3)]:Array.from({length:4},(_,i)=>shape==='T product'?[gate('H',i),gate('T',i)]:[gate('H',i)]).flat(),
 'The four-qubit example uses the same state pattern; memory is calculated for the selected qubit count.');};
export function memory(n:number,shape:string){return {dense:storage(n),mps:16n*BigInt(mpsSlots(n,shape)),bond:bondDimension(n,Math.floor(n/2),shape),stabilizer:shape!=='T product',generatorBytes:Math.ceil(n*(2*n+1)/8)};}
export function sampleState(shape:string,basis:string){if(!['X','Z'].includes(basis))throw Error('Unknown basis');const s=demonstration(shape).at(-1)!.state!;return basis==='X'?runOps(s,Array.from({length:4},(_,i)=>gate('H',i))):s;}

export const lab:Lab={
 controls:[choice('n','Number of qubits',['10','20','30','40','50']),choice('shape','Example on four qubits',shapes)],
 run:v=>{const n=+v.n;const m=memory(n,v.shape);return [details('Dense storage','Assuming two 64-bit floats per complex amplitude. This is a calculated memory cost, not a measured machine limit.',[row('Complex amplitudes',(2n**BigInt(n)).toString()),row('Memory',formatBytes(m.dense)),row('If a stabilizer state: generator entries',m.stabilizer?2*n*n+' binary positions + '+n+' signs (n generators)':'Not a stabilizer state'),row(v.shape+' MPS bond dimension',m.bond),row(v.shape+' MPS complex slots (including zeros)',mpsSlots(n,v.shape))]),...demonstration(v.shape)]}
};

export const guess=makeGuess({question:'For ten qubits, which Bell-pair ordering has the smaller middle bond dimension?',choices:['Crossed','Neighboring','Same'],answer:memory(10,'Crossed Bell pairs').bond>memory(10,'Neighbor Bell pairs').bond?1:0,why:'Only one neighboring Bell pair crosses the middle cut; five crossed pairs cross it. Select ten qubits, then compare the two state patterns.'});
