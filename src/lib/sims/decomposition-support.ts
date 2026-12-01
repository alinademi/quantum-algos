// Exact zero-support certificates for the three finite teaching examples.
// Generated via decomposition-support.py: exact Givens on radical targets for two-level factors;
// polynomial reduction modulo cyclotomic and half-angle identities for elementary prefixes.
// Masks encode basis indices whose amplitudes are symbolically zero, for input ordering
// (0,1,+,+i) × (0,1,+). No numerical tolerance is used to infer zeros.
import type { Op,Step } from './gate-lab.ts';
import { c } from '../quantum.ts';
const support:Record<string,Record<string,{signature:string,masks:string[]}>> = {
  "H, CNOT, RZ": {
    "Elementary gates": {signature:"P(-90\u00b0):0|P(-67.5\u00b0):1|CNOT:0,1|P(67.5\u00b0):1|CNOT:0,1|X:1|CNOT:0,1|X:1|CNOT:1,0|RY(-90\u00b0):0|CNOT:1,0|RY(90\u00b0):0|X:1|CNOT:0,1|X:1|RZ(-180\u00b0):1|CNOT:0,1|RZ(-157.5\u00b0):1|RY(-45\u00b0):1|CNOT:0,1|RY(45\u00b0):1|RZ(337.5\u00b0):1|X:0|CNOT:0,1|RZ(-22.5\u00b0):1|RY(-45\u00b0):1|CNOT:0,1|RY(45\u00b0):1|RZ(22.5\u00b0):1|X:0|X:1|CNOT:0,1|X:1|CNOT:1,0|RY(-90\u00b0):0|CNOT:1,0|RY(90\u00b0):0|X:1|CNOT:0,1|X:1|RZ(-22.5\u00b0):1|CNOT:0,1|RY(-90\u00b0):1|CNOT:0,1|RY(90\u00b0):1|RZ(22.5\u00b0):1", masks:["edcb73a50a50", "edcb73a50a50", "edcb73a50a50", "edc7b3690690", "edc7b3690690", "edcb73a50a50", "dec7b35a05a0", "decb73960960", "edc7b3690690", "e76db9c30c30", "a505a0000000", "a505a0000000", "e76db9c30c30", "db9e76c30c30", "d75ebac30c30", "ebad75c30c30", "ebad75c30c30", "e76db9c30c30", "e76db9c30c30", "c30c30c30c30", "c30c30c30c30", "e32d31cb8c30", "e32d31cb8c30", "bc87c43e23c0", "7c4bc83e23c0", "7c4bc83e23c0", "3c03c03c03c0", "3c03c03c03c0", "3c03c0bea3c0", "3c03c0bea3c0", "c30c30ebac30", "c30c30d75c30", "c30c30db9c30", "c30c30e76c30", "690690edc690", "000000a50000", "000000a50000", "690690edc690", "960960dec960", "5a05a0dec5a0", "a50a50edca50", "a50a50edca50", "690690edc690", "000000ccc000", "000000ccc000", "690690edc690", "690690edc690"]},
    "Two-level factors": {signature:"Diagonal phases:0,1|Two-level |01\u27e9 \u2194 |10\u27e9:0,1|Two-level |10\u27e9 \u2194 |11\u27e9:0,1|Two-level |00\u27e9 \u2194 |01\u27e9:0,1|Two-level |01\u27e9 \u2194 |10\u27e9:0,1|Two-level |10\u27e9 \u2194 |11\u27e9:0,1", masks:["edcb73a50a50", "edcb73a50a50", "ebad75c30c30", "e32d31cb8c30", "c30c30ebac30", "a50a50edca50", "690690edc690"]},
  },
  "Rotations and CNOT": {
    "Elementary gates": {signature:"P(90\u00b0):0|P(90\u00b0):1|CNOT:0,1|P(-90\u00b0):1|CNOT:0,1|RZ(75\u00b0):1|CNOT:0,1|RZ(165\u00b0):1|RY(-45\u00b0):1|CNOT:0,1|RY(45\u00b0):1|RZ(-240\u00b0):1|X:1|CNOT:0,1|X:1|CNOT:1,0|RZ(75\u00b0):0|RY(-39.231520483592\u00b0):0|CNOT:1,0|RY(39.231520483592\u00b0):0|RZ(-75\u00b0):0|X:1|CNOT:0,1|X:1|RZ(150\u00b0):1|CNOT:0,1|RZ(165\u00b0):1|RY(-52.238756092965\u00b0):1|CNOT:0,1|RY(52.238756092965\u00b0):1|RZ(-315\u00b0):1|X:0|CNOT:0,1|RZ(-15\u00b0):1|RY(-52.238756092965\u00b0):1|CNOT:0,1|RY(52.238756092965\u00b0):1|RZ(15\u00b0):1|X:0|X:1|CNOT:0,1|X:1|CNOT:1,0|RZ(-105\u00b0):0|RY(-39.231520483592\u00b0):0|CNOT:1,0|RY(39.231520483592\u00b0):0|RZ(105\u00b0):0|X:1|CNOT:0,1|X:1|RZ(-15\u00b0):1|CNOT:0,1|RZ(-75\u00b0):1|RY(-45\u00b0):1|CNOT:0,1|RY(45\u00b0):1|RZ(90\u00b0):1", masks:["edcb73a50a50", "edcb73a50a50", "edcb73a50a50", "edc7b3690690", "edc7b3690690", "edcb73a50a50", "edcb73a50a50", "edc7b3690690", "edc7b3690690", "ccc333000000", "ccc333000000", "edc333210210", "edc333210210", "dec333120120", "dec333120120", "edc333210210", "e76999810810", "e76999810810", "a50000000000", "a50000000000", "e54111010010", "e54111010010", "da8222020020", "d64222020020", "e98111010010", "e98111010010", "e54111010010", "e54111010010", "c00000000000", "c00000000000", "e10911810810", "e10911810810", "b40644240240", "780a88280280", "780a88280280", "300000000000", "300000000000", "300200200200", "300200200200", "c00800800800", "c00400400400", "c00800800800", "c00400400400", "600400400400", "600400400400", "000000000000", "000000000000", "480480480480", "480480480480", "840840840840", "480480480480", "840840840840", "840840840840", "480480480480", "480480480480", "000000000000", "000000000000", "000000000000", "000000000000"]},
    "Two-level factors": {signature:"Diagonal phases:0,1|Two-level |10\u27e9 \u2194 |11\u27e9:0,1|Two-level |01\u27e9 \u2194 |10\u27e9:0,1|Two-level |10\u27e9 \u2194 |11\u27e9:0,1|Two-level |00\u27e9 \u2194 |01\u27e9:0,1|Two-level |01\u27e9 \u2194 |10\u27e9:0,1|Two-level |10\u27e9 \u2194 |11\u27e9:0,1", masks:["edcb73a50a50", "edcb73a50a50", "edc333210210", "e98111010010", "e10911810810", "c00800800800", "840840840840", "000000000000"]},
  },
  "SWAP": {
    "Elementary gates": {signature:"P(90\u00b0):0|P(-90\u00b0):1|CNOT:0,1|P(90\u00b0):1|CNOT:0,1|X:1|CNOT:0,1|X:1|CNOT:1,0|RY(-90\u00b0):0|CNOT:1,0|RY(90\u00b0):0|X:1|CNOT:0,1|X:1", masks:["edcb73a50a50", "edcb73a50a50", "edcb73a50a50", "edc7b3690690", "edc7b3690690", "edcb73a50a50", "dec7b35a05a0", "decb73960960", "edc7b3690690", "e76db9c30c30", "a505a0006000", "a505a000c000", "e76db9c30c30", "db9e76c30c30", "d75ebac30c30", "ebad75c30c30"]},
    "Two-level factors": {signature:"Diagonal phases:0,1|Two-level |01\u27e9 \u2194 |10\u27e9:0,1", masks:["edcb73a50a50", "edcb73a50a50", "ebad75c30c30"]},
  },
};
export function applyExactSupport(example:string,mode:string,a:string,b:string,ops:Op[],steps:Step[]){
  const entry=support[example]?.[mode];
  const input=['0','1','+','+i'].indexOf(a)*3+['0','1','+'].indexOf(b);
  if(!entry||input<0||!['0','1','+'].includes(b)||entry.signature!==ops.map(o=>o.name+':'+o.wires.join(',')).join('|')||entry.masks.length!==steps.length)throw Error('Exact support certificate does not match this example');
  for(const [i,step] of steps.entries()){
    const mask=parseInt(entry.masks[i][input],16);
    step.state=step.state!.map((z,j)=>{
      if(!(mask&(1<<j)))return z;
      // The certificate, not a tolerance, determines support. This guard catches
      // a changed implementation that no longer agrees with the certified example.
      if(Math.hypot(z.re,z.im)>1e-12)throw Error('Numerical state contradicts exact support certificate');
      return c(0);
    });
  }
}
