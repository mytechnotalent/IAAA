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

# Week 9: GitHub CI/CD - Actions Workflows, Automated Tests, Build, and Deploy

## What You'll Learn This Week

By the end of this week, you will be able to:

- Explain what CI/CD is and why it matters.
- Read and write a GitHub Actions workflow.
- Run tests automatically on every push and pull request.
- Add a build step.
- Deploy a static site to GitHub Pages.
- Gate merges on CI passing.

---

## Part 1: What Is CI/CD?

- **CI (Continuous Integration)**: Automatically build and test code every time someone pushes or opens a PR. Catches breakages early.
- **CD (Continuous Deployment/Delivery)**: Automatically deploy passing code to a server or hosting platform.

For an autonomous agentic application like AutoCorp, CI is the safety gate: even if an agent opens a PR, the code must pass CI before a human (or auto-merge) merges it.

### Why CI Matters For Agents

Agents can produce code quickly. Without CI, bad changes accumulate. CI provides an automated, objective check that does not get tired or skip steps.

---

## Part 2: Anatomy Of A Workflow

Our workflow lives at `.github/workflows/ci.yml`. Key parts:

- `on:` - triggers (push, pull_request).
- `jobs:` - units of work.
- `runs-on:` - runner OS (ubuntu-latest).
- `steps:` - individual actions (checkout, setup-node, run commands).

### Triggers

```yaml
on:
  push:
    branches: [main, "feature/*"]
  pull_request:
    branches: [main]
```

This runs CI on pushes to main or feature branches, and on PRs to main.

---

## Part 3: Our CI Workflow

See `.github/workflows/ci.yml` in this repo. It:

1. Checks out the code.
2. Sets up Node 22.
3. Installs dependencies.
4. Runs lint.
5. Runs tests.
6. Runs nightly report smoke test.
7. Uploads artifacts.

---

## Part 4: Viewing CI Results

1. Push your code to GitHub.
2. Go to the **Actions** tab in your repository.
3. Click the latest run.
4. Expand each step to see output.
5. A green check means success; red X means failure.

### Reading A Failure

- Click the failed step.
- Read the last 20 lines of output.
- Reproduce locally: `cd autocorp && npm test`.
- Fix and push again.

---

## Part 5: Gating Merges

To require CI to pass before merging:

1. Go to your repo on GitHub -> **Settings** -> **Branches**.
2. Add a branch protection rule for `main`.
3. Check **Require status checks to pass before merging**.
4. Select the `test` job.
5. Save.

Now no PR can merge unless CI passes - even agent-opened PRs.

### Additional Protections

- Require pull request reviews.
- Require branches to be up to date.
- Restrict who can push to main.

---

## Part 6: Deploying To GitHub Pages

For a static site like the AutoCorp dashboard, deploy to GitHub Pages:

1. Go to **Settings** -> **Pages**.
2. Source: **GitHub Actions**.
3. Add a deploy job to your workflow (example):

```yaml
deploy:
  name: Deploy
  needs: test
  if: github.ref == 'refs/heads/main'
  runs-on: ubuntu-latest
  permissions:
    pages: write
    id-token: write
  steps:
    - uses: actions/checkout@v4
    - uses: actions/configure-pages@v4
    - uses: actions/upload-pages-artifact@v3
      with:
        path: autocorp/public
    - uses: actions/deploy-pages@v4
```

Your app will be live at `https://YOUR-USERNAME.github.io/IAAA/`.

---

## Part 7: Secrets In CI

Never commit secrets. Use GitHub Secrets:

1. Go to **Settings** -> **Secrets and variables** -> **Actions**.
2. Click **New repository secret**.
3. Add `OPENCODE_API_KEY` (for agent workflows later).

Reference in workflow:
```yaml
env:
  OPENCODE_API_KEY: ${{ secrets.OPENCODE_API_KEY }}
```

---

## Part 8: The Nightly Workflow

See `.github/workflows/nightly.yml`. It runs on a cron schedule (9 AM UTC) and on demand. It runs tests and generates `nightly-report.md`.

---

## Part 9: Per-Week Code

See `WEEK09/0x0009_ci-example/workflow.yml` for a minimal workflow.

---

## Exercises

1. Push your repo to GitHub and confirm CI runs green.
2. Introduce a failing test, push, and observe the red X. Then fix and push again.
3. Add branch protection requiring CI to pass.
4. (Optional) Enable GitHub Pages deployment.
5. Write `week9-notes.md` explaining how CI protects an autonomous agent's changes.
6. Manually trigger the nightly workflow and inspect the artifact.

## Next Week

In Week 10 we build the autonomous agent that acts on the repository. See [WEEK10.md](WEEK10/WEEK10.md).


## Deep Dive: CI/CD Advanced

### Caching

```yaml
- uses: actions/cache@v4
  with:
    path: ~/.npm
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
```

### Matrix Builds

Test on multiple Node versions.

### Deployment Environments

Use GitHub Environments for production approvals.

---

## Lab 9: Improve CI

1. Add caching to ci.yml.
2. Add a matrix for Node 20 and 22.
3. Enable GitHub Pages.
4. Verify green.

---

## Reference: Workflow Triggers

- push
- pull_request
- schedule (cron)
- workflow_dispatch
- issues

---

## FAQ

**Q: How to debug a failing workflow?**
A: Check logs, reproduce locally.

---

## Extended Exercises

1. Add a lint workflow.
2. Add deployment.
3. Document CI design.


## Extended Lab 9: Hands-On Practice

This lab walks you through a complete exercise for Week 9. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK09/WEEK09.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week9-notes.md`.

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

1. Write a summary of what you learned in `week9-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week9-lab
   ```
2. Commit your notes:
   ```bash
   git add week9-notes.md
   git commit -m "docs: week 9 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week9-lab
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

## Week 9 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 9 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Appendix: CI Workflow (ci.yml)

```yaml
name: CI

on:
  push:
    branches: [main, "feature/*"]
  pull_request:
    branches: [main]

jobs:
  test:
    name: Test AutoCorp
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: autocorp
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "22"

      - name: Install dependencies
        run: npm ci --ignore-scripts || npm install --ignore-scripts

      - name: Lint
        run: npm run lint

      - name: Test
        run: npm test

      - name: Nightly report smoke test
        run: npm run nightly

      - name: Upload artifacts
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: autocorp-artifacts
          path: autocorp/nightly-report.md

```


## Appendix: Nightly Workflow (nightly.yml)

```yaml
name: Nightly AutoCorp Report

on:
  schedule:
    - cron: "0 9 * * *"
  workflow_dispatch:

jobs:
  nightly:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: autocorp
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
      - name: Install dependencies
        run: npm ci --ignore-scripts || npm install --ignore-scripts
      - name: Run tests
        run: npm test
      - name: Generate nightly report
        run: npm run nightly
      - name: Upload report
        uses: actions/upload-artifact@v4
        with:
          name: nightly-report
          path: autocorp/nightly-report.md

```


## Worked Example: Week 9 In Practice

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

## Week 9 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: CI/CD pipelines

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind CI/CD pipelines. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for CI/CD pipelines rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for CI/CD pipelines in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing CI/CD pipelines, consider:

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

## Hands-On Workshop: CI/CD pipelines

### Workshop Overview

In this workshop, you will apply CI/CD pipelines to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week9
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement CI/CD pipelines.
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

1. Write a summary in `week9-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 9"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week9
   ```

### Expected Outcomes

- You have implemented a small feature related to CI/CD pipelines.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying CI/CD pipelines At Scale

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

1. Explain CI/CD pipelines in your own words.
2. Draw the architecture for CI/CD pipelines.
3. What are the top 3 risks and mitigations?
4. How would you test CI/CD pipelines?
5. How would you scale CI/CD pipelines to 10 products?

---

## Week 9 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
