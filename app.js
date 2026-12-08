const state = {
  cases: [],
  activeCase: null,
  stepIndex: -1,
  dataLoaded: false
};

if (new URLSearchParams(window.location.search).get("social") === "1") {
  document.body.classList.add("social-preview-mode");
}

const els = {
  tabs: document.querySelector("#caseTabs"),
  target: document.querySelector("#demoTarget"),
  length: document.querySelector("#demoLength"),
  evidence: document.querySelector("#demoEvidence"),
  run: document.querySelector("#runDemo"),
  reset: document.querySelector("#resetDemo"),
  stages: document.querySelector("#stageList"),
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
  note: document.querySelector("#resultNote")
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
    <button class="case-tab ${index === 0 ? "active" : ""}" type="button" data-case-id="${escapeHtml(item.id)}" aria-pressed="${index === 0}">
      <strong>${escapeHtml(item.pdb)}</strong>
      <span>${escapeHtml(item.label)}</span>
      <em>${index === 0 ? "●" : ""}</em>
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

  els.tabs.querySelectorAll(".case-tab").forEach((button) => {
    const isActive = button.dataset.caseId === state.activeCase.id;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
    button.querySelector("em").textContent = isActive ? "●" : "";
  });

  els.target.textContent = state.activeCase.pdb;
  els.length.textContent = `${state.activeCase.length} aa`;
  els.evidence.textContent = state.activeCase.evidence;
  renderStages();
  resetResult();
}

function resetResult() {
  state.stepIndex = -1;
  els.placeholder.hidden = false;
  els.placeholderTitle.textContent = "等待回放";
  els.placeholderText.textContent = "点击“开始分步回放”，逐阶段查看从公开结构到实验面板的判断结果。";
  els.stageResult.hidden = true;
  els.content.hidden = true;
  els.run.disabled = !state.activeCase;
  els.reset.disabled = !state.activeCase;
  els.run.innerHTML = '<span class="run-icon">▶</span> 开始分步回放';
  els.stages.querySelectorAll(".stage-item").forEach((item) => {
    item.classList.remove("running", "done", "current");
    item.querySelector(".stage-state").textContent = "QUEUED";
  });
}

function renderResult() {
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
    <div class="result-metric">
      <span>${escapeHtml(metric.label)}</span>
      <strong>${escapeHtml(metric.value)}</strong>
    </div>
  `).join("");
}

function stageConclusion(status) {
  const conclusions = {
    PASS: "该阶段通过当前门槛，可以进入下一阶段。",
    GENERATED: "候选已生成，但生成成功不等于获得放行资格。",
    LIMITED: "当前输入只能形成有限证据，结论不能继续升级。",
    REJECTED: "独立复核未通过，候选不进入实验面板。",
    UNCERTAIN: "该阶段没有建立正式校准，结果保持不确定。",
    TRACEABLE: "该阶段结果已写入证据账本，并绑定来源与声明边界。"
  };
  return conclusions[status] || "该阶段已记录结果。";
}

function renderStageStep(index) {
  const stage = state.activeCase.stages[index];
  const total = state.activeCase.stages.length;
  const isLast = index === total - 1;

  els.stages.querySelectorAll(".stage-item").forEach((item, itemIndex) => {
    item.classList.toggle("done", itemIndex <= index);
    item.classList.toggle("current", itemIndex === index);
    item.classList.remove("running");
    item.dataset.state = itemIndex <= index ? state.activeCase.stages[itemIndex].result : "QUEUED";
    item.querySelector(".stage-state").textContent =
      itemIndex <= index ? state.activeCase.stages[itemIndex].result : "QUEUED";
  });

  els.placeholder.hidden = true;
  els.content.hidden = true;
  els.stageResult.hidden = false;
  els.stageResult.dataset.state = stage.result;
  els.stageProgress.textContent = `STEP ${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  els.stageResultStatus.textContent = stage.result;
  els.stageResultName.textContent = stage.name;
  els.stageResultDetail.textContent = stage.detail;
  els.stageResultConclusion.textContent = stageConclusion(stage.result);
  els.stageResultHint.textContent = isLast
    ? "七个阶段均已完成。点击“查看汇总结果”，查看最终候选与声明边界。"
    : `本阶段已完成。点击“下一步”查看第 ${index + 2} 阶段。`;
  els.run.disabled = false;
  els.run.innerHTML = isLast
    ? '<span class="run-icon">✓</span> 查看汇总结果'
    : '<span class="run-icon">→</span> 下一步';
}

function advanceReplay() {
  if (!state.activeCase) return;

  if (state.stepIndex === -1 || state.stepIndex >= state.activeCase.stages.length) {
    state.stepIndex = 0;
    renderStageStep(state.stepIndex);
    return;
  }

  if (state.stepIndex < state.activeCase.stages.length - 1) {
    state.stepIndex += 1;
    renderStageStep(state.stepIndex);
    return;
  }

  state.stepIndex = state.activeCase.stages.length;
  renderResult();
  els.run.disabled = false;
  els.run.innerHTML = '<span class="run-icon">↺</span> 重新分步回放';
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });

  items.forEach((item) => observer.observe(item));
}

function setupDemo() {
  try {
    const payload = window.AISCIENCE_DEMO_DATA;
    if (!payload) throw new Error("Embedded demo data is unavailable");
    state.cases = payload.cases;
    if (!state.cases.length) throw new Error("No demo cases found");
    state.dataLoaded = true;
    renderTabs();
    selectCase(state.cases[0].id);
  } catch (error) {
    els.tabs.innerHTML = '<p class="demo-disclaimer">Demo data could not be loaded.</p>';
    els.target.textContent = "—";
    els.length.textContent = "—";
    els.evidence.textContent = "—";
    els.placeholderTitle.textContent = "案例数据未加载";
    els.placeholderText.textContent = "案例静态数据未能载入，请检查 data/cases.js。";
    els.run.disabled = true;
    els.reset.disabled = true;
    console.error(error);
  }
}

document.querySelector("#year").textContent = new Date().getFullYear();
els.run.addEventListener("click", advanceReplay);
els.reset.addEventListener("click", resetResult);
setupReveal();
setupDemo();
