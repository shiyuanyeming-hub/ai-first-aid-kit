# AI First Aid Kit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished static website that teaches AI literacy through interactive diagnostics, searchable concepts, scenario playbooks, risk checks, and a 7-day practice roadmap.

**Architecture:** Use plain HTML, CSS, and ES modules so the site can run directly on GitHub Pages. Keep content in `src/content.mjs`, diagnostic logic in `src/diagnostic.mjs`, and DOM rendering in `src/app.mjs`.

**Tech Stack:** Static HTML, CSS, JavaScript ES modules, Node built-in test runner, GitHub Pages-compatible hosting.

---

## File Structure

- `index.html`: Page shell and semantic section containers.
- `assets/styles.css`: Responsive visual system and component styles.
- `src/content.mjs`: Concepts, routes, scenarios, roadmap, risk rules, and UI copy.
- `src/diagnostic.mjs`: Pure functions for quiz scoring, risk scoring, and prompt assembly.
- `src/app.mjs`: DOM rendering, interactions, filtering, localStorage progress.
- `tests/diagnostic.test.mjs`: Node tests for core pure logic.
- `tests/content.test.mjs`: Node tests for content depth and minimum coverage.
- `README.md`: Project story, usage, local preview, deployment notes.

## Tasks

- [ ] Write failing tests for diagnostic scoring, prompt building, risk checking, and content coverage.
- [ ] Implement content and pure logic to make tests pass.
- [ ] Build HTML/CSS/JS interface around the tested modules.
- [ ] Run tests and repository checks.
- [ ] Preview in browser on desktop and mobile widths.
- [ ] Initialize a separate Git repository, commit, create GitHub repository, and push.
