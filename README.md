# Bhuvan Harshaj Ravikumar — Interactive 3D Portfolio (Interactive Upgrade)

[![Live Demo](https://img.shields.io/badge/Live%20Site-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://bhuvan-3d-portfolio.netlify.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b.svg?style=for-the-badge)](./LICENSE)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-22d3ee?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)

An upgraded interactive **3D WebGL portfolio** showcasing the AI/ML, Three.js digital twin, and full-stack projects of **Bhuvan Harshaj Ravikumar** — B.Eng (Hons) CSE (AI & ML) candidate at **VIT Mauritius** and BS in Management and Data Science candidate at **IIT Madras**, and **Elite World Records** holder.

## Live Website

**[https://bhuvan-3d-portfolio.netlify.app/](https://bhuvan-3d-portfolio.netlify.app/)**

> **GitHub Repository:** [https://github.com/dhodhalabhuvan27-alt/bhuvan-3d-portfolio-interactive-upgrade](https://github.com/dhodhalabhuvan27-alt/bhuvan-3d-portfolio-interactive-upgrade)

---

## Highlights & Core Features

- **Interactive 3D Observatory Scene (Three.js, locally bundled):** Scroll-reactive torus-knot calculus ribbon, golden core icosahedron, orbital meridian rings, neural network constellation, animated mathematical wave plane, and a full **3D Orbit Inspect Mode** (drag to rotate, scroll to zoom, double-click to reset).
- **Cartoon Avatar Showcase:** 3D mouse-tracking portrait card with specular glare, floating parallax badges, and instant switcher between **Cartoon** (cel-shaded illustration), **3D Stylized**, and **Original** portrait modes.
- **Featured Projects Grid:** Category filtering (`All Projects`, `3D / Three.js`, `AI & Vision`, `Safety & Routing`), custom vector HUD previews, KPI chips, technical highlights, and verified Live Demo & GitHub links.
- **Interactive World Record Calculus Lab:** Celebrates the Elite World Records team marathon (`36h 36m 36s`, `36` participants, `430` integration problems) with a live definite integral slider visualizer.
- **Education, Technical Skills, Certifications & Contact:** Concurrent IIT Madras & VIT Mauritius timeline, filterable stack breakdown, completed & in-progress certifications, downloadable resume PDF, and click-to-copy contact tiles.
- **Zero Build Step & Offline-Ready 3D:** Ships with a local copy of `three.min.js` (`assets/three.min.js`) so the WebGL scene runs with no CDN dependency.

---

## Interactive Upgrade Layer

Built on top of the original engine (`app-core.js`) via the lightweight `app.js` loader (`bx.css`, `bx-core.js`, `bx-ui.js`, `bx-widgets.js`):

- **Command Palette (`Ctrl+K` / `Cmd+K` or `/`):** Quick fuzzy search for jumping to sections, toggling 3D orbit mode, switching avatar styles, cycling accent colours, toggling audio, launching confetti/party mode, and copying contact details.
- **Custom Cursor & Particle FX:** Smooth spring-tracked ring cursor (on fine-pointer devices), trailing particles, click bursts, and confetti respecting `prefers-reduced-motion`.
- **Magnetic Buttons & Sound FX:** Subtle magnetic hover motion on interactive pills/buttons/tiles, plus optional synthesized Web Audio hover/click tones (`M` to toggle sound on/off).
- **Interactive Avatar & Integral Lab Widgets:** Click the avatar card for quippy speech bubbles or double-click to cycle styles with confetti; drag directly across the definite integral canvas to scrub limits or double-click to animate a full sweep from 0.
- **Navigation, Theme Cycling & Easter Eggs:** Floating section navigation dots, back-to-top button, scrambling `h2` reveal animation, 4 WebGL canvas accent hues (`Cyan`, `Violet`, `Emerald`, `Sunset`), idle nudge toast, party mode, and the Konami code.

### Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl+K` / `Cmd+K` / `/` | Open command palette |
| `?` | Show keyboard shortcuts overlay |
| `1`–`9` | Jump to section |
| `O` | Toggle 3D orbit mode |
| `A` | Cycle avatar style (`cel` / `cartoon` / `original`) |
| `T` | Cycle 3D accent colour (`Cyan` / `Violet` / `Emerald` / `Sunset`) |
| `M` | Toggle Web Audio sound effects |
| `P` | Trigger party mode |
| `C` | Launch confetti burst |
| `G` | Scroll back to top |
| `Esc` | Close palette / shortcuts modal |

---

## Featured Projects

| Project | Date | Summary | Links |
| :--- | :--- | :--- | :--- |
| **GoldenHour AI** | Dec 2026 | Real-time crash response & ER dispatch platform with 3-view `DeviceMotionEvent` detection, weighted 0–100 triage scorer, OpenStreetMap Overpass/OSRM routing, Three.js 3D City view, Gemini voice-guided first-aid, and FastAPI proxy. | [Live](https://goldenhour-ai.netlify.app/) · [GitHub](https://github.com/dhodhalabhuvan27-alt/goldenhour-ai) |
| **VeloGuard AI** | Dec 2026 | Dynamic safe-speed & braking physics engine (`μ = 0.45–0.75`), 0–100 risk score, Nominatim/OSRM route planner, Recharts blackspot heatmap, HMAC-SHA256 admin portal, Netlify Blobs, and FastAPI SSE telemetry. | [Live](https://veloguard-ai.netlify.app/) · [GitHub](https://github.com/dhodhalabhuvan27-alt/veloguard-ai) |
| **MedPulse 3D** | Dec 2026 | Three.js medicine supply-chain digital twin modeling 3 campuses and 9 translucent silos with stockout alerts, 30-day FEFO simulation engine, dynamic ROP, and state-grounded AI Supply Copilot. | [Live](https://medpulse-3d.netlify.app/) · [GitHub](https://github.com/dhodhalabhuvan27-alt/medpulse-3d) |
| **PaySplit AI** | Nov 2026 | Conversational bill-splitting web app built in Python & Streamlit using Google Gemini 3.8 Flash Vision AI, PayPal Orders v2 API (OAuth 2.0), and editable AG Grid ledger for the PayPal AI Hackathon. | [GitHub](https://github.com/dhodhalabhuvan27-alt/paysplit-ai) |

---

## Tech Stack

- **Frontend:** HTML5, CSS3 (glassmorphism, responsive grid, CSS custom properties), Vanilla JavaScript
- **3D Graphics:** Three.js (locally bundled `assets/three.min.js`)
- **Typography:** Space Grotesk, Plus Jakarta Sans, JetBrains Mono (with system fallbacks)
- **Interactive Layer:** Custom particle canvas, Web Audio synthesizer, command palette, IntersectionObserver scramble animations (`bx-*`)
- **Hosting:** Netlify (public static deployment via `netlify.toml`)

---

## Project Structure

```text
bhuvan-3d-portfolio-interactive-upgrade/
├── index.html                                 # Main semantic HTML layout
├── styles.css                                 # Theme, responsive layout, 3D card & glass styles
├── bx.css                                     # Interactive upgrade styles (cursor, palette, nav dots, bubbles)
├── app.js                                     # Loader that boots app-core.js followed by bx-*.js
├── app-core.js                                # Core Three.js scene, orbit controls, filters, calculus lab
├── bx-core.js                                 # Particle canvas, custom cursor, magnetic hover, Web Audio FX
├── bx-ui.js                                   # Command palette, keyboard shortcuts, themes, nav dots, Konami
├── bx-widgets.js                              # Draggable integral graph, avatar speech bubbles, h2 scramble
├── netlify.toml                               # Netlify publish dir & security/cache headers
├── .gitignore                                 # Ignores .netlify state, OS metadata, logs, and .env files
├── LICENSE                                    # MIT License
├── README.md                                  # Project documentation & live link
└── assets/
    ├── three.min.js                           # Locally bundled Three.js
    ├── avatar-cel.jpg                         # Cel-shaded cartoon portrait (default)
    ├── avatar-cartoon.jpg                     # 3D stylized portrait
    ├── avatar-original.png                    # Original portrait photo
    └── Bhuvan_Harshaj_Ravikumar_Resume.pdf    # Downloadable resume
```

---

## Run Locally

No build step is required. Serve the folder with any static HTTP server:

```bash
git clone https://github.com/dhodhalabhuvan27-alt/bhuvan-3d-portfolio-interactive-upgrade.git
cd bhuvan-3d-portfolio-interactive-upgrade
python3 -m http.server 4173
```

Then open [http://127.0.0.1:4173/](http://127.0.0.1:4173/) in your browser.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

## Contact

- **Email:** dhodhala.bhuvan27@gmail.com
- **LinkedIn:** [linkedin.com/in/bhuvan-harshaj-0161b82aa](https://www.linkedin.com/in/bhuvan-harshaj-0161b82aa/)
- **GitHub:** [github.com/dhodhalabhuvan27-alt](https://github.com/dhodhalabhuvan27-alt)
