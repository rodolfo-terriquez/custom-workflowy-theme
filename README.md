# Workflowy Theme Builder

A browser-based visual builder for creating custom Workflowy color themes.
Choose colors from the control panel, preview every change in a miniature
Workflowy outline, and copy the finished theme in Workflowy's outline format.

More from this collection: [Workflowy tools by Rodolfo](https://madebyrodolfo.com/workflowy/).

**[Open the live theme builder](https://custom-workflowy-theme.pages.dev/)**

## Features

- Live preview of every supported theme color
- Editable miniature Workflowy outline with zooming and indentation
- Quick color swatches plus direct hex and native color inputs
- Shareable theme URLs that preserve the theme name and every selected color
- Paste-ready Workflowy theme export
- Built-in installation instructions
- Reset confirmation to protect work in progress
- No account, backend, database, or build step required

## Use the builder

1. Open the [live theme builder](https://custom-workflowy-theme.pages.dev/).
2. Select a theme component from the left sidebar.
3. Choose a color and inspect the live preview.
4. Give the theme a name.
5. Select **Copy Your Theme**.
6. Follow the installation instructions shown in the preview area.

The **Share theme** button creates a versioned `?theme=` URL containing the
theme name and selected colors. Opening that link reconstructs the theme
entirely in the browser.

## Install a copied theme in Workflowy

Custom themes currently use the Command Palette in Workflowy Beta for Pro
users:

1. Open [Workflowy Beta](https://beta.workflowy.com/).
2. Open the Command Palette with `Option` + `W` on macOS or `Alt` + `W` on
   Windows and Linux.
3. Search for `customize_themes` and press `Enter`.
4. Paste the copied outline beneath the **Themes** bullet.
5. Open **Settings** and select the new theme from the Theme dropdown.

See Workflowy's
[Command Palette guide](https://workflowy.com/help/command-palette/) and
[Settings guide](https://workflowy.com/help/settings) for more information.

## Run locally

The project is plain HTML, CSS, and JavaScript. Python 3 is used only to serve
the files locally:

```bash
npm start
```

Then open [http://localhost:8080](http://localhost:8080).

## Run the tests

The tests use Node's built-in test runner and require no installed
dependencies:

```bash
npm test
```

## Deploy to Cloudflare Pages

The production version is hosted at
[custom-workflowy-theme.pages.dev](https://custom-workflowy-theme.pages.dev/).

To deploy the current checkout to the existing Cloudflare Pages project:

```bash
npx wrangler whoami
npx wrangler pages deploy . \
  --project-name=custom-workflowy-theme \
  --branch=main
```

There is no build command. When configuring another static host or a new
Git-connected Pages project, publish the repository root.

## Project structure

```text
index.html                    Page structure and miniature Workflowy markup
styles.css                   Builder, preview, and instruction-view styling
theme-builder.js             UI state, interactions, sharing, and export
theme-model.js               Theme definitions, validation, and serialization
workflowy-demo-base.js       Interactive miniature outliner
tests/theme-model.test.mjs   Theme model and preview-target tests
```
