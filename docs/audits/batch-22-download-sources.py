import pathlib, re, importlib.util, subprocess, concurrent.futures, json, urllib.parse, hashlib
R=pathlib.Path('.'); P=pathlib.Path('../papers22v3'); P.mkdir(exist_ok=True)
spec=importlib.util.spec_from_file_location('checkref',R/'scripts/check-ref.py'); m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
ids=set('qldpc logical-qubits error-suppression zne pec twirling mitigation-zoo mitigation-limits ft-algorithm-demos advantage'.split()); md=(R/'docs/references.md').read_text()
picks=[p for p in m.table(md,'Learn more') if p['stop'] in ids]
links=[l for l in m.lesson_link_rows(R.resolve()) if pathlib.Path(l['where'].split(':')[0]).stem in ids]
external=[l for l in links if l['link'].startswith('https://')]
rows=m.table(md,'Sources')
keys={p['key'] for p in picks}|{r['key'] for r in rows if r.get('url','-')!='-' and any(r['url'].split('#')[0]==l['link'].split('#')[0] for l in external)}|{r['key'] for r in rows if m.bare(r['arxiv']) in {m.arxiv_link_id(l['link']) for l in picks+external}}
selected=[r for r in rows if r['key'] in keys]; (P/'registry.json').write_text(json.dumps(selected,indent=2))
print('scope',len(picks),len(external),len(selected),'mechanical',m.check_lesson_links(R.resolve(),links)+m.check_inline_arxiv_sources(links,rows),flush=True)
urls={l['link'] for l in picks+external}|{r['url'] for r in selected if r.get('url','-')!='-'}
# Retrieve the exact reader URLs as well as every distinct arXiv paper body. 
urls|={re.sub('/abs/','/pdf/',u.split('#')[0]) for u in urls if '/abs/' in u and 'arxiv.org' in u}
def job(u):
 base,_,frag=u.partition('#'); key=hashlib.sha256(base.encode()).hexdigest()[:14]; path=P/key
 p=subprocess.run(['curl','-LsS','--compressed','--max-time','28','--connect-timeout','7','-w','%{http_code} %{url_effective}','-o',str(path),base],capture_output=True,text=True)
 status=p.stdout; data=path.read_bytes() if path.exists() else b''; ispdf=data[:4]==b'%PDF'; meta=''
 if ispdf:
  res=subprocess.run(['pdfinfo',str(path)],capture_output=True,text=True).stdout; pages=re.search(r'Pages:\s+(\d+)',res); meta='PDF pages='+pages.group(1) if pages else 'PDF'
  if frag.startswith('page=') and pages and int(frag[5:])>int(pages.group(1)):meta+=' BAD PAGE'
  if not (P/(key+'.txt')).exists():subprocess.run(['pdftotext','-layout',str(path),str(P/(key+'.txt'))],capture_output=True)
 else:
  if frag:meta='anchor='+str(bool(re.search(rb'\b(?:id|name)=["\']'+re.escape(urllib.parse.unquote(frag).encode())+rb'["\']',data)))
  title=re.search(rb'<title[^>]*>(.*?)</title>',data,re.S|re.I);meta+=' title='+ (title.group(1).decode(errors='replace').strip()[:120] if title else '')
 return {'url':u,'status':status,'returncode':p.returncode,'bytes':len(data),'file':key,'detail':meta,'stderr':p.stderr[:200],'sha256':hashlib.sha256(data).hexdigest()}
with concurrent.futures.ThreadPoolExecutor(12) as pool:
 results=[]
 for r in pool.map(job,sorted(urls)):
  results.append(r); print(json.dumps(r),flush=True)
(P/'links.json').write_text(json.dumps(results,indent=2))
