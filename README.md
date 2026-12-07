# CatchUp: Campus Transit Recovery Copilot

**Problem Statement PS03 — "The Next Decision"**  
*Transforming static university transit timetables into instant, high-confidence walking intercept and recovery plans for SRM University AP day scholars.*

---

## Overview

Day scholars commuting to **SRM University AP (Neerukonda)** travel across three main corridors:
- **Guntur Corridor** (`G-1` to `G-24`)
- **Vijayawada Corridor** (`V-1` to `V-34`)
- **Tenali Corridor** (`TN-1` to `TN-4`)

When a student misses their scheduled morning bus, **CatchUp** computes the nearest reachable transit intercept within walking distance (`80 m/min`), verifies arrival margins before the **08:30 AM** laboratory attendance cutoff, and provides:
1. **Private Student Lookup**: Students unlock only their personal route and recovery plan by entering their exact University Registration Number (e.g., `AP25110070228`).
2. **Admin Directory Console**: Passcode-protected administrator access for searching across all university transit records and switching student views.
3. **Proximity & Intersection Recovery Engine**: Multi-factor scoring across 53 routes, corridor sister companions, pedestrian distances, and emergency shared transit pools.
4. **Live Walking Navigation & Google Maps Integration**: Turn-by-turn directions, destination landmark details, and direct Google Maps walking pins.
5. **Parent Safeguard & Live Fleet Radar**: Automated guardian incident alert preview (WhatsApp / SMS) and a live 53-bus corridor convergence radar.
6. **Class Advisor Attendance Memo**: Pre-formatted university delay notice with one-click copy and WhatsApp dispatch.

---

## Project Structure

- `index.html` — Single-page application shell, private sign-in, departure board, recovery pass, and modals
- `css/styles.css` — Mixed maximalist-minimalist daylight design system with high-contrast transit boards
- `js/data.js` — SRM AP routes, stops, coordinates, walking connections, and student directory
- `js/engine.js` — `TransitRecoveryEngine` for walking intercept calculation and live fleet telemetry
- `js/app.js` — Application controller, privacy/admin gating, cartographic canvas maps, and Web Audio cues
- `js/icons.js` — Resilient inline SVG icon fallback renderer
- `test_runner.js` — Node DOM smoke test

---

## Running Locally

No build step is required. Serve the static files from the project root:

```bash
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open [http://localhost:8080/index.html](http://localhost:8080/index.html).
