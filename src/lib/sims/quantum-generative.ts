import { RY,probs } from '../quantum.ts';
import { choice,deg,product,op,cx,sequence,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('theta','Generator angle (degrees)',['0','30','60','90','120','150','180']),choice('target','Target P(11)',['0.25','0','0.5','0.75','1'])],run:v=>{
 const s=sequence(product('0','0'),[op('RY',RY(deg(v.theta)),0),cx(0,1)]),p=probs(s.at(-1)!.state!)[3];s.at(-1)!.rows=[row('Generated P(11)',p),row('Target P(11)',+v.target),row('Target P(00)',1-+v.target),row('Target P(01), P(10)','0, 0'),row('Total variation distance',Math.abs(p-+v.target))];return s;
}};
