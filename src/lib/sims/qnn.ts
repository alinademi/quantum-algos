import { RY } from '../quantum.ts';
import { choice,deg,product,op,cx,sequence,row,probability,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('x','Data angle (degrees)',['0','45','90','135','180']),choice('theta','Weight angle (degrees)',['0','45','90','135','180']),choice('target','Target label',['0','1'])],run:v=>{
 const s=sequence(product('0','0'),[op('Input RY',RY(deg(v.x)),0),cx(0,1),op('Trainable RY',RY(deg(v.theta)),1)],'Measure the second qubit.',undefined,[1]),p=probability(s.at(-1)!.state!,1);s.at(-1)!.rows=[row('Prediction P(q1 = 1)',p),row('Squared loss',(p-+v.target)**2)];return s;
}};
