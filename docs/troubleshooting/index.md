---
sidebar_label: Overview
description: Diagnose import, draft generation, and export problems.
---

# Troubleshooting Release Desk

Use the import preview and the release page to identify where the task stopped.

## Common problems

| Symptom | What to check | How to verify the fix |
| --- | --- | --- |
| The preview reports missing required columns. | Compare the header row with the [required columns](../user-guide/prepare-release-csv.md#required-columns). If the header looks correct in a spreadsheet, open the CSV in a text editor and check the separators. | Upload the corrected file and confirm that the preview lists the data rows. |
| The preview flags a duplicate ID. | Search the CSV for the ID shown in the error. Remove an accidental duplicate or correct the ID if the rows represent different changes. | Reimport the file and confirm that each intended change appears once. |
| A row displays an unsupported type. | Replace the value with `enhancement`, `fix`, or `known_issue`. | Reimport and confirm that the row is accepted and appears under the expected heading after generation. |
| **Generate draft** is unavailable. | In the preview, resolve all reported validation errors. If the preview has zero rows, add at least one approved change. | Confirm that the preview shows at least one accepted row and enables **Generate draft**. |
| **Export Markdown** is unavailable. | Confirm that you have the **Editor** role and that the release has a generated draft. | Open the draft, save any edits, and confirm that **Export Markdown** downloads the file. |

## Get help

If an issue persists, capture the release version, the exact error, and the affected row number if one appears.

:::note[Sharing a sample row]

Use a sample row without customer or internal information when sharing the problem with a workspace administrator.

:::
