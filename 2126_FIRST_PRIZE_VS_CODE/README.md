# 2126 — The Future Called | Temporal Archive

A responsive, single-page UI/UX concept for **COGNEX Club, KVG College of Engineering** — **A Message from 2126**.

> **Tagline:** THE FUTURE CALLED. WE ANSWERED.

## Run Locally

### Option 1: VS Code Live Server
1. Open the `2126_FIRST_PRIZE_VS_CODE` folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

### Option 2: Python Local Server
```bash
python -m http.server 8126
```
Then open `http://localhost:8126` in your browser.

## Project Files

- `index.html` — semantic page structure and content
- `styles.css` — responsive visual design, layout, focus states, and animation
- `script.js` — archive modals, timeline navigator, reply simulation, and navigation
- `favicon.svg` — custom vector icon matching the Temporal Archive emblem
- `publish-ready-site/` — clean static deployment bundle (`index.html`, `styles.css`, `script.js`, `favicon.svg`)
- `screenshots/` — updated desktop, mobile, timeline, and modal captures
- `PRESENTATION_2126_UIUX_CONCEPT.pptx` — 8-slide presentation mapped to the judging rubric

## Included Interactions

- Decode the first-contact message (`#decodeHero` modal).
- Open all three recovered archive files (*The Last Blue Ocean*, *The Memory Engine*, *The Last Question*).
- Explore the `2026–2126` timeline via the interactive range slider or quick-jump milestone buttons.
- Send a simulated reply to 2126 with live character counter (`0 / 240`) and validation.
- Responsive mobile navigation drawer, active section indicators, scroll progress bar, reduced-motion support, and keyboard-operable dialogs.

## Publish & Get a Public URL

Use the `publish-ready-site/` folder for static hosting (no build step required):

1. **Netlify Drop (Fastest, no CLI):**
   - Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop the `publish-ready-site/` folder onto the page to get an instant `https://...netlify.app` URL.
2. **Vercel CLI:**
   - Run `npx vercel publish-ready-site --prod` and follow the prompts to get a `https://...vercel.app` URL.
3. **GitHub Pages:**
   - Push the contents of `publish-ready-site/` to a GitHub repository and enable **Settings → Pages → Deploy from branch (`main` / root)**.

## Important Note

All future transmissions and historical milestones are fictional UI/UX content. The reply feature is a **local front-end simulation only**; it does not send or store data online.
