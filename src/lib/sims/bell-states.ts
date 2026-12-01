import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice, bits, bstate, gate, cx, sequence, row, probability, type Lab } from './gate-lab.ts';
export const lab:Lab={
 controls:[choice('start','Bell label (input bits)',bits(2)),choice('decode','Circuit',['Prepare and decode','Prepare only']),choice('basis','Measurement basis',['Z','X'],v=>v.decode==='Prepare only')],
 run:v=>{const readX=v.decode==='Prepare only'&&v.basis==='X';const s=sequence(bstate(v.start),[gate('H'),cx(0,1),...(v.decode==='Prepare and decode'?[cx(0,1),gate('H')]:readX?[gate('H',0),gate('H',1)]:[])],v.decode==='Prepare and decode'?'The inverse maps the Bell state back to its original label.':readX?'H on both wires changes the X-basis readout into standard-basis measurement.':'Measure in Z to see the correlated or anticorrelated pair.');const name=(v.start[1]==='0'?'Φ':'Ψ')+(v.start[0]==='0'?'+':'−'),a='0'+v.start[1],b='1'+(1-Number(v.start[1]));s[2].note='Started as |'+v.start+'⟩: H then CNOT gives '+name+' = (|'+a+'⟩ '+(v.start[0]==='0'?'+':'−')+' |'+b+'⟩)/√2.';s[2].rows?.push(row('Bell state',name),row('q0 P(1)',probability(s[2].state!,0)),row('q1 P(1)',probability(s[2].state!,1)));if(v.decode==='Prepare only'){const last=s.at(-1)!,p=last.state!;last.rows=[...(last.rows??[]),row('Measurement basis',v.basis),row('P(agree)',p[0].re**2+p[0].im**2+p[3].re**2+p[3].im**2)];}return s;}
};

const bellX=probs(lab.run({start:'10',decode:'Prepare only',basis:'X'}).at(-1)!.state!);
export const guess=makeGuess({question:'Prepare only the Bell state labeled 10, then read both wires in X. What is the ideal chance that the outcomes agree?',choices:['0%','50%','100%'],answer:Math.round(2*(bellX[0]+bellX[3])),why:'Label 10 is Φ−. Its two outcomes always disagree in X but always agree in Z.'});
