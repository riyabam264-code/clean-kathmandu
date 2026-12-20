const CATEGORIES = [
  "Household waste collection",
  "Recyclable waste pickup",
  "Recycling and scrap collection",
  "Doorstep scrap pickup",
  "Scrap buyer and recycling pickup",
  "Paper and scrap recycling",
  "Municipal waste office",
  "Textile upcycling and recycling",
  "Solid waste management service",
  "Waste service organisation",
  "Household recycling pickup",
  "Recycling centre"
];

const STORAGE_KEYS = { favourites: "cleanKtm_favourites", added: "cleanKtm_added", dark: "cleanKtm_dark" };
const state = { records: [], favourites: [], query: "", category: "all", sort: "desc", favouritesOnly: false };
const $ = (id) => document.getElementById(id);
const cardsEl = $("cards"), messageEl = $("message"), summaryEl = $("summary"), chartEl = $("chart");

const readStore = (key, fallback = []) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(fallback) ? (Array.isArray(value) ? value : fallback) : (value ?? fallback);
  } catch {
    return fallback;
  }
};
const writeStore = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { showMessage("This browser could not save the changes. Check its storage settings."); }
};
const escapeHTML = (value) => String(value ?? "").replace(/[&<>\"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
}[character]));

const matchesSearch = ({ name, area, municipality, category, service }) =>
  `${name} ${area} ${municipality} ${category} ${service}`.toLowerCase().includes(state.query.trim().toLowerCase());
const matchesCategory = ({ category }) => state.category === "all" || category === state.category;
const matchesFavourite = ({ id }) => !state.favouritesOnly || state.favourites.includes(id);
const byReviewCount = (a, b) => {
  const aCount = Number.isFinite(a.reviewCount) ? a.reviewCount : null;
  const bCount = Number.isFinite(b.reviewCount) ? b.reviewCount : null;
  if (aCount === null) return 1;
  if (bCount === null) return -1;
  return state.sort === "asc" ? aCount - bCount : bCount - aCount;
};
const getVisibleRecords = () => state.records
  .filter(matchesSearch)
  .filter(matchesCategory)
  .filter(matchesFavourite)
  .sort(byReviewCount);

const cardHTML = ({ id, name, area, municipality, category, service, phone, hours, reviewCount, distanceKm, sourceUrl, verification }) => {
  const saved = state.favourites.includes(id);
  const phoneHTML = phone ? `<a href="tel:${escapeHTML(phone.replace(/[^\d+]/g, ""))}">${escapeHTML(phone)}</a>` : "Not listed";
  const distanceHTML = Number.isFinite(distanceKm) ? `${distanceKm.toFixed(1)} km from Pepsicola reference point` : "Distance not measured yet";
  return `<article class="card">
    <span class="tag">${escapeHTML(category)}</span>
    <span class="scope">${escapeHTML(municipality)}</span>
    <h3>${escapeHTML(name)}</h3>
    <p><strong>Area:</strong> ${escapeHTML(area)}</p>
    <p class="detail">${escapeHTML(service)}</p>
    <p><strong>Contact:</strong> ${phoneHTML}</p>
    <p class="detail"><strong>Hours:</strong> ${escapeHTML(hours || "Not confirmed")}</p>
    <p class="detail"><strong>Public listing reviews:</strong> ${Number.isFinite(reviewCount) ? reviewCount : "Not available"}</p>
    <p class="detail">${distanceHTML}</p>
    <p class="detail"><strong>Status:</strong> ${escapeHTML(verification || "Student update")}</p>
    <div class="card-actions">
      <button class="fav" type="button" data-id="${escapeHTML(id)}" aria-pressed="${saved}">${saved ? "Saved" : "Save favourite"}</button>
      ${sourceUrl ? `<a href="${escapeHTML(sourceUrl)}" target="_blank" rel="noreferrer">Check source ↗</a>` : ""}
    </div>
  </article>`;
};

const renderSummary = (visible) => {
  const stats = visible.reduce((total, { reviewCount }) => ({
    records: total.records + 1,
    reviews: total.reviews + (Number.isFinite(reviewCount) ? reviewCount : 0)
  }), { records: 0, reviews: 0 });
  const average = stats.records ? (stats.reviews / stats.records).toFixed(1) : "0";
  summaryEl.textContent = `Showing ${stats.records} of ${state.records.length} listings. Average public listing review count: ${average}.`;
};
const showMessage = (message) => { messageEl.textContent = message; messageEl.hidden = !message; };

const renderChart = (visible) => {
  const counts = visible.reduce((result, { category }) => {
    result[category] = (result[category] || 0) + 1;
    return result;
  }, {});
  const rows = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...rows.map(([, count]) => count));
  chartEl.innerHTML = rows.length ? rows.map(([category, count]) => `
    <div class="bar-row">
      <span>${escapeHTML(category)}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${(count / max) * 100}%"></div></div>
      <strong>${count}</strong>
    </div>`).join("") : "<p>No categories to display yet.</p>";
};

const render = () => {
  const visible = getVisibleRecords();
  cardsEl.innerHTML = visible.map(cardHTML).join("");
  cardsEl.setAttribute("aria-busy", "false");
  renderSummary(visible);
  renderChart(visible);
  showMessage(visible.length ? "" : "No services match your search. Try another word or select All categories.");
};

// One click listener handles favourites for every card (event delegation).
cardsEl.addEventListener("click", (event) => {
  const button = event.target.closest(".fav");
  if (!button) return;
  const rawId = button.dataset.id;
  const id = /^\d+$/.test(rawId) ? Number(rawId) : rawId;
  state.favourites = state.favourites.includes(id)
    ? state.favourites.filter((savedId) => savedId !== id)
    : [...state.favourites, id];
  writeStore(STORAGE_KEYS.favourites, state.favourites);
  render();
});

$("search").addEventListener("input", (event) => { state.query = event.target.value; render(); });
$("category").addEventListener("change", (event) => { state.category = event.target.value; render(); });
$("sort").addEventListener("change", (event) => { state.sort = event.target.value; render(); });
$("favOnly").addEventListener("change", (event) => { state.favouritesOnly = event.target.checked; render(); });

const fillCategories = () => {
  const options = CATEGORIES.map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  $("category").insertAdjacentHTML("beforeend", options);
  $("fCategory").insertAdjacentHTML("beforeend", options);
};

const errorTargets = {
  name: "eName", area: "eArea", municipality: "eMunicipality", category: "eCategory",
  phone: "ePhone", distanceKm: "eDistance", service: "eService", sourceType: "eSource",
  checkedAt: "eDate", sourceDetails: "eSourceDetails"
};
const validateRecord = (data) => ({
  name: data.name.length < 3 ? "Enter a name with at least 3 characters." : "",
  area: data.area.length < 2 ? "Enter the area or a nearby landmark." : "",
  municipality: data.municipality.length < 3 ? "Enter the ward or municipality." : "",
  category: CATEGORIES.includes(data.category) ? "" : "Choose a service category.",
  phone: data.phone && !/^[\d+\s()-]{7,30}$/.test(data.phone) ? "Enter a public contact number or leave it blank." : "",
  distanceKm: data.distanceKm !== "" && (!Number.isFinite(Number(data.distanceKm)) || Number(data.distanceKm) < 0 || Number(data.distanceKm) > 100) ? "Enter a distance from 0 to 100 km, or leave it blank." : "",
  service: data.service.length < 10 ? "Describe what you checked (at least 10 characters)." : "",
  sourceType: data.sourceType ? "" : "Choose how you checked the information.",
  checkedAt: data.checkedAt ? "" : "Enter the date you checked it.",
  sourceDetails: data.sourceDetails.length < 8 ? "Add a short note about your source." : ""
});

$("reportForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  Object.keys(data).forEach((key) => { data[key] = String(data[key] ?? "").trim(); });
  const errors = validateRecord(data);
  Object.entries(errors).forEach(([key, message]) => { $(errorTargets[key]).textContent = message; });
  if (Object.values(errors).some(Boolean)) {
    $("formMessage").textContent = "Please fix the marked fields before adding the record.";
    return;
  }
  const added = readStore(STORAGE_KEYS.added, []);
  const record = {
    id: `local-${Date.now()}`,
    name: data.name,
    area: data.area,
    municipality: data.municipality,
    category: data.category,
    service: data.service,
    phone: data.phone,
    hours: "Not confirmed",
    reviewCount: null,
    distanceKm: data.distanceKm === "" ? null : Number(data.distanceKm),
    sourceType: data.sourceType,
    sourceUrl: "",
    checkedAt: data.checkedAt,
    verification: "Added in this browser; move verified details to data.json before submission"
  };
  writeStore(STORAGE_KEYS.added, [...added, record]);
  state.records = [...state.records, record];
  event.currentTarget.reset();
  $("formMessage").textContent = "Record added in this browser. Remember to copy it into data.json and sources.md before submitting.";
  Object.values(errorTargets).forEach((id) => { $(id).textContent = ""; });
  render();
});

const themeButton = $("themeToggle");
themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  writeStore(STORAGE_KEYS.dark, isDark);
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
});

const init = async () => {
  fillCategories();
  state.favourites = readStore(STORAGE_KEYS.favourites, []);
  const savedDark = readStore(STORAGE_KEYS.dark, false);
  if (savedDark) document.body.classList.add("dark");
  themeButton.setAttribute("aria-pressed", String(savedDark));
  themeButton.textContent = savedDark ? "Light mode" : "Dark mode";
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.records)) throw new Error("The records array is missing.");
    state.records = [...data.records, ...readStore(STORAGE_KEYS.added, [])];
    render();
    showMessage("Public-source starter listings loaded. They still need direct checking; read sources.md before relying on them.");
  } catch (error) {
    cardsEl.setAttribute("aria-busy", "false");
    showMessage("The waste-service list could not be loaded. Open this folder with Live Server or check that data.json is present.");
  }
};
init();
