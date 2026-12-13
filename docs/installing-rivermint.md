---
sidebar_label: Installation
description: Install dependencies and run the Rivermint Release Desk documentation site locally.
---

# Install and run the Rivermint documentation site

Set up the Rivermint Release Desk capstone on your computer so you can preview and edit its documentation. Rivermint Release Desk is a fictional web app. The capstone ZIP contains its Docusaurus documentation site.

## Before you begin

- Download and extract the formatted Rivermint capstone ZIP.
- Install Node.js 22 or later. Use Node.js 24 to match the capstone’s GitHub Actions workflow.
- Make sure you have internet access so npm can download the project dependencies.

## Install the project dependencies

1. In VS Code, select **File > Open Folder** and open the extracted `rivermint-docusaurus/site` folder. This is the folder that contains `package.json` and `package-lock.json`.
2. Select **Terminal > New Terminal** and verify that Node.js and npm are available.

   ```powershell
   node --version
   npm --version
   ```

3. Install the dependency versions recorded in `package-lock.json`.

   ```powershell
   npm ci
   ```

## Preview the site

1. In the same terminal, start the development server.

   ```powershell
   npm start
   ```

2. Open the URL shown in the terminal. The default is `http://localhost:3000/`.
3. Confirm that the Rivermint overview loads and you can open **Quickstart** from the sidebar. In the quickstart, select **sample release CSV** to check the download.
4. Press **Ctrl+C** in the terminal when you finish previewing.

## Verify the production build

From the `site` folder, run:

```powershell
npm run build
```

A successful build creates the static site in `site/build/`.

## Troubleshoot local setup

| Symptom | What to do |
| --- | --- |
| Windows reports that `node` or `npm` is unrecognized. | Install Node.js if needed, then restart VS Code and open a new terminal. |
| npm cannot find `package.json` or `package-lock.json`. | Open the extracted `site` folder and rerun the command there. |
| The default port is busy. | Run `npm start -- --port 3001` and open the URL shown in the terminal. |

## Next step

Open [Get started with Rivermint Release Desk](getting-started.md) to learn how the sample release workflow fits together.
