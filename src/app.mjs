import {
  concepts,
  pipeline,
  profiles,
  quizQuestions,
  roadmap,
  scenarios,
  trustQuestions,
} from "./content.mjs";
import {
  buildPrompt,
  calculateProfile,
  calculateRiskPlan,
  getRoadmapProgress,
} from "./diagnostic.mjs";

const state = {
  quizAnswers: {
    goal: "study",
    confidence: "new",
    material: "course",
    worry: "jargon",
  },
  conceptFilter: "全部",
  conceptSearch: "",
  selectedScenarioId: scenarios[0].id,
  riskAnswers: {
    taskType: "study",
    dataSensitivity: "public",
    sourceRequirement: "normal",
    consequence: "medium",
  },
  completedRoadmap: loadProgress(),
  selectedPipelineId: pipeline[0].id,
};

const $ = (selector) => document.querySelector(selector);

function loadProgress() {
  try {
    const raw = localStorage.getItem("ai-first-aid-roadmap");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveProgress() {
  localStorage.setItem("ai-first-aid-roadmap", JSON.stringify(state.completedRoadmap));
}

function renderPipeline() {
  const map = $("#pipeline-map");
  const detail = $("#pipeline-detail");
  map.innerHTML = pipeline
    .map(
      (item) => `
        <button class="map-node ${item.id === state.selectedPipelineId ? "active" : ""}" data-pipeline="${item.id}" type="button">
          <span>${item.title}</span>
        </button>
      `,
    )
    .join("");

  const selected = pipeline.find((item) => item.id === state.selectedPipelineId);
  detail.innerHTML = `
    <h3>${selected.title}</h3>
    <p><strong>人话：</strong>${selected.plain}</p>
    <p><strong>硬核一点：</strong>${selected.hard}</p>
    <p><strong>现在就做：</strong>${selected.beginnerMove}</p>
  `;

  map.querySelectorAll("[data-pipeline]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedPipelineId = button.dataset.pipeline;
      renderPipeline();
    });
  });
}

function renderQuiz() {
  const board = $("#quiz-board");
  board.innerHTML = quizQuestions
    .map(
      (question) => `
        <div class="question-block">
          <strong>${question.label}</strong>
          <div class="option-row">
            ${question.options
              .map(
                (option) => `
                  <button class="option-button ${state.quizAnswers[question.id] === option.id ? "active" : ""}" data-question="${question.id}" data-answer="${option.id}" type="button">
                    ${option.label}
                  </button>
                `,
              )
              .join("")}
          </div>
        </div>
      `,
    )
    .join("");

  board.querySelectorAll("[data-question]").forEach((button) => {
    button.addEventListener("click", () => {
      state.quizAnswers[button.dataset.question] = button.dataset.answer;
      renderQuiz();
      renderProfileResult();
    });
  });
}

function renderProfileResult() {
  const result = calculateProfile(state.quizAnswers);
  const maxScore = Math.max(...Object.values(result.scores), 1);
  const panel = $("#profile-result");
  panel.innerHTML = `
    <span class="badge">${result.route.badge}</span>
    <h3>${result.route.title}</h3>
    <p>${result.route.description}</p>
    <p><strong>第一步：</strong>${result.route.firstAction}</p>
    <div class="score-bars">
      ${Object.entries(result.scores)
        .map(([id, score]) => {
          const profile = profiles[id];
          return `
            <div class="score-row">
              <span>${profile.title.slice(0, 4)}</span>
              <div class="score-track"><span style="width:${Math.round((score / maxScore) * 100)}%"></span></div>
              <span>${score}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderConceptFilters() {
  const filters = ["全部", ...new Set(concepts.map((concept) => concept.category))];
  const row = $("#concept-filters");
  row.innerHTML = filters
    .map(
      (filter) => `
        <button class="${filter === state.conceptFilter ? "active" : ""}" data-filter="${filter}" type="button">${filter}</button>
      `,
    )
    .join("");

  row.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.conceptFilter = button.dataset.filter;
      renderConceptFilters();
      renderConcepts();
    });
  });
}

function renderConcepts() {
  const search = state.conceptSearch.trim().toLowerCase();
  const grid = $("#concept-grid");
  const filtered = concepts.filter((concept) => {
    const matchesFilter =
      state.conceptFilter === "全部" || concept.category === state.conceptFilter;
    const haystack = `${concept.term} ${concept.category} ${concept.plain} ${concept.underHood}`.toLowerCase();
    return matchesFilter && (!search || haystack.includes(search));
  });

  grid.innerHTML =
    filtered
      .map(
        (concept) => `
          <article class="concept-card">
            <span class="category">${concept.category}</span>
            <h3>${concept.term}</h3>
            <p>${concept.plain}</p>
            <details>
              <summary>底层机制</summary>
              <p>${concept.underHood}</p>
            </details>
            <details>
              <summary>常见误区</summary>
              <p>${concept.misconception}</p>
            </details>
            <p><strong>试一下：</strong>${concept.tryThis}</p>
          </article>
        `,
      )
      .join("") || `<p>没有找到匹配概念，换一个关键词试试。</p>`;
}

function renderScenarios() {
  const list = $("#scenario-list");
  list.innerHTML = scenarios
    .map(
      (scenario) => `
        <article class="scenario-card ${scenario.id === state.selectedScenarioId ? "active" : ""}" data-scenario="${scenario.id}">
          <span class="category">${scenario.category}</span>
          <h3>${scenario.title}</h3>
          <p>${scenario.userNeed}</p>
          <ol>
            ${scenario.steps.map((step) => `<li>${step}</li>`).join("")}
          </ol>
        </article>
      `,
    )
    .join("");

  list.querySelectorAll("[data-scenario]").forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedScenarioId = card.dataset.scenario;
      renderScenarios();
      renderPrompt();
    });
  });

  renderPrompt();
}

function renderPrompt() {
  const prompt = buildPrompt({
    scenarioId: state.selectedScenarioId,
    role: $("#prompt-role").value,
    source: $("#prompt-source").value,
    output: $("#prompt-output").value,
    constraints: $("#prompt-constraints").value,
  });
  $("#prompt-output-box").value = prompt;
}

function renderRoadmap() {
  const grid = $("#roadmap-grid");
  const completed = new Set(state.completedRoadmap);
  grid.innerHTML = roadmap
    .map(
      (item) => `
        <article class="roadmap-card ${completed.has(item.id) ? "done" : ""}">
          <span class="day-number">${item.day}</span>
          <h3>${item.title}</h3>
          <p>${item.task}</p>
          <p><strong>产出：</strong>${item.output}</p>
          <button class="check-button" data-day="${item.id}" type="button">
            ${completed.has(item.id) ? "已完成" : "标记完成"}
          </button>
        </article>
      `,
    )
    .join("");

  grid.querySelectorAll("[data-day]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.day;
      const current = new Set(state.completedRoadmap);
      if (current.has(id)) {
        current.delete(id);
      } else {
        current.add(id);
      }
      state.completedRoadmap = [...current];
      saveProgress();
      renderRoadmap();
      renderProgress();
    });
  });
}

function renderProgress() {
  const progress = getRoadmapProgress(state.completedRoadmap, roadmap.length);
  $("#progress-label").textContent = `${progress.completed} / ${progress.total} completed`;
  $("#progress-bar").style.width = `${progress.percent}%`;
}

function renderRiskBoard() {
  const board = $("#risk-board");
  board.innerHTML = trustQuestions
    .map(
      (question) => `
        <div class="risk-question">
          <strong>${question.label}</strong>
          <div class="option-row">
            ${question.options
              .map(
                (option) => `
                  <button class="option-button ${state.riskAnswers[question.id] === option.id ? "active" : ""}" data-risk-question="${question.id}" data-risk-answer="${option.id}" type="button">
                    ${option.label}
                  </button>
                `,
              )
              .join("")}
          </div>
        </div>
      `,
    )
    .join("");

  board.querySelectorAll("[data-risk-question]").forEach((button) => {
    button.addEventListener("click", () => {
      state.riskAnswers[button.dataset.riskQuestion] = button.dataset.riskAnswer;
      renderRiskBoard();
      renderRiskResult();
    });
  });
}

function renderRiskResult() {
  const result = calculateRiskPlan(state.riskAnswers);
  $("#risk-result").innerHTML = `
    <div class="risk-meter">
      <span class="risk-level ${result.level}">${result.label} · ${result.score} 分</span>
      <h3>${result.warning}</h3>
      <ul>
        ${result.checklist.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
  `;
}

function wireControls() {
  $("#concept-search").addEventListener("input", (event) => {
    state.conceptSearch = event.target.value;
    renderConcepts();
  });

  ["#prompt-role", "#prompt-source", "#prompt-output", "#prompt-constraints"].forEach((selector) => {
    $(selector).addEventListener("input", renderPrompt);
  });

  $("#copy-prompt").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("#prompt-output-box").value);
      $("#copy-status").textContent = "已复制";
    } catch {
      $("#prompt-output-box").select();
      $("#copy-status").textContent = "已选中，可手动复制";
    }
    setTimeout(() => {
      $("#copy-status").textContent = "";
    }, 1600);
  });

  $("#reset-progress").addEventListener("click", () => {
    state.completedRoadmap = [];
    saveProgress();
    renderRoadmap();
    renderProgress();
  });
}

function boot() {
  renderPipeline();
  renderQuiz();
  renderProfileResult();
  renderConceptFilters();
  renderConcepts();
  renderScenarios();
  renderRoadmap();
  renderProgress();
  renderRiskBoard();
  renderRiskResult();
  wireControls();
  window.lucide?.createIcons();
  window.addEventListener("load", () => window.lucide?.createIcons());
}

boot();
