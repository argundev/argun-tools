<div align="center">

**English** · [Türkçe](README.tr.md)

</div>

<div align="center">

# Argun Tools

**100 free tools that run in your browser. Nothing to install, no sign-up, and your files never leave your device.**

[tools.argun.dev](https://tools.argun.dev) · [argun.dev](https://argun.dev)

</div>

---

## What's inside

| Category | Count | Examples |
|---|---:|---|
| Image | 22 | Background remover, SVG converter, compress and resize |
| Developer | 22 | JWT decoder, SQL formatter, Base64, chmod |
| Text | 18 | Word counter, Markdown editor, diff |
| Calculators | 12 | Percentage, VAT, loan, compound interest |
| Everyday | 12 | Unit converter, time zones, Pomodoro |
| Design | 8 | Color converter, CSS gradient, favicon |
| PDF | 6 | Merge, split, convert to images, rotate |

## Highlights

- **Privacy first:** Everything runs in your browser. Files are never uploaded to a server.
- **Fast:** No build step. Each tool is a single static page.
- **Two languages:** English and Turkish interface.
- **Keyboard friendly:** Jump to any tool with the `⌘K` command palette.

## Project structure

```
index.html          Home page (drop zone, search, ⌘K)
<tool>/index.html   Each tool has its own folder
assets/             Shared styles, helpers and the tool catalog (catalog.js)
```

## Run it locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deployment

Served as a static site on `nginx`, using the included Dockerfile.

---

<div align="center">

Made by Argun · [argun.dev](https://argun.dev)

© Argun. All rights reserved.

</div>
