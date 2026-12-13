# Fix a missing required columns error during CSV import

When Release Desk displays **Missing required columns** after you upload a CSV, it can't match one or more fields in the header row. The import stops before row validation, so the preview may show no data rows.

## Check the CSV header

Open the CSV in a text editor such as VS Code. Check that the first line contains these four column names. The example shows them in the same order as the sample file.

```csv
id,type,title,customer_summary
```

Fix the header based on what you see.

| What you see | How to fix it |
| --- | --- |
| The header uses a label such as `Customer Summary`. | Change the label to `customer_summary`. Match the lowercase spelling and underscore. |
| The first line is a report title or blank row. | Remove that line so the column names appear on the first line. |
| The header and data rows use semicolons between fields. | Re-export the spreadsheet as a comma-delimited UTF-8 CSV. Reopen it in the text editor to confirm the separators. |
| A required column is missing from the source spreadsheet. | Add the column and fill it in for each change before exporting the CSV again. |

Save the corrected file as UTF-8 CSV.

## Reimport and verify

1. Open your release, select **Import CSV**, and choose the corrected file.
2. Check that the preview displays the expected number of records. If it reports errors for individual rows, correct those errors in the CSV and reimport.
3. When all rows pass validation, select **Generate draft** and confirm that the entries appear under the expected headings. If the release already has a draft, export a copy before confirming the replacement.

For a working example, see [Prepare a release CSV](../user-guide/prepare-release-csv.md).
