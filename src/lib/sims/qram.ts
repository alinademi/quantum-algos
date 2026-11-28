import { choice,product,permutation,op,sequence,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('data','Memory bits',['0101','1001','0000','1111','0010']),choice('address','Address',['++','00','01','10','11'])],run:v=>{
 const u=op('Lookup XOR',permutation(8,x=>x^Number(v.data[x>>1])),0,1,2);return sequence(product(v.address[0],v.address[1],'0'),[u,u],'Second lookup returns the memory target to zero and restores the input.');
}};
