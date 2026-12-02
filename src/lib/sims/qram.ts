import { probs } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice,product,permutation,op,sequence,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('data','Memory bits',['0101','1001','0000','1111','0010']),choice('address','Address',['++','00','01','10','11'])],run:v=>{
 const u=op('Lookup XOR',permutation(8,x=>x^Number(v.data[x>>1])),0,1,2);return sequence(product(v.address[0],v.address[1],'0'),[u,u],'Second lookup returns the memory target to zero and restores the input.');
}};

const output = probs(lab.run({data:'0101',address:'++'})[1].state!);
export const guess = makeGuess({question:'For memory 0101 and address ++, after the first lookup what is the chance of outcome 000?',choices:['0','1/4','1/2'],answer:[0,.25,.5].findIndex(p=>Math.abs(p-output[0])<1e-10),why:'The four addresses are equally likely. Address 00 stores 0, so 000 is one of four equally likely address-data pairs.'});
