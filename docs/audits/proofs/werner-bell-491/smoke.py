"""Independently compare the compiled external IBB executable against brute force.
Run in a temporary directory; never overwrite the full-run returned strategy.
"""
from pathlib import Path
import itertools
import random
import re
import subprocess
import sys
import tempfile

binary = str(Path(sys.argv[1]).resolve())
R = random.Random(491)
with tempfile.TemporaryDirectory() as td:
    for k in range(12):
        n, m = 6+k%3, 9+k%2
        M = [[R.randint(-11,11) for _ in range(m)] for _ in range(n)]
        def value(a):
            return sum(abs(sum(a[i]*M[i][j] for i in range(n))) for j in range(m))
        L = max(value(a) for a in itertools.product((-1,1), repeat=n))
        Path(td, 'm.txt').write_text('\n'.join(' '.join(map(str,r)) for r in M)+'\n')
        r = subprocess.run([binary,'2','m.txt','r3','n'],cwd=td,check=True,capture_output=True,text=True,timeout=10)
        assert int(re.search(r'L1 is:\s*(\d+)',r.stdout).group(1)) == L
        a = [int(x) for x in Path(td,'strategy_L1.txt').read_text().split()]
        assert len(a)==n and all(x in (-1,1) for x in a) and value(a)==L
print('12 independent exhaustive small tests PASS')
