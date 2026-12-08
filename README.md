# CatchUp — Campus Transit Recovery Copilot (SRM University AP)

> **Problem Statement PS03 — "The Next Decision"**  
> *Transforming static university bus timetables into instant, high-confidence walking intercepts and recovery plans so day scholars never miss morning labs.*

- **GitHub Repository:** [https://github.com/ShaikHasnain-2007/CatchUp](https://github.com/ShaikHasnain-2007/CatchUp)
- **Clone URL:** `https://github.com/ShaikHasnain-2007/CatchUp.git`
- **Live Site (GitHub Pages):** [https://shaikhasnain-2007.github.io/CatchUp/](https://shaikhasnain-2007.github.io/CatchUp/) *(enable Pages on `main` branch in repository Settings → Pages)*

---

## 1. The Problem

Day scholars commuting to **SRM University AP (Neerukonda, Amaravati)** rely on a fleet of **53 university buses** spanning three urban corridors:

| Corridor | Active Routes | Key Coverage |
| :--- | :--- | :--- |
| **Guntur** | 24 routes (`G-1` – `G-24`) | Syamala Nagar, Ring Road, Brodipet, Lakshmipuram, Vidyanagar, Pattabhipuram, Housing Board |
| **Vijayawada** | 25 routes (`V-1` – `V-34` series) | Bandar Road, MG Road, Benz Circle, Time Hospital, Patamata, Autonagar |
| **Tenali** | 4 routes (`TN-1` – `TN-4`) | Vadlamudi X Road, Jagarlamudi, Angalakuduru, Chenchupeta, Tenali Bus Stand |

Missing a morning pickup creates three immediate problems:
1. **75% Attendance Debarment Risk:** Missing morning practical laboratories (typically **08:30 AM** gate cutoff) puts students at risk of exam debarment.
2. **Static PDF Overload:** University bus schedules are spread across dozens of routes and hundreds of stop timings—impossible to cross-reference manually while standing on a busy road.
3. **Expensive Ad-Hoc Travel:** Without knowing which nearby bus passes minutes later on an adjacent street, students often resort to expensive emergency cabs or autos.

---

## 2. How CatchUp Solves It

**CatchUp** turns static schedules into an actionable, step-by-step recovery plan in ~1 second:

1. **Private Student Sign-In:** A student enters their exact University Registration Number (e.g., `AP25110070228`). Only that student's assigned route, stop, pickup time, and lab session are unlocked.
2. **Live Departure Board:** Compares the scheduled pickup against the current (or simulated) clock and displays a clear **"I missed my bus"** action button inside a high-contrast transit board.
3. **Proximity & Intersection Recovery Scan:** Evaluates all **53 routes** and **41 mapped stops** within a **1,100 m** pedestrian radius at **80 m/min** walking speed.
4. **Recovery Boarding Pass & Turn-by-Turn Plan:** Outputs the highest-feasibility intercept bus, walk distance, walk duration, pickup ETA, catch safety buffer, and verified campus gate arrival time.
5. **Action Tools:**
   - **Walking Navigation & Google Maps Pin:** Launches Google Maps walking directions directly to the intercept stop's verified landmark/coordinates.
   - **Class Advisor Delay Notice:** Generates an official attendance buffer memo with one-click copy and WhatsApp dispatch.
   - **Parent Safeguard & Live Fleet Radar:** Prepares a guardian incident alert (WhatsApp/SMS) and provides a live 53-bus corridor convergence radar.

---

## 3. Recovery Algorithm (`js/engine.js`)

`TransitRecoveryEngine` computes and ranks candidate recovery options using:

- **Reachable Stop Discovery (`getReachableStops`):**
  - Checks same-stop wait (`0 m`).
  - Scans curated pedestrian `walkingConnections` with turn-by-turn street instructions.
  - Falls back to Haversine geodesic distance across all stops within `1,100 m`.
- **Pedestrian & Catch Margin Math:**
  $$\text{Walking Time (min)} = \left\lceil \frac{\text{Distance (m)}}{80\text{ m/min}} \right\rceil$$
  $$\text{Catch Buffer (min)} = \text{Bus Arrival Time} - (\text{Current Time} + \text{Walking Time})$$
- **Multi-Factor Ranking:**
  1. Feasibility ($\text{Buffer} \ge 0$)
  2. Campus arrival before the **08:30 AM** lab cutoff
  3. Corridor companion ("sister route") priority (e.g., `G-17` ↔ `G-4`)
  4. Shorter walking distance and healthier safety margins
- **Emergency Fallback Pools (`sharedTransitPools`):** When no scheduled university bus is reachable within the walking window, CatchUp recommends the nearest zone-matched shared transit pool (Guntur, Vijayawada, or Tenali).

---

## 4. Privacy & Admin Access Model

CatchUp is designed so student information is **never publicly listed**:
- **Public View:** Visitors see only corridor coverage statistics and the **Live Fleet Radar (53 Buses)**. No student names, registration numbers, or guardian phone numbers are rendered on load.
- **Student Self-Access:** Requires an **exact** case-insensitive match on the student's University Registration Number across featured profiles and the **2,608-entry** transit directory. Partial lookups (e.g., typing `AP25`) do not reveal records.
- **Admin Console:** Protected by a passcode-verified Admin unlock (`#adminModal`). Once unlocked, the transport administrator can switch quick personas or search all 2,608 directory records by registration number, name, route, or stop, and lock the session at any time.

---

## 5. Key UI & Engineering Features

- **Mixed Maximalist-Minimalist Daylight UI:** Warm stone dotted canvas (`#f4f3ef`), crisp `#ffffff` surfaces, 3-corridor accent ribbon, perforated boarding pass dividers, and high-contrast slate-indigo departure boards (`#0f172a` → `#172554` → `#134e4a`).
- **Cartographic GIS Canvas Maps:** Custom HTML5 Canvas visualizations for the active corridor overview, recovery walking intercept path, and 53-bus convergence radar.
- **Responsive Laptop & Phone Modes:** Toggle between full desktop workspace and mobile preview frame with a sticky bottom navigation bar.
- **Zero-Dependency Runtime:** Pure HTML, Tailwind CSS (CDN), vanilla JavaScript, offline SVG fallback icons (`js/icons.js`), and Web Audio API sound cues—no build pipeline or backend required.

---

## 6. Project Structure

```text
CatchUp/
├── index.html          # Application shell, private sign-in, departure board, recovery pass, modals
├── css/
│   └── styles.css      # Design tokens, transit boards, ticket dividers, timeline, responsive modes
├── js/
│   ├── data.js         # 53 routes, 41 stops with GPS/mapsQuery, walking graph, 2,608-entry directory
│   ├── engine.js       # TransitRecoveryEngine (intercept scoring, Haversine, fleet telemetry)
│   ├── app.js          # UI controller, privacy/admin gating, Canvas GIS maps, Web Audio cues
│   └── icons.js        # Built-in SVG icon fallback renderer
├── test_runner.js      # Node DOM boot & element check
└── README.md           # Project documentation
```

---

## 7. Running Locally

Because CatchUp is a zero-build static web app, serve it from any local HTTP server:

```bash
# Clone the repository
git clone https://github.com/ShaikHasnain-2007/CatchUp.git
cd CatchUp

# Option 1: Python
python -m http.server 8080

# Option 2: Node.js
npx serve .
```

Open [http://localhost:8080/index.html](http://localhost:8080/index.html) in your browser.

### Quick Sanity Check

```bash
node test_runner.js
```
