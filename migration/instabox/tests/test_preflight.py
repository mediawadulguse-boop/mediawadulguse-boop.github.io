import copy
import importlib.util
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("mwg_preflight", ROOT / "preflight.py")
preflight = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(preflight)


class PreflightTests(unittest.TestCase):
    def setUp(self):
        self.manifest = {
            "export_format": "mwg-sheets-export-v1",
            "modules": ["BRIEF", "TUGAS"],
            "source_headers": {
                "BRIEF": ["id", "judul"],
                "TUGAS": ["id", "brief_id"],
            },
            "relations": [["TUGAS", "brief_id", "BRIEF"]],
        }
        self.doc = {
            "format": "mwg-sheets-export-v1",
            "sheets": {
                "BRIEF": {"values": [["id", "judul"], ["B-PRIVATE", "Nama rahasia"]]},
                "TUGAS": {"values": [["id", "brief_id"], ["T-PRIVATE", "B-PRIVATE"]]},
            },
        }

    def report(self):
        return preflight.inspect_export(self.doc, self.manifest)

    def codes(self):
        return [issue["code"] for issue in self.report()["issues"]]

    def test_valid_export_is_read_only_and_not_production_ready(self):
        original = copy.deepcopy(self.doc)
        result = self.report()
        self.assertTrue(result["ready_for_staging"])
        self.assertFalse(result["production_ready"])
        self.assertTrue(result["read_only"])
        self.assertEqual(self.doc, original)
        public = json.dumps(result)
        for value in ("B-PRIVATE", "T-PRIVATE", "Nama rahasia"):
            self.assertNotIn(value, public)

    def test_duplicate_ids_keep_physical_rows_and_no_values(self):
        self.doc["sheets"]["TUGAS"]["values"] += [[], ["T-PRIVATE", "B-PRIVATE"]]
        result = self.report()
        issue = next(i for i in result["issues"] if i["code"] == "duplicate_ids_require_review")
        self.assertEqual(issue["source_rows"], [[2, 4]])
        self.assertEqual(result["tables"]["TUGAS"]["populated_rows"], 2)
        self.assertFalse(result["ready_for_staging"])
        self.assertNotIn("T-PRIVATE", json.dumps(result))

    def test_case_variant_headers_are_not_silently_merged(self):
        self.doc["sheets"]["BRIEF"]["values"][0] += ["Petugas", "petugas"]
        issue = next(i for i in self.report()["issues"] if i["code"] == "duplicate_headers")
        self.assertEqual(issue["columns"], [[3, 4]])
        self.assertIn("schema_drift", self.codes())

    def test_orphan_reference_is_reported_without_reference_value(self):
        self.doc["sheets"]["TUGAS"]["values"][1][1] = "MISSING-PRIVATE"
        self.assertIn("unresolved_reference", self.codes())
        self.assertNotIn("MISSING-PRIVATE", json.dumps(self.report()))

    def test_empty_reference_allows_standalone_task(self):
        self.doc["sheets"]["TUGAS"]["values"][1][1] = ""
        self.assertTrue(self.report()["ready_for_staging"])

    def test_missing_id_and_schema_drift_are_review_items(self):
        self.doc["sheets"]["BRIEF"]["values"][1][0] = ""
        self.doc["sheets"]["BRIEF"]["values"][0][1] = "new_column"
        self.assertIn("missing_id", self.codes())
        self.assertIn("schema_drift", self.codes())

    def test_missing_sheet_blocks_staging(self):
        del self.doc["sheets"]["TUGAS"]
        self.assertIn("missing_sheet", self.codes())
        self.assertFalse(self.report()["ready_for_staging"])

    def test_credentials_and_account_exports_are_rejected(self):
        self.doc["sheets"]["AKUN"] = {"values": [["id", "password"], ["A", "PRIVATE"]]}
        with self.assertRaises(preflight.ExportError):
            self.report()
        del self.doc["sheets"]["AKUN"]
        self.doc["sheets"]["BRIEF"]["values"][0].append("api_key")
        with self.assertRaises(preflight.ExportError):
            self.report()

    def test_cells_outside_headers_are_not_discarded(self):
        self.doc["sheets"]["BRIEF"]["values"][1].append("PRIVATE")
        self.assertIn("cells_without_headers", self.codes())

    def test_duplicate_id_headers_do_not_choose_a_winner(self):
        self.doc["sheets"]["TUGAS"]["values"][0].append("ID")
        self.assertIn("ambiguous_or_missing_id_header", self.codes())

    def test_bad_input_fails_without_printing_content(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "export.json"
            path.write_text('{"PRIVATE":NaN}', encoding="utf-8")
            run = subprocess.run([sys.executable, str(ROOT / "preflight.py"), str(path)],
                                 capture_output=True, text=True)
            self.assertEqual(run.returncode, 1)
            self.assertNotIn("PRIVATE", run.stdout + run.stderr)

    def test_legacy_manifest_preserves_repeated_source_headers(self):
        manifest = preflight.load_manifest()
        headers = manifest["source_headers"]["BRIEF"]
        self.assertGreater(headers.count("status_updated_at"), 1)
        self.assertIn("Infografis", manifest["pillar_aliases"])
        self.assertFalse(manifest["policy"]["drop_duplicates"])


if __name__ == "__main__":
    unittest.main()
