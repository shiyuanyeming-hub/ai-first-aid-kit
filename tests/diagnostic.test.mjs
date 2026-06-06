import assert from "node:assert/strict";
import test from "node:test";

import {
  buildPrompt,
  calculateProfile,
  calculateRiskPlan,
  getRoadmapProgress,
} from "../src/diagnostic.mjs";
import { profiles, riskRules, scenarios } from "../src/content.mjs";

test("calculateProfile recommends job route for career-heavy answers", () => {
  const result = calculateProfile({
    goal: "career",
    confidence: "tried",
    material: "job",
    worry: "output",
  });

  assert.equal(result.profileId, "career-switcher");
  assert.equal(result.route.title, profiles["career-switcher"].title);
  assert.ok(result.score > 0);
  assert.ok(result.reasons.some((reason) => reason.includes("求职")));
});

test("calculateProfile recommends learning route for complete beginners", () => {
  const result = calculateProfile({
    goal: "study",
    confidence: "new",
    material: "course",
    worry: "jargon",
  });

  assert.equal(result.profileId, "first-week-learner");
  assert.ok(result.route.firstAction.includes("今天"));
});

test("buildPrompt turns a scenario into a reusable prompt", () => {
  const scenario = scenarios.find((item) => item.id === "paper-reading");
  const prompt = buildPrompt({
    scenarioId: scenario.id,
    role: "传播学本科生",
    source: "一篇关于短视频平台治理的论文",
    output: "课堂汇报提纲",
    constraints: "保留作者观点和研究方法",
  });

  assert.match(prompt, /传播学本科生/);
  assert.match(prompt, /短视频平台治理/);
  assert.match(prompt, /课堂汇报提纲/);
  assert.match(prompt, /不要编造/);
});

test("calculateRiskPlan flags high-risk academic writing", () => {
  const result = calculateRiskPlan({
    taskType: "academic",
    dataSensitivity: "private",
    sourceRequirement: "strict",
    consequence: "high",
  });

  assert.equal(result.level, "high");
  assert.ok(result.score >= 8);
  assert.ok(result.checklist.length >= riskRules.high.minimumChecklistItems);
  assert.ok(result.warning.includes("不能直接交付"));
});

test("getRoadmapProgress calculates completion state", () => {
  const progress = getRoadmapProgress(["day-1", "day-2", "day-4"], 7);

  assert.equal(progress.completed, 3);
  assert.equal(progress.total, 7);
  assert.equal(progress.percent, 43);
});
