"""Regression tests for the public claim catalogue (not a science oracle)."""
import copy
import json
from pathlib import Path
import unittest

from check_claim_records import validate

ROOT = Path(__file__).resolve().parents[1]
CATALOGUE = json.loads((ROOT / "docs/audits/claims.json").read_text())


class ClaimRecordsTests(unittest.TestCase):
    def check(self, mutate, expected):
        data = copy.deepcopy(CATALOGUE)
        mutate(data["records"])
        self.assertTrue(any(expected in e for e in validate(data, ROOT)), expected)

    def test_pinned_examples(self):
        self.assertEqual(validate(CATALOGUE, ROOT), [])

    def test_missing_and_duplicate_id(self):
        self.check(lambda r: r[0].pop("id"), "missing id")
        self.check(lambda r: r.append(copy.deepcopy(r[0])), "duplicate id")

    def test_unknown_status_and_type(self):
        self.check(lambda r: r[0].update(status="PASS"), "unsupported status")
        self.check(lambda r: r[0].update(type="experiment"), "unsupported status")

    def test_missing_role(self):
        self.check(lambda r: r[0].update(evidence=[]), "requires proof")
        self.check(lambda r: r[0]["evidence"][0].update(role="counterexample"), "requires proof")

    def test_bad_commit_or_path(self):
        self.check(lambda r: r[0]["claim"].update(revision="main"), "revision")
        self.check(lambda r: r[0]["claim"].update(revision="0"*40), "missing pinned")
        self.check(lambda r: r[0]["claim"].update(path="../AGENTS.md"), "invalid path")
        self.check(lambda r: r[0]["claim"].update(path="docs/not-found.md"), "missing pinned")

    def test_bad_lines_and_fingerprint(self):
        self.check(lambda r: r[0]["claim"].update(start=0), "invalid line range")
        self.check(lambda r: r[0]["claim"].update(end=10000000), "invalid line range")
        self.check(lambda r: r[0]["claim"].update(sha256="0"*64), "fingerprint mismatch")

    def test_dependency_errors(self):
        self.check(lambda r: r[0].update(depends_on=["not-a-record"]), "unknown dependency")
        self.check(lambda r: r[0].update(depends_on=[r[0]["id"]]), "cycle")
        self.check(lambda r: r[0].update(depends_on=[r[1]["id"]]), "cycle")
        self.check(lambda r: r[0].update(depends_on=[r[3]["id"]]), "unestablished dependency")

    def test_source_fields(self):
        self.check(lambda r: r[2].update(sources=[]), "requires source")
        self.check(lambda r: r[2]["sources"][0].pop("license"), "license")
        self.check(lambda r: r[2]["sources"][0].update(url="javascript:alert(1)"), "source URL")
        self.check(lambda r: r[2]["sources"][0].update(key="unregistered"), "source key")
        self.check(lambda r: r[2]["sources"][0].pop("registry"), "missing anchor")

    def test_supersession(self):
        self.check(lambda r: r[4].update(superseded_by="missing"), "unknown successor")
        self.check(lambda r: r[4].update(superseded_by=r[4]["id"]), "cycle")
        self.check(lambda r: r[4].update(superseded_by=r[3]["id"]), "invalid successor")
        self.check(lambda r: (r[0].update(superseded_by=r[1]["id"]), r[1].update(superseded_by=r[0]["id"])), "supersession cycle")

    def test_date_and_version(self):
        self.check(lambda r: r[0].update(version=0), "version")
        self.check(lambda r: r[0].update(date="2026-02-31"), "date")

    def test_schema_and_shape(self):
        self.assertTrue(validate({"schema_version": 99, "records": []}, ROOT))
        self.assertTrue(validate({"schema_version": 1, "records": "bad"}, ROOT))


if __name__ == "__main__":
    unittest.main()
