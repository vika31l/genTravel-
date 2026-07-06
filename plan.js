// Gen.T trip planner — wizard state, one-question-at-a-time flow, and
// i18n-aware results filtering/rendering.

const state = {
  direction: null,
  destinations: [],
  destinationOther: "",
  length: null,
  budget: null,
  styles: [],
  group: null
};

const filterState = {
  maxPrice: 8000,
  styles: [],
  destinations: []
};

const SUB_QUESTIONS = ["destinations", "length", "budget", "styles", "group"];
let subIndex = 0;
const MAX_DESTINATIONS = 3;

function currentLang(){
  return localStorage.getItem("gent-lang") || "en";
}

function t(key, fallback){
  const text = i18nText(key, currentLang());
  return text !== null && text !== undefined ? text : (fallback || key);
}

/* ---------- STEP 1: DIRECTION ---------- */
function selectDirection(dir){
  state.direction = dir;
  state.destinations = [];
  state.destinationOther = "";
  document.querySelectorAll(".direction-card").forEach(card => {
    card.classList.toggle("selected", card.dataset.direction === dir);
  });
  document.getElementById("toStep2Btn").disabled = false;
}

/* ---------- STEP 2: ONE QUESTION AT A TIME ---------- */
function toggleSingle(el, group){
  const row = el.closest(".chip-row");
  row.querySelectorAll(".chip").forEach(c => c.classList.remove("selected"));
  el.classList.add("selected");
  state[group] = el.dataset.value;
  updateSubqNextState();
}

function toggleMulti(el, group){
  const value = el.dataset.value;
  el.classList.toggle("selected");
  if (el.classList.contains("selected")){
    if (!state[group].includes(value)) state[group].push(value);
  } else {
    state[group] = state[group].filter(v => v !== value);
  }
  updateSubqNextState();
}

function toggleDestination(el){
  const value = el.dataset.value;
  const isSelected = el.classList.contains("selected");
  const maxNote = document.getElementById("destMaxNote");

  if (isSelected){
    el.classList.remove("selected");
    state.destinations = state.destinations.filter(v => v !== value);
    if (value === "other"){
      document.getElementById("destOtherWrap").style.display = "none";
      state.destinationOther = "";
      document.getElementById("destOtherInput").value = "";
    }
    maxNote.style.display = "none";
  } else {
    if (state.destinations.length >= MAX_DESTINATIONS){
      maxNote.style.display = "block";
      return;
    }
    el.classList.add("selected");
    state.destinations.push(value);
    if (value === "other"){
      document.getElementById("destOtherWrap").style.display = "block";
      document.getElementById("destOtherInput").focus();
    }
    maxNote.style.display = "none";
  }
  updateSubqNextState();
}

function onDestOtherInput(){
  state.destinationOther = document.getElementById("destOtherInput").value;
  updateSubqNextState();
}

function setupDestinationsQuestion(){
  const inboundRow = document.getElementById("destRowInbound");
  const outboundRow = document.getElementById("destRowOutbound");
  const isInbound = state.direction === "inbound";
  inboundRow.style.display = isInbound ? "flex" : "none";
  outboundRow.style.display = isInbound ? "none" : "flex";

  document.querySelectorAll("#subq-destinations .chip").forEach(chip => {
    chip.classList.toggle("selected", state.destinations.includes(chip.dataset.value));
  });
  document.getElementById("destOtherWrap").style.display = state.destinations.includes("other") ? "block" : "none";
  document.getElementById("destOtherInput").value = state.destinationOther;
  document.getElementById("destMaxNote").style.display = "none";
}

function updateSubqNextState(){
  const key = SUB_QUESTIONS[subIndex];
  const nextBtn = document.getElementById("subqNextBtn");
  const isLast = subIndex === SUB_QUESTIONS.length - 1;
  nextBtn.textContent = isLast ? t("plan.seeItineraries") : t("plan.continue");

  if (key === "styles"){
    nextBtn.disabled = false; // optional question
  } else if (key === "destinations"){
    const hasDestination = state.destinations.length > 0;
    const otherOk = state.destinations.includes("other") ? state.destinationOther.trim().length > 0 : true;
    nextBtn.disabled = !(hasDestination && otherOk);
  } else {
    nextBtn.disabled = !state[key];
  }
}

function renderSubqProgress(){
  const total = SUB_QUESTIONS.length;
  const template = t("plan.progress", "Question {n} of {total}");
  document.getElementById("subqProgress").textContent =
    template.replace("{n}", subIndex + 1).replace("{total}", total);
}

function showSubQuestion(index){
  subIndex = index;
  document.querySelectorAll(".sub-question").forEach(el => {
    el.style.display = Number(el.dataset.subIndex) === index ? "block" : "none";
  });
  if (SUB_QUESTIONS[index] === "destinations"){
    setupDestinationsQuestion();
  }
  renderSubqProgress();
  updateSubqNextState();
  window.scrollTo({ top: document.querySelector(".journeys").offsetTop - 90, behavior: "smooth" });
}

function subStepNext(){
  if (subIndex < SUB_QUESTIONS.length - 1){
    showSubQuestion(subIndex + 1);
  } else {
    generateResults();
  }
}

function subStepBack(){
  if (subIndex > 0){
    showSubQuestion(subIndex - 1);
  } else {
    goToStep(1);
  }
}

/* ---------- STEP NAVIGATION ---------- */
function goToStep(step){
  [1,2,3].forEach(n => {
    document.getElementById("panel-" + n).classList.toggle("active", n === step);
    const label = document.getElementById("steplabel-" + n);
    label.classList.remove("current", "done");
    if (n === step) label.classList.add("current");
    else if (n < step) label.classList.add("done");
  });
  if (step === 2){
    showSubQuestion(0);
  }
  window.scrollTo({ top: document.querySelector(".journeys").offsetTop - 90, behavior: "smooth" });
}

/* ---------- STEP 3: RESULTS ---------- */
const STYLE_KEYS = ["culture", "nature", "relaxation", "food", "luxury"];

function styleLabel(key){
  const map = {
    culture: "plan.q.styles.culture",
    nature: "plan.q.styles.nature",
    relaxation: "plan.q.styles.relaxation",
    food: "plan.q.styles.food",
    luxury: "plan.q.styles.luxury",
    adventure: "plan.q.styles.nature"
  };
  return t(map[key] || "", key);
}

function generateResults(){
  const budgetCeilings = { 1: 2000, 2: 4000, 3: 6000, 4: 8000 };
  filterState.maxPrice = budgetCeilings[state.budget] || 8000;
  filterState.styles = [...state.styles];
  filterState.destinations = state.destinations.filter(v => v !== "other");

  const maxPriceInput = document.getElementById("maxPrice");
  maxPriceInput.value = filterState.maxPrice;
  document.getElementById("maxPriceLabel").textContent = "$" + filterState.maxPrice.toLocaleString();

  buildFilterStyleChips();

  maxPriceInput.oninput = () => {
    document.getElementById("maxPriceLabel").textContent = "$" + Number(maxPriceInput.value).toLocaleString();
    renderResults();
  };

  goToStep(3);
  renderResults();
}

function buildFilterStyleChips(){
  const filterStylesEl = document.getElementById("filterStyles");
  filterStylesEl.innerHTML = "";
  STYLE_KEYS.forEach(key => {
    const chip = document.createElement("div");
    chip.className = "filter-chip" + (filterState.styles.includes(key) ? " selected" : "");
    chip.textContent = styleLabel(key);
    chip.dataset.value = key;
    chip.onclick = () => {
      chip.classList.toggle("selected");
      if (chip.classList.contains("selected")){
        if (!filterState.styles.includes(key)) filterState.styles.push(key);
      } else {
        filterState.styles = filterState.styles.filter(v => v !== key);
      }
      renderResults();
    };
    filterStylesEl.appendChild(chip);
  });
}

function renderResults(){
  const maxPriceInput = document.getElementById("maxPrice");
  const maxPrice = Number(maxPriceInput.value);
  document.getElementById("maxPriceLabel").textContent = "$" + maxPrice.toLocaleString();
  const sortMode = document.getElementById("sortSelect").value;

  const matches = TOURS.filter(tour => tour.direction === state.direction);
  const exactLength = matches.filter(tour => lengthBucket(tour.days) === state.length);

  function computeFiltered(includeLength, includeDest, includeStyle){
    let pool = includeLength && exactLength.length ? exactLength : matches;
    if (includeDest && filterState.destinations.length){
      pool = pool.filter(tour => tour.destinations && tour.destinations.some(d => filterState.destinations.includes(d)));
    }
    if (includeStyle && filterState.styles.length){
      pool = pool.filter(tour => tour.styles.some(s => filterState.styles.includes(s)));
    }
    return pool.filter(tour => tourTotal(tour) <= maxPrice);
  }

  let priced = computeFiltered(true, true, true);
  let relaxedKey = "";
  if (priced.length === 0){
    priced = computeFiltered(true, true, false);
    relaxedKey = "plan.results.relaxedStyle";
  }
  if (priced.length === 0){
    priced = computeFiltered(true, false, false);
    relaxedKey = "plan.results.relaxedDestination";
  }
  if (priced.length === 0){
    priced = computeFiltered(false, false, false);
    relaxedKey = "plan.results.relaxedLength";
  }
  if (priced.length === 0){
    priced = matches;
    relaxedKey = "plan.results.relaxedAll";
  }

  priced.sort((a, b) => {
    if (sortMode === "price-asc") return tourTotal(a) - tourTotal(b);
    if (sortMode === "price-desc") return tourTotal(b) - tourTotal(a);
    if (sortMode === "days-asc") return a.days - b.days;
    if (sortMode === "days-desc") return b.days - a.days;
    return 0;
  });

  const countEl = document.getElementById("resultsCount");
  const matchSuffix = priced.length === 1 ? t("plan.results.match.one") : t("plan.results.match.many");
  countEl.textContent = priced.length + " " + matchSuffix;
  if (relaxedKey) countEl.textContent += "  —  " + t(relaxedKey);

  const listEl = document.getElementById("resultsList");
  listEl.innerHTML = "";

  if (priced.length === 0){
    listEl.innerHTML = '<div class="no-results">' + t("plan.results.noResults") + '</div>';
    return;
  }

  const daysLabel = t("tag.days");
  const perPersonLabel = t("plan.results.perPerson");
  const requestLabel = t("plan.results.request");

  priced.forEach(tour => {
    const total = tourTotal(tour);
    const title = t("tour." + tour.id + ".title", tour.title);
    const card = document.createElement("div");
    card.className = "result-card";
    card.innerHTML = `
      <div class="result-card-top">
        <div>
          <div class="result-code">${tour.code}</div>
          <h3>${title}</h3>
          <div class="result-tags">
            <span class="result-tag">${tour.days} ${daysLabel}</span>
            ${tour.styles.map(s => `<span class="result-tag">${styleLabel(s).toUpperCase()}</span>`).join("")}
          </div>
        </div>
        <div class="result-total">
          <div class="amount">$${total.toLocaleString()}</div>
          <div class="label">${perPersonLabel}</div>
        </div>
      </div>
      <p class="result-desc">${tour.description}</p>
      <div class="cost-breakdown">
        <div class="cost-item"><div class="k">${t("cost.flight")}</div><div class="v">$${tour.costs.flight.toLocaleString()}</div></div>
        <div class="cost-item"><div class="k">${t("cost.hotel")}</div><div class="v">$${tour.costs.hotel.toLocaleString()}</div></div>
        <div class="cost-item"><div class="k">${t("cost.transfers")}</div><div class="v">$${tour.costs.transfer.toLocaleString()}</div></div>
        <div class="cost-item"><div class="k">${t("cost.insurance")}</div><div class="v">$${tour.costs.insurance.toLocaleString()}</div></div>
        <div class="cost-item"><div class="k">${t("cost.visa")}</div><div class="v">$${tour.costs.visa.toLocaleString()}</div></div>
      </div>
      <div class="result-actions">
        <a class="btn-primary-btn" style="display:inline-block; text-decoration:none;" href="contact.html?tour=${encodeURIComponent(title)}${state.destinationOther ? "&other=" + encodeURIComponent(state.destinationOther) : ""}">${requestLabel}</a>
      </div>
    `;
    listEl.appendChild(card);
  });
}

/* ---------- RE-RENDER ON LANGUAGE CHANGE ---------- */
document.addEventListener("gent-lang-changed", () => {
  const panel2Active = document.getElementById("panel-2").classList.contains("active");
  const panel3Active = document.getElementById("panel-3").classList.contains("active");
  if (panel2Active){
    renderSubqProgress();
    updateSubqNextState();
  }
  if (panel3Active){
    buildFilterStyleChips();
    renderResults();
  }
});
