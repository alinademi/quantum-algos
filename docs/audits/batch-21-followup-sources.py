#!/usr/bin/env python3
"""Fetch the three new freely accessible source bodies, retain them outside Git.
Usage: python3 docs/audits/batch-21-followup-sources.py /path/to/local-cache
"""
import hashlib, json, subprocess, sys, pathlib, re
P=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'batch-21-local-sources')
P.mkdir(parents=True,exist_ok=True)
rows=[
 ('kitaev-1997-computation','kitaev-1997-en.pdf','https://m.mathnet.ru/php/getFT.phtml?jrnid=rm&option_lang=eng&paperid=892&what=fullteng','1997 English translation DOI 10.1070/RM1997v052n06ABEH002155',59,'§10 Theorem 10.7, PDF p49; §11 Theorem 11.1, PDF p52'),
 ('kitaev-1997-computation','kitaev-1997-original-ru.pdf','https://m.mathnet.ru/php/getFT.phtml?jrnid=rm&paperid=892&what=fullt&option_lang=eng','1997 Russian original DOI 10.4213/rm892',60,'Original full text and pagination; legacy Russian encoding means use English edition for theorem text'),
 ('aliferis-2007-thesis','aliferis-thesis.pdf','https://arxiv.org/pdf/quant-ph/0703230v2','2007 Caltech thesis, arXiv v2 (2011)',None,'Ch. 5.3.3.2 Eqs 5.17–5.19; Ch. 5.4; printed pp90–91, 102–103'),
]
manifest=[]
for key,file,url,edition,pages,location in rows:
    path=P/file
    proc=subprocess.run(['curl','-fLsS','--compressed','--max-time','60','-w','%{http_code} %{url_effective}','-o',str(path),url],text=True,capture_output=True,check=True)
    body=path.read_bytes()
    assert proc.stdout.startswith('200 ') and body.startswith(b'%PDF')
    info=subprocess.check_output(['pdfinfo',str(path)],text=True)
    n=int(re.search(r'Pages:\s+(\d+)',info).group(1))
    assert pages is None or n==pages
    assert re.search(r'Encrypted:\s+no',info)
    m=dict(key=key,url=url,edition=edition,checked='2026-12-05 Pacific',http=proc.stdout,bytes=len(body),pages=n,sha256=hashlib.sha256(body).hexdigest(),local_file=file,redistribution='Free to read; redistribution permission not established, local working copy only',location=location)
    manifest.append(m);print(json.dumps(m),flush=True)
print(json.dumps(manifest,indent=2))
