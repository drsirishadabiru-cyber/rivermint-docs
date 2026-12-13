---
sidebar_label: Review and export a draft
description: Review a release notes draft and export it as Markdown.
---

# Review and export a release notes draft

Review the generated draft in Release Desk before adding it to your documentation site. You need the **Editor** role to make changes or export the draft.

## Review and export

1. On the release page, open **Draft**.
2. Compare the draft with the approved change list. Check that every entry appears once and is under the correct heading.
3. Edit each title and summary for customer impact. For known issues, include the conditions that trigger the issue and a workaround when available.
4. Select **Save draft**.
5. Select **Export Markdown**. For version `2.4.0`, the downloaded file is named `release-notes-2.4.0.md`.
6. Open the Markdown file and verify the version heading and each expected change. Add the file to your documentation repository through its publishing workflow.

:::caution[Replacing a draft]

If the source CSV needs to change, export a copy of the current draft before generating a replacement. **Generate draft** replaces the existing draft for that release after you confirm, including edits made in the draft editor.

:::
