---
sidebar_label: Prepare a release CSV
description: Use the required CSV columns and validate your release data before importing.
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Prepare a release CSV

Create one row per approved customer-facing change. Save the file as a comma-delimited CSV encoded in UTF-8.

## Required columns

Use these exact names in the first row. The importer accepts columns in any order.

| Column | What to enter | Example |
| --- | --- | --- |
| `id` | A unique identifier within this file | `RM-201` |
| `type` | One of `enhancement`, `fix`, or `known_issue` | `enhancement` |
| `title` | A short headline | `Filter archived reports` |
| `customer_summary` | A complete sentence describing the change or limitation | `You can now include archived reports in search results.` |

## Example

```csv
id,type,title,customer_summary
RM-201,enhancement,Filter archived reports,You can now include archived reports in search results.
RM-202,fix,Restore export column order,"When you export a report, columns now match the order shown on screen."
RM-203,known_issue,Preview truncates long names,The export preview can truncate long report names. The exported file contains the full names.
```

<a href={useBaseUrl("/samples/release-2-4-0.csv")} download>Download the sample CSV</a>.

## Check the file before importing

- Fill in all four fields for every row.
- Use each ID once per file.
- Enclose any field that contains a comma in double quotes. If you export from a spreadsheet, the export usually handles this automatically.
- Remove internal comments and add a workaround to the customer summary when one is available for a known issue.

## Import validation

The importer checks the headers first, then validates each row. **Generate draft** becomes available when all rows pass validation. For common import errors, see [Troubleshooting](../troubleshooting/index.md).
