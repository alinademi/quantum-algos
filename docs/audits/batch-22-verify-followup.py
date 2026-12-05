"""Re-fetch the exact scoped URL list, without storing papers in Git.
Compare fresh bytes against historical SHA-256, report changed bytes rather than silently certifying.
Run from any directory: python batch-22-verify-followup.py /path/outside/repo
"""
import concurrent.futures,hashlib,json,pathlib,subprocess,sys
manifest=json.loads((pathlib.Path(__file__).parent/'batch-22-source-followup.json').read_text())
out=pathlib.Path(sys.argv[1]); out.mkdir(parents=True,exist_ok=True)
def verify(row):
    dest=out/hashlib.sha256(row['url'].encode()).hexdigest()
    proc=subprocess.run(['curl','-L','--max-time','120','--retry','2','-sS','-w','%{http_code}','-o',str(dest),row['url']],capture_output=True,text=True)
    digest=hashlib.sha256(dest.read_bytes()).hexdigest() if dest.exists() else None
    return row['url'],proc.stdout,digest,proc.returncode==0 and proc.stdout=='200' and digest==row['sha256']
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    results=list(pool.map(verify,manifest['urls']))
for url,status,digest,match in results:
    print('MATCH' if match else 'CHANGED/ERROR',status,digest,url)
print(sum(r[-1] for r in results),'of',len(results),'historical hashes matched; dynamic pages can change')
sys.exit(not all(r[-1] for r in results))
