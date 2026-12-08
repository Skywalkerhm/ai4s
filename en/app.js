const state = {
  cases: [],
  activeCase: null,
  stepIndex: -1,
};

const els = {
  tabs: document.querySelector("#caseTabs"),
  target: document.querySelector("#demoTarget"),
  length: document.querySelector("#demoLength"),
  evidence: document.querySelector("#demoEvidence"),
  stages: document.querySelector("#stageList"),
  run: document.querySelector("#runDemo"),
  reset: document.querySelector("#resetDemo"),
  placeholder: document.querySelector("#resultPlaceholder"),
  placeholderTitle: document.querySelector("#resultPlaceholderTitle"),
  placeholderText: document.querySelector("#resultPlaceholderText"),
  stageResult: document.querySelector("#stageResult"),
  stageProgress: document.querySelector("#stageProgress"),
  stageResultStatus: document.querySelector("#stageResultStatus"),
  stageResultName: document.querySelector("#stageResultName"),
  stageResultDetail: document.querySelector("#stageResultDetail"),
  stageResultConclusion: document.querySelector("#stageResultConclusion"),
  stageResultHint: document.querySelector("#stageResultHint"),
  content: document.querySelector("#resultContent"),
  status: document.querySelector("#resultStatus"),
  title: document.querySelector("#resultTitle"),
  code: document.querySelector("#resultCode"),
  sequence: document.querySelector("#resultSequence"),
  metrics: document.querySelector("#resultMetrics"),
  note: document.querySelector("#resultNote"),
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderTabs() {
  els.tabs.innerHTML = state.cases.map((item, index) => `
    <button class="case-tab ${index === 0 ? "active" : ""}" type="button"
      data-case-id="${escapeHtml(item.id)}" aria-pressed="${index === 0}">
      <strong>${escapeHtml(item.pdb)}</strong>
      <span>${escapeHtml(item.label)}</span>
      <em></em>
    </button>
  `).join("");
  els.tabs.querySelectorAll(".case-tab").forEach((button) => {
    button.addEventListener("click", () => selectCase(button.dataset.caseId));
  });
}

function renderStages() {
  els.stages.innerHTML = state.activeCase.stages.map((stage, index) => `
    <li class="stage-item" data-stage-index="${index}" data-state="${escapeHtml(stage.result)}">
      <span class="stage-dot">${String(index + 1).padStart(2, "0")}</span>
      <span class="stage-copy">
        <strong>${escapeHtml(stage.name)}</strong>
        <small>${escapeHtml(stage.detail)}</small>
      </span>
      <span class="stage-state">QUEUED</span>
    </li>
  `).join("");
}

function selectCase(caseId) {
  state.activeCase = state.cases.find((item) => item.id === caseId) || state.cases[0];
  state.stepIndex = -1;
  els.tabs.querySelectorAll(".case-tab").forEach((button) => {
    const active = button.dataset.caseId === state.activeCase.id;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
    button.querySelector("em").textContent = active ? "●" : "";
  });
  els.target.textContent = state.activeCase.pdb;
  els.length.textContent = `${state.activeCase.length} aa`;
  els.evidence.textContent = state.activeCase.evidence;
  renderStages();
  resetReplay();
}

function resetReplay() {
  state.stepIndex = -1;
  els.placeholder.hidden = false;
  els.placeholderTitle.textContent = "Ready to replay";
  els.placeholderText.textContent = "Start the stepwise replay to inspect the decision path from public structure to experiment recommendation.";
  els.stageResult.hidden = true;
  els.content.hidden = true;
  els.run.disabled = false;
  els.reset.disabled = false;
  els.run.innerHTML = '<span class="run-icon">▶</span> Start replay';
  els.stages.querySelectorAll(".stage-item").forEach((item) => {
    item.classList.remove("done", "current");
    item.dataset.state = "QUEUED";
    item.querySelector(".stage-state").textContent = "QUEUED";
  });
}

function conclusion(status) {
  return {
    PASS: "This stage passed the current review criteria.",
    GENERATED: "A candidate was generated; generation alone does not authorize release.",
    LIMITED: "Only limited evidence can be formed from the available input.",
    REJECTED: "Independent review failed; the candidate is not advanced.",
    UNCERTAIN: "Formal calibration was not established.",
    TRACEABLE: "The result is traceable to a source and an explicit evidence boundary.",
  }[status] || "This stage has been recorded.";
}

function renderStep(index) {
  const stage = state.activeCase.stages[index];
  const last = index === state.activeCase.stages.length - 1;
  els.stages.querySelectorAll(".stage-item").forEach((item, itemIndex) => {
    const complete = itemIndex <= index;
    item.classList.toggle("done", complete);
    item.classList.toggle("current", itemIndex === index);
    item.dataset.state = complete ? state.activeCase.stages[itemIndex].result : "QUEUED";
    item.querySelector(".stage-state").textContent = complete ? state.activeCase.stages[itemIndex].result : "QUEUED";
  });
  els.placeholder.hidden = true;
  els.content.hidden = true;
  els.stageResult.hidden = false;
  els.stageResult.dataset.state = stage.result;
  els.stageProgress.textContent = `STEP ${String(index + 1).padStart(2, "0")} / ${String(state.activeCase.stages.length).padStart(2, "0")}`;
  els.stageResultStatus.textContent = stage.result;
  els.stageResultName.textContent = stage.name;
  els.stageResultDetail.textContent = stage.detail;
  els.stageResultConclusion.textContent = conclusion(stage.result);
  els.stageResultHint.textContent = last
    ? "All stages are complete. Open the summary to view the final candidate and claim boundary."
    : `Stage complete. Continue to stage ${index + 2}.`;
  els.run.innerHTML = last
    ? '<span class="run-icon">✓</span> View summary'
    : '<span class="run-icon">→</span> Next step';
}

function renderSummary() {
  const item = state.activeCase;
  els.placeholder.hidden = true;
  els.stageResult.hidden = true;
  els.content.hidden = false;
  els.content.dataset.state = item.status;
  els.status.textContent = item.status;
  els.title.textContent = item.title;
  els.code.textContent = item.code;
  els.sequence.textContent = item.sequence;
  els.note.textContent = item.note;
  els.metrics.innerHTML = item.metrics.map((metric) => `
    <div class="result-metric"><span>${escapeHtml(metric.label)}</span><strong>${escapeHtml(metric.value)}</strong></div>
  `).join("");
}

function advance() {
  if (state.stepIndex < 0) {
    state.stepIndex = 0;
    renderStep(0);
    return;
  }
  if (state.stepIndex < state.activeCase.stages.length - 1) {
    state.stepIndex += 1;
    renderStep(state.stepIndex);
    return;
  }
  renderSummary();
  els.run.innerHTML = '<span class="run-icon">↺</span> Replay again';
}

function init() {
  const payload = window.AISCIENCE_DEMO_DATA;
  if (!payload || !Array.isArray(payload.cases) || !payload.cases.length) {
    els.placeholderTitle.textContent = "Demo data unavailable";
    els.placeholderText.textContent = "The case dataset could not be loaded.";
    return;
  }
  state.cases = payload.cases;
  renderTabs();
  selectCase(state.cases[0].id);
  els.run.addEventListener("click", advance);
  els.reset.addEventListener("click", resetReplay);
}

init();
