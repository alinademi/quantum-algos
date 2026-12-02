import { makeGuess } from '../guess.ts';
import { X,Z,kron,basis,inner,abs2,dagger,expi,c } from '../quantum.ts';
import { choice,phaseRotation,op,gate,sequence,row,complex,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('t','Time (rad)',['0','0.2',[String(Math.PI/8),'π/8'],[String(Math.PI/4),'π/4'],[String(Math.PI/2),'π/2']])],run:v=>{
 const U=phaseRotation(kron(X,X),+v.t),u=op('U',U,0,1),undo=op('U†',dagger(U),0,1),start=basis(2,0),s=sequence(start,[gate('Z',1),u,gate('Z',0),undo,gate('Z',1),u,gate('Z',0),undo],'The ordered OTOC product has acted on the initial state.');
 // Ordered product gives exp(i4t XX)|00>. At the exact cardinal menu times,
 // use the analytic endpoint to preserve impossible outcomes (no tolerance clipping).
 const t=+v.t,h=expi(4*t);
 if([0,Math.PI/8,Math.PI/4,Math.PI/2].includes(t))s.at(-1)!.state=[c(h.re),c(0),c(0),c(0,h.im)];
 const F=inner(start,s.at(-1)!.state!);s.at(-1)!.rows=[row('Complex OTOC',complex(F)),row('Return probability',abs2(F))];return s;
}};

const result = inner(basis(2,0),lab.run({t:String(Math.PI/4)}).at(-1)!.state!);
export const guess = makeGuess({question:'At time π/4, if the OTOC amplitude is −1, what is the return probability?',choices:['0','1/2','1'],answer:[0,.5,1].findIndex(p=>Math.abs(abs2(result)-p)<1e-10),why:'At π/4 the amplitude is −1. Squaring its magnitude gives probability one, not a negative probability.'});
