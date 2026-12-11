"""Validate claim catalogue structure and pinned evidence, not scientific truth."""
import argparse
from datetime import date
from hashlib import sha256
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
from urllib.parse import urlsplit

CATALOGUE = "docs/audits/claims.json"
ID = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
REV = re.compile(r"[0-9a-f]{40}")
HASH = re.compile(r"[0-9a-f]{64}")
REQUIRED_ROLE = {"PROVEN": "proof", "SOURCE-VERIFIED": "source-report",
                 "FALSE": "counterexample", "UNRESOLVED": "gap"}
ESTABLISHED = {"PROVEN", "SOURCE-VERIFIED"}
TYPES = {"theorem": set(REQUIRED_ROLE),
         "experiment": {"SOURCE-VERIFIED", "FALSE", "UNRESOLVED"},
         "open-question": {"UNRESOLVED"}}


def nonblank(value):
    return isinstance(value, str) and bool(value.strip())


def matches(pattern, value):
    return isinstance(value, str) and pattern.fullmatch(value) is not None


def positive(value):
    return type(value) is int and value > 0


def valid_date(value):
    if not matches(re.compile(r"\d{4}-\d{2}-\d{2}"), value):
        return False
    try:
        date.fromisoformat(value)
        return True
    except ValueError:
        return False


def validate(data, root):
    errors, records, commits, blobs = [], {}, {}, {}
    if not isinstance(data, dict) or type(data.get("schema_version")) is not int or data["schema_version"] != 1:
        return ["unsupported schema version"]
    rows = data.get("records")
    if not isinstance(rows, list) or not rows:
        return ["records must be a nonempty list"]

    def git(*args):
        result = subprocess.run(["git", "-C", str(root), *args], capture_output=True, timeout=15)
        return result.stdout if result.returncode == 0 else None

    def check_anchor(a, where):
        if not isinstance(a, dict):
            errors.append(f"{where}: missing anchor")
            return
        rev, path = a.get("revision"), a.get("path")
        if not matches(REV, rev):
            errors.append(f"{where}: invalid revision (full commit SHA required)")
            return
        if (not nonblank(path) or not re.fullmatch(r"[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*", path)
                or any(part in {".", ".."} for part in path.split("/"))
                or str(PurePosixPath(path)) != path):
            errors.append(f"{where}: invalid path")
            return
        if rev not in commits:
            commits[rev] = git("cat-file", "-t", rev) == b"commit\n"
        if not commits[rev]:
            errors.append(f"{where}: missing pinned commit {rev}; use a full history checkout")
            return
        key = (rev, path)
        if key not in blobs:
            body = git("cat-file", "blob", f"{rev}:{path}")
            try:
                if body is not None:
                    body.decode("utf-8")
                    blobs[key] = body.splitlines(keepends=True)
                else:
                    blobs[key] = None
            except UnicodeDecodeError:
                blobs[key] = None
        lines = blobs[key]
        if lines is None:
            errors.append(f"{where}: missing pinned UTF-8 blob {path}")
            return
        start, end = a.get("start"), a.get("end")
        if not positive(start) or not positive(end) or not start <= end <= len(lines):
            errors.append(f"{where}: invalid line range")
            return
        excerpt = b"".join(lines[start-1:end])
        if not excerpt.strip():
            errors.append(f"{where}: empty anchored excerpt")
        if not matches(HASH, a.get("sha256")) or sha256(excerpt).hexdigest() != a["sha256"]:
            errors.append(f"{where}: fingerprint mismatch")
        return excerpt.decode("utf-8")

    def check_source(source, where):
        if not isinstance(source, dict):
            errors.append(f"{where}: invalid source")
            return
        for field in ("key", "version", "locator", "access", "license"):
            if not nonblank(source.get(field)):
                errors.append(f"{where}: missing {field}")
        key = source.get("key")
        registry = source.get("registry")
        excerpt = check_anchor(registry, f"{where}: registry")
        if (not isinstance(registry, dict) or registry.get("path") != "docs/references.md"
                or not matches(ID, key) or not excerpt
                or not any(line.startswith(f"| {key} |") for line in excerpt.splitlines())):
            errors.append(f"{where}: source key must match its pinned registry row")
        url = source.get("url")
        try:
            parsed = urlsplit(url) if nonblank(url) else None
            if not parsed or re.search(r"\s", url) or parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password:
                errors.append(f"{where}: invalid source URL")
        except ValueError:
            errors.append(f"{where}: invalid source URL")
        if not valid_date(source.get("accessed_on")):
            errors.append(f"{where}: invalid source access date")
        if not matches(HASH, source.get("sha256")):
            errors.append(f"{where}: invalid source body SHA-256")

    for i, row in enumerate(rows):
        where = f"record {i+1}"
        if not isinstance(row, dict):
            errors.append(f"{where}: invalid record")
            continue
        id = row.get("id")
        if not matches(ID, id):
            errors.append(f"{where}: missing id or invalid slug")
            continue
        where = id
        if id in records:
            errors.append(f"{where}: duplicate id")
            continue
        records[id] = row
        kind, status = row.get("type"), row.get("status")
        if not isinstance(kind, str) or kind not in TYPES:
            errors.append(f"{where}: unsupported type")
        if not isinstance(status, str) or status not in REQUIRED_ROLE or not isinstance(kind, str) or status not in TYPES.get(kind, ()):
            errors.append(f"{where}: unsupported status for type")
        if not positive(row.get("version")):
            errors.append(f"{where}: invalid version")
        if not valid_date(row.get("date")):
            errors.append(f"{where}: invalid date")
        if not nonblank(row.get("statement")):
            errors.append(f"{where}: missing statement")
        assumptions = row.get("assumptions")
        if not isinstance(assumptions, list) or not assumptions or not all(map(nonblank, assumptions)):
            errors.append(f"{where}: missing assumptions/limits")
        check_anchor(row.get("claim"), f"{where}: claim")
        evidence = row.get("evidence")
        roles = set()
        if not isinstance(evidence, list):
            errors.append(f"{where}: evidence must be a list")
        else:
            for j, a in enumerate(evidence):
                role = a.get("role") if isinstance(a, dict) else None
                if not isinstance(role, str) or role not in REQUIRED_ROLE.values():
                    errors.append(f"{where}: unsupported evidence role")
                else:
                    roles.add(role)
                check_anchor(a, f"{where}: evidence {j+1}")
        required = REQUIRED_ROLE.get(status) if isinstance(status, str) else None
        if required and required not in roles:
            errors.append(f"{where}: {status} requires {required} evidence")
        if required and roles - {required}:
            errors.append(f"{where}: evidence roles conflict with status")
        sources = row.get("sources")
        if not isinstance(sources, list):
            errors.append(f"{where}: sources must be a list")
        else:
            if status == "SOURCE-VERIFIED" and not sources:
                errors.append(f"{where}: SOURCE-VERIFIED requires source metadata")
            for j, source in enumerate(sources):
                check_source(source, f"{where}: source {j+1}")

    dep_graph, super_graph = {}, {}
    for id, row in records.items():
        deps = row.get("depends_on")
        dep_graph[id] = []
        super_graph[id] = []
        if not isinstance(deps, list) or not all(matches(ID, d) for d in deps):
            errors.append(f"{id}: invalid dependency list")
        else:
            if len(set(deps)) != len(deps):
                errors.append(f"{id}: duplicate dependency")
            for d in deps:
                if d not in records:
                    errors.append(f"{id}: unknown dependency {d}")
                    continue
                dep_graph[id].append(d)
                if row.get("status") in tuple(ESTABLISHED) and records[d].get("status") not in tuple(ESTABLISHED):
                    errors.append(f"{id}: unestablished dependency {d}")
        if "superseded_by" in row:
            successor = row["superseded_by"]
            if not matches(ID, successor) or successor not in records:
                errors.append(f"{id}: unknown successor {successor}")
            else:
                super_graph[id].append(successor)
                if records[successor].get("status") not in tuple(ESTABLISHED):
                    errors.append(f"{id}: invalid successor status {successor}")

    def check_cycles(graph, label):
        # Iterative topological walk also handles long chains of claim IDs.
        incoming = dict.fromkeys(graph, 0)
        for links in graph.values():
            for linked in links:
                incoming[linked] += 1
        ready = [id for id, count in incoming.items() if count == 0]
        visited = 0
        while ready:
            id = ready.pop()
            visited += 1
            for linked in graph[id]:
                incoming[linked] -= 1
                if incoming[linked] == 0:
                    ready.append(linked)
        if visited != len(graph):
            errors.append(f"{label} cycle")
    check_cycles(dep_graph, "dependency")
    check_cycles(super_graph, "supersession")
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("catalogue", nargs="?", default=CATALOGUE)
    args = parser.parse_args()
    try:
        root = Path(__file__).resolve().parents[1]
        data = json.loads(Path(args.catalogue).read_text(encoding="utf-8"))
        errors = validate(data, root)
    except (OSError, ValueError, subprocess.SubprocessError) as exc:
        parser.exit(1, f"Cannot check records: {exc}\n")
    for error in errors:
        print(error)
    print(f"{len(data['records']) if isinstance(data, dict) and isinstance(data.get('records'), list) else 0} records, {len(errors)} structural/anchor problems; not science certification")
    return bool(errors)


if __name__ == "__main__":
    raise SystemExit(main())
