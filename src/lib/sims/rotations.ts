import { makeGuess } from '../guess.ts';
import { bloch } from '../quantum.ts';
import { choice, kets, ket, rotation, sequence, row, type Lab } from './gate-lab.ts';
export const lab: Lab = {
  controls:[choice('start','Start state',kets),choice('axis','Axis',['X','Y','Z']),choice('angle','Angle (degrees)',['90','30','45','60','120','180','270','360','720','0'])],
  run:v=>sequence(ket(v.start),[rotation(v.axis,v.angle),rotation(v.axis,-Number(v.angle))],'The inverse turn returns the state.').map(s=>({...s,rows:[...(s.rows??[]),...bloch(s.state!).map((x,i)=>row(['Bloch x','Bloch y','Bloch z'][i],x))]}))
};

const yQuarterTurn=bloch(lab.run({start:'0',axis:'Y',angle:'90'})[1].state!);
export const guess=makeGuess({question:'Start in |0⟩ and rotate around Y by +90°. Where does the Bloch arrow point?',choices:['+X','−X','+Z'],answer:yQuarterTurn[0]>.9?0:yQuarterTurn[0]<-.9?1:2,why:'A positive Y rotation carries the +Z arrow toward +X.'});
