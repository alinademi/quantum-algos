import json
# Reproduce symbolic support certificates with Python + SymPy (not a runtime dependency).
# Run from any directory: python src/lib/sims/decomposition-support.py
# The elementary Euler factor uses theta=2 atan2(|u10|,|u00|), and controlledEuler
# uses RY(±theta/2). Hence cos(theta/2)=|u00|. The two non-rational-degree
# RY angles have cos(angle)^2=3/5,3/8 (verified below from exact Givens).
# For c_i=cos(angle_i/2), s_i=sin(angle_i/2), both positive:
# cos(angle1)=sqrt(3/5), cos(angle2)=sqrt(3/8),
# c1*s1=sqrt(2/5)/2=sqrt(10)/10; c2*s2=sqrt(5/8)/2=sqrt(10)/8.
# Therefore 4*c2*s2=5*c1*s1 and
# 2*(c1²-s1²)*(c2²-s2²)=3*c1*s1, exactly. All relations used in reduction hold.
import subprocess
from pathlib import Path
root=Path(__file__).resolve().parents[3]
source=json.loads(subprocess.check_output(["node","--input-type=module","-e",r"""
import {twoLevel,elementary} from './src/lib/sims/decomposition.ts';
import {fullMatrix,cx,gate,rotation} from './src/lib/sims/gate-lab.ts';
console.log(JSON.stringify([[gate('H'),cx(0,1),rotation('Z',45,1)],[rotation('Y',60),rotation('X',90,1),cx(0,1),rotation('Z',30)],[cx(0,1),cx(1,0),cx(0,1)]].map(o=>{let d=twoLevel(fullMatrix(2,o));return {two:d,elementary:elementary(d)}})))
"""],cwd=root))
import json,sympy as s
from math import *
from fractions import Fraction
z,c1,s1,c2,s2=s.symbols('z c1 s1 c2 s2')
# root z = exp(i pi/48). Every non-special angle is a multiple of 3.75° for half angles.
gb=s.groebner([z**32-z**16+1,s1*s1+c1*c1-1,s2*s2+c2*c2-1,(c1*c1-s1*s1)**2-s.Rational(3,5),(c2*c2-s2*s2)**2-s.Rational(3,8),4*c2*s2-5*c1*s1,2*(c1*c1-s1*s1)*(c2*c2-s2*s2)-3*c1*s1],s1,s2,c1,c2,z,domain=s.QQ)
def r(x):return gb.reduce(s.expand(x))[1]
def e(a):
 assert abs(a/3.75-round(a/3.75))<1e-8,a
 return r(z**(round(a/3.75)%96))
def cos_sin(a):
 if abs(abs(a)-39.231520483592/2)<1e-8:return c1,s1*(1 if a>0 else -1)
 if abs(abs(a)-52.238756092965/2)<1e-8:return c2,s2*(1 if a>0 else -1)
 assert abs(a/3.75-round(a/3.75))<1e-8,a
 return r((e(a)+e(-a))/2),r((e(a)-e(-a))*e(-90)/2)
def mat(o):
 n=o['name']; w=o['wires']
 if n=='CNOT':return s.Matrix(4,4,lambda i,j:int(i==(j^((2>>w[1]) if j&(2>>w[0]) else 0))))
 if n=='X':m=s.Matrix([[0,1],[1,0]])
 else:
  t=float(n.split('(')[1].split('°')[0])
  if n.startswith('P'):m=s.diag(1,e(t))
  elif n.startswith('RZ'):m=s.diag(e(-t/2),e(t/2))
  elif n.startswith('RY'):
   c,d=cos_sin(t/2);m=s.Matrix([[c,-d],[d,c]])
  else:raise Exception(n)
 return s.kronecker_product(m,s.eye(2)) if w[0]==0 else s.kronecker_product(s.eye(2),m)
k={'0':[1,0],'1':[0,1],'+':[1,1],'+i':[1,e(90)]}
out=[]
for ex in source:
 states=[[v*w for v in k[a] for w in k[b]] for a in ['0','1','+','+i'] for b in ['0','1','+']]
 masks=[[sum((1<<j) for j,v in enumerate(st) if v==0) for st in states]]
 for o in ex['elementary']:
  m=mat(o)
  states=[[r(x) for x in m*s.Matrix(st)] for st in states]
  masks.append([sum((1<<j) for j,v in enumerate(st) if v==0) for st in states])
 print('zero count',sum(x.bit_count() for a in masks for x in a),flush=True)
 out.append(masks)
elementary_masks=out
import sympy as s,json
I=s.I
def clean(a):return s.simplify(s.expand_complex(a))
def mm(a,b):return (a*b).applyfunc(clean)
def CX(a,b):return s.Matrix(4,4,lambda i,j:int(i==(j^((2>>b) if j&(2>>a) else 0))))
H=s.Matrix([[1,1],[1,-1]])/s.sqrt(2)
def rot(t,axis):
 c=s.cos(t/2);si=s.sin(t/2)
 if axis=='Y':return s.Matrix([[c,-si],[si,c]])
 if axis=='X':return s.Matrix([[c,-I*si],[-I*si,c]])
 return s.diag(c-I*si,c+I*si)
def k0(a):return s.kronecker_product(a,s.eye(2))
def k1(a):return s.kronecker_product(s.eye(2),a)
targets=[mm(k1(rot(s.pi/4,'Z')),mm(CX(0,1),k0(H))),mm(k0(rot(s.pi/6,'Z')),mm(CX(0,1),mm(k1(rot(s.pi/2,'X')),k0(rot(s.pi/3,'Y'))))),CX(0,1)*CX(1,0)*CX(0,1)]
ks={'0':s.Matrix([1,0]),'1':s.Matrix([0,1]),'+':s.Matrix([1,1]),'+i':s.Matrix([1,I])};out=[]
for ix,m in enumerate(targets):
 gs=[]
 for j in range(4):
  for i in reversed(range(j+1,4)):
   a,b=m[i-1,j],m[i,j]
   if b==0:continue
   r=s.sqrt(clean(s.conjugate(a)*a+s.conjugate(b)*b));g=s.eye(4)
   g[i-1,i-1]=clean(s.conjugate(a)/r);g[i-1,i]=clean(s.conjugate(b)/r);g[i,i-1]=clean(-b/r);g[i,i]=clean(a/r)
   m=mm(g,m);gs.append(g)
  print('col',j,flush=True)
 factors=[s.diag(*[m[i,i] for i in range(4)])]+[g.H for g in reversed(gs)]
 if ix==1:
  squared=[]
  for f in factors[1:]:
   changed=[i for i in range(4) if f[i,:]!=s.eye(4)[i,:]]
   squared.append(clean(s.Abs(f[changed[0],changed[0]])**2))
  assert squared==[s.Rational(1,2),s.Rational(3,5),s.Rational(3,8),s.Rational(3,8),s.Rational(3,5),s.Rational(1,2)], squared
 states=[s.kronecker_product(ks[a],ks[b]) for a in ['0','1','+','+i'] for b in ['0','1','+']]
 masks=[[sum(1<<j for j,v in enumerate(st) if v==0) for st in states]]
 for f in factors:
  states=[mm(f,st) for st in states];masks.append([sum(1<<j for j,v in enumerate(st) if v==0) for st in states])
 out.append(masks)
two_masks=out

# Exact mask table compared with the checked-in certificates.
import re
expected=[]
for e,t in zip(elementary_masks,two_masks):
 for m in (e,t):
  expected.append([''.join(format(x,'x') for x in row) for row in m])
actual=[json.loads(x) for x in re.findall(r'masks:(\[[^\]]+\])',Path(__file__).with_suffix('.ts').read_text())]
assert expected==actual, 'Certificate changed; check exact identities and signatures'
print('All six exact support tables verified.')
