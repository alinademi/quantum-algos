from fractions import Fraction as F
p=[F(3,5),F(2,5),F(0)]
q=[F(7,10),F(3,20),F(3,20)]
assert p[0]**12*p[1]**8 > q[0]**14*q[1]**6
assert sum(x*x for x in p)==F(13,25)<F(107,200)==sum(x*x for x in q)
print("Exact F1 decrease / F2 increase example PASS")
