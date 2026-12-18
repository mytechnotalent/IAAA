***
**LEGAL DISCLAIMER:**
The information, tools, and code provided in this repository and course are strictly for educational, research, and defensive purposes only.

You are explicitly prohibited from using any materials contained herein to access, test, modify, or exploit any device, network, or system that you do not own 100% or for which you do not have explicit, documented, and legally binding authorization to interact with.

By using this repository and course, you acknowledge and agree that:

1. Any illegal, unauthorized, or malicious use of this information is solely your responsibility.
2. The author(s) and contributor(s) of this repository and course shall not be held liable for any damages, legal repercussions, criminal charges, or unauthorized actions resulting from the use, misuse, or abuse of the contents herein.
3. You will comply with all applicable local, state, national, and international laws regarding cybersecurity and computer fraud.

**IF YOU DO NOT AGREE WITH THESE TERMS, DO NOT USE THIS REPOSITORY AND COURSE.**

***

# Week 6: Building AutoCorp Part 1 - Project Scaffold, Git, and GitHub

## What You'll Learn This Week

By the end of this week, you will be able to:

- Create a project folder and initialize Git.
- Understand the AutoCorp scaffold (orchestrator, agents, product config, tests, dashboard).
- Run the AutoCorp tests locally.
- Make your first commit and pull request.

---

## Part 1: Clone Or Create Your Repository

### If You Created A Repo In Week 1

Clone it to your computer:

```bash
cd ~
git clone https://github.com/YOUR-USERNAME/IAAA.git
cd IAAA
```

Replace `YOUR-USERNAME` with your GitHub username.

### If Starting Fresh

Create a new folder:

```bash
mkdir -p ~/autocorp && cd ~/autocorp
git init
```

---

## Part 2: AutoCorp Scaffold

This repository contains a `autocorp/` folder with:

- `package.json` - project metadata and scripts.
- `autocorp.js` - pure orchestration logic (product selection, triage, planning, testing, review, escalation, reporting).
- `autocorp.test.js` - unit tests (Node test runner).
- `product.yml` - candidate products and the selected one.
- `agents/*.md` - role prompts for the five agents.
- `nightly.js` - nightly report generator.
- `public/` - manager dashboard (HTML/CSS/JS).

### Run The Tests

```bash
cd autocorp
npm test
```

You should see 16 passing tests.

### Run The Web App

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Run The Nightly Report

```bash
npm run nightly
```

This creates `nightly-report.md`.

---

## Part 3: Understanding The Code

### autocorp.js

Pure functions, no side effects, no DOM. This makes them easy to test. Key functions:

- `parseProductConfig(text)` - parses `product.yml`.
- `selectProduct(config, name)` - manager chooses a product.
- `triageIssue(issue)` - solvable vs needs-human.
- `createPlan(issue)` - step list.
- `runTests(results)` - pass/fail summary.
- `reviewDiff(diff, policy)` - policy review.
- `escalateIfNeeded(state)` - escalation decision.
- `nightlyReport(data)` - markdown report.
- `managerDigest(data)` - one-line summary.

### Why Separate Logic From UI?

So tests can run in Node without a browser. This is a key pattern for agentic development: keep orchestration logic pure and testable, and let agents/UI be thin layers on top.

### Code Walkthrough: triageIssue

```js
function triageIssue(issue) {
  const text = (issue.title + " " + (issue.body || "")).toLowerCase();
  const risky = ["delete", "secret", "password", "production", "deploy", "payment", "auth", "security"];
  if (risky.some((w) => text.includes(w))) {
    return { solvable: false, label: "needs-human", reason: "Touches sensitive area" };
  }
  // ...
}
```

The triage agent uses keyword heuristics to decide. In a real system, an LLM would do this, but the logic shape is the same.

---

## Part 4: Git Basics

### Configure Git (First Time Only)

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### First Commit

```bash
cd ~/IAAA
git add .
git commit -m "feat: add AutoCorp scaffold with tests"
```

### Create A Branch

```bash
git checkout -b feature/autocorp-dashboard
```

### Push To GitHub

```bash
git push -u origin feature/autocorp-dashboard
```

---

## Part 5: Pull Requests

1. Go to your repository on GitHub.
2. You will see a banner: "Compare & pull request". Click it.
3. Add a title and description.
4. Click **Create pull request**.
5. Review the diff yourself, then merge.

---

## Part 6: Using Pi To Help

Try these prompts inside Pi (run from your project folder):

```text
Read autocorp/autocorp.js and explain each function in plain English.
```

```text
Add a "priority" field to triageIssue with tests.
```

```text
Review the diff of my current branch and suggest improvements.
```

Always review Pi's edits before committing.

---

## Part 7: Per-Week Code Folder

See `WEEK06/0x0006_autocorp-snapshot/` for a placeholder. The canonical code is in `/autocorp`.

---

## Exercises

1. Run `npm test` in `autocorp/` and confirm all tests pass.
2. Open the web app and triage a few issue titles.
3. Run `npm run nightly` and read the report.
4. Create a branch, ask Pi to add a `priority` field + tests, run tests, commit.
5. Open a pull request on GitHub for your branch.
6. Write `week6-notes.md` describing your Git workflow.

## Next Week

In Week 7 we add testing discipline and code review with Pi. See [WEEK07.md](WEEK07/WEEK07.md).


## Deep Dive: Git Workflows For Agents

### Branch Naming

Use `agent/<issue-number>-<slug>` for agent branches.

### Commit Messages

Follow conventional commits: `feat:`, `fix:`, `docs:`, `test:`.

### Pull Request Template

```markdown
## Summary
## Changes
## Tests
## Safety
```

### Merge Strategy

- Squash and merge for agent PRs (clean history).
- Require CI green.
- Require human approval.

---

## Lab 6: Full Git Cycle

1. Clone your repo.
2. Create branch `feature/demo`.
3. Ask Pi to make a small change.
4. Review diff.
5. Commit with conventional message.
6. Push and open PR.
7. Merge after CI green.

---

## Reference: Git Commands

```bash
git status
git diff
git add -p
git commit -m "feat: ..."
git push -u origin branch
git checkout -b new-branch
```

---

## FAQ

**Q: Should agents commit directly to main?**
A: Never.

**Q: How to undo an agent commit?**
A: `git revert <commit>`.

---

## Extended Exercises

1. Practice interactive staging (`git add -p`).
2. Write a PR template for your repo.
3. Set up branch protection.
4. Document your Git workflow.


## Extended Lab 6: Hands-On Practice

This lab walks you through a complete exercise for Week 6. Follow every step. Do not skip. Record your observations.

### Step 1: Prepare Your Environment

1. Open a terminal.
2. Navigate to your course repository:
   ```bash
   cd ~/IAAA
   ```
3. Verify Git status:
   ```bash
   git status
   ```
4. Pull latest changes:
   ```bash
   git pull origin main
   ```

### Step 2: Review The Weekly Material

1. Open `WEEK06/WEEK06.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week6-notes.md`.

### Step 3: Run The Code

1. Navigate to the relevant folder:
   ```bash
   cd ~/IAAA
   ```
2. If applicable, run tests:
   ```bash
   cd autocorp && npm test
   ```
3. If applicable, run the nightly report:
   ```bash
   npm run nightly
   ```
4. Observe the output and compare with expected.

### Step 4: Experiment

1. Make a small change (add a console.log, modify a string).
2. Re-run tests.
3. Observe the failure or success.
4. Revert the change:
   ```bash
   git checkout -- .
   ```

### Step 5: Use Pi

1. Start Pi in the project folder:
   ```bash
   pi
   ```
2. Prompt: "Explain the code in this folder in plain English."
3. Review Pi's answer for accuracy.
4. Prompt: "Suggest one improvement and implement it with tests."
5. Review the diff before accepting.

### Step 6: Document

1. Write a summary of what you learned in `week6-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week6-lab
   ```
2. Commit your notes:
   ```bash
   git add week6-notes.md
   git commit -m "docs: week 6 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week6-lab
   ```

### Expected Outcomes

- You understand the week's core concepts.
- You have run the code and tests.
- You have used Pi at least once.
- You have documented your learning.

### Troubleshooting

- If tests fail, read the error message carefully.
- If Pi is not found, check your PATH.
- If Git push fails, check your credentials.

---

## Week 6 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 6 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Appendix A: autocorp.js (Full Source)

```js
// autocorp.js - pure orchestration logic for the AutoCorp autonomous software delivery team.
// No external dependencies. Runs in Node and the browser.

// ---------- Product selection (manager chooses the product) ----------

function parseProductConfig(text) {
  // Very small YAML-ish parser for our simple product.yml format.
  const lines = text.split(/\r?\n/);
  let selected = null;
  const candidates = [];
  let current = null;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("selected:")) {
      selected = line.split(":")[1].trim();
      continue;
    }
    if (line.startsWith("- name:")) {
      if (current) candidates.push(current);
      current = { name: line.split(":").slice(1).join(":").trim(), description: "" };
      continue;
    }
    if (current && line.startsWith("description:")) {
      current.description = line.split(":").slice(1).join(":").trim();
      continue;
    }
  }
  if (current) candidates.push(current);
  return { selected, candidates };
}

function selectProduct(config, name) {
  const exists = config.candidates.some((c) => c.name === name);
  if (!exists) throw new Error("Unknown product: " + name);
  return { ...config, selected: name };
}

function getSelectedProduct(config) {
  return config.candidates.find((c) => c.name === config.selected) || null;
}

// ---------- Issue triage ----------

function triageIssue(issue) {
  if (!issue || !issue.title) {
    return { solvable: false, label: "needs-human", reason: "Missing issue title" };
  }
  const text = (issue.title + " " + (issue.body || "")).toLowerCase();
  const risky = ["delete", "secret", "password", "production", "deploy", "payment", "auth", "security"];
  if (risky.some((w) => text.includes(w))) {
    return { solvable: false, label: "needs-human", reason: "Touches sensitive area: requires human review" };
  }
  if (text.includes("typo") || text.includes("docs") || text.includes("readme") || text.includes("test")) {
    return { solvable: true, label: "auto", reason: "Low-risk documentation/test change" };
  }
  if (text.length > 500) {
    return { solvable: false, label: "needs-human", reason: "Issue too large/ambiguous for autonomous handling" };
  }
  return { solvable: true, label: "auto", reason: "Scoped change suitable for autonomous handling" };
}

// ---------- Planning ----------

function createPlan(issue) {
  const title = issue && issue.title ? issue.title : "Untitled task";
  return {
    title,
    steps: [
      "Read the relevant source files",
      "Implement the change in a feature branch",
      "Add or update tests",
      "Run the full test suite",
      "Open a pull request for review",
    ],
  };
}

// ---------- Testing ----------

function runTests(results) {
  const passed = (results || []).filter((r) => r.status === "pass").length;
  const failed = (results || []).filter((r) => r.status === "fail").length;
  const total = (results || []).length;
  return {
    total,
    passed,
    failed,
    ok: failed === 0 && total > 0,
    summary: failed === 0 ? "All " + passed + " tests passed" : failed + " of " + total + " tests failed",
  };
}

// ---------- Review ----------

function reviewDiff(diff, policy) {
  const findings = [];
  const p = policy || {};
  const text = diff || "";
  if (p.forbidSecrets && /api[_-]?key|password|secret/i.test(text)) {
    findings.push({ severity: "high", message: "Potential secret in diff" });
  }
  if (p.requireTests && !/test/i.test(text)) {
    findings.push({ severity: "medium", message: "No test changes detected" });
  }
  if (text.length === 0) {
    findings.push({ severity: "low", message: "Empty diff" });
  }
  const approved = findings.filter((f) => f.severity === "high").length === 0;
  return { approved, findings };
}

// ---------- Escalation ----------

function escalateIfNeeded(state) {
  state = state || {};
  if (state.blocked) {
    return {
      escalate: true,
      title: "needs-human: " + (state.task || "blocked task"),
      body: "The autonomous team could not proceed.\n\nReason: " + (state.reason || "unknown") +
        "\n\nContext: " + (state.context || "n/a") +
        "\n\nSuggested next step: " + (state.nextStep || "human review"),
    };
  }
  if (state.tests && !state.tests.ok) {
    return {
      escalate: true,
      title: "needs-human: failing tests on " + (state.task || "task"),
      body: "Tests failed and the team could not fix them automatically.\n\n" + (state.tests.summary || ""),
    };
  }
  return { escalate: false };
}

// ---------- Reporting ----------

function nightlyReport(data) {
  data = data || {};
  const lines = [];
  lines.push("# Nightly AutoCorp Report");
  lines.push("");
  lines.push("Date: " + (data.date || new Date().toISOString().slice(0, 10)));
  lines.push("");
  lines.push("## Product");
  lines.push("Selected: " + (data.product || "none"));
  lines.push("");
  lines.push("## Test Results");
  lines.push((data.tests && data.tests.summary) || "no test data");
  lines.push("");
  lines.push("## Issues Triaged");
  lines.push("- Auto: " + (data.autoCount || 0));
  lines.push("- Needs human: " + (data.humanCount || 0));
  lines.push("");
  lines.push("## Escalations");
  if (data.escalations && data.escalations.length) {
    data.escalations.forEach((e) => lines.push("- " + e));
  } else {
    lines.push("- none");
  }
  lines.push("");
  lines.push("## Next Steps");
  lines.push((data.nextSteps || "Review this report and choose the next product/feature."));
  return lines.join("\n");
}

function managerDigest(data) {
  data = data || {};
  return "AutoCorp digest: " + (data.autoCount || 0) + " auto-handled, " +
    (data.humanCount || 0) + " need you, tests " +
    ((data.tests && data.tests.ok) ? "green" : "red") + ".";
}

const AutoCorpAPI = {
  parseProductConfig,
  selectProduct,
  getSelectedProduct,
  triageIssue,
  createPlan,
  runTests,
  reviewDiff,
  escalateIfNeeded,
  nightlyReport,
  managerDigest,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = AutoCorpAPI;
}
if (typeof window !== "undefined") {
  window.AutoCorp = AutoCorpAPI;
}


```


## Appendix B: autocorp.test.js (Full Source)

```js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const D = require("./autocorp");

test("parseProductConfig parses selected and candidates", () => {
  const text = "selected: taskflow\n- name: taskflow\n  description: a todo app\n- name: blog\n  description: a blog";
  const cfg = D.parseProductConfig(text);
  assert.equal(cfg.selected, "taskflow");
  assert.equal(cfg.candidates.length, 2);
  assert.equal(cfg.candidates[0].name, "taskflow");
});

test("selectProduct changes selected", () => {
  const cfg = { selected: "a", candidates: [{ name: "a" }, { name: "b" }] };
  const next = D.selectProduct(cfg, "b");
  assert.equal(next.selected, "b");
});

test("selectProduct throws on unknown", () => {
  const cfg = { selected: "a", candidates: [{ name: "a" }] };
  assert.throws(() => D.selectProduct(cfg, "z"), /Unknown/);
});

test("getSelectedProduct returns selected", () => {
  const cfg = { selected: "b", candidates: [{ name: "a" }, { name: "b", description: "x" }] };
  assert.equal(D.getSelectedProduct(cfg).description, "x");
});

test("triageIssue marks typo/docs as auto", () => {
  const r = D.triageIssue({ title: "Fix typo in README", body: "" });
  assert.equal(r.label, "auto");
  assert.equal(r.solvable, true);
});

test("triageIssue marks security as needs-human", () => {
  const r = D.triageIssue({ title: "Fix auth bypass", body: "" });
  assert.equal(r.label, "needs-human");
});

test("triageIssue marks large ambiguous as needs-human", () => {
  const r = D.triageIssue({ title: "Improve everything", body: "x".repeat(600) });
  assert.equal(r.label, "needs-human");
});

test("createPlan returns steps", () => {
  const p = D.createPlan({ title: "Add dark mode" });
  assert.equal(p.title, "Add dark mode");
  assert.ok(p.steps.length >= 3);
});

test("runTests computes pass/fail", () => {
  const r = D.runTests([{ status: "pass" }, { status: "pass" }, { status: "fail" }]);
  assert.equal(r.passed, 2);
  assert.equal(r.failed, 1);
  assert.equal(r.ok, false);
});

test("runTests all pass", () => {
  const r = D.runTests([{ status: "pass" }, { status: "pass" }]);
  assert.equal(r.ok, true);
});

test("reviewDiff approves clean diff", () => {
  const r = D.reviewDiff("added function foo", { forbidSecrets: true, requireTests: false });
  assert.equal(r.approved, true);
});

test("reviewDiff flags secret", () => {
  const r = D.reviewDiff("api_key = 123", { forbidSecrets: true });
  assert.equal(r.approved, false);
  assert.ok(r.findings.some((f) => f.severity === "high"));
});

test("escalateIfNeeded escalates when blocked", () => {
  const r = D.escalateIfNeeded({ blocked: true, task: "X", reason: "unclear" });
  assert.equal(r.escalate, true);
  assert.match(r.title, /needs-human/);
});

test("escalateIfNeeded no escalate when ok", () => {
  const r = D.escalateIfNeeded({ blocked: false, tests: { ok: true } });
  assert.equal(r.escalate, false);
});

test("nightlyReport contains sections", () => {
  const r = D.nightlyReport({ product: "p", tests: { summary: "all good", ok: true }, autoCount: 2, humanCount: 1, escalations: [] });
  assert.match(r, /Nightly AutoCorp Report/);
  assert.match(r, /Product/);
  assert.match(r, /Escalations/);
});

test("managerDigest summarizes", () => {
  const r = D.managerDigest({ autoCount: 3, humanCount: 1, tests: { ok: true } });
  assert.match(r, /3 auto-handled/);
  assert.match(r, /green/);
});


```


## Appendix C: product.yml

```yaml
selected: taskflow
- name: taskflow
  description: A personal task manager web app (starter product)
- name: bookmark-manager
  description: A bookmark manager with tags and search
- name: notes-app
  description: A markdown notes app with folders

```


## Worked Example: Week 6 In Practice

### Scenario

You are managing the AutoCorp autonomous system. A new issue arrives: "Add a priority field to triageIssue." Walk through how the team handles it.

1. **Triage Agent** reads the issue. It contains no sensitive keywords, so label `auto`, priority `medium`.
2. **Planner Agent** creates a plan:
   - Modify `triageIssue` in `autocorp/autocorp.js`.
   - Add priority logic based on risk.
   - Add tests in `autocorp.test.js`.
3. **Coder Agent** creates branch `agent/priority-field`, edits the file, runs tests.
4. **Tester Agent** runs `npm test`. All pass.
5. **Reviewer Agent** checks diff: no secrets, tests added, scoped. Approves.
6. A PR is opened. CI runs. Human merges.

### If Something Goes Wrong

- If tests fail, Tester escalates.
- If diff touches secrets, Reviewer blocks.
- If issue is ambiguous, Triage escalates immediately.

---

## Common Mistakes

1. **Giving too many tools**: Start read-only, add write/execute only when needed.
2. **Skipping tests**: Always run tests before committing.
3. **Vague prompts**: Be specific about files, constraints, verification.
4. **Ignoring CI failures**: Red X means stop and fix.
5. **Trusting agent output blindly**: Review every diff.

---

## Interview Questions

1. What is an agent harness?
2. How does the agent loop work?
3. What is context engineering?
4. How do you secure an autonomous agent?
5. What is escalation and when is it used?
6. How does CI protect against bad agent changes?
7. Cloud vs local models: trade-offs?
8. How would you manage multiple agents/models?

---

## Further Reading

- Pi Documentation: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions
- MCP: https://modelcontextprotocol.io

---

## Week 6 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: AutoCorp scaffold and Git

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind AutoCorp scaffold and Git. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for AutoCorp scaffold and Git rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

#### Practical Implications

In practice, this means you should:
- Start small and iterate.
- Measure everything.
- Automate repetitive tasks.
- Keep humans in the loop for high-risk decisions.

#### Common Pitfalls

- Over-engineering early.
- Ignoring edge cases.
- Skipping tests.
- Trusting agent output without review.

### Concept 2: Architecture

The architecture for AutoCorp scaffold and Git in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing AutoCorp scaffold and Git, consider:

- **Error handling**: Every external call can fail. Wrap in try/catch and escalate.
- **Logging**: Log all agent actions for audit.
- **Configuration**: Use YAML/JSON for product and agent config.
- **Testing**: Unit test pure logic; integration test pipelines.

### Concept 4: Scaling

As your company grows from 1 to N products:

- Use a queue for issue processing.
- Parallelize independent products.
- Set per-product budgets.
- Monitor aggregate metrics.

---

## Hands-On Workshop: AutoCorp scaffold and Git

### Workshop Overview

In this workshop, you will apply AutoCorp scaffold and Git to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week6
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement AutoCorp scaffold and Git.
2. Add or update tests.
3. Run tests:
   ```bash
   cd autocorp && npm test
   ```

### Step 4: Review (15 min)

1. Review your diff:
   ```bash
   git diff
   ```
2. Ask Pi to review:
   ```text
   Review my changes for correctness and safety.
   ```
3. Address findings.

### Step 5: Document (10 min)

1. Write a summary in `week6-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 6"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week6
   ```

### Expected Outcomes

- You have implemented a small feature related to AutoCorp scaffold and Git.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying AutoCorp scaffold and Git At Scale

### Background

A startup uses AutoCorp to manage 5 products. Each product has PM, Eng, and QA agents. The CEO (student) reviews nightly reports.

### Challenge

One product's agent repeatedly fails tests. The CI turns red. The manager escalates.

### Resolution

1. CEO reviews the escalation.
2. Identifies the root cause: ambiguous spec.
3. Updates AGENTS.md with clearer rules.
4. Re-runs pipeline. Green.

### Takeaway

Autonomous systems improve through feedback. Escalation is not failure; it is learning.

---

## Assessment Questions

1. Explain AutoCorp scaffold and Git in your own words.
2. Draw the architecture for AutoCorp scaffold and Git.
3. What are the top 3 risks and mitigations?
4. How would you test AutoCorp scaffold and Git?
5. How would you scale AutoCorp scaffold and Git to 10 products?

---

## Week 6 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
