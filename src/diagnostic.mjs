import { profiles, riskRules, scenarios } from "./content.mjs";

const answerWeights = {
  goal: {
    study: { "study-builder": 3, "first-week-learner": 1 },
    career: { "career-switcher": 4 },
    research: { "research-scout": 4 },
    writing: { "study-builder": 2, "career-switcher": 1 },
  },
  confidence: {
    new: { "first-week-learner": 4 },
    tried: { "career-switcher": 2, "study-builder": 1 },
    daily: { "study-builder": 3 },
    skeptical: { "research-scout": 3 },
  },
  material: {
    course: { "first-week-learner": 2, "study-builder": 2 },
    paper: { "research-scout": 4 },
    job: { "career-switcher": 4 },
    content: { "study-builder": 2, "career-switcher": 1 },
  },
  worry: {
    jargon: { "first-week-learner": 3 },
    source: { "research-scout": 3 },
    output: { "career-switcher": 3 },
    privacy: { "research-scout": 2, "career-switcher": 1 },
  },
};

const reasonText = {
  "first-week-learner": "你需要先把黑话翻译成人话，降低入门阻力。",
  "study-builder": "你更适合把 AI 接入学习资料、复习和输出流程。",
  "career-switcher": "你的输入明显偏求职，需要把 AI 能力翻译成岗位语言。",
  "research-scout": "你对来源、证据和学术边界更敏感，适合研究型路线。",
};

export function calculateProfile(answers) {
  const scores = Object.fromEntries(Object.keys(profiles).map((profileId) => [profileId, 0]));

  for (const [questionId, answerId] of Object.entries(answers)) {
    const weights = answerWeights[questionId]?.[answerId] ?? {};
    for (const [profileId, weight] of Object.entries(weights)) {
      scores[profileId] += weight;
    }
  }

  const ranked = Object.entries(scores).sort((left, right) => right[1] - left[1]);
  const [profileId, score] = ranked[0];
  const route = profiles[profileId] ?? profiles["first-week-learner"];
  const reasons = ranked
    .filter(([, value]) => value > 0)
    .slice(0, 2)
    .map(([id]) => reasonText[id]);

  return {
    profileId,
    score,
    scores,
    route,
    reasons,
  };
}

export function buildPrompt({ scenarioId, role, source, output, constraints }) {
  const scenario = scenarios.find((item) => item.id === scenarioId);
  if (!scenario) {
    throw new Error(`Unknown scenario: ${scenarioId}`);
  }

  return [
    scenario.promptFrame,
    "",
    `我的角色：${role || "AI 新手"}`,
    `我的材料：${source || "待补充材料"}`,
    `我想要的输出：${output || scenario.output}`,
    `额外约束：${constraints || "用中文输出，结构清晰，必要时说明不确定性。"}`,
    "",
    "重要边界：不要编造材料中没有的信息；如果缺少信息，请列出需要我补充的内容；涉及事实、数据、引用时请标注核查点。",
  ].join("\n");
}

const riskScores = {
  taskType: { casual: 0, study: 1, career: 2, academic: 3 },
  dataSensitivity: { public: 0, personal: 2, private: 3 },
  sourceRequirement: { loose: 0, normal: 1, strict: 3 },
  consequence: { low: 0, medium: 2, high: 3 },
};

export function calculateRiskPlan(answers) {
  const score = Object.entries(answers).reduce((total, [questionId, answerId]) => {
    return total + (riskScores[questionId]?.[answerId] ?? 0);
  }, 0);

  const level = score >= 8 ? "high" : score >= 4 ? "medium" : "low";
  const rule = riskRules[level];
  const checklist = [...rule.checklist];

  if (answers.taskType === "academic" && !checklist.includes("不要让 AI 替你完成最终学术判断")) {
    checklist.push("不要让 AI 替你完成最终学术判断");
  }
  if (answers.dataSensitivity === "private" && !checklist.includes("先脱敏再提问")) {
    checklist.push("先脱敏再提问");
  }
  if (answers.sourceRequirement === "strict" && !checklist.includes("要求每条结论对应来源位置")) {
    checklist.push("要求每条结论对应来源位置");
  }

  return {
    level,
    score,
    label: rule.label,
    warning: rule.warning,
    checklist,
  };
}

export function getRoadmapProgress(completedIds, total) {
  const completed = new Set(completedIds).size;
  return {
    completed,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}
