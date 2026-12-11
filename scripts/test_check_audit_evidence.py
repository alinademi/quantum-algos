"""Mutation tests for the real guard; synthetic claims are not audit evidence."""
import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from check_audit_evidence import Inventory, MANIFEST, SHARED, json_digest, sha, verify

class AuditGuardTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.write("docs/curriculum.md", """## Math toolkit (`math`)
| binary | Bits | - | - | Beginner | - | Read bits. | Textbook |
## Gates (`circuits`)
| cnot | CNOT | binary | - | Beginner | - | Flip target. | Textbook |
| teleportation | Teleport | cnot | - | Intermediate | - | Move a state. | Paper |
| planned | Planned | binary | - | Beginner | - | Not built. | Textbook |
""")
        self.write("docs/references.md", """## Sources
| bits-book | Author | 2020 | Bits | Book | Book | Beginner | - | - | https://example.org/bits | - |
| gates-book | Author | 2020 | Gates | Book | Book | Beginner | - | - | https://example.org/gates | - |
## Learn more
| binary | bits-book | Ch. 1 | https://example.org/bits |
| cnot | gates-book | Ch. 2 | https://example.org/gates |
| teleportation | gates-book | Ch. 3 | https://example.org/gates |
| planned | bits-book | Ch. 4 | https://example.org/bits |
""")
        for path in SHARED:
            self.write(path, "<p>Scientific page furniture.</p>")
        self.write("src/components/tools/GateLab.astro",
                   "import { gate } from '../../lib/sims/gate-lab.ts';")
        self.write("src/lib/quantum.ts", "export const X = [[0, 1], [1, 0]];")
        self.write("src/lib/sims/gate-lab.ts", "import { X } from '../quantum.ts';")
        self.write("src/lib/sims/binary.ts", "export const binary = 2;")
        for id in ("cnot", "teleportation"):
            self.write(f"src/lib/sims/{id}.ts", "import { X } from '../quantum.ts';")
            self.write(f"src/content/stops/{id}.mdx", f"""import GateLab from '../../components/tools/GateLab.astro';
import {{ lab }} from '../../lib/sims/{id}.ts';
The ideal {id} preserves normalization.
""")
        self.write("src/content/stops/binary.mdx", "Binary is base two.")
        self.write("src/lib/sims/cnot.test.ts", "import { lab } from './cnot.ts';\nassert(lab);")
        self.write("src/lib/quantum.test.ts", "import { X } from './quantum.ts';\nassert(X);")
        self.write("src/lib/sims/group.test.ts", "const ids = ['cnot', 'teleportation'];")
        self.write("docs/audits/batch-01.md", "# Historical binary ledger")
        subprocess.run(["git", "init", "-q", str(self.root)], check=True)
        subprocess.run(["git", "-C", str(self.root), "add", "."], check=True)
        subprocess.run(["git", "-C", str(self.root), "-c", "user.name=Fixture",
                        "-c", "user.email=fixture@example.org", "commit", "-qm", "Fixture"], check=True)
        self.revision = subprocess.check_output(["git", "-C", str(self.root), "rev-parse", "HEAD"], text=True).strip()
        self.write("docs/audits/stops/cnot.md", f"# cnot review\nPinned at {self.revision}")
        self.records = [
            {"id": "binary", "kind": "historical", "report": "docs/audits/batch-01.md"},
            {"id": "cnot", "kind": "reviewed", "report": "docs/audits/stops/cnot.md", "revision": self.revision},
            {"id": "teleportation", "kind": "queued", "issue": "https://github.com/alinademi/quantum-algos/issues/75"},
        ]
        inv = Inventory(self.root)
        for record in self.records:
            snapshot = inv.snapshot(record["id"])
            if "report" in record:
                snapshot[record["report"]] = sha(inv.file_bytes(record["report"]))
            record["fingerprint"] = json_digest(snapshot)
        self.manifest = {"schema": 1, "baseline_revision": self.revision,
                         "historical_assignments": {"binary": "docs/audits/batch-01.md"},
                         "records": self.records}

    def write(self, path, content):
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(content, encoding="utf-8")

    def replace(self, path, old, new):
        text = (self.root / path).read_text(encoding="utf-8")
        self.assertIn(old, text)  # The negative test must actually mutate.
        self.write(path, text.replace(old, new))

    def check(self, manifest=None):
        return verify(Inventory(self.root), self.manifest if manifest is None else manifest)

    def test_clean_inventory_and_path_set(self):
        errors, stale, counts = self.check()
        self.assertEqual((errors, stale), ([], []))
        self.assertEqual(dict(counts), {"historical": 1, "reviewed": 1, "queued": 1})
        inv = Inventory(self.root)
        paths = inv.snapshot("cnot")
        for path in ("src/content/stops/cnot.mdx", "src/lib/sims/cnot.ts",
                     "src/components/tools/GateLab.astro", "src/lib/sims/gate-lab.ts",
                     "src/lib/quantum.ts", "src/lib/quantum.test.ts",
                     "src/lib/sims/group.test.ts", "src/lib/sims/cnot.test.ts",
                     "docs/curriculum.md#stop:cnot", "docs/references.md#source:gates-book"):
            self.assertIn(path, paths)
        self.assertNotIn("src/lib/quantum.ts", inv.snapshot("binary"))
        self.assertEqual(paths["src/lib/quantum.ts"], sha((self.root / "src/lib/quantum.ts").read_bytes()))

    def test_changed_historical_claim_warns_but_not_certifies(self):
        self.replace("src/content/stops/binary.mdx", "base two", "base ten")
        errors, stale, _ = self.check()
        self.assertEqual(errors, [])
        self.assertEqual(stale, [("binary", "historical")])

    def test_changed_reviewed_claim_is_error(self):
        self.replace("src/content/stops/cnot.mdx", "preserves", "destroys")
        errors, stale, _ = self.check()
        self.assertIn("cnot: reviewed evidence needs review (tracked input changed)", errors)
        self.assertEqual(stale, [("cnot", "reviewed")])

    def test_shared_kernel_change_propagates_to_consumers_not_unrelated_stop(self):
        self.replace("src/lib/quantum.ts", "[[0, 1], [1, 0]]", "[[1, 0], [0, 1]]")
        errors, stale, _ = self.check()
        self.assertTrue(errors)
        self.assertEqual(stale, [("cnot", "reviewed"), ("teleportation", "queued")])

    def test_own_test_change_and_new_test_path(self):
        self.replace("src/lib/sims/cnot.test.ts", "assert(lab)", "assert(true)")
        self.assertEqual(self.check()[1], [("cnot", "reviewed")])
        self.write("src/lib/sims/teleportation.test.ts", "import { lab } from './teleportation.ts';")
        self.assertEqual(self.check()[1], [("cnot", "reviewed"), ("teleportation", "queued")])

    def test_grouped_test_and_reference_changes(self):
        self.replace("src/lib/sims/group.test.ts", "const ids", "let ids")
        self.assertEqual(self.check()[1], [("cnot", "reviewed"), ("teleportation", "queued")])
        self.replace("docs/references.md", "| Bits | Book |", "| Revised Bits | Book |")
        self.assertEqual(self.check()[1], [("binary", "historical"), ("cnot", "reviewed"), ("teleportation", "queued")])

    def test_source_pick_and_scope_change(self):
        self.replace("docs/references.md", "| Ch. 2 |", "| Ch. 8 |")
        self.assertEqual(self.check()[1], [("cnot", "reviewed")])
        self.replace("docs/curriculum.md", "Read bits.", "Compute XOR.")
        self.assertEqual(self.check()[1], [("binary", "historical"), ("cnot", "reviewed")])

    def test_unrelated_edits_do_not_stale_any_record(self):
        self.write("PRODUCT.md", "# Unrelated project news")
        self.write("src/components/home/Unrelated.astro", "<p>new navigation</p>")
        self.replace("docs/curriculum.md", "Not built.", "Still not built.")
        self.replace("docs/references.md", "| planned | bits-book | Ch. 4 |", "| planned | bits-book | Ch. 5 |")
        self.assertEqual(self.check()[:2], ([], []))

    def test_missing_duplicate_unknown_ids(self):
        manifest = copy.deepcopy(self.manifest)
        manifest["records"].pop(0)
        manifest["records"].append(copy.deepcopy(manifest["records"][0]))
        manifest["records"].append({"id": "planned", "kind": "queued"})
        errors, _, _ = self.check(manifest)
        for expected in ("missing coverage ID: binary", "duplicate coverage ID: cnot", "unknown coverage ID: planned"):
            self.assertIn(expected, errors)

    def test_invalid_evidence_links(self):
        manifest = copy.deepcopy(self.manifest)
        manifest["records"][0]["report"] = "docs/audits/does-not-exist.md"
        manifest["records"][1]["report"] = "docs/audits/batch-01.md"
        manifest["records"][2]["issue"] = "https://example.org/issues/75"
        errors, _, _ = self.check(manifest)
        self.assertIn("binary: invalid evidence report link", errors)
        self.assertIn("cnot: invalid evidence report link", errors)
        self.assertIn("teleportation: invalid or duplicate queued issue link", errors)

    def test_wrong_existing_batch_cannot_use_prerequisite_mention(self):
        self.write("docs/audits/batch-02.md", "# Unrelated ledger mentioning binary as prerequisite")
        manifest = copy.deepcopy(self.manifest)
        manifest["records"][0]["report"] = "docs/audits/batch-02.md"
        self.assertIn("binary: historical report does not match original batch assignment", self.check(manifest)[0])

    def test_symlink_outside_repository_is_rejected(self):
        with tempfile.TemporaryDirectory() as outside:
            target = Path(outside) / "kernel.ts"
            target.write_text("export const X = 'external';")
            kernel = self.root / "src/lib/quantum.ts"
            kernel.unlink()
            kernel.symlink_to(target)
            with self.assertRaisesRegex(ValueError, "escapes repository"):
                self.check()

    def test_evidence_report_change_and_invalid_revision(self):
        self.replace("docs/audits/stops/cnot.md", "review", "amended review")
        self.assertEqual(self.check()[1], [("cnot", "reviewed")])
        manifest = copy.deepcopy(self.manifest)
        manifest["records"][1]["revision"] = "2" * 40
        self.assertIn("cnot: reviewed evidence needs its pinned revision in the report", self.check(manifest)[0])

    def test_nonexistent_revision_cannot_be_accepted_even_with_matching_report(self):
        record = self.manifest["records"][1]
        fake = "2" * 40
        record["revision"] = fake
        self.write(record["report"], f"# cnot review\nPinned at {fake}")
        inv = Inventory(self.root)
        snapshot = inv.snapshot("cnot")
        snapshot[record["report"]] = sha(inv.file_bytes(record["report"]))
        record["fingerprint"] = json_digest(snapshot)
        self.assertTrue(any("not a Git commit" in error for error in self.check()[0]))

    def test_explicit_dependency_and_cli_exit(self):
        self.write("proof/extra.txt", "independent calculation")
        record = self.records[1]
        record["extra_files"] = ["proof/extra.txt"]
        inv = Inventory(self.root)
        snap = inv.snapshot("cnot", record["extra_files"])
        snap[record["report"]] = sha(inv.file_bytes(record["report"]))
        record["fingerprint"] = json_digest(snap)
        self.write(MANIFEST, json.dumps(self.manifest))
        script = Path(__file__).with_name("check_audit_evidence.py")
        command = [sys.executable, "-B", str(script), "--root", str(self.root)]
        clean = subprocess.run(command, capture_output=True, text=True, check=False)
        self.assertEqual(clean.returncode, 0, clean.stderr)
        self.assertIn("not scientific correctness", clean.stdout)
        self.replace("proof/extra.txt", "calculation", "assumption")
        stale = subprocess.run(command, capture_output=True, text=True, check=False)
        self.assertEqual(stale.returncode, 1)
        self.assertIn("REVIEW NEEDED (reviewed, 1): cnot", stale.stdout)


if __name__ == "__main__":
    unittest.main()
