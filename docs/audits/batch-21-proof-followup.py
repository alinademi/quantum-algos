#!/usr/bin/env python3
"""Independent small finite sums and numerical theorem checks; no third-party imports."""
from decimal import Decimal as D, getcontext
from itertools import product
from math import comb
getcontext().prec=70
# Pauli multiplication including phase, not simulator output.
mul = {('X','Y'):(1j,'Z'),('Y','Z'):(1j,'X'),('Z','X'):(1j,'Y'),
       ('Y','X'):(-1j,'Z'),('Z','Y'):(-1j,'X'),('X','Z'):(-1j,'Y')}
def pm(a,b):
    p,w=a; q,v=b; z=''
    for x,y in zip(w,v):
        if x=='I': z+=y
        elif y=='I': z+=x
        elif x==y: z+='I'
        else:
            s,t=mul[x,y];p*=s;z+=t
    return p*q,z
gens=[(1,'XZZXI'),(1,'IXZZX'),(1,'XIXZZ'),(1,'ZXIXZ')]
stab=[]
for bits in product(range(2),repeat=4):
    a=(1,'IIIII')
    for b,g in zip(bits,gens):
        if b:a=pm(a,g)
    stab.append(a)
def weight_poly(words):
    h=[0]*6
    for phase,word in words:
        assert phase.imag==0
        h[sum(x!='I' for x in word)]+=int(phase.real)
    return h
assert len(set(stab))==16
assert weight_poly(stab)==[1,0,0,0,15,0]
print('BK five-qubit projector signed polynomial',weight_poly(stab))
for C in 'XYZ':
    h=weight_poly([pm((1,C*5),s) for s in stab]); assert h==[0,0,0,-10,0,6]
    print('Logical '+C,h)
# Actual recurrence of source Bacon-Shor lower bound.
def f(p,A,N,C):
    return (D(A)+D(comb(N,4))*p)*p**3/(1-p)**(4*C)
p=D('0.000194'); A=16625488; Ap=sum([287460,1899918,3911460,2554190]); assert Ap==8653028
q=f(p,A,1185,190)
print('Bacon-Shor first recurrence',q)
assert f(q,Ap,705,120)<q
lo,hi=D('0.0001'),D('0.001')
for _ in range(180):
    m=(lo+hi)/2
    if f(m,Ap,705,120)<m:lo=m
    else:hi=m
assert q<lo
print('Contracted fixed',lo,hi)
lo2,hi2=D('0.0001'),D('0.001')
for _ in range(180):
    m=(lo2+hi2)/2
    if f(m,A,1185,190)<lo:lo2=m
    else:hi2=m
print('Physical crossover',lo2,hi2)
for i in range(1,9):
    print('Bacon-Shor iteration',i,q);q=f(q,Ap,705,120)

from math import log2
H=lambda p: -p*log2(p)-(1-p)*log2(1-p)
p=0.270629
gamma=3*(1-H(p))/H(3*p)
print('Hastings-Haah exponent', gamma); assert 0.677<gamma<0.679
