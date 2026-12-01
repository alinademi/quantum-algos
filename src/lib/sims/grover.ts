import { makeGuess } from '../guess.ts';
import { choice,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { searchSteps } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('n','Input bits',['3','4','5']),choice('marked','Marked items',['1','2','4','0']),choice('rounds','Rounds',['2','0','1','3','4','5'])],run:v=>searchSteps(2**+v.n,range(+v.marked),+v.rounds)};

const choices=['About 12.5%','About 78%','About 95%'];
export const guess=makeGuess({question:'One marked item among eight: what is the probability after two completed rounds?',choices,answer:[.125,.78,.95].findIndex(x=>Math.abs(x-Number(lab.run({n:'3',marked:'1',rounds:'2'}).at(-1)!.rows![0].value))<.01),why:'Choose 3 input bits, one marked input, and two rounds. The reflections raise the success probability to about 95%.'});
