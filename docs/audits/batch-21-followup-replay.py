"""Replay repository anchor/page checks on the verified local body caches.
Run from repository root with the original and new source-cache directories."""
from pathlib import Path
import json,hashlib,importlib.util,sys
R=Path(__file__).resolve().parents[2];P=Path(sys.argv[1]);Q=Path(sys.argv[2])
s=importlib.util.spec_from_file_location('checker',R/'scripts/check-ref.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
rows=json.load(open(R/'docs/audits/batch-21-source-results.json'))['candidate_downloads'];data={}
for x in rows:
 f=P/x['file']
 b=f.read_bytes();assert hashlib.sha256(b).hexdigest()==x['sha256'];data[x['url'].split('#')[0]]=b
for x in json.load(open(R/'docs/audits/batch-21-followup-source-results.json')):
 b=(Q/x['local_file']).read_bytes();assert hashlib.sha256(b).hexdigest()==x['sha256'];data[x['url']]=b
ids=set('css-codes subsystem-codes surface-code threshold concatenated-codes fault-tolerance transversal-gates lattice-surgery magic-states color-codes'.split())
md=(R/'docs/references.md').read_text();picks=[p for p in m.table(md,'Learn more') if p['stop'] in ids];links=[l for l in m.lesson_link_rows(R) if Path(l['where'].split(':')[0]).stem in ids];external=[l for l in links if l['link'].startswith('https://')]
m.get=lambda url: data[url]
problems=m.check_lesson_links(R,links,open_links=True)+m.check_inline_arxiv_sources(links,m.table(md,'Sources'))+m.check_links(picks)
print('Candidate local body replay:',len(picks),'Learn more,',len(external),'external occurrences;',len(data),'verified source bodies; problems:',problems)
assert not problems
