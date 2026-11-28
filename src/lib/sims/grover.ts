import { choice,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { searchSteps } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('n','Input bits',['3','4','5']),choice('marked','Marked items',['1','2','4','0']),choice('rounds','Rounds',['2','0','1','3','4','5'])],run:v=>searchSteps(2**+v.n,range(+v.marked),+v.rounds)};
