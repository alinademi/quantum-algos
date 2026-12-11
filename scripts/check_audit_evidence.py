"""Inventory and fingerprint scientific audit evidence, not scientific truth."""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import re
import sys
import subprocess

MANIFEST = "docs/audits/coverage.json"
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
REVISION = re.compile(r"[0-9a-f]{40}")
DIGEST = re.compile(r"[0-9a-f]{64}")
ISSUE = re.compile(r"https://github\.com/alinademi/quantum-algos/issues/[1-9][0-9]*")
# Scientific page furniture not imported by the MDX itself. Their local
# imports (including the curriculum/reference parser) are tracked as well.
SHARED = (
    "src/components/stop/StopHead.astro",
    "src/components/stop/Myth.astro",
    "src/components/stop/DepthDial.astro",
    "src/components/stop/LearnMore.astro",
)
# Match relative static imports/re-exports, including multiline declarations,
# and literal dynamic import(). The lazy per-stop glob loaders are covered by
# their Astro source and the actual selected simulator, not every glob member.
IMPORT = re.compile(
    r"""(?:^\s*(?:import|export)\s+(?:[^;'"]*?\s+from\s+)?|\bimport\(\s*)['"](\.[^'"]+)['"]""",
    re.MULTILINE,
)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def json_digest(value):
    return sha(json.dumps(value, ensure_ascii=False, separators=(",", ":"),
                          sort_keys=True).encode("utf-8"))


class Inventory:
    def __init__(self, root):
        self.root = Path(root).resolve()
        self.built = {p.stem for p in self.root.glob("src/content/stops/*.mdx")}
        self.curriculum = {}
        self.regions = {}
        self.picks = defaultdict(list)
        self.sources = {}
        self.gaps = defaultdict(list)
        self.errors = []
        self._files = {}
        self._imports = {}

        region = ""
        for line in self.read("docs/curriculum.md").splitlines():
            if match := re.match(r"^## .* \(`([a-z0-9-]+)`\)$", line):
                region = match[1]
            cells = self.cells(line)
            if len(cells) == 8 and SLUG.fullmatch(cells[0]) and cells[0] != "id":
                if cells[0] in self.curriculum:
                    self.errors.append(f"duplicate curriculum ID: {cells[0]}")
                self.curriculum[cells[0]] = line
                self.regions[cells[0]] = region
        for id in sorted(self.built - self.curriculum.keys()):
            self.errors.append(f"built stop is missing from curriculum: {id}")

        section = ""
        for line in self.read("docs/references.md").splitlines():
            if line.startswith("## "):
                section = line[3:]
            cells = self.cells(line)
            if section == "Sources" and len(cells) == 11 and cells[0] != "key" and SLUG.fullmatch(cells[0]):
                if cells[0] in self.sources:
                    self.errors.append(f"duplicate source key: {cells[0]}")
                self.sources[cells[0]] = line
            elif section == "Learn more" and len(cells) == 4 and cells[0] in self.built:
                self.picks[cells[0]].append((cells[1], line))
            elif section == "Could not verify" and len(cells) == 4:
                for id in set(cells[0].split(", ")) & self.built:
                    self.gaps[id].append(line)
            elif section == "Gaps":
                for id in set(re.findall(r"`([a-z0-9-]+)`", line)) & self.built:
                    self.gaps[id].append(line)

        # Test inventory: own test, grouped tests importing/naming the stop,
        # and generic tests covering a kernel used by the stop. Grouped tests
        # attach only to their named stops, not all users of a common kernel.
        self.tests = []
        for p in sorted(self.root.glob("src/lib/**/*.test.ts")):
            path = p.relative_to(self.root).as_posix()
            imports = self.imports(path)
            named = {Path(dep).stem for dep in imports
                     if dep.startswith("src/lib/sims/") and Path(dep).stem in self.built}
            named.update(set(re.findall(r"['\"]([a-z0-9-]+)['\"]", self.read(path))) & self.built)
            id = p.name.removesuffix(".test.ts")
            if id in self.built:
                named.add(id)
            if path in ("src/lib/sims/algorithms-coverage.test.ts", "src/lib/sims/algorithms-ui.test.ts"):
                named.update(id for id in self.built if self.regions.get(id) == "algorithms")
            self.tests.append((path, named, imports))

    @staticmethod
    def cells(line):
        return line[2:-2].split(" | ") if line.startswith("| ") and line.endswith(" |") else []

    def file_bytes(self, path):
        if path not in self._files:
            file = self.root / path
            if not file.resolve().is_relative_to(self.root):
                raise ValueError(f"tracked path escapes repository: {path}")
            self._files[path] = file.read_bytes()
        return self._files[path]

    def read(self, path):
        return self.file_bytes(path).decode("utf-8")

    def imports(self, path):
        if path in self._imports:
            return self._imports[path]
        found = set()
        for ref in IMPORT.findall(self.read(path)):
            base = self.root / Path(path).parent / ref
            for candidate in (base, *(Path(str(base) + ext) for ext in (".ts", ".js", ".mjs", ".astro")),
                              base / "index.ts"):
                if candidate.is_file():
                    resolved = candidate.resolve()
                    if not resolved.is_relative_to(self.root):
                        raise ValueError(f"tracked import escapes repository: {path}: {ref}")
                    found.add(resolved.relative_to(self.root).as_posix())
                    break
        self._imports[path] = found
        return found

    def closure(self, paths):
        found = set()
        pending = list(paths)
        while pending:
            path = pending.pop()
            if path not in found:
                found.add(path)
                if (self.root / path).is_file() and Path(path).suffix in (".ts", ".js", ".mjs", ".astro", ".mdx"):
                    pending.extend(self.imports(path) - found)
        return found

    def snapshot(self, id, extras=()):
        if id not in self.built or id not in self.curriculum:
            raise ValueError(f"unknown built curriculum stop: {id}")
        paths = {f"src/content/stops/{id}.mdx", *SHARED, *extras}
        sim = f"src/lib/sims/{id}.ts"
        if (self.root / sim).is_file():
            paths.add(sim)
        paths = self.closure(paths)
        core = paths.copy()
        other_sims = {f"src/lib/sims/{other}.ts" for other in self.built if other != id}
        for test, named, imports in self.tests:
            selected = (id in named or (not named and bool(imports & core))
                        or test == "src/lib/math-syntax.test.ts"
                        or (test == "src/lib/math-lab-loader.test.ts" and "src/components/tools/MathLab.astro" in core)
                        or (test == "src/lib/sims/shadow-records-ui.test.ts" and "src/components/tools/ShadowRecords.astro" in core))
            if selected:
                paths.add(test)
                # Hash shared test helpers too, without pulling unrelated
                # stops into the dependency set from a grouped regression.
                paths.update(self.closure(imports - other_sims) - other_sims)
        result = {path: sha(self.file_bytes(path)) if (self.root / path).is_file() else "missing"
                  for path in sorted(paths)}
        result[f"docs/curriculum.md#stop:{id}"] = sha(self.curriculum[id].encode("utf-8"))
        result[f"docs/references.md#picks:{id}"] = json_digest([row for _, row in self.picks[id]])
        result[f"docs/references.md#gaps:{id}"] = json_digest(self.gaps[id])
        for key, _ in self.picks[id]:
            result[f"docs/references.md#source:{key}"] = (
                sha(self.sources[key].encode("utf-8")) if key in self.sources else "missing")
        return dict(sorted(result.items()))


def report_path(inventory, id, path):
    """Validate an existing Markdown evidence document assigned to this stop."""
    if not isinstance(path, str) or not re.fullmatch(r"docs/audits/(?:[a-z0-9-]+/)*[a-z0-9-]+\.md", path):
        return False
    file = inventory.root / path
    return (file.is_file() and file.resolve().is_relative_to(inventory.root / "docs/audits")
            and path != "docs/audits/README.md"
            and re.search(r"(?<![\w-])" + re.escape(id) + r"(?![\w-])",
                          inventory.read(path), re.IGNORECASE) is not None)


def inputs_valid(extras):
    # Explicit dependencies (e.g. a nonliteral import or external proof
    # artifact stored in the repo) must be canonical repo-relative paths.
    return (isinstance(extras, list) and all(isinstance(p, str) and
            re.fullmatch(r"(?:[A-Za-z0-9_.-]+/)*[A-Za-z0-9_.-]+", p) and
            all(part not in (".", "..") for part in p.split("/")) and
            p != MANIFEST for p in extras) and extras == sorted(set(extras)))


def verify(inventory, manifest):
    errors = list(inventory.errors)
    stale = []
    counts = Counter()
    if (not isinstance(manifest, dict) or manifest.get("schema") != 1
            or not isinstance(manifest.get("records"), list)
            or not REVISION.fullmatch(str(manifest.get("baseline_revision", "")))):
        return ["invalid coverage manifest schema or baseline revision"], stale, counts
    # Preserve the original batch assignment independently of current record
    # state: passing mention of a prerequisite in another batch is not evidence
    # that the batch audited it. The historical map is a fixed provenance index,
    # not an issue-status inventory.
    assignments = manifest.get("historical_assignments")
    if (not isinstance(assignments, dict) or any(
            not SLUG.fullmatch(id) or not isinstance(path, str) or
            not re.fullmatch(r"docs/audits/batch-(?:0[1-9]|1[0-2])\.md", path)
            for id, path in assignments.items())):
        return ["invalid historical batch assignments"], stale, counts
    seen = set()
    issues = set()
    checked_revisions = {}
    for record in manifest["records"]:
        if not isinstance(record, dict) or not isinstance(record.get("id"), str):
            errors.append("invalid coverage record / stop ID")
            continue
        id = record["id"]
        if id in seen:
            errors.append(f"duplicate coverage ID: {id}")
            continue
        seen.add(id)
        if id not in inventory.built:
            errors.append(f"unknown coverage ID: {id}")
            continue
        if id not in inventory.curriculum:
            continue
        kind = record.get("kind")
        if kind not in ("historical", "queued", "reviewed"):
            errors.append(f"{id}: invalid evidence kind")
            continue
        counts[kind] += 1
        if kind == "queued":
            issue = record.get("issue")
            if not isinstance(issue, str) or not ISSUE.fullmatch(issue) or issue in issues:
                errors.append(f"{id}: invalid or duplicate queued issue link")
            else:
                issues.add(issue)
        else:
            report = record.get("report")
            if not report_path(inventory, id, report):
                errors.append(f"{id}: invalid evidence report link")
                continue
            if kind == "historical" and assignments.get(id) != report:
                errors.append(f"{id}: historical report does not match original batch assignment")
            if kind == "reviewed":
                revision = record.get("revision", "")
                if not REVISION.fullmatch(str(revision)) or revision not in inventory.read(report):
                    errors.append(f"{id}: reviewed evidence needs its pinned revision in the report")
                else:
                    if revision not in checked_revisions:
                        try:
                            result = subprocess.run(["git", "-C", str(inventory.root), "cat-file", "-t", revision],
                                                    capture_output=True, text=True, timeout=10)
                            checked_revisions[revision] = result.returncode == 0 and result.stdout.strip() == "commit"
                        except (OSError, subprocess.TimeoutExpired):
                            checked_revisions[revision] = False
                    if not checked_revisions[revision]:
                        errors.append(f"{id}: reviewed revision is not a Git commit; fetch full history")
        extras = record.get("extra_files", [])
        if not inputs_valid(extras) or any(not (inventory.root / p).resolve().is_relative_to(inventory.root) for p in extras):
            errors.append(f"{id}: invalid explicit dependencies")
            continue
        fingerprint = record.get("fingerprint")
        if not isinstance(fingerprint, str) or not DIGEST.fullmatch(fingerprint):
            errors.append(f"{id}: invalid input fingerprint")
            continue
        snapshot = inventory.snapshot(id, extras)
        # Pin the cited report itself; edits to its evidence require review too.
        if kind != "queued":
            snapshot[report] = sha(inventory.file_bytes(report))
        if "missing" in snapshot.values():
            errors.append(f"{id}: missing dependency: " + ", ".join(p for p, h in snapshot.items() if h == "missing"))
        if json_digest(snapshot) != fingerprint:
            stale.append((id, kind))
            if kind == "reviewed":
                errors.append(f"{id}: reviewed evidence needs review (tracked input changed)")
    for id in sorted(inventory.built - seen):
        errors.append(f"missing coverage ID: {id}")
    return errors, sorted(stale), counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--snapshot", metavar="STOP", help="print current input paths, hashes and aggregate fingerprint; never writes")
    parser.add_argument("--report", help="include a repository-local evidence report in --snapshot")
    parser.add_argument("--extra-file", action="append", default=[], help="explicit dependency for --snapshot (repeatable)")
    args = parser.parse_args()
    try:
        inventory = Inventory(args.root)
        if args.snapshot:
            if not inputs_valid(sorted(args.extra_file)) or any(not (inventory.root / p).resolve().is_relative_to(inventory.root) for p in args.extra_file):
                raise ValueError("invalid explicit dependency")
            snapshot = inventory.snapshot(args.snapshot, sorted(args.extra_file))
            if args.report:
                if not report_path(inventory, args.snapshot, args.report):
                    raise ValueError("invalid evidence report link")
                snapshot[args.report] = sha(inventory.file_bytes(args.report))
            if "missing" in snapshot.values():
                raise ValueError("missing dependency in snapshot")
            print(json.dumps({"inputs": snapshot, "fingerprint": json_digest(snapshot)}, indent=2, sort_keys=True))
            return 0
        if args.report or args.extra_file:
            parser.error("--report and --extra-file require --snapshot")
        manifest = json.loads(inventory.read(MANIFEST))
        errors, stale, counts = verify(inventory, manifest)
    except (OSError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1
    print(f"Scientific evidence inventory: {len(inventory.built)} built stops; "
          f"{counts['historical']} historical, {counts['queued']} queued, {counts['reviewed']} reviewed records.")
    for kind in ("historical", "queued", "reviewed"):
        changed = [id for id, status in stale if status == kind]
        if changed:
            print(f"REVIEW NEEDED ({kind}, {len(changed)}): {', '.join(changed)}")
    for error in errors:
        print(f"ERROR: {error}", file=sys.stderr)
    print("Fingerprint match is not scientific correctness or release certification.")
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(main())
