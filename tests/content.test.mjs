import assert from "node:assert/strict";
import test from "node:test";

import { concepts, roadmap, scenarios } from "../src/content.mjs";

test("concept library covers core AI literacy terms with depth", () => {
  const required = [
    "model",
    "prompt",
    "token",
    "agent",
    "rag",
    "embedding",
    "hallucination",
    "evaluation",
    "fine-tuning",
    "context-window",
  ];
  const ids = new Set(concepts.map((concept) => concept.id));

  for (const id of required) {
    assert.ok(ids.has(id), `missing concept ${id}`);
  }

  for (const concept of concepts) {
    assert.ok(concept.plain.length >= 20, `${concept.id} plain explanation is thin`);
    assert.ok(concept.underHood.length >= 40, `${concept.id} underHood explanation is thin`);
    assert.ok(concept.tryThis.length >= 20, `${concept.id} action is thin`);
  }
});

test("roadmap has seven actionable days", () => {
  assert.equal(roadmap.length, 7);
  for (const item of roadmap) {
    assert.match(item.id, /^day-/);
    assert.ok(item.task.length >= 12);
    assert.ok(item.output.length >= 8);
  }
});

test("scenario library covers humanities-friendly workflows", () => {
  const categories = new Set(scenarios.map((scenario) => scenario.category));

  for (const category of ["写作", "学习", "研究", "求职", "内容"]) {
    assert.ok(categories.has(category), `missing category ${category}`);
  }

  for (const scenario of scenarios) {
    assert.ok(scenario.steps.length >= 3, `${scenario.id} needs at least 3 steps`);
    assert.ok(scenario.promptFrame.includes("角色"), `${scenario.id} prompt frame lacks role`);
  }
});
