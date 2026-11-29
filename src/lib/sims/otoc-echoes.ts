import { X,Z,kron,basis,inner,abs2,dagger } from '../quantum.ts';
import { choice,phaseRotation,op,gate,sequence,row,complex,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('t','Time (rad)',['0','0.2',[String(Math.PI/8),'π/8'],[String(Math.PI/4),'π/4'],[String(Math.PI/2),'π/2']])],run:v=>{
 const U=phaseRotation(kron(X,X),+v.t),u=op('U',U,0,1),undo=op('U†',dagger(U),0,1),start=basis(2,0),s=sequence(start,[gate('Z',1),u,gate('Z',0),undo,gate('Z',1),u,gate('Z',0),undo],'The ordered OTOC product has acted on the initial state.'),F=inner(start,s.at(-1)!.state!);s.at(-1)!.rows=[row('Complex OTOC',complex(F)),row('Return probability',abs2(F))];return s;
}};
