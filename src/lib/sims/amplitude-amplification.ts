import { c,scale,abs2 } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
import { reflect,groverChance } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('p','Initial good probability',['0.1','0.01','0.25','0.5','0','1']),choice('rounds','Rounds',['2','0','1','3','4','5','8'])],run:v=>{
 const p=+v.p,a=[c(Math.sqrt(1-p)),c(Math.sqrt(p))];let s=a;
 const steps=[stateStep('Start: bad and good sectors','Basis label 0 means bad, 1 means good.',s,[row('Good probability',p)])];
 for(let j=1;j<=+v.rounds;j++){s=reflect([s[0],scale(s[1],-1)],a);steps.push(stateStep('Amplification '+j,'Two reflections rotate the state in the bad/good plane.',s,[row('Good probability',abs2(s[1])),row('Rotation prediction',groverChance(p,j))]));}return steps;}};
