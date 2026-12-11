# Clean Numbers — Add 4

A lightweight browser-based tool that cleans a pasted list of phone numbers and adds the digit `4` to the beginning of each number.

## Features

- Paste numbers separated by new lines, commas, semicolons, or tabs.
- Removes spaces, plus signs, brackets, and hyphens by keeping digits only.
- Adds `4` to the beginning of each number.
- Recognizes a 13-digit number beginning with `425` as already formatted by this tool, so it is not prefixed twice.
- Shows total processed numbers, invalid/short entries, and duplicate count.
- Keeps duplicates in the output so that no entries are silently removed.
- Copy All copies the complete output as one number per line.
- Clear output removes processed results while keeping the input available.
- Works locally in the browser; no server or database is required.

## Run locally

1. Download and extract the ZIP file.
2. Open the `clean-numbers` folder.
3. Double-click `index.html` to open it in Chrome, Edge, or Firefox.

For clipboard access, use a modern browser. If clipboard permission is unavailable when opening the file directly, select the output and press `Ctrl+C`.

## Run in Codespaces

The app has no npm dependencies. From the repository root, run:

```sh
npm install
npm start
```

Open port `8000` from the Codespaces **Ports** tab to use the app.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `clean-numbers`.
2. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. GitHub Pages will provide a public website URL after deployment.

## Number-formatting note

This tool adds the digit `4` as a prefix. It does not validate whether a number is active or belongs to a particular network. Review the output before using it.
