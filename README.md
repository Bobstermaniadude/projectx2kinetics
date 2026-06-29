# Project X: Kinetics Lab

A browser-based chemical kinetics simulator built for students learning reaction chemistry. No installs, no sign-ups — just open and experiment.

## What You Can Do

### Reaction Families
Choose the type of reaction you want to model:

| Family | Description |
|---|---|
| **Single Reactant** | One reactant breaks down into a product |
| **Parallel Products** | One reactant branches into two competing products |
| **Two Reactants / Two Products** | Bimolecular reaction between two species |
| **Reversible** | Reaction that can proceed in both directions toward equilibrium |

### Reaction Orders
Set the kinetic order for each reactant independently:

- **Zero-Order** — rate is constant regardless of concentration
- **First-Order** — rate is proportional to concentration
- **Second-Order** — rate is proportional to concentration squared

### Controls
Adjust every parameter in real-time without restarting:

| Control | What It Does |
|---|---|
| Rate constant `k` | How fast the reaction proceeds |
| Reverse rate constant `k'` | Speed of the backward reaction (reversible only) |
| Branch ratio | Split between parallel products |
| Temperature | Scales the rate via the Arrhenius equation |
| Activation energy `Ea` | Energy barrier that must be overcome |
| Catalyst | Reduces the activation energy by a set factor |
| Initial concentrations | Starting amount of each species |
| Stoichiometric coefficients | Molar ratios for each species |
| Auto-stop delay | How long after equilibrium the simulation halts |

### Views

| Panel | What It Shows |
|---|---|
| **Setup** | All reaction parameters and controls |
| **Simulation** | Live particle animation inside the reaction vessel |
| **Graphs** | Concentration vs. time curves for all species |
| **Energy Profile** | Potential energy diagram showing Ea and ΔH |
| **Chamber** | Particle-level view of the reaction chamber |
| **Details** | Numerical readout of current state values |
| **Comparison** | Overlay of zero-, first-, and second-order curves side by side |

### Graph Modes
Switch between graph displays on the fly:

- **Primary** — concentration of the main reactant over time
- **Reactants** — all reactant species together
- **Products** — all product species together
- **ln[A]** — linearised first-order plot
- **1/[A]** — linearised second-order plot

---

## Running Locally

```bash
npm install
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:3000`).

---

## Deploying to Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Leave the framework preset as **Other**.
4. Add these environment variables in the Vercel project settings:

```env
RESEND_API_KEY=your_resend_api_key
REPORT_TO_EMAIL=you@example.com
```

No `vercel.json` is required. Vercel automatically serves the static frontend and exposes `api/report-bug.js` as a serverless function.

---

## For Contributors

### Project Structure

```
index.html          App shell, all panels, and bug report modal
styles.css          Full design system and component styles
script.js           Simulator logic and bug report frontend flow
api/
  report-bug.js     Vercel serverless function — delivers bug reports via Resend
  report-bug.test.js  Automated tests for the API handler
```

### Bug Reporter Setup

The bug report modal sends emails through [Resend](https://resend.com). To enable it locally:

1. Copy the example env file:
   ```bash
   cp .env.example .env
   ```
2. Add your keys:
   ```env
   RESEND_API_KEY=your_resend_api_key
   REPORT_TO_EMAIL=you@example.com
   ```

> **Note:** The serverless function uses `onboarding@resend.dev` as the sender. This only delivers to the email address registered on your Resend account. To send to others, verify a sending domain in Resend and update the `from` address in `api/report-bug.js`.

### Running Tests

```bash
npm test
```

Covers: successful POST · missing message · invalid HTTP method · malformed JSON · Resend API failure.
