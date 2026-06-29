const GAS_CONSTANT = 8.314;
const REFERENCE_TEMPERATURE = 298;
const PARTICLE_COUNT = 48;
const EQUILIBRIUM_EPSILON = 0.0005;

const appShell = document.querySelector(".app-shell");
const primaryNavButtons = Array.from(document.querySelectorAll(".primary-nav-button"));
const viewPanels = Array.from(document.querySelectorAll("[data-view-panel]"));
const homeLaunchButtons = Array.from(document.querySelectorAll("[data-go-view]"));

const reactionFamilySelect = document.getElementById("reactionFamily");
const reactionTypeSelect = document.getElementById("reactionType");
const reactionOrderBSelect = document.getElementById("reactionOrderB");
const stoichAInput = document.getElementById("stoichA");
const stoichBInput = document.getElementById("stoichB");
const stoichPInput = document.getElementById("stoichP");
const stoichCInput = document.getElementById("stoichC");
const speciesANameInput = document.getElementById("speciesAName");
const speciesBNameInput = document.getElementById("speciesBName");
const productPrimaryNameInput = document.getElementById("productPrimaryName");
const productSecondaryNameInput = document.getElementById("productSecondaryName");
const initialConcentrationInput = document.getElementById("initialConcentration");
const initialConcentrationBInput = document.getElementById("initialConcentrationB");
const rateConstantRange = document.getElementById("rateConstant");
const rateConstantNumber = document.getElementById("rateConstantNumber");
const reverseRateConstantRange = document.getElementById("reverseRateConstant");
const reverseRateConstantNumber = document.getElementById("reverseRateConstantNumber");
const branchRatioRange = document.getElementById("branchRatio");
const branchRatioNumber = document.getElementById("branchRatioNumber");
const temperatureRange = document.getElementById("temperature");
const temperatureNumber = document.getElementById("temperatureNumber");
const activationEnergyRange = document.getElementById("activationEnergy");
const activationEnergyNumber = document.getElementById("activationEnergyNumber");
const catalystStrengthRange = document.getElementById("catalystStrength");
const catalystStrengthNumber = document.getElementById("catalystStrengthNumber");
const autoStopDelayRange = document.getElementById("autoStopDelay");
const autoStopDelayNumber = document.getElementById("autoStopDelayNumber");
const catalystToggle = document.getElementById("catalystToggle");
const catalystLabel = document.getElementById("catalystLabel");
const graphModeGroup = document.getElementById("graphModeGroup");
const startButton = document.getElementById("startButton");
const pauseButton = document.getElementById("pauseButton");
const resetButton = document.getElementById("resetButton");
const reportBugButton = document.getElementById("reportBugButton");
const viewReportsButton = document.getElementById("viewReportsButton");
const closeReportsButton = document.getElementById("closeReportsButton");
const reportsDrawer = document.getElementById("reportsDrawer");
const reportsList = document.getElementById("reportsList");
const reportsEmptyState = document.getElementById("reportsEmptyState");
const bugModal = document.getElementById("bugModal");
const closeBugModalButton = document.getElementById("closeBugModalButton");
const cancelBugModalButton = document.getElementById("cancelBugModalButton");
const bugReportForm = document.getElementById("bugReportForm");
const bugTitleInput = document.getElementById("bugTitle");
const bugDescriptionInput = document.getElementById("bugDescription");
const bugSeveritySelect = document.getElementById("bugSeverity");
const bugContactInput = document.getElementById("bugContact");
const bugFormFeedback = document.getElementById("bugFormFeedback");

const reactantBControl = document.getElementById("reactantBControl");
const speciesBControl = document.getElementById("speciesBControl");
const reverseRateControl = document.getElementById("reverseRateControl");
const branchControl = document.getElementById("branchControl");
const productPrimaryControl = document.getElementById("productPrimaryControl");
const productSecondaryControl = document.getElementById("productSecondaryControl");
const scenarioSummary = document.getElementById("scenarioSummary");
const simulationState = document.getElementById("simulationState");
const autoStopState = document.getElementById("autoStopState");
const adjustedRateConstantDisplay = document.getElementById("adjustedRateConstant");
const productConcentrationDisplay = document.getElementById("productConcentration");
const conversionValue = document.getElementById("conversionValue");
const arrheniusFactorDisplay = document.getElementById("arrheniusFactor");
const modelEquation = document.getElementById("modelEquation");
const chamberStatus = document.getElementById("chamberStatus");
const chamberCaption = document.getElementById("chamberCaption");
const energyStatus = document.getElementById("energyStatus");
const detailsMode = document.getElementById("detailsMode");
const comparisonMode = document.getElementById("comparisonMode");
const primaryReactantLabel = document.getElementById("primaryReactantLabel");
const secondaryReactantLabel = document.getElementById("secondaryReactantLabel");
const currentConcentrationDisplay = document.getElementById("currentConcentration");
const secondaryReactantValue = document.getElementById("secondaryReactantValue");
const reactionRateDisplay = document.getElementById("reactionRate");
const elapsedTimeValue = document.getElementById("elapsedTimeValue");
const endpointStatus = document.getElementById("endpointStatus");
const productAValue = document.getElementById("productAValue");
const productBValue = document.getElementById("productBValue");
const productALabel = document.getElementById("productALabel");
const productBLabel = document.getElementById("productBLabel");
const productBCard = document.getElementById("productBCard");
const secondaryReactantCard = document.getElementById("secondaryReactantCard");
const halfLifeDisplay = document.getElementById("halfLife");
const halfLifeNote = document.getElementById("halfLifeNote");
const reactantPool = document.getElementById("reactantPool");
const productPool = document.getElementById("productPool");
const effectiveActivationEnergy = document.getElementById("effectiveActivationEnergy");
const formulaDisplay = document.getElementById("formulaDisplay");
const rateLawDisplay = document.getElementById("rateLawDisplay");
const lawDescription = document.getElementById("lawDescription");
const arrheniusEquation = document.getElementById("arrheniusEquation");
const linearSignal = document.getElementById("linearSignal");
const detailsTable = document.getElementById("detailsTable");
const comparisonLegend = document.getElementById("comparisonLegend");
const graphLegend = document.getElementById("graphLegend");

const particleLayer = document.getElementById("particleLayer");

const kineticsCanvas = document.getElementById("kineticsCanvas");
const kineticsCtx = kineticsCanvas.getContext("2d");
const energyCanvas = document.getElementById("energyCanvas");
const energyCtx = energyCanvas.getContext("2d");
const comparisonCanvas = document.getElementById("comparisonCanvas");
const comparisonCtx = comparisonCanvas.getContext("2d");

const state = {
  running: false,
  catalystEnabled: false,
  elapsedTime: 0,
  lastTimestamp: null,
  history: [],
  maxGraphTime: 20,
  graphMode: "primary",
  activeView: "home",
  particleSeed: [],
  autoStopTriggered: false,
  endpointReachedAt: null,
  reportsDrawerOpen: false,
  bugReports: []
};

const BUG_REPORTS_KEY = "projectXChemicalKineticsBugReports";

const familyDefinitions = {
  single: {
    label: "A -> P",
    products: ["P"],
    requiresB: false,
    reversible: false,
    branching: false
  },
  parallel: {
    label: "A -> B + C",
    products: ["B", "C"],
    requiresB: false,
    reversible: false,
    branching: true,
    secondaryProduct: true
  },
  bimolecular: {
    label: "A + B -> P + Q",
    products: ["P", "Q"],
    requiresB: true,
    reversible: false,
    branching: false,
    secondaryProduct: true
  },
  reversible: {
    label: "A <-> P",
    products: ["P"],
    requiresB: false,
    reversible: true,
    branching: false,
    secondaryProduct: false
  }
};

const orderDefinitions = {
  zero: {
    label: "Zero-Order",
    integratedHtml: `
      <span class="equation-block">
        <span>[A]</span>
        <span>=</span>
        <span>[A<sub>0</sub>]</span>
        <span>-</span>
        <span>k t</span>
      </span>
    `,
    halfLifeHtml: `
      <span class="equation-inline">
        <span>t<sub>1/2</sub></span>
        <span>=</span>
        <span class="frac"><span class="top">[A<sub>0</sub>]</span><span class="bottom">2k</span></span>
      </span>
      <span class="eq-note">For zero-order kinetics, the half-life depends directly on the starting concentration.</span>
    `,
    linearSignalPrimary: `
      <span class="equation-block">
        <span>[A]</span>
        <span>vs</span>
        <span>t</span>
        <span>is linear</span>
      </span>
    `
  },
  first: {
    label: "First-Order",
    integratedHtml: `
      <span class="equation-block">
        <span>[A]</span>
        <span>=</span>
        <span>[A<sub>0</sub>]</span>
        <span>e<sup>-k t</sup></span>
      </span>
    `,
    halfLifeHtml: `
      <span class="equation-inline">
        <span>t<sub>1/2</sub></span>
        <span>=</span>
        <span class="frac"><span class="top">ln 2</span><span class="bottom">k</span></span>
      </span>
      <span class="eq-note">For first-order kinetics, the half-life remains constant.</span>
    `,
    linearSignalPrimary: `
      <span class="equation-block">
        <span>ln[A]</span>
        <span>vs</span>
        <span>t</span>
        <span>is linear</span>
      </span>
    `
  },
  second: {
    label: "Second-Order",
    integratedHtml: `
      <span class="equation-block">
        <span class="frac"><span class="top">1</span><span class="bottom">[A]</span></span>
        <span>=</span>
        <span class="frac"><span class="top">1</span><span class="bottom">[A<sub>0</sub>]</span></span>
        <span>+</span>
        <span>k t</span>
      </span>
    `,
    halfLifeHtml: `
      <span class="equation-inline">
        <span>t<sub>1/2</sub></span>
        <span>=</span>
        <span class="frac"><span class="top">1</span><span class="bottom">k[A<sub>0</sub>]</span></span>
      </span>
      <span class="eq-note">For second-order kinetics, the half-life depends on k and the starting concentration.</span>
    `,
    linearSignalPrimary: `
      <span class="equation-block">
        <span class="frac"><span class="top">1</span><span class="bottom">[A]</span></span>
        <span>vs</span>
        <span>t</span>
        <span>is linear</span>
      </span>
    `
  }
};

const comparisonColors = {
  zero: "#3fa7ff",
  first: "#00e5a3",
  second: "#ff9a3f"
};

const traceColors = {
  reactantA: "#3fa7ff",
  reactantB: "#ff9a3f",
  productA: "#a872ff",
  productB: "#00e5a3"
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}

function formatSpeciesHtml(name) {
  const safe = escapeHtml(name.trim() || "X");
  return safe.replace(/(\d+)/g, "<sub>$1</sub>");
}

function sanitizeSpeciesName(value, fallback) {
  const trimmed = String(value || "").trim();
  return trimmed || fallback;
}

function clampInteger(value, fallback, min, max) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, parsed));
}

function orderKeyToExponent(orderKey) {
  if (orderKey === "zero") {
    return 0;
  }
  if (orderKey === "second") {
    return 2;
  }
  return 1;
}

function formatOrderTerm(speciesHtml, exponent) {
  if (exponent === 0) {
    return "";
  }
  if (exponent === 1) {
    return speciesHtml;
  }
  return `${speciesHtml}<sup>${exponent}</sup>`;
}

function formatSpeciesConcentrationHtml(name, includeZero = false) {
  const species = formatSpeciesHtml(name);
  return `[${species}${includeZero ? "<sub>0</sub>" : ""}]`;
}

function loadBugReports() {
  try {
    const raw = localStorage.getItem(BUG_REPORTS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBugReports() {
  localStorage.setItem(BUG_REPORTS_KEY, JSON.stringify(state.bugReports));
}

function formatTimestamp(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Saved locally" : date.toLocaleString();
}

function renderBugReports() {
  const reports = state.bugReports;
  reportsDrawer.hidden = !state.reportsDrawerOpen;
  reportsEmptyState.hidden = reports.length > 0;
  reportsList.innerHTML = reports.map((report) => `
    <article class="report-card">
      <div class="report-card-header">
        <div>
          <h3>${escapeHtml(report.title)}</h3>
          <p class="report-meta">${formatTimestamp(report.createdAt)}${report.contact ? ` | ${escapeHtml(report.contact)}` : ""}${report.delivered ? " | emailed" : " | local only"}</p>
        </div>
        <span class="severity-pill severity-${escapeHtml(report.severity)}">${escapeHtml(report.severity)}</span>
      </div>
      <p class="report-body">${escapeHtml(report.description)}</p>
      ${!report.delivered ? `<button class="action small-action retry-bug-button" data-id="${report.id}" type="button" style="margin-top: 10px;">Send to Server</button>` : ""}
    </article>
  `).join("");
}

function openBugModal() {
  bugFormFeedback.hidden = true;
  bugFormFeedback.classList.remove("error");
  bugModal.hidden = false;
  bugTitleInput.focus();
}

function closeBugModal() {
  bugModal.hidden = true;
}

let lastSelectedElementLabel = "Not captured";

function getElementDescriptor(element) {
  if (!element || element === document.body || element === document.documentElement) {
    return "";
  }

  const aria = element.getAttribute?.("aria-label");
  if (aria) {
    return aria.trim();
  }

  if (element.id) {
    const label = document.querySelector(`label[for="${element.id}"]`);
    const labelText = label?.textContent?.trim();
    if (labelText) {
      return labelText;
    }
  }

  const closestControl = element.closest?.("label, button, [data-view], [data-go-view], .panel");
  const closestText = closestControl?.querySelector?.("span, h2, h3, .metric-label")?.textContent?.trim() || closestControl?.textContent?.trim();
  if (closestText) {
    return closestText.replace(/\s+/g, " ").slice(0, 120);
  }

  return element.textContent?.trim()?.replace(/\s+/g, " ").slice(0, 120) || element.tagName?.toLowerCase() || "";
}

function rememberSelectedElement(event) {
  if (
    bugModal.contains(event.target) ||
    event.target === reportBugButton ||
    event.target.closest("#reportBugButton")
  ) {
    return;
  }
  const descriptor = getElementDescriptor(event.target);
  if (descriptor) {
    lastSelectedElementLabel = descriptor;
  }
}

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });

    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    return { response, payload };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function submitBugReportToServer(report) {
  if (!window.location.protocol.startsWith("http")) {
    return { delivered: false, message: "Bug report saved locally. Open the app through Vercel or a local Vercel dev server to submit reports." };
  }

  try {
    const { response, payload } = await fetchJsonWithTimeout("/api/report-bug", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(report)
    });

    if (!response.ok) {
      return {
        delivered: false,
        message: payload?.error || payload?.message || "Bug report saved locally. The server rejected the submission."
      };
    }

    if (!payload || typeof payload !== "object") {
      return {
        delivered: false,
        message: "Bug report saved locally. The server response could not be read."
      };
    }

    if (payload.delivered) {
      return { delivered: true, message: payload.message || "Bug report submitted successfully." };
    }

    return { delivered: false, message: payload.error || payload.message || "Bug report saved locally / submitted for review." };
  } catch (error) {
    if (error?.name === "AbortError") {
      return { delivered: false, message: "Bug report saved locally. The request timed out before the server replied." };
    }
    return { delivered: false, message: "Bug report saved locally. Network error prevented the report from being submitted." };
  }
}

function formatNumber(value, digits = 3) {
  return Number.isFinite(value) ? value.toFixed(digits) : "--";
}

function clampNumber(value, fallback, min, max) {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, parsed));
}

function setRangePair(rangeInput, numberInput, value, digits = 2) {
  const formatted = digits === 0 ? String(Math.round(value)) : Number(value).toFixed(digits);
  rangeInput.value = formatted;
  numberInput.value = formatted;
}

function getCommittedNumber(input, fallback) {
  const parsed = Number.parseFloat(input.value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function readInputs() {
  return {
    family: reactionFamilySelect.value,
    order: reactionTypeSelect.value,
    orderB: reactionOrderBSelect.value,
    stoichA: clampInteger(stoichAInput.value, 1, 1, 9),
    stoichB: clampInteger(stoichBInput.value, 1, 1, 9),
    stoichP: clampInteger(stoichPInput.value, 1, 1, 9),
    stoichC: clampInteger(stoichCInput.value, 1, 1, 9),
    speciesA: sanitizeSpeciesName(speciesANameInput.value, "A"),
    speciesB: sanitizeSpeciesName(speciesBNameInput.value, "B"),
    productPrimary: sanitizeSpeciesName(productPrimaryNameInput.value, "P"),
    productSecondary: sanitizeSpeciesName(productSecondaryNameInput.value, "C"),
    a0: clampNumber(getCommittedNumber(initialConcentrationInput, 1), 1, 0.01, 10),
    b0: clampNumber(getCommittedNumber(initialConcentrationBInput, 1), 1, 0.01, 10),
    baseK: clampNumber(getCommittedNumber(rateConstantNumber, 0.25), 0.25, 0.01, 2.5),
    reverseK: clampNumber(getCommittedNumber(reverseRateConstantNumber, 0.1), 0.1, 0, 2.5),
    branchRatio: clampNumber(getCommittedNumber(branchRatioNumber, 50), 50, 0, 100) / 100,
    temperature: clampNumber(getCommittedNumber(temperatureNumber, 298), 298, 260, 420),
    activationEnergyKJ: clampNumber(getCommittedNumber(activationEnergyNumber, 55), 55, 20, 120),
    catalystStrength: clampNumber(getCommittedNumber(catalystStrengthNumber, 25), 25, 0, 60),
    autoStopDelay: clampNumber(getCommittedNumber(autoStopDelayNumber, 5), 5, 0, 10),
    catalystEnabled: state.catalystEnabled
  };
}

function getFamilyConfig(inputs) {
  return familyDefinitions[inputs.family];
}

function getArrowForFamily(inputs) {
  return inputs.family === "reversible" ? "⇌" : "→";
}

function buildSpeciesTermHtml(name, coefficient) {
  const coeff = coefficient > 1 ? `${coefficient} ` : "";
  return `${coeff}${formatSpeciesHtml(name)}`;
}

function getReactionEquationHtml(inputs) {
  const reactants = [buildSpeciesTermHtml(inputs.speciesA, inputs.stoichA)];
  if (getFamilyConfig(inputs).requiresB) {
    reactants.push(buildSpeciesTermHtml(inputs.speciesB, inputs.stoichB));
  }

  const products = [buildSpeciesTermHtml(inputs.productPrimary, inputs.stoichP)];
  if (getFamilyConfig(inputs).secondaryProduct) {
    products.push(buildSpeciesTermHtml(inputs.productSecondary, inputs.stoichC));
  }

  return `${reactants.join(" + ")} ${getArrowForFamily(inputs)} ${products.join(" + ")}`;
}

function getEffectiveActivationEnergyJ(inputs) {
  const reductionFactor = inputs.catalystEnabled ? 1 - inputs.catalystStrength / 100 : 1;
  return inputs.activationEnergyKJ * 1000 * reductionFactor;
}

function getAdjustedRateConstant(inputs) {
  const eaJ = getEffectiveActivationEnergyJ(inputs);
  const factor = Math.exp((-eaJ / GAS_CONSTANT) * ((1 / inputs.temperature) - (1 / REFERENCE_TEMPERATURE)));
  return inputs.baseK * factor;
}

function computePrimaryReactant(order, a0, k, t) {
  if (order === "zero") {
    return Math.max(0, a0 - k * t);
  }
  if (order === "first") {
    return Math.max(0, a0 * Math.exp(-k * t));
  }
  return Math.max(0, 1 / ((1 / a0) + k * t));
}

function computeSingleSnapshot(inputs, t) {
  const effectiveK = getAdjustedRateConstant(inputs);
  const a = computePrimaryReactant(inputs.order, inputs.a0, effectiveK, t);
  const p = Math.max(0, inputs.a0 - a);
  const rate = a <= 0 && inputs.order === "zero"
    ? 0
    : inputs.order === "zero"
      ? effectiveK
      : inputs.order === "first"
        ? effectiveK * a
        : effectiveK * a * a;
  return {
    time: t,
    reactants: { A: a, B: 0 },
    products: { primary: p, secondary: 0 },
    rate,
    effectiveK,
    reverseEffectiveK: 0,
    conversion: inputs.a0 > 0 ? p / inputs.a0 : 0,
    equilibriumValue: 0,
    equilibriumReached: a <= EQUILIBRIUM_EPSILON
  };
}

function computeParallelSnapshot(inputs, t) {
  const effectiveK = getAdjustedRateConstant(inputs);
  const a = computePrimaryReactant(inputs.order, inputs.a0, effectiveK, t);
  const consumed = Math.max(0, inputs.a0 - a);
  const b = consumed * inputs.branchRatio;
  const c = consumed * (1 - inputs.branchRatio);
  const rate = a <= 0 && inputs.order === "zero"
    ? 0
    : inputs.order === "zero"
      ? effectiveK
      : inputs.order === "first"
        ? effectiveK * a
        : effectiveK * a * a;
  return {
    time: t,
    reactants: { A: a, B: 0 },
    products: { primary: b, secondary: c },
    rate,
    effectiveK,
    reverseEffectiveK: 0,
    conversion: inputs.a0 > 0 ? consumed / inputs.a0 : 0,
    equilibriumValue: 0,
    equilibriumReached: a <= EQUILIBRIUM_EPSILON
  };
}

function computeBimolecularSnapshot(inputs, t) {
  const effectiveK = getAdjustedRateConstant(inputs);
  const orderA = orderKeyToExponent(inputs.order);
  const orderB = orderKeyToExponent(inputs.orderB);
  const steps = Math.max(60, Math.min(900, Math.ceil(t / 0.03)));
  const dt = steps > 0 ? t / steps : 0;
  let a = inputs.a0;
  let b = inputs.b0;
  let p = 0;
  let q = 0;
  let rate = 0;

  for (let step = 0; step < steps; step += 1) {
    const termA = orderA === 0 ? 1 : Math.pow(Math.max(a, 0), orderA);
    const termB = orderB === 0 ? 1 : Math.pow(Math.max(b, 0), orderB);
    rate = a <= 0 || b <= 0 ? 0 : effectiveK * termA * termB;
    const extentCapacity = Math.min(
      inputs.stoichA > 0 ? a / inputs.stoichA : Number.POSITIVE_INFINITY,
      inputs.stoichB > 0 ? b / inputs.stoichB : Number.POSITIVE_INFINITY
    );
    const extentDelta = Math.min(extentCapacity, rate * dt);
    if (extentDelta <= 0) {
      rate = 0;
      break;
    }
    a = Math.max(0, a - inputs.stoichA * extentDelta);
    b = Math.max(0, b - inputs.stoichB * extentDelta);
    p += inputs.stoichP * extentDelta;
    q += inputs.stoichC * extentDelta;
  }

  const limiting = Math.min(
    inputs.stoichA > 0 ? inputs.a0 / inputs.stoichA : Number.POSITIVE_INFINITY,
    inputs.stoichB > 0 ? inputs.b0 / inputs.stoichB : Number.POSITIVE_INFINITY
  );
  const extentUsed = inputs.stoichP > 0 ? p / inputs.stoichP : 0;
  return {
    time: t,
    reactants: { A: a, B: b },
    products: { primary: p, secondary: q },
    rate,
    effectiveK,
    reverseEffectiveK: 0,
    conversion: Number.isFinite(limiting) && limiting > 0 ? extentUsed / limiting : 0,
    equilibriumValue: 0,
    equilibriumReached: Number.isFinite(limiting) ? extentUsed >= limiting - EQUILIBRIUM_EPSILON : a <= EQUILIBRIUM_EPSILON || b <= EQUILIBRIUM_EPSILON
  };
}

function computeReversibleSnapshot(inputs, t) {
  const kf = getAdjustedRateConstant(inputs);
  const kr = inputs.reverseK * (kf / Math.max(inputs.baseK, 0.0001));
  const total = inputs.a0;
  const equilibriumProduct = total * (kf / Math.max(kf + kr, 0.0001));
  const product = equilibriumProduct * (1 - Math.exp(-(kf + kr) * t));
  const primary = Math.max(0, total - product);
  const rateForward = kf * primary;
  const rateReverse = kr * product;
  const netRate = Math.max(0, Math.abs(rateForward - rateReverse));
  return {
    time: t,
    reactants: { A: primary, B: 0 },
    products: { primary: product, secondary: 0 },
    rate: netRate,
    effectiveK: kf,
    reverseEffectiveK: kr,
    conversion: total > 0 ? product / total : 0,
    equilibriumValue: equilibriumProduct,
    equilibriumReached: Math.abs(product - equilibriumProduct) <= EQUILIBRIUM_EPSILON
  };
}

function computeSnapshot(inputs, t) {
  const effectiveActivationEnergyJ = getEffectiveActivationEnergyJ(inputs);
  let baseSnapshot;
  if (inputs.family === "parallel") {
    baseSnapshot = computeParallelSnapshot(inputs, t);
  } else if (inputs.family === "bimolecular") {
    baseSnapshot = computeBimolecularSnapshot(inputs, t);
  } else if (inputs.family === "reversible") {
    baseSnapshot = computeReversibleSnapshot(inputs, t);
  } else {
    baseSnapshot = computeSingleSnapshot(inputs, t);
  }

  return {
    ...baseSnapshot,
    arrheniusFactor: baseSnapshot.effectiveK / Math.max(inputs.baseK, 0.0001),
    effectiveActivationEnergyJ
  };
}

function computeHalfLifeDisplay(inputs, snapshot) {
  if (inputs.family === "bimolecular") {
    if (inputs.order !== "first" || inputs.orderB !== "first") {
      return null;
    }
    const k = snapshot.effectiveK;
    return k > 0 ? 1 / (k * inputs.a0) : null;
  }
  if (inputs.family === "reversible") {
    return snapshot.effectiveK + snapshot.reverseEffectiveK > 0
      ? Math.log(2) / (snapshot.effectiveK + snapshot.reverseEffectiveK)
      : null;
  }
  if (inputs.order === "zero") {
    return snapshot.effectiveK > 0 ? inputs.a0 / (2 * snapshot.effectiveK) : null;
  }
  if (inputs.order === "first") {
    return snapshot.effectiveK > 0 ? Math.log(2) / snapshot.effectiveK : null;
  }
  return snapshot.effectiveK > 0 ? 1 / (snapshot.effectiveK * inputs.a0) : null;
}

function computeCompletionTime(inputs, snapshot) {
  if (inputs.family === "reversible") {
    return Math.max(12, 8 / Math.max(snapshot.effectiveK + snapshot.reverseEffectiveK, 0.08));
  }
  if (inputs.family === "bimolecular") {
    return Math.max(16, 10 / Math.max(snapshot.effectiveK, 0.05));
  }
  if (inputs.order === "zero") {
    return Math.max(8, inputs.a0 / Math.max(snapshot.effectiveK, 0.001));
  }
  const halfLife = computeHalfLifeDisplay(inputs, snapshot);
  return Math.max(12, (halfLife || 2) * 6);
}

function getPrimarySeriesValue(mode, point) {
  if (mode === "primary") {
    return point.reactants.A;
  }
  if (mode === "reactants") {
    return point.reactants.A;
  }
  if (mode === "products") {
    return point.products.primary;
  }
  if (mode === "lnprimary") {
    return point.reactants.A > 0 ? Math.log(point.reactants.A) : null;
  }
  if (mode === "inverseprimary") {
    return point.reactants.A > 0 ? 1 / point.reactants.A : null;
  }
  return point.reactants.A;
}

function getGraphModeLabel(mode) {
  if (mode === "primary") {
    return "Primary";
  }
  if (mode === "reactants") {
    return "Reactants";
  }
  if (mode === "products") {
    return "Products";
  }
  if (mode === "lnprimary") {
    return "ln[Primary]";
  }
  if (mode === "inverseprimary") {
    return "1/[Primary]";
  }
  return mode;
}

function getGraphModeDisplay(mode, inputs) {
  const speciesA = formatSpeciesConcentrationHtml(inputs.speciesA);
  const speciesB = formatSpeciesConcentrationHtml(inputs.speciesB);
  const productPrimary = formatSpeciesConcentrationHtml(inputs.productPrimary);
  const productSecondary = formatSpeciesConcentrationHtml(inputs.productSecondary);
  if (mode === "lnprimary") {
    return `ln${speciesA}`;
  }
  if (mode === "inverseprimary") {
    return `1/${speciesA}`;
  }
  if (mode === "products") {
    return getFamilyConfig(inputs).secondaryProduct ? `${productPrimary} and ${productSecondary}` : productPrimary;
  }
  if (mode === "reactants") {
    return inputs.family === "bimolecular" ? `${speciesA} and ${speciesB}` : speciesA;
  }
  if (inputs.family === "bimolecular") {
    return `${speciesA}, ${speciesB}, ${productPrimary}, ${productSecondary}`;
  }
  return inputs.family === "parallel" ? `${speciesA}, ${productPrimary}, ${productSecondary}` : `${speciesA} and ${productPrimary}`;
}

function buildLegendPill(color, label) {
  return `
    <div class="legend-pill">
      <span class="legend-swatch" style="background:${color}"></span>
      <span>${label}</span>
    </div>
  `;
}

function renderGraphLegend(inputs) {
  const familyConfig = getFamilyConfig(inputs);
  const speciesA = formatSpeciesConcentrationHtml(inputs.speciesA);
  const speciesB = formatSpeciesConcentrationHtml(inputs.speciesB);
  const productPrimary = formatSpeciesConcentrationHtml(inputs.productPrimary);
  const productSecondary = formatSpeciesConcentrationHtml(inputs.productSecondary);
  let entries = [];

  if (state.graphMode === "primary") {
    entries.push([traceColors.reactantA, speciesA]);
    if (familyConfig.requiresB) {
      entries.push([traceColors.reactantB, speciesB]);
    }
    entries.push([traceColors.productA, productPrimary]);
    if (familyConfig.secondaryProduct) {
      entries.push([traceColors.productB, productSecondary]);
    }
  } else if (state.graphMode === "reactants") {
    entries.push([traceColors.reactantA, speciesA]);
    if (familyConfig.requiresB) {
      entries.push([traceColors.reactantB, speciesB]);
    }
  } else if (state.graphMode === "products") {
    entries.push([traceColors.productA, productPrimary]);
    if (familyConfig.secondaryProduct) {
      entries.push([traceColors.productB, productSecondary]);
    }
  } else if (state.graphMode === "lnprimary") {
    entries.push([traceColors.reactantA, `ln${speciesA}`]);
  } else if (state.graphMode === "inverseprimary") {
    entries.push([traceColors.reactantA, `1/${speciesA}`]);
  }

  graphLegend.innerHTML = entries.map(([color, label]) => buildLegendPill(color, label)).join("");
}

function getFamilyDescription(inputs) {
  if (inputs.family === "parallel") {
    return `${inputs.speciesA} feeds two product channels with a configurable branch ratio.`;
  }
  if (inputs.family === "bimolecular") {
    return `${inputs.speciesA} and ${inputs.speciesB} are consumed together to form ${inputs.productPrimary} and ${inputs.productSecondary}.`;
  }
  if (inputs.family === "reversible") {
    return `${inputs.speciesA} and ${inputs.productPrimary} exchange through forward and reverse pathways toward equilibrium.`;
  }
  return `${inputs.speciesA} decays into ${inputs.productPrimary} through a single reaction pathway.`;
}

function getIntegratedLawHtml(inputs) {
  const speciesA = formatSpeciesConcentrationHtml(inputs.speciesA);
  const speciesA0 = formatSpeciesConcentrationHtml(inputs.speciesA, true);
  const productPrimary = formatSpeciesConcentrationHtml(inputs.productPrimary);
  if (inputs.family === "bimolecular") {
    return `
      <span class="equation-block">
        <span class="frac"><span class="top">1</span><span class="bottom">${speciesA}</span></span>
        <span>-</span>
        <span class="frac"><span class="top">1</span><span class="bottom">${speciesA0}</span></span>
        <span>&asymp;</span>
        <span>k t</span>
      </span>
    `;
  }
  if (inputs.family === "reversible") {
    return `
      <span class="equation-block">
        <span>${productPrimary}</span>
        <span>=</span>
        <span>${productPrimary}<sub>eq</sub></span>
        <span>(1 - e<sup>-(k<sub>f</sub> + k<sub>r</sub>)t</sup>)</span>
      </span>
    `;
  }
  return orderDefinitions[inputs.order].integratedHtml
    .replaceAll("[A<sub>0</sub>]", speciesA0)
    .replaceAll("[A]", speciesA);
}

function getRateLawHtml(inputs) {
  const speciesA = formatSpeciesConcentrationHtml(inputs.speciesA);
  const speciesB = formatSpeciesConcentrationHtml(inputs.speciesB);
  const productPrimary = formatSpeciesConcentrationHtml(inputs.productPrimary);
  if (inputs.family === "bimolecular") {
    const orderA = orderKeyToExponent(inputs.order);
    const orderB = orderKeyToExponent(inputs.orderB);
    const termA = formatOrderTerm(speciesA, orderA);
    const termB = formatOrderTerm(speciesB, orderB);
    return `
      <span class="equation-block">
        <span>-</span>
        <span class="deriv"><span class="top">d${speciesA}</span><span class="bottom">dt</span></span>
        <span>=</span>
        <span>k${termA}${termB}</span>
      </span>
    `;
  }
  if (inputs.family === "reversible") {
    return `
      <span class="equation-block">
        <span class="deriv"><span class="top">d${productPrimary}</span><span class="bottom">dt</span></span>
        <span>=</span>
        <span>k<sub>f</sub>${speciesA}</span>
        <span>-</span>
        <span>k<sub>r</sub>${productPrimary}</span>
      </span>
    `;
  }
  return inputs.order === "zero"
    ? `<span class="equation-block"><span>-</span><span class="deriv"><span class="top">d${speciesA}</span><span class="bottom">dt</span></span><span>=</span><span>k</span></span>`
    : inputs.order === "first"
      ? `<span class="equation-block"><span>-</span><span class="deriv"><span class="top">d${speciesA}</span><span class="bottom">dt</span></span><span>=</span><span>k${speciesA}</span></span>`
      : `<span class="equation-block"><span>-</span><span class="deriv"><span class="top">d${speciesA}</span><span class="bottom">dt</span></span><span>=</span><span>k${speciesA}<sup>2</sup></span></span>`;
}

function getHalfLifeHtml(inputs, snapshot) {
  const speciesA0 = formatSpeciesConcentrationHtml(inputs.speciesA, true);
  const halfLife = computeHalfLifeDisplay(inputs, snapshot);
  if (inputs.family === "bimolecular") {
    if (inputs.order !== "first" || inputs.orderB !== "first") {
      return `
        <span class="equation-inline">
          <span>t<sub>1/2</sub></span>
          <span>=</span>
          <span>numerical estimate</span>
        </span>
        <span class="eq-note">For custom orders in both reactants, no single closed-form half-life is assumed here.</span>
      `;
    }
    return `
      <span class="equation-inline">
        <span>t<sub>1/2</sub></span>
        <span>=</span>
        <span class="frac"><span class="top">1</span><span class="bottom">k${speciesA0}</span></span>
      </span>
      <span class="eq-note">With matched stoichiometry, the limiting reactant controls the half-life.</span>
    `;
  }
  if (inputs.family === "reversible") {
    return `
      <span class="equation-inline">
        <span>t<sub>eq,1/2</sub></span>
        <span>=</span>
        <span class="frac"><span class="top">ln 2</span><span class="bottom">k<sub>f</sub> + k<sub>r</sub></span></span>
      </span>
      <span class="eq-note">This measures approach to equilibrium rather than full depletion.</span>
    `;
  }
  return orderDefinitions[inputs.order].halfLifeHtml.replace(
    "[A<sub>0</sub>]",
    speciesA0
  );
}

function getLinearSignalHtml(inputs) {
  const speciesA = formatSpeciesConcentrationHtml(inputs.speciesA);
  const productPrimary = formatSpeciesConcentrationHtml(inputs.productPrimary);
  if (inputs.family === "bimolecular") {
    return `
      <span class="equation-block">
        <span class="frac"><span class="top">1</span><span class="bottom">${speciesA}</span></span>
        <span>vs</span>
        <span>t</span>
        <span>tracks bimolecular consumption</span>
      </span>
    `;
  }
  if (inputs.family === "reversible") {
    return `
      <span class="equation-block">
        <span>ln(${productPrimary}<sub>eq</sub> - ${productPrimary})</span>
        <span>vs</span>
        <span>t</span>
        <span>is linear</span>
      </span>
    `;
  }
  return orderDefinitions[inputs.order].linearSignalPrimary.replaceAll("[A]", speciesA);
}

function getArrheniusEquationHtml() {
  return `
    <span class="equation-block">
      <span>k(T)</span>
      <span>=</span>
      <span>k<sub>ref</sub></span>
      <span>exp</span>
      <span>[</span>
      <span>-</span>
      <span class="frac"><span class="top">E<sub>a,eff</sub></span><span class="bottom">R</span></span>
      <span>(</span>
      <span class="frac"><span class="top">1</span><span class="bottom">T</span></span>
      <span>-</span>
      <span class="frac"><span class="top">1</span><span class="bottom">T<sub>ref</sub></span></span>
      <span>) ]</span>
    </span>
  `;
}

function getKUnits(inputs) {
  if (inputs.family === "bimolecular") {
    return "L mol<sup>-1</sup> s<sup>-1</sup>";
  }
  if (inputs.family === "reversible") {
    return "s<sup>-1</sup>";
  }
  if (inputs.order === "zero") {
    return "mol L<sup>-1</sup> s<sup>-1</sup>";
  }
  if (inputs.order === "first") {
    return "s<sup>-1</sup>";
  }
  return "L mol<sup>-1</sup> s<sup>-1</sup>";
}

function getEndpointDescription(inputs, snapshot) {
  if (inputs.family === "reversible") {
    return snapshot.equilibriumReached ? "Equilibrium reached." : "Approaching equilibrium.";
  }
  return snapshot.conversion >= 0.999 ? "Reaction endpoint reached." : "Reaction in progress.";
}

function getInitialRateScale(inputs, snapshot) {
  if (inputs.family === "bimolecular") {
    return Math.max(snapshot.effectiveK * inputs.a0 * inputs.b0, 0.0005);
  }
  if (inputs.family === "reversible") {
    return Math.max(snapshot.effectiveK * inputs.a0, 0.0005);
  }
  if (inputs.order === "zero") {
    return Math.max(snapshot.effectiveK, 0.0005);
  }
  if (inputs.order === "first") {
    return Math.max(snapshot.effectiveK * inputs.a0, 0.0005);
  }
  return Math.max(snapshot.effectiveK * inputs.a0 * inputs.a0, 0.0005);
}

function hasReachedEndpoint(inputs, snapshot) {
  const initialRateScale = getInitialRateScale(inputs, snapshot);
  const rateTolerance = Math.max(0.0005, initialRateScale * 0.01);

  if (inputs.family === "reversible") {
    const equilibriumTolerance = Math.max(EQUILIBRIUM_EPSILON, inputs.a0 * 0.005);
    return Math.abs(snapshot.products.primary - snapshot.equilibriumValue) <= equilibriumTolerance
      || snapshot.rate <= rateTolerance;
  }

  const depletionTolerance = Math.max(EQUILIBRIUM_EPSILON, inputs.a0 * 0.005);
  const primaryDepleted = snapshot.reactants.A <= depletionTolerance;
  const secondaryDepleted = !getFamilyConfig(inputs).requiresB || snapshot.reactants.B <= Math.max(EQUILIBRIUM_EPSILON, inputs.b0 * 0.005);

  return snapshot.conversion >= 0.995
    || (primaryDepleted && secondaryDepleted)
    || snapshot.rate <= rateTolerance;
}

function rebuildHistory() {
  const inputs = readInputs();
  const snapshot = computeSnapshot(inputs, 0);
  state.elapsedTime = 0;
  state.lastTimestamp = null;
  state.history = [snapshot];
  state.maxGraphTime = computeCompletionTime(inputs, snapshot);
  state.endpointReachedAt = null;
  state.autoStopTriggered = false;
  refreshUI();
  renderAll();
}

function maybeTrackEndpoint(inputs, snapshot) {
  const endpointReached = hasReachedEndpoint(inputs, snapshot);
  if (endpointReached) {
    if (state.endpointReachedAt === null) {
      state.endpointReachedAt = snapshot.time;
    }
    if (!state.autoStopTriggered && snapshot.time - state.endpointReachedAt >= Math.max(0, inputs.autoStopDelay - 0.05)) {
      state.running = false;
      state.autoStopTriggered = true;
    }
  } else {
    state.endpointReachedAt = null;
    state.autoStopTriggered = false;
  }
}

function updateSimulation(deltaSeconds) {
  const inputs = readInputs();
  state.elapsedTime += deltaSeconds;
  const snapshot = computeSnapshot(inputs, state.elapsedTime);
  state.history.push(snapshot);

  if (state.elapsedTime >= state.maxGraphTime * 0.92) {
    state.maxGraphTime *= 1.25;
  }

  maybeTrackEndpoint(inputs, snapshot);
  refreshUI();
}

function refreshUI() {
  const inputs = readInputs();
  const familyConfig = getFamilyConfig(inputs);
  const snapshot = computeSnapshot(inputs, state.elapsedTime);
  const halfLife = computeHalfLifeDisplay(inputs, snapshot);
  const effectiveEaKJ = snapshot.effectiveActivationEnergyJ / 1000;
  const reactionEquationHtml = getReactionEquationHtml(inputs);
  const speciesAConcentration = formatSpeciesConcentrationHtml(inputs.speciesA);
  const speciesBConcentration = formatSpeciesConcentrationHtml(inputs.speciesB);
  const productPrimaryConcentration = formatSpeciesConcentrationHtml(inputs.productPrimary);
  const productSecondaryConcentration = formatSpeciesConcentrationHtml(inputs.productSecondary);

  scenarioSummary.innerHTML = reactionEquationHtml;
  simulationState.textContent = state.running
    ? "Running"
    : state.autoStopTriggered
      ? "Completed"
      : state.elapsedTime > 0
        ? "Paused"
        : "Ready";
  if (state.autoStopTriggered) {
    autoStopState.textContent = "Completed";
  } else if (state.endpointReachedAt !== null) {
    autoStopState.textContent = `${Math.max(0, inputs.autoStopDelay - (state.elapsedTime - state.endpointReachedAt)).toFixed(1)} s`;
  } else {
    autoStopState.textContent = "Waiting";
  }

  adjustedRateConstantDisplay.innerHTML = `${formatNumber(snapshot.effectiveK, 4)} ${getKUnits(inputs)}`;
  productConcentrationDisplay.innerHTML = `${formatNumber(snapshot.products.primary)} mol/L`;
  conversionValue.textContent = `${formatNumber(snapshot.conversion * 100, 1)}%`;
  arrheniusFactorDisplay.textContent = `${formatNumber(snapshot.arrheniusFactor, 3)}x`;
  modelEquation.innerHTML = `${reactionEquationHtml} | ${orderDefinitions[inputs.order].label}`;
  chamberStatus.textContent = snapshot.conversion < 0.35 ? "Reactants dominate" : snapshot.conversion < 0.7 ? "Mixed conversion zone" : "Products dominate";
  chamberCaption.textContent = inputs.family === "parallel"
    ? `${inputs.speciesA} branches into ${inputs.productPrimary} and ${inputs.productSecondary} according to the selected split.`
    : inputs.family === "bimolecular"
      ? `${inputs.speciesA} and ${inputs.speciesB} are consumed together to form ${inputs.productPrimary}.`
      : inputs.family === "reversible"
        ? `${inputs.speciesA} and ${inputs.productPrimary} interconvert as the system approaches equilibrium.`
        : `${inputs.speciesA} progressively converts into ${inputs.productPrimary}.`;
  energyStatus.textContent = inputs.family === "reversible"
    ? "Forward and reverse barriers shown"
    : state.catalystEnabled
      ? "Catalyst lowers the barrier"
      : "Barrier calibrated";
  comparisonMode.innerHTML = `${reactionEquationHtml} under zero-, first-, and second-order assumptions`;
  detailsMode.innerHTML = `${orderDefinitions[inputs.order].label} reference`;

  primaryReactantLabel.innerHTML = `Reactant ${speciesAConcentration}`;
  secondaryReactantLabel.innerHTML = `Reactant ${speciesBConcentration}`;
  currentConcentrationDisplay.innerHTML = `${formatNumber(snapshot.reactants.A)} mol/L`;
  secondaryReactantValue.innerHTML = `${formatNumber(snapshot.reactants.B)} mol/L`;
  reactionRateDisplay.innerHTML = `${formatNumber(snapshot.rate)} mol L<sup>-1</sup> s<sup>-1</sup>`;
  elapsedTimeValue.textContent = `${formatNumber(state.elapsedTime)} s`;
  endpointStatus.textContent = getEndpointDescription(inputs, snapshot);

  productALabel.innerHTML = `Product ${productPrimaryConcentration}`;
  productAValue.innerHTML = `${formatNumber(snapshot.products.primary)} mol/L`;
  productBLabel.innerHTML = `Product ${productSecondaryConcentration}`;
  productBValue.innerHTML = `${formatNumber(snapshot.products.secondary)} mol/L`;
  productBCard.hidden = !familyConfig.secondaryProduct;
  secondaryReactantCard.hidden = !familyConfig.requiresB;
  reactantBControl.hidden = false;
  speciesBControl.hidden = false;
  reverseRateControl.hidden = !familyConfig.reversible;
  branchControl.hidden = !familyConfig.branching;
  productPrimaryControl.hidden = false;
  productSecondaryControl.hidden = false;

  halfLifeDisplay.innerHTML = halfLife !== null ? `${formatNumber(halfLife)} s` : "N/A";
  halfLifeNote.innerHTML = getHalfLifeHtml(inputs, snapshot);
  reactantPool.textContent = `${formatNumber((1 - snapshot.conversion) * 100, 1)}%`;
  productPool.textContent = `${formatNumber(snapshot.conversion * 100, 1)}%`;
  effectiveActivationEnergy.innerHTML = `${formatNumber(effectiveEaKJ, 1)} kJ/mol`;

  formulaDisplay.innerHTML = getIntegratedLawHtml(inputs);
  rateLawDisplay.innerHTML = getRateLawHtml(inputs);
  lawDescription.textContent = getFamilyDescription(inputs);
  arrheniusEquation.innerHTML = getArrheniusEquationHtml();
  linearSignal.innerHTML = getLinearSignalHtml(inputs);

  buildDetailsTable(inputs, snapshot, halfLife);
  syncInputsToState(inputs);
  updateCatalystButton();
  updateGraphModeButtons();
  updatePrimaryNav();
}

function buildDetailsTable(inputs, snapshot, halfLife) {
  const entries = [
    ["Reaction", getReactionEquationHtml(inputs)],
    ["Order in A", orderDefinitions[inputs.order].label],
    ["Order in B", inputs.family === "bimolecular" ? orderDefinitions[inputs.orderB].label : "N/A"],
    ["k_eff", `${formatNumber(snapshot.effectiveK, 4)} ${getKUnits(inputs)}`],
    ["k_rev", inputs.family === "reversible" ? `${formatNumber(snapshot.reverseEffectiveK, 4)} s^-1` : "N/A"],
    [`${formatSpeciesConcentrationHtml(inputs.speciesA)}`, `${formatNumber(snapshot.reactants.A)} mol/L`],
    [`${formatSpeciesConcentrationHtml(inputs.speciesB)}`, inputs.family === "bimolecular" ? `${formatNumber(snapshot.reactants.B)} mol/L` : "N/A"],
    [`${formatSpeciesConcentrationHtml(inputs.productPrimary)}`, `${formatNumber(snapshot.products.primary)} mol/L`],
    [`${formatSpeciesConcentrationHtml(inputs.productSecondary)}`, inputs.family === "parallel" ? `${formatNumber(snapshot.products.secondary)} mol/L` : "N/A"],
    ["Half-life", halfLife !== null ? `${formatNumber(halfLife)} s` : "N/A"],
    ["Auto stop", `${formatNumber(inputs.autoStopDelay, 0)} s after endpoint`]
  ];

  detailsTable.innerHTML = entries.map(([label, value]) => `
    <div class="mini-row">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `).join("");
}

function syncInputsToState(inputs) {
  reactionOrderBSelect.value = inputs.orderB;
  if (document.activeElement !== speciesANameInput) {
    speciesANameInput.value = inputs.speciesA;
  }
  if (document.activeElement !== speciesBNameInput) {
    speciesBNameInput.value = inputs.speciesB;
  }
  if (document.activeElement !== productPrimaryNameInput) {
    productPrimaryNameInput.value = inputs.productPrimary;
  }
  if (document.activeElement !== productSecondaryNameInput) {
    productSecondaryNameInput.value = inputs.productSecondary;
  }
  if (document.activeElement !== stoichAInput) {
    stoichAInput.value = String(inputs.stoichA);
  }
  if (document.activeElement !== stoichBInput) {
    stoichBInput.value = String(inputs.stoichB);
  }
  if (document.activeElement !== stoichPInput) {
    stoichPInput.value = String(inputs.stoichP);
  }
  if (document.activeElement !== stoichCInput) {
    stoichCInput.value = String(inputs.stoichC);
  }
  if (document.activeElement !== initialConcentrationInput) {
    initialConcentrationInput.value = inputs.a0.toFixed(2);
  }
  if (document.activeElement !== initialConcentrationBInput) {
    initialConcentrationBInput.value = inputs.b0.toFixed(2);
  }
  if (document.activeElement !== rateConstantNumber) {
    setRangePair(rateConstantRange, rateConstantNumber, inputs.baseK, 2);
  } else {
    rateConstantRange.value = inputs.baseK.toFixed(2);
  }
  if (document.activeElement !== reverseRateConstantNumber) {
    setRangePair(reverseRateConstantRange, reverseRateConstantNumber, inputs.reverseK, 2);
  } else {
    reverseRateConstantRange.value = inputs.reverseK.toFixed(2);
  }
  if (document.activeElement !== branchRatioNumber) {
    setRangePair(branchRatioRange, branchRatioNumber, inputs.branchRatio * 100, 0);
  } else {
    branchRatioRange.value = String(Math.round(inputs.branchRatio * 100));
  }
  if (document.activeElement !== temperatureNumber) {
    setRangePair(temperatureRange, temperatureNumber, inputs.temperature, 0);
  } else {
    temperatureRange.value = String(Math.round(inputs.temperature));
  }
  if (document.activeElement !== activationEnergyNumber) {
    setRangePair(activationEnergyRange, activationEnergyNumber, inputs.activationEnergyKJ, 0);
  } else {
    activationEnergyRange.value = String(Math.round(inputs.activationEnergyKJ));
  }
  if (document.activeElement !== catalystStrengthNumber) {
    setRangePair(catalystStrengthRange, catalystStrengthNumber, inputs.catalystStrength, 0);
  } else {
    catalystStrengthRange.value = String(Math.round(inputs.catalystStrength));
  }
  if (document.activeElement !== autoStopDelayNumber) {
    setRangePair(autoStopDelayRange, autoStopDelayNumber, inputs.autoStopDelay, 0);
  } else {
    autoStopDelayRange.value = String(Math.round(inputs.autoStopDelay));
  }
}

function updateCatalystButton() {
  catalystToggle.classList.toggle("active", state.catalystEnabled);
  catalystToggle.setAttribute("aria-pressed", String(state.catalystEnabled));
  catalystLabel.textContent = state.catalystEnabled ? "Active" : "Inactive";
}

function updateGraphModeButtons() {
  Array.from(graphModeGroup.querySelectorAll(".segment")).forEach((button) => {
    button.classList.toggle("active", button.dataset.graphMode === state.graphMode);
  });
}

function updatePrimaryNav() {
  appShell.classList.toggle("home-mode", state.activeView === "home");
  primaryNavButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.view === state.activeView);
  });
  viewPanels.forEach((panel) => {
    panel.classList.toggle("active-view", panel.dataset.viewPanel === state.activeView);
  });
}

function setReportsDrawerOpen(isOpen) {
  state.reportsDrawerOpen = isOpen;
  renderBugReports();
}

function drawGrid(ctx, plot, verticalCount = 6, horizontalCount = 6) {
  ctx.save();
  ctx.strokeStyle = "rgba(200, 210, 220, 0.08)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= horizontalCount; i += 1) {
    const y = plot.y + (plot.height / horizontalCount) * i;
    ctx.beginPath();
    ctx.moveTo(plot.x, y);
    ctx.lineTo(plot.x + plot.width, y);
    ctx.stroke();
  }
  for (let i = 0; i <= verticalCount; i += 1) {
    const x = plot.x + (plot.width / verticalCount) * i;
    ctx.beginPath();
    ctx.moveTo(x, plot.y);
    ctx.lineTo(x, plot.y + plot.height);
    ctx.stroke();
  }
  ctx.restore();
}

function drawAxes(ctx, canvas, plot, maxY, minY, maxX, yLabel, xLabel) {
  ctx.save();
  ctx.strokeStyle = "rgba(210, 225, 235, 0.75)";
  ctx.fillStyle = "rgba(210, 225, 235, 0.85)";
  ctx.lineWidth = 1.6;
  ctx.font = "13px Outfit, sans-serif";

  ctx.beginPath();
  ctx.moveTo(plot.x, plot.y);
  ctx.lineTo(plot.x, plot.y + plot.height);
  ctx.lineTo(plot.x + plot.width, plot.y + plot.height);
  ctx.stroke();

  for (let i = 0; i <= 5; i += 1) {
    const xValue = (maxX / 5) * i;
    const x = plot.x + (plot.width / 5) * i;
    const label = xValue.toFixed(1);
    const width = ctx.measureText(label).width;
    ctx.fillText(label, x - width / 2, plot.y + plot.height + 24);
  }

  for (let i = 0; i <= 5; i += 1) {
    const ratio = i / 5;
    const yValue = maxY - (maxY - minY) * ratio;
    const y = plot.y + plot.height * ratio;
    const label = yValue.toFixed(2);
    const width = ctx.measureText(label).width;
    ctx.fillText(label, plot.x - width - 12, y + 4);
  }

  ctx.fillStyle = "#ff6b35";
  ctx.font = "14px Outfit, sans-serif";
  const xWidth = ctx.measureText(xLabel).width;
  ctx.fillText(xLabel, plot.x + plot.width / 2 - xWidth / 2, canvas.height - 16);

  ctx.save();
  const yWidth = ctx.measureText(yLabel).width;
  ctx.translate(22, plot.y + plot.height / 2 + yWidth / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
  ctx.restore();
}

function drawSeries(ctx, plot, points, color, accessor, maxX, minY, maxY, fill = false, dash = [], dashOffset = 0) {
  const usable = points.filter((point) => {
    const value = accessor(point);
    return value !== null && Number.isFinite(value);
  });
  if (usable.length === 0) {
    return;
  }

  ctx.save();
  ctx.beginPath();
  usable.forEach((point, index) => {
    const value = accessor(point);
    const x = plot.x + (point.time / maxX) * plot.width;
    const y = plot.y + plot.height - ((value - minY) / Math.max(maxY - minY, 0.0001)) * plot.height;
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  if (fill) {
    const last = usable[usable.length - 1];
    const first = usable[0];
    const lastX = plot.x + (last.time / maxX) * plot.width;
    const firstX = plot.x + (first.time / maxX) * plot.width;
    ctx.lineTo(lastX, plot.y + plot.height);
    ctx.lineTo(firstX, plot.y + plot.height);
    ctx.closePath();
    const gradient = ctx.createLinearGradient(plot.x, plot.y, plot.x, plot.y + plot.height);
    gradient.addColorStop(0, `${color}22`);
    gradient.addColorStop(1, `${color}00`);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.beginPath();
    usable.forEach((point, index) => {
      const value = accessor(point);
      const x = plot.x + (point.time / maxX) * plot.width;
      const y = plot.y + plot.height - ((value - minY) / Math.max(maxY - minY, 0.0001)) * plot.height;
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
  }

  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4;
  ctx.setLineDash(dash);
  ctx.lineDashOffset = dashOffset;
  ctx.stroke();
  ctx.restore();
}

function seriesOverlap(points, accessorA, accessorB, tolerance = 0.0008) {
  let compared = 0;
  let closeCount = 0;

  points.forEach((point) => {
    const valueA = accessorA(point);
    const valueB = accessorB(point);
    if (!Number.isFinite(valueA) || !Number.isFinite(valueB)) {
      return;
    }
    compared += 1;
    if (Math.abs(valueA - valueB) <= tolerance) {
      closeCount += 1;
    }
  });

  return compared > 0 && closeCount / compared >= 0.9;
}

function drawCalloutLabel(ctx, text, anchorX, anchorY, boxX, boxY) {
  ctx.save();
  ctx.font = "13px Segoe UI";
  const width = ctx.measureText(text).width;
  const boxWidth = width + 16;
  const boxHeight = 24;

  ctx.strokeStyle = "rgba(206, 220, 234, 0.28)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(anchorX, anchorY);
  ctx.lineTo(boxX, boxY);
  ctx.stroke();

  ctx.fillStyle = "rgba(18, 25, 34, 0.96)";
  ctx.strokeStyle = "rgba(206, 220, 234, 0.16)";
  ctx.beginPath();
  ctx.roundRect(boxX - boxWidth / 2, boxY - boxHeight / 2, boxWidth, boxHeight, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#eef5fb";
  ctx.fillText(text, boxX - width / 2, boxY + 4);
  ctx.restore();
}

function drawPlotView() {
  const inputs = readInputs();
  const canvas = kineticsCanvas;
  const plot = { x: 108, y: 34, width: canvas.width - 156, height: canvas.height - 122 };
  const maxX = Math.max(state.maxGraphTime, state.elapsedTime + 1);
  const history = state.history;

  kineticsCtx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid(kineticsCtx, plot);

  const transformed = history
    .map((point) => getPrimarySeriesValue(state.graphMode, point))
    .filter((value) => value !== null && Number.isFinite(value));

  let minY = 0;
  let maxY = Math.max(
    ...history.map((point) => Math.max(point.reactants.A, point.reactants.B, point.products.primary, point.products.secondary)),
    inputs.a0,
    inputs.b0,
    0.1
  ) * 1.1;
  let yLabel = "Concentration (mol/L)";
  const speciesAPlain = inputs.speciesA;

  if (state.graphMode === "lnprimary") {
    minY = Math.min(...transformed, 0) - 0.2;
    maxY = Math.max(...transformed, 0.2) + 0.2;
    yLabel = `ln[${speciesAPlain}]`;
  } else if (state.graphMode === "inverseprimary") {
    minY = 0;
    maxY = Math.max(...transformed, 1) * 1.1;
    yLabel = `1/[${speciesAPlain}] (L/mol)`;
  }

  drawAxes(kineticsCtx, canvas, plot, maxY, minY, maxX, yLabel, "Time (s)");

  const reactantOverlap = getFamilyConfig(inputs).requiresB
    && seriesOverlap(history, (point) => point.reactants.A, (point) => point.reactants.B);
  const productOverlap = getFamilyConfig(inputs).secondaryProduct
    && seriesOverlap(history, (point) => point.products.primary, (point) => point.products.secondary);

  if (state.graphMode === "primary") {
    drawSeries(kineticsCtx, plot, history, traceColors.reactantA, (point) => point.reactants.A, maxX, minY, maxY, true, reactantOverlap ? [10, 10] : [], 0);
    if (getFamilyConfig(inputs).requiresB) {
      drawSeries(kineticsCtx, plot, history, traceColors.reactantB, (point) => point.reactants.B, maxX, minY, maxY, false, reactantOverlap ? [10, 10] : [], reactantOverlap ? 10 : 0);
    }
    drawSeries(kineticsCtx, plot, history, traceColors.productA, (point) => point.products.primary, maxX, minY, maxY, false, productOverlap ? [10, 10] : [], 0);
    if (getFamilyConfig(inputs).secondaryProduct) {
      drawSeries(kineticsCtx, plot, history, traceColors.productB, (point) => point.products.secondary, maxX, minY, maxY, false, productOverlap ? [10, 10] : [], productOverlap ? 10 : 0);
    }
  } else if (state.graphMode === "reactants") {
    drawSeries(kineticsCtx, plot, history, traceColors.reactantA, (point) => point.reactants.A, maxX, minY, maxY, false, reactantOverlap ? [10, 10] : [], 0);
    if (getFamilyConfig(inputs).requiresB) {
      drawSeries(kineticsCtx, plot, history, traceColors.reactantB, (point) => point.reactants.B, maxX, minY, maxY, false, reactantOverlap ? [10, 10] : [], reactantOverlap ? 10 : 0);
    }
  } else if (state.graphMode === "products") {
    drawSeries(kineticsCtx, plot, history, traceColors.productA, (point) => point.products.primary, maxX, minY, maxY, false, productOverlap ? [10, 10] : [], 0);
    if (getFamilyConfig(inputs).secondaryProduct) {
      drawSeries(kineticsCtx, plot, history, traceColors.productB, (point) => point.products.secondary, maxX, minY, maxY, false, productOverlap ? [10, 10] : [], productOverlap ? 10 : 0);
    }
  } else {
    drawSeries(kineticsCtx, plot, history, traceColors.reactantA, (point) => getPrimarySeriesValue(state.graphMode, point), maxX, minY, maxY);
  }
}

function createParticleSeeds() {
  state.particleSeed = Array.from({ length: PARTICLE_COUNT }, (_, index) => ({
    orbit: 90 + Math.random() * 280,
    angle: Math.random() * Math.PI * 2,
    speed: 0.18 + Math.random() * 0.5,
    depth: 0.3 + Math.random() * 0.9,
    offsetY: -70 + Math.random() * 180,
    drift: -60 + Math.random() * 120,
    size: 11 + Math.random() * 15,
    phase: Math.random() * Math.PI * 2,
    pairGroup: Math.floor(index / 2),
    collisionBiasX: -150 + Math.random() * 300,
    collisionBiasY: -50 + Math.random() * 120,
    node: buildParticleNode()
  }));
}

function buildParticleNode() {
  const node = document.createElement("div");
  node.className = "particle reactant";
  particleLayer.appendChild(node);
  return node;
}

function renderParticles() {
  if (state.particleSeed.length === 0) {
    createParticleSeeds();
  }

  const inputs = readInputs();
  const snapshot = computeSnapshot(inputs, state.elapsedTime);

  state.particleSeed.forEach((particle, index) => {
    const threshold = index / state.particleSeed.length;
    const angle = particle.angle + state.elapsedTime * particle.speed;
    const radius = particle.orbit * (0.8 + 0.2 * Math.sin(state.elapsedTime * 0.6 + particle.phase));
    let x = Math.cos(angle) * radius * 0.55 + particle.drift * Math.sin(angle * 0.6);
    let y = Math.sin(angle) * radius * 0.18 + particle.offsetY;
    const scale = 0.55 + particle.depth * 0.75;
    const blur = Math.max(0, (1 - particle.depth) * 1.6);
    const opacity = 0.45 + particle.depth * 0.42;
    const pairPhase = (state.elapsedTime * 0.35 + particle.pairGroup * 0.19 + particle.phase) % 1;
    const pairHubX = particle.collisionBiasX * (0.65 + 0.2 * Math.sin(particle.phase));
    const pairHubY = particle.collisionBiasY;
    const colliding = pairPhase > 0.38 && pairPhase < 0.56;
    const reactionProgress = snapshot.conversion > threshold ? Math.min(1, (snapshot.conversion - threshold) * 3.8) : 0;

    let particleClass = "reactant";
    if (inputs.family === "parallel") {
      particleClass = snapshot.conversion < threshold
        ? "reactant"
        : threshold < inputs.branchRatio
          ? "product"
          : "product-alt";
    } else if (inputs.family === "bimolecular") {
      particleClass = snapshot.conversion < threshold ? (index % 2 === 0 ? "reactant" : "reactant-b") : "product";
    } else {
      particleClass = snapshot.conversion < threshold ? "reactant" : "product";
    }

    if (reactionProgress > 0 && colliding) {
      const pull = 0.72 + reactionProgress * 0.22;
      x = x * (1 - pull) + pairHubX * pull;
      y = y * (1 - pull) + pairHubY * pull;
    } else if (reactionProgress > 0.16) {
      const disperse = Math.min(1, reactionProgress);
      x += (x - pairHubX) * 0.18 * disperse;
      y += (y - pairHubY) * 0.12 * disperse;
    }

    particle.node.className = `particle ${particleClass}${colliding && reactionProgress > 0 ? " colliding" : ""}`;
    particle.node.style.width = `${particle.size * scale}px`;
    particle.node.style.height = `${particle.size * scale}px`;
    particle.node.style.opacity = opacity.toFixed(2);
    particle.node.style.filter = `blur(${blur.toFixed(2)}px)`;
    particle.node.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${scale.toFixed(2)})`;
  });
}

function drawEnergyProfile() {
  const inputs = readInputs();
  const snapshot = computeSnapshot(inputs, state.elapsedTime);
  const canvas = energyCanvas;
  const plot = { x: 114, y: 46, width: canvas.width - 178, height: canvas.height - 134 };
  const reactantLevel = 26;
  const productLevel = inputs.family === "reversible" ? 22 : inputs.family === "parallel" ? 16 : 14;
  const barrier = snapshot.effectiveActivationEnergyJ / 1000;
  const peakLevel = reactantLevel + barrier * 0.52;
  const uncatalyzedPeak = reactantLevel + inputs.activationEnergyKJ * 0.52;
  const reversePeak = inputs.family === "reversible" ? productLevel + (barrier * 0.36) : 0;
  const maxY = Math.max(peakLevel + 18, uncatalyzedPeak + 18, reversePeak + 18);

  energyCtx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid(energyCtx, plot, 6, 5);
  drawAxes(energyCtx, canvas, plot, maxY, 0, 1, "Potential Energy (kJ/mol)", "Reaction Coordinate");

  const x0 = plot.x + 12;
  const x1 = plot.x + plot.width * 0.35;
  const x2 = plot.x + plot.width * 0.6;
  const x3 = plot.x + plot.width - 12;
  const yFromEnergy = (energy) => plot.y + plot.height - (energy / maxY) * plot.height;
  const reactantY = yFromEnergy(reactantLevel);
  const productY = yFromEnergy(productLevel);
  const peakY = yFromEnergy(peakLevel);
  const uncatalyzedY = yFromEnergy(uncatalyzedPeak);
  const bracketX = x2;

  if (state.catalystEnabled) {
    energyCtx.save();
    energyCtx.strokeStyle = "rgba(207, 127, 127, 0.42)";
    energyCtx.setLineDash([8, 8]);
    energyCtx.beginPath();
    energyCtx.moveTo(x0, reactantY);
    energyCtx.bezierCurveTo(x1 - 60, reactantY - 8, x2 - 80, uncatalyzedY, x2, uncatalyzedY);
    energyCtx.bezierCurveTo(x2 + 40, uncatalyzedY, x3 - 60, productY - 8, x3, productY);
    energyCtx.stroke();
    energyCtx.restore();
  }

  energyCtx.save();
  energyCtx.beginPath();
  energyCtx.moveTo(x0, reactantY);
  energyCtx.bezierCurveTo(x1, reactantY - 18, x2 - 100, peakY, x2, peakY);
  energyCtx.bezierCurveTo(x2 + 70, peakY, x3 - 90, productY - 8, x3, productY);
  energyCtx.strokeStyle = "#d6b16f";
  energyCtx.lineWidth = 3;
  energyCtx.stroke();
  energyCtx.restore();

  energyCtx.save();
  energyCtx.strokeStyle = "rgba(214, 177, 111, 0.9)";
  energyCtx.lineWidth = 1.8;
  const bracketTopY = peakY + 10;
  energyCtx.beginPath();
  energyCtx.moveTo(bracketX, bracketTopY);
  energyCtx.lineTo(bracketX, reactantY);
  energyCtx.moveTo(bracketX - 8, bracketTopY);
  energyCtx.lineTo(bracketX + 8, bracketTopY);
  energyCtx.moveTo(bracketX - 8, reactantY);
  energyCtx.lineTo(bracketX + 8, reactantY);
  energyCtx.stroke();
  energyCtx.restore();

  if (inputs.family === "reversible") {
    const reversePeakY = yFromEnergy(reversePeak);
    energyCtx.save();
    energyCtx.beginPath();
    energyCtx.moveTo(x3, productY);
    energyCtx.bezierCurveTo(x3 - 70, productY - 14, x2 + 40, reversePeakY, x2 - 10, peakY + 18);
    energyCtx.strokeStyle = "#7db0cf";
    energyCtx.lineWidth = 2.2;
    energyCtx.stroke();
    energyCtx.restore();
  }

  drawCalloutLabel(energyCtx, inputs.speciesA, x0 + 10, reactantY, x0 + 62, reactantY - 34);
  drawCalloutLabel(energyCtx, "Transition state", x2, peakY, Math.min(plot.x + plot.width - 94, x2 + 110), Math.max(plot.y + 26, peakY - 50));
  drawCalloutLabel(energyCtx, inputs.productPrimary, x3 - 8, productY, x3 - 58, productY - 36);
  drawCalloutLabel(
    energyCtx,
    `E_a,eff = ${formatNumber(barrier, 1)} kJ/mol`,
    bracketX,
    (reactantY + bracketTopY) / 2,
    Math.min(plot.x + plot.width - 116, x2 + 132),
    Math.min(plot.y + plot.height - 26, peakY + 44)
  );
  if (inputs.family === "reversible") {
    drawCalloutLabel(energyCtx, "Reverse pathway", x2 + 12, yFromEnergy(reversePeak), Math.max(plot.x + 120, x2 - 90), Math.max(plot.y + 28, yFromEnergy(reversePeak) - 34));
  }
}

function drawComparisonLab() {
  const inputs = readInputs();
  const canvas = comparisonCanvas;
  const plot = { x: 108, y: 34, width: canvas.width - 156, height: canvas.height - 122 };
  const maxX = Math.max(state.maxGraphTime, state.elapsedTime + 1);
  const sampleCount = 90;
  const maxY = Math.max(inputs.a0 * 1.1, inputs.b0 * 1.1, 1);

  comparisonCtx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid(comparisonCtx, plot);
  drawAxes(comparisonCtx, canvas, plot, maxY, 0, maxX, `${inputs.speciesA} (mol/L)`, "Time (s)");

  const seriesByOrder = ["zero", "first", "second"].map((order) => {
    const scenarioInputs = { ...inputs, order };
    return {
      order,
      series: Array.from({ length: sampleCount + 1 }, (_, index) => {
        const time = (maxX / sampleCount) * index;
        return computeSnapshot(scenarioInputs, time);
      })
    };
  });

  seriesByOrder.forEach(({ order, series }) => {
    drawSeries(comparisonCtx, plot, series, comparisonColors[order], (point) => point.reactants.A, maxX, 0, maxY);
  });

  comparisonLegend.innerHTML = seriesByOrder
    .map(({ order }) => buildLegendPill(comparisonColors[order], orderDefinitions[order].label))
    .join("");
}

function renderAll() {
  const inputs = readInputs();
  drawPlotView();
  renderGraphLegend(inputs);
  drawEnergyProfile();
  drawComparisonLab();
  renderParticles();
}

function animationFrame(timestamp) {
  if (!state.running) {
    state.lastTimestamp = timestamp;
    renderAll();
    return;
  }

  if (state.lastTimestamp === null) {
    state.lastTimestamp = timestamp;
  }

  const deltaSeconds = Math.min((timestamp - state.lastTimestamp) / 1000, 0.05);
  state.lastTimestamp = timestamp;
  updateSimulation(deltaSeconds);
  renderAll();
  requestAnimationFrame(animationFrame);
}

function wireRangePair(rangeInput, numberInput, digits, callback, minFallback = 0) {
  rangeInput.addEventListener("input", () => {
    numberInput.value = rangeInput.value;
    callback();
  });
  numberInput.addEventListener("input", () => {
    const parsed = Number.parseFloat(numberInput.value);
    if (Number.isFinite(parsed)) {
      const min = Number.parseFloat(numberInput.min || String(minFallback));
      const max = Number.parseFloat(numberInput.max || String(Number.POSITIVE_INFINITY));
      const clamped = Math.min(max, Math.max(min, parsed));
      rangeInput.value = digits === 0 ? String(Math.round(clamped)) : clamped.toFixed(digits);
    }
  });
  const commit = () => {
    const min = Number.parseFloat(numberInput.min || String(minFallback));
    const max = Number.parseFloat(numberInput.max || String(Number.POSITIVE_INFINITY));
    const value = clampNumber(numberInput.value, min, min, max);
    setRangePair(rangeInput, numberInput, value, digits);
    callback();
  };
  numberInput.addEventListener("change", commit);
  numberInput.addEventListener("blur", commit);
}

function commitNumberField(input, fallback, min, max, digits = 2) {
  input.addEventListener("change", () => {
    input.value = clampNumber(input.value, fallback, min, max).toFixed(digits);
    resetAndPause();
  });
  input.addEventListener("blur", () => {
    input.value = clampNumber(input.value, fallback, min, max).toFixed(digits);
    resetAndPause();
  });
}

function commitIntegerField(input, fallback, min, max) {
  const commit = () => {
    input.value = String(clampInteger(input.value, fallback, min, max));
    resetAndPause();
  };
  input.addEventListener("change", commit);
  input.addEventListener("blur", commit);
}

function commitTextField(input, fallback) {
  const commit = () => {
    input.value = sanitizeSpeciesName(input.value, fallback);
    resetAndPause();
  };
  input.addEventListener("change", commit);
  input.addEventListener("blur", commit);
}

function resetAndPause() {
  state.running = false;
  rebuildHistory();
}

primaryNavButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.activeView = button.dataset.view;
    updatePrimaryNav();
    renderAll();
  });
});

homeLaunchButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.activeView = button.dataset.goView;
    updatePrimaryNav();
    renderAll();
  });
});

reportBugButton.addEventListener("click", openBugModal);
viewReportsButton.addEventListener("click", () => {
  setReportsDrawerOpen(!state.reportsDrawerOpen);
});
closeReportsButton.addEventListener("click", () => {
  setReportsDrawerOpen(false);
});
reportsList.addEventListener("click", async (event) => {
  const retryBtn = event.target.closest(".retry-bug-button");
  if (!retryBtn) {
    return;
  }
  const bugId = retryBtn.dataset.id;
  const report = state.bugReports.find((r) => r.id === bugId);
  if (!report) {
    return;
  }

  retryBtn.disabled = true;
  retryBtn.textContent = "Sending...";

  const submitResult = await submitBugReportToServer(report);
  report.delivered = submitResult.delivered;
  saveBugReports();
  renderBugReports();

  if (!submitResult.delivered) {
    const statusSpan = document.createElement("span");
    statusSpan.className = "retry-error-message";
    statusSpan.style.color = "var(--danger)";
    statusSpan.style.fontSize = "0.85rem";
    statusSpan.style.marginLeft = "10px";
    statusSpan.textContent = submitResult.message;
    retryBtn.parentNode.appendChild(statusSpan);
    retryBtn.textContent = "Send to Server";
    retryBtn.disabled = false;
    window.setTimeout(() => statusSpan.remove(), 4000);
  }
});
closeBugModalButton.addEventListener("click", closeBugModal);
cancelBugModalButton.addEventListener("click", closeBugModal);
bugModal.addEventListener("click", (event) => {
  if (event.target === bugModal) {
    closeBugModal();
  }
});
document.addEventListener("focusin", rememberSelectedElement);
document.addEventListener("click", rememberSelectedElement);
bugReportForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const submitBtn = bugReportForm.querySelector('button[type="submit"]');
  const cancelBtn = document.getElementById("cancelBugModalButton");
  const closeBtn = document.getElementById("closeBugModalButton");

  const originalSubmitText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";
  cancelBtn.disabled = true;
  closeBtn.disabled = true;

  const report = {
    id: `bug-${Date.now()}`,
    title: bugTitleInput.value.trim(),
    description: bugDescriptionInput.value.trim(),
    message: bugDescriptionInput.value.trim(),
    severity: bugSeveritySelect.value,
    contact: bugContactInput.value.trim(),
    selectedElement: lastSelectedElementLabel,
    pageUrl: window.location.href,
    userAgent: window.navigator.userAgent,
    createdAt: new Date().toISOString(),
    delivered: false
  };

  state.bugReports.unshift(report);
  saveBugReports();
  renderBugReports();

  const submitResult = await submitBugReportToServer(report);
  report.delivered = submitResult.delivered;
  saveBugReports();
  renderBugReports();

  bugFormFeedback.textContent = submitResult.message;
  bugFormFeedback.hidden = false;

  if (submitResult.delivered) {
    bugFormFeedback.classList.remove("error");
    bugReportForm.reset();
    bugSeveritySelect.value = "medium";

    window.setTimeout(() => {
      closeBugModal();
      bugFormFeedback.hidden = true;
      submitBtn.disabled = false;
      submitBtn.textContent = originalSubmitText;
      cancelBtn.disabled = false;
      closeBtn.disabled = false;
    }, 1500);
  } else {
    bugFormFeedback.classList.add("error");
    submitBtn.disabled = false;
    submitBtn.textContent = originalSubmitText;
    cancelBtn.disabled = false;
    closeBtn.disabled = false;
  }
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!bugModal.hidden) {
      closeBugModal();
    }
    if (state.reportsDrawerOpen) {
      setReportsDrawerOpen(false);
    }
  }
});

graphModeGroup.addEventListener("click", (event) => {
  const button = event.target.closest(".segment");
  if (!button) {
    return;
  }
  state.graphMode = button.dataset.graphMode;
  updateGraphModeButtons();
  renderAll();
});

reactionFamilySelect.addEventListener("change", resetAndPause);
reactionTypeSelect.addEventListener("change", resetAndPause);
reactionOrderBSelect.addEventListener("change", resetAndPause);
commitIntegerField(stoichAInput, 1, 1, 9);
commitIntegerField(stoichBInput, 1, 1, 9);
commitIntegerField(stoichPInput, 1, 1, 9);
commitIntegerField(stoichCInput, 1, 1, 9);
commitTextField(speciesANameInput, "A");
commitTextField(speciesBNameInput, "B");
commitTextField(productPrimaryNameInput, "P");
commitTextField(productSecondaryNameInput, "C");
commitNumberField(initialConcentrationInput, 1, 0.01, 10, 2);
commitNumberField(initialConcentrationBInput, 1, 0.01, 10, 2);
wireRangePair(rateConstantRange, rateConstantNumber, 2, resetAndPause, 0.01);
wireRangePair(reverseRateConstantRange, reverseRateConstantNumber, 2, resetAndPause, 0);
wireRangePair(branchRatioRange, branchRatioNumber, 0, resetAndPause, 0);
wireRangePair(temperatureRange, temperatureNumber, 0, resetAndPause, 260);
wireRangePair(activationEnergyRange, activationEnergyNumber, 0, resetAndPause, 20);
wireRangePair(catalystStrengthRange, catalystStrengthNumber, 0, resetAndPause, 0);
wireRangePair(autoStopDelayRange, autoStopDelayNumber, 0, resetAndPause, 0);

catalystToggle.addEventListener("click", () => {
  state.catalystEnabled = !state.catalystEnabled;
  resetAndPause();
});

startButton.addEventListener("click", () => {
  if (!state.running) {
    state.running = true;
    state.lastTimestamp = null;
    requestAnimationFrame(animationFrame);
  }
});

pauseButton.addEventListener("click", () => {
  state.running = false;
  refreshUI();
});

resetButton.addEventListener("click", resetAndPause);

window.addEventListener("resize", renderAll);

state.bugReports = loadBugReports();
rebuildHistory();
updatePrimaryNav();
renderBugReports();
