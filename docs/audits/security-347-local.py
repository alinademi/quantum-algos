"""Scoped security reproduction on the pinned source; all inputs synthetic."""
import importlib.util
import json
from pathlib import Path
import re
import subprocess
from unittest.mock import patch
import urllib.error

root = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("check_ref", root / "scripts/check-ref.py")
ref = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ref)

# Do not run the workflow or call GitHub. Reuse its actual jq filter and
# conditional against a synthetic, unauthorised review marker.
gate = (root / ".github/workflows/review-gate.yml").read_text()
query = re.search(r"--jq '([^']+)'", gate)[1]
fixture = [
    {"body": "Unlock: Fixture, commit 0000", "author_association": "OWNER"},
    {"body": "Review: Synthetic commenter, PASS", "author_association": "NONE"},
]
lines = subprocess.check_output(["jq", "-r", query], input=json.dumps(fixture).encode()).decode().splitlines()
condition = next(line.strip() for line in gate.splitlines() if line.strip().startswith('if [ "$IN_REVIEW"'))
body = condition + '\n  printf ACCEPTED\nelse\n  printf REJECTED\nfi'
result = subprocess.check_output(["bash", "-c", body], env={"IN_REVIEW": "true", "last": lines[-1]}).decode()
assert result == "ACCEPTED"
print("Observed review integrity failure: synthetic non-reviewer marker accepted; no issue changed.")

# Never open any URL or file: mock the actual fetch sink, including the
# synthetically forbidden destination. Verify the rejected pick still reaches it.
picks = [{"stop": "demo", "key": "demo", "part": "Fixture", "link": "file:///synthetic-fixture.txt"}]
with patch.object(ref, "table", return_value=picks), patch.object(ref, "beginner_reading", return_value=[]), patch.object(ref, "get", return_value=b"harmless") as fetch:
    problems = ref.check_picks("", {"demo"}, True, str(root / "docs/references.md"))
    assert any("https" in p for p in problems)
    assert [c.args[0] for c in fetch.call_args_list] == ["file:///synthetic-fixture.txt"]
print("Observed fetch-control failure: refused synthetic non-HTTPS URL still reached mocked fetch.")

for value in ["javascript:synthetic", "file:///synthetic-fixture.txt", "https://user:pass@example.invalid/"]:
    assert ref.external_link_problem(value)
assert not ref.external_link_problem("https://example.invalid/fixture")
assert not ref.external_link_problem("https://127.0.0.1/fixture")  # no attempt to open
print("URL rules reject dangerous schemes/credentials; no private-address rule (not a remote SSRF claim).")

# Bound remote rate-limit retries in a follow-up; do not sleep or contact a host.
exc = urllib.error.HTTPError("https://example.invalid/", 429, "fixture", {"Retry-After": "86400"}, None)
with patch.object(ref.urllib.request, "urlopen", side_effect=exc), patch.object(ref.time, "sleep") as sleep:
    try:
        ref.get("https://example.invalid/", tries=2)
    except urllib.error.HTTPError:
        pass
    assert sleep.call_args.args == (86400,)
print("Observed unbounded Retry-After handling with mocked wait; no network or sleep.")
