---
sidebar_label: FAQ
description: Find answers about workspace roles, CSV imports, and exporting drafts.
---

# Frequently asked questions

## Who can import a CSV or export a draft?

**Editors** can create releases, import CSV files, edit drafts, and export Markdown. **Viewers** can read drafts in the workspace.

## Can I upload an Excel workbook?

Save the relevant worksheet as a comma-delimited UTF-8 CSV before importing it. See [Prepare a release CSV](user-guide/prepare-release-csv.md) for the required columns.

## Can my release contain only fixes?

Yes. Include just the rows for your release. Release Desk omits any group that has no entries.

## Can I use the same change ID in two releases?

Yes. A change ID must be unique within a single import file. You can use the same ID in another release's file if the change applies to both releases.

## What happens if I import a corrected file?

Importing opens a preview. Your saved draft is replaced only after you select **Generate draft** and confirm the replacement.

:::tip[Keep manual edits]

Export a copy first if you need to keep manual edits.

:::

## Does exporting publish the draft?

**Export Markdown** downloads a file. Publish it through your documentation repository's review and deployment workflow.
