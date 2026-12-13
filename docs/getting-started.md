---
sidebar_label: Getting started
description: Learn the Rivermint Release Desk workflow and choose a first task based on your workspace role.
---

# Get started with Rivermint Release Desk

Rivermint Release Desk turns an approved list of product changes into a customer-facing release notes draft. In this capstone, you can follow the documented workflow using the sample CSV as a practice input. The app and workspace are fictional.

## Understand the workspace roles

| Role | What you can do in the sample workflow |
| --- | --- |
| **Editor** | Create releases, import CSV files, edit drafts, and export Markdown. |
| **Viewer** | Read drafts in the workspace. |

## Follow a release from CSV to Markdown

1. **Prepare the release data.** Put one approved customer-facing change on each row. Include the `id`, `type`, `title`, and `customer_summary` columns. See [Prepare a release CSV](user-guide/prepare-release-csv.md) for a complete example.
2. **Create a release and import the CSV.** As an **Editor**, create a release under **Releases**, then choose **Import CSV**. Review the preview and correct any flagged rows before generating a draft.
3. **Generate and review the draft.** Select **Generate draft**. Rivermint groups the changes under **Enhancements**, **Fixes**, and **Known issues**. Compare the draft against the approved change list and check that each entry is clear to customers.
4. **Export the draft.** Save your edits and select **Export Markdown**. Open the downloaded file and verify the version heading and expected entries. Submit it through your documentation repository’s review and publishing workflow.

:::tip[Keep your edits]

Before generating a replacement draft from a corrected CSV, export a copy of the current draft to keep any manual edits.

:::

## Try the sample workflow

Use the [quickstart](quickstart.md) to walk through release `2.4.0`. The sample has three changes, so you can check that one entry appears in each release note group. For a closer look at the editorial checks, see [Review and export a release notes draft](user-guide/review-and-export.md).
