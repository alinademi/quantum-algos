// Exact signed-Pauli arithmetic for small stabilizer examples.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

type Pauli = {word:string; phase:number}; // phase represents i^phase
function multiply(a:Pauli,b:Pauli):Pauli {
  let phase=a.phase+b.phase,word='';
  for(let q=0;q<a.word.length;q++){
    const x=a.word[q],y=b.word[q];
    if(x===y)word+='I';
    else if(x==='I')word+=y;
    else if(y==='I')word+=x;
    else {
      word+='XYZ'.split('').find(z=>z!==x&&z!==y)!;
      phase+=('XY YZ ZX'.split(' ').includes(x+y)?1:3);
    }
  }
  return {word,phase:phase%4};
}
function commute(a:Pauli,b:Pauli) {
  return multiply(a,b).phase===multiply(b,a).phase;
}
const key=(p:Pauli)=>p.phase+':'+p.word;
const signed=(p:Pauli)=>['+','+i','−','−i'][p.phase]+p.word;
export const presets={
  bell:{n:2,generators:['+ZZ','+XX']},
  repetition:{n:3,generators:['+ZZI','+IZZ']},
  redundant:{n:3,generators:['+ZZI','+IZZ','+ZIZ']},
  ghz:{n:3,generators:['+ZZI','+IZZ','+XXX']},
  none:{n:3,generators:[]},
};
export type Preset=keyof typeof presets;
export const errors=['I','X0','Y0','Z0','Z0Z1','Xall'] as const;
export type ErrorChoice=typeof errors[number];

export function inspectStabilizer(n:number,generators:string[],error:string) {
  if(!Number.isInteger(n)||n<1||n>3)throw new InputError('This calculation uses one to three qubits.');
  const letters=new RegExp('^[IXYZ]{'+n+'}$');
  if(typeof error!=='string'||!letters.test(error))throw new InputError('Enter a Pauli string with one letter per wire.');
  if(!Array.isArray(generators)||generators.some(g=>typeof g!=='string'||!['+','-'].includes(g[0])||!letters.test(g.slice(1))))
    throw new InputError('Checks must have a + or - sign and one Pauli letter per wire.');
  const gs=generators.map(g=>({word:g.slice(1),phase:g[0]==='-'?2:0}));
  if(gs.some((g,j)=>gs.slice(0,j).some(h=>!commute(g,h))))
    throw new InputError('Checks must commute.');
  const id={phase:0,word:'I'.repeat(n)};
  const group=new Map<string,Pauli>([[key(id),id]]);
  for(const g of gs)for(const h of [...group.values()]){
    const product=multiply(g,h);
    group.set(key(product),product);
  }
  if(group.has(key({...id,phase:2})))throw new InputError('The group contains -I, so the common +1 space is zero.');
  const e={phase:0,word:error};
  const members=[...group.values()];
  const rank=Math.log2(members.length);
  const logicalQubits=n-rank,dimension=2**logicalQubits;
  const syndrome=gs.map(g=>commute(e,g)?'0':'1').join('');
  const classification=syndrome.includes('1')?'Detected: takes the state outside the code space'
    :members.some(g=>g.word===e.word)?'Harmless: a stabilizer up to global phase'
    :'Undetected logical action: preserves the code space';
  return {n,generators:gs.map(signed),group:members.map(signed),rank,logicalQubits,dimension,error,syndrome,classification};
}
export function stabilizerExample(preset:Preset,error:ErrorChoice) {
  if(!Object.hasOwn(presets,preset)||!errors.includes(error))throw new InputError('Choose a listed code and Pauli error.');
  const p=presets[preset];
  const word=error==='Xall'?'X'.repeat(p.n):error==='Z0Z1'?'ZZ'+'I'.repeat(p.n-2):error[0]+'I'.repeat(p.n-1);
  return inspectStabilizer(p.n,p.generators,word);
}
export const mathLab:MathLab={
  controls:[
    {key:'preset',label:'Check set',initial:'ghz',options:[
      {value:'bell',label:'Bell state (2 qubits)'},{value:'repetition',label:'Bit-flip repetition code (3 qubits)'},{value:'redundant',label:'Same repetition code with a redundant check'},{value:'ghz',label:'GHZ state (3 qubits)'},{value:'none',label:'No checks (3 qubits)'},
    ]},
    {key:'error',label:'Pauli action',initial:'Z0',options:errors.map(value=>({value,label:value==='I'?'Identity':value==='Z0Z1'?'Z on q0 and q1':value==='Xall'?'X on every wire':value[0]+' on q0'}))},
  ],
  run:({preset,error})=>{
    const r=stabilizerExample(preset as Preset,error as ErrorChoice);
    return [
      {label:'Start',value:'Any state in the common +1 space of the listed checks.'},
      {label:'Physical qubits',value:String(r.n)},
      {label:'Listed checks (q0 leftmost)',value:r.generators.join(', ')||'None'},
      {label:'Stabilizer group including signs',value:r.group.join(', ')},
      {label:'Number of group elements',value:String(r.group.length)},
      {label:'Independent checks',value:String(r.rank)},
      {label:'Full Hilbert space dimension',value:String(2**r.n)},
      {label:'Common +1 space dimension',value:String(r.dimension)},
      {label:'Logical qubits',value:String(r.logicalQubits)},
      {label:'Selected Pauli string',value:r.error},
      {label:'Ideal syndrome (in listed check order)',value:r.syndrome||'No checks'},
      {label:'Effect on code space',value:r.classification},
    ];
  },
};
const choices=['1','2','8'] as const;
const result=runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Common +1 space dimension')?.value;
export const guess=makeGuess({
  question:'Three independent stabilizer checks act on three qubits of the GHZ example. How many dimensions remain in their common +1 space?',
  choices,answer:choices.findIndex(v=>v===result),
  why:'In the GHZ setting, the eight-dimensional space halves for each independent check. Three halvings leave one dimension, so only one pure state (up to global phase) fits all checks.',
});
