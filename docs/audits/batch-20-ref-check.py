# Run from repository root: python docs/audits/batch-20-ref-check.py. Calls pinned check-ref.py metadata/link functions; logged raw fetch failures remain intentionally visible.
import importlib.util,json,pathlib,sys,subprocess,traceback,urllib.parse, concurrent.futures
spec=importlib.util.spec_from_file_location('checkref','scripts/check-ref.py'); m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
root=pathlib.Path('.').resolve(); md=(root/'docs/references.md').read_text()
ids=set('error-correction physical-vs-logical repetition-code syndrome code-distance error-discretization shor-code steane-code stabilizers five-qubit-code'.split())
picks=[p for p in m.table(md,'Learn more') if p['stop'] in ids]
links=[r for r in m.lesson_link_rows(root) if pathlib.Path(r['where'].split(':')[0]).stem in ids]
# lesson_link_rows where begins file name; print sample to ensure full scope
print('picks',len(picks),'lesson rows',len(links), 'sample',links[:1],flush=True)
assert len(picks)==29 and len(links)>30
external=[{'link':r['link'],'where':r['where'],'part':''} for r in links if r['link'].startswith('https://')]
allrows=m.table(md,'Sources'); bykey={r['key']:r for r in allrows}
axids={m.arxiv_link_id(p['link']) for p in picks+external}-{None}
# Include all explicitly cited primary bodies identified in earlier audit PDF list.
keys={p['key'] for p in picks}|{r['key'] for r in allrows if m.bare(r['arxiv']) in axids}
selected=[bykey[k] for k in sorted(keys)]
print('source rows',len(selected),'picks',len(picks),'external rows',len(external),'unique external bases',len({r['link'].split('#')[0] for r in picks+external}),flush=True)
print('mechanical issues',m.check_lesson_links(root,links)+m.check_inline_arxiv_sources(links,allrows),flush=True)
# use unchanged checker link validation with curl for body retrieval; no cookies, explicit time limit, retain error
def get_curl(url):
  r=subprocess.run(['curl','-fsSL','--retry','1','--retry-delay','1','--connect-timeout','10','--max-time','45','-A','qce-ref-check/1.1',url],capture_output=True)
  if r.returncode: raise RuntimeError(f'curl {r.returncode}: {r.stderr.decode("utf8","replace").strip()}')
  return r.stdout
m.get=get_curl
print('canonical check_links scoped results:',flush=True)
for x in m.check_links(picks+external):print('LINK-FAIL',x,flush=True)
print('BEGIN arxiv official abstract metadata',flush=True)
ax={m.bare(r['arxiv']) for r in selected if r['arxiv']!='-'}
def lookup(i):
 try: return i,m.arxiv_abstract(i)
 except Exception as exc:return i,{'error':str(exc)}
with concurrent.futures.ThreadPoolExecutor(4) as pool: records=dict(pool.map(lookup,sorted(ax)))
for r in selected:
 i=m.bare(r['arxiv'])
 if i in records:
  rec=records[i]; import re
  alt=re.search(r'arXiv title: "([^"]+)"',r.get('note',''))
  expected=alt[1] if alt else r['title']
  ok='error' not in rec and m.same_title(rec['title'],expected)
  print('ARXIV',r['key'],i,'PASS' if ok else 'FAIL',json.dumps(rec,ensure_ascii=False),flush=True)
print('END scoped arxiv',len(records),flush=True)
