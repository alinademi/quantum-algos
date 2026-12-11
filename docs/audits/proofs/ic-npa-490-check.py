"""Exact #490 IC witnesses. No floating-point pass decisions."""
from fractions import Fraction as F

# d=5, t=707/1000, depth 4, explicit Q1 Gram uses 1−2t²≥0.
t = F(707, 1000)
assert 2*t*t < 1
# I_5(u) strictly rises with u>0; u=t^4 > 49/200.
assert t**4 > F(49, 200)
# At u=49/200, success=99/250, failure each=151/1000.
# 16 I_5(u) > log2 5, multiply by 250 then exponentiate.
assert 99**1584 * 151**2416 > 5**250 * 50**1584 * 200**2416
print('d=5: exact Q1 positivity and finite-depth IC violation PASS')

# Biased 2-2-2 witness exact rows and no-signaling marginals.
rows = [[F(i,20) for i in row] for row in ([15,1,0,4],[10,6,0,4],[15,1,0,4],[6,10,4,0])]
assert all(sum(r)==1 and min(r)>=0 for r in rows)
a = [r[0]+r[1]-r[2]-r[3] for r in rows]
b = [r[0]+r[2]-r[1]-r[3] for r in rows]
c = [r[0]+r[3]-r[1]-r[2] for r in rows]
assert a == [F(3,5)]*4 and b == [F(1,2),0,F(1,2),0]
assert c == [F(9,10),F(2,5),F(9,10),F(-2,5)]
assert [(c_i-a_i*b_i)**2/((1-a_i*a_i)*(1-b_i*b_i)) for a_i,b_i,c_i in zip(a,b,c)] == [F(3,4),F(1,4),F(3,4),F(1,4)]
# (log2 5)/4 + 3(log2 3)/10 > 1 iff below.
assert 5**5 * 3**6 > 2**20
print('2-2-2: exact normalized Gram data and generalized IC violation PASS')
