# A Message for 2126 — Temporal Archive

A responsive, single-page UI/UX concept for **COGNEX Club, KVG College of Engineering**.

> **Tagline:** THE FUTURE CALLED. WE ANSWERED.

## Project Structure

- `A_Message_to_feature/` — Main static site (`index.html`, `styles.css`, `script.js`, `favicon.svg`, `images/`, `screenshots/`)
- `A_Message_to_feature/publish-ready-site/` — Clean static deployment bundle

## Run Locally

From `A_Message_to_feature/`:

```bash
python -m http.server 8126
```

Then open `http://localhost:8126` in your browser.

## Deployment

- **GitHub Pages:** Automated via `.github/workflows/pages.yml` on push to `main` (deploys `A_Message_to_feature/publish-ready-site/`).
- **Vercel:** Deployed as a static site from `A_Message_to_feature/publish-ready-site/`.

See [A_Message_to_feature/README.md](A_Message_to_feature/README.md) for full details on interactions and features.
