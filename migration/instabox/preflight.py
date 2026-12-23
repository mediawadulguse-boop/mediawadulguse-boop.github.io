#!/usr/bin/env python3
"""Read-only structure checks for non-credential CMS spreadsheet exports."""
from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path

MAX_BYTES = 64 * 1024 * 1024
MANIFEST_PATH = Path(__file__).with_name("manifest.json")
CREDENTIAL_HEADERS = {
    "password", "passwordhash", "passphrase", "apikey", "accesstoken",
    "refreshtoken", "secret", "authorization", "clientsecret",
}


class ExportError(ValueError):
    pass


def header_key(value):
    return "".join(c for c in str(value).casefold() if c.isalnum())


def cell_id(value):
    if value is None:
        return ""
    if isinstance(value, bool) or not isinstance(value, (str, int, float)):
        raise ExportError("Tipe ID tidak valid.")
    return str(value).strip()


def load_manifest():
    return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))


def inspect_export(document, manifest=None):
    manifest = load_manifest() if manifest is None else manifest
    if not isinstance(document, dict) or document.get("format") != manifest["export_format"]:
        raise ExportError("Format ekspor tidak dikenali.")
    sheets = document.get("sheets")
    if not isinstance(sheets, dict):
        raise ExportError("sheets harus berupa object.")
    allowed = set(manifest["modules"])
    if any(name not in allowed for name in sheets):
        raise ExportError("Ekspor memuat tab di luar modul non-kredensial yang diizinkan.")

    report = {"format": "mwg-preflight-report-v1", "read_only": True,
              "ready_for_staging": False, "production_ready": False,
              "tables": {}, "issues": []}
    indexed = {}
    issues = report["issues"]
    for name in manifest["modules"]:
        if name not in sheets:
            issues.append({"code": "missing_sheet", "sheet": name})
            continue
        table = sheets[name]
        if not isinstance(table, dict) or not isinstance(table.get("values"), list):
            raise ExportError("Setiap tab harus mempunyai matriks values.")
        values = table["values"]
        if not values or not isinstance(values[0], list) or not values[0]:
            raise ExportError("Header tab tidak tersedia.")
        headers = values[0]
        if any(not isinstance(h, str) for h in headers):
            raise ExportError("Header tab harus berupa teks.")
        keys = [header_key(h) for h in headers]
        if any(k in CREDENTIAL_HEADERS for k in keys):
            raise ExportError("Kolom kredensial harus diekspor lewat alur privat terpisah.")
        if any(not isinstance(row, list) for row in values[1:]):
            raise ExportError("Baris ekspor harus berupa array.")
        expected = manifest.get("source_headers", {}).get(name)
        if expected is not None and headers != expected:
            issues.append({"code": "schema_drift", "sheet": name})

        positions = defaultdict(list)
        for column, key in enumerate(keys, start=1):
            positions[key].append(column)
        duplicate_columns = [p for k, p in positions.items() if k and len(p) > 1]
        if duplicate_columns:
            issues.append({"code": "duplicate_headers", "sheet": name,
                           "columns": duplicate_columns})
        if any(not k for k in keys):
            issues.append({"code": "unnamed_header", "sheet": name})
        id_columns = positions.get("id", [])
        id_column = id_columns[0] - 1 if len(id_columns) == 1 else None
        if id_column is None:
            issues.append({"code": "ambiguous_or_missing_id_header", "sheet": name})

        ids = defaultdict(list)
        populated = []
        for source_row, cells in enumerate(values[1:], start=2):
            if not any(v is not None and v != "" for v in cells):
                continue
            populated.append((source_row, cells))
            if len(cells) > len(headers):
                issues.append({"code": "cells_without_headers", "sheet": name,
                               "source_row": source_row})
            if id_column is None:
                continue
            identifier = cell_id(cells[id_column] if id_column < len(cells) else None)
            if not identifier:
                issues.append({"code": "missing_id", "sheet": name,
                               "source_row": source_row})
            else:
                ids[identifier].append(source_row)
        duplicates = [rows for rows in ids.values() if len(rows) > 1]
        if duplicates:
            issues.append({"code": "duplicate_ids_require_review", "sheet": name,
                           "source_rows": duplicates})
        report["tables"][name] = {
            "populated_rows": len(populated), "unique_ids": len(ids),
            "duplicate_id_groups": len(duplicates),
            "excess_id_rows": sum(len(rows) - 1 for rows in duplicates),
            "duplicate_header_groups": len(duplicate_columns),
        }
        indexed[name] = {"positions": positions, "rows": populated, "ids": ids}

    for child, column, parent in manifest.get("relations", []):
        if child not in indexed or parent not in indexed:
            continue
        indexes = indexed[child]["positions"].get(header_key(column), [])
        if len(indexes) != 1:
            issues.append({"code": "ambiguous_or_missing_relation_header",
                           "sheet": child, "relation": column, "parent": parent})
            continue
        offset = indexes[0] - 1
        for source_row, cells in indexed[child]["rows"]:
            reference = cell_id(cells[offset] if offset < len(cells) else None)
            if reference and reference not in indexed[parent]["ids"]:
                issues.append({"code": "unresolved_reference", "sheet": child,
                               "source_row": source_row, "relation": column,
                               "parent": parent})
    report["ready_for_staging"] = not issues
    return report


def reject_constant(_):
    raise ExportError("Konstanta JSON tidak valid.")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("export", type=Path, help="JSON ekspor lokal; tidak diunggah")
    args = parser.parse_args(argv)
    try:
        if args.export.stat().st_size > MAX_BYTES:
            raise ExportError("Ukuran ekspor melebihi batas 64 MiB.")
        document = json.loads(args.export.read_text(encoding="utf-8"),
                              parse_constant=reject_constant)
        report = inspect_export(document)
    except (OSError, UnicodeError, ValueError, TypeError, RecursionError):
        print(json.dumps({"error": "Ekspor tidak dapat diperiksa. Periksa format, ukuran, dan pemisahan kredensial.",
                          "read_only": True}), file=sys.stderr)
        return 1
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0 if report["ready_for_staging"] else 2


if __name__ == "__main__":
    raise SystemExit(main())
