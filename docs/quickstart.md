---
sidebar_label: Quickstart
description: Create and export your first release notes draft using the sample CSV.
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Create your first release notes draft

Use the sample CSV to create a draft with one enhancement, one fix, and one known issue.

## Before you begin

- You need the **Editor** role in a Release Desk workspace.
- Download the <a href={useBaseUrl("/samples/release-2-4-0.csv")} download>sample release CSV</a>.

## Create and export the draft

1. In your workspace, go to **Releases** and select **New release**.
2. In **Version**, enter `2.4.0` and select **Create release**.

   :::tip[Test version]

   If that version already exists, enter a different test version to create a clean draft.

   :::
3. In the release, select **Import CSV** and choose the sample file.
4. Review the import preview. It should show three accepted rows. Select **Generate draft**.
5. In the draft, check that **Enhancements**, **Fixes**, and **Known issues** each contain one entry.
6. Select **Export Markdown**. Open the downloaded file and confirm that it contains all three entries.

## Next steps

For your own release, [prepare a CSV](user-guide/prepare-release-csv.md) and [review the draft](user-guide/review-and-export.md) before sharing it.
