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

# Week 10: The Autonomous Agent - Issues, Branches, Commits, and Pull Requests

## What You'll Learn This Week

By the end of this week, you will be able to:

- Design an autonomous agent workflow for a GitHub repository (AutoCorp).
- Have agents triage issues and plan work.
- Have agents create branches, commit, and open PRs.
- Implement escalation (ping the manager when blocked).
- Gate agent PRs behind CI.

---

## Part 1: The AutoCorp Pipeline

AutoCorp agents follow this pipeline:

1. **Triage Agent** reads new issues labeled `agent-task`.
2. If solvable, **Planner Agent** creates a plan.
3. **Coder Agent** implements on a feature branch.
4. **Tester Agent** runs tests.
5. **Reviewer Agent** reviews the diff.
6. If all pass, open a PR.
7. If blocked at any step, **escalate** by opening a `needs-human` issue.

It never pushes to `main` directly. It never merges its own PR.

### Pipeline Diagram

See `hardware/agent-pipeline.png`.

---

## Part 2: Escalation

Escalation is the key to safe autonomy. When an agent cannot proceed (unclear spec, failing tests, policy violation), it stops and pings the manager with context and a suggested next step.

See `escalateIfNeeded` in `autocorp.js`. It returns `{ escalate, title, body }`.

### When To Escalate

- Issue is ambiguous or too large.
- Touches sensitive areas (auth, secrets, payments).
- Tests fail and cannot be fixed in 2 attempts.
- Policy violation detected.

---

## Part 3: Nightly Report

A scheduled workflow runs tests + pipeline and produces `nightly-report.md` for the manager each morning. See `nightly.js` and `nightly.yml`.

### Report Contents

- Date
- Selected product
- Test results
- Issues triaged (auto vs needs-human)
- Escalations
- Next steps

---

## Part 4: Manager Chooses The Product

The manager edits `product.yml` (or labels an issue) to select which product AutoCorp builds next. Agents read the selected product and scope their work accordingly. This is the "managing autonomous apps" skill.

### Example product.yml

```yaml
selected: taskflow
- name: taskflow
  description: A personal task manager web app
- name: bookmark-manager
  description: A bookmark manager with tags and search
```

---

## Part 5: Safety Controls

1. Branch only: `agent/*` branches.
2. No push to main: branch protection.
3. CI must pass: PR cannot merge without green CI.
4. Human merge: maintainer reviews.
5. Scope limits: AGENTS.md restricts editable paths.
6. Cost limits: token/time budgets.
7. Audit log: save agent output as artifacts.

---

## Part 6: AGENTS.md For AutoCorp

Add to your repo's `AGENTS.md`:

```markdown
# AutoCorp Agent Rules

- You may only edit files under autocorp/ and docs/.
- Never edit .github/workflows/ or secrets.
- Always run npm test before committing.
- Always create a feature branch; never commit to main.
- Open a pull request; never merge.
- Keep changes small and focused on one issue.
- If unsure, stop and escalate instead of guessing.
```

---

## Part 7: Per-Week Code

See `WEEK10/0x0010_agent-example/escalate-demo.js` for an escalation demo.

---

## Exercises

1. Create `.github/workflows/agent.yml` from the skeleton (use `workflow_dispatch`).
2. Add agent rules to `AGENTS.md`.
3. Manually run the workflow and inspect the output artifact.
4. Review any PR the agent opens; practice rejecting a bad one.
5. Trigger an escalation scenario and verify the `needs-human` issue is created.
6. Write `week10-notes.md` with your safety checklist.

## Next Week

In Week 11 we connect Pi to GitHub and custom tools via MCP and extensions. See [WEEK11.md](WEEK11/WEEK11.md).


## Deep Dive: Agent Safety In Practice

### Threat Model

- Agent runs arbitrary commands.
- Agent may leak secrets.
- Agent may make breaking changes.

### Mitigations

- Restrict tools.
- Branch protection.
- Human review.
- Cost limits.

### Incident Response

If an agent misbehaves:
1. Revoke its credentials.
2. Revert its commits.
3. Review logs.
4. Tighten rules.

---

## Lab 10: Escalation Drill

1. Create an issue that should escalate.
2. Run the agent (or simulate).
3. Verify a needs-human issue is created.
4. Document the flow.

---

## Reference: Safety Checklist

- [ ] Least privilege
- [ ] Human in the loop
- [ ] Transparency
- [ ] Audit logs
- [ ] Cost limits

---

## FAQ

**Q: Can agents be fully autonomous?**
A: Only in low-risk, well-tested domains.

---

## Extended Exercises

1. Write an incident response plan.
2. Add a cost budget alert.
3. Review agent logs from a run.


## Extended Lab 10: Hands-On Practice

This lab walks you through a complete exercise for Week 10. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK10/WEEK10.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week10-notes.md`.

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

1. Write a summary of what you learned in `week10-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week10-lab
   ```
2. Commit your notes:
   ```bash
   git add week10-notes.md
   git commit -m "docs: week 10 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week10-lab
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

## Week 10 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 10 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Appendix: Agent Workflow (agent.yml)

```yaml
name: Autonomous Agent

on:
  workflow_dispatch:
  issues:
    types: [labeled]

jobs:
  agent:
    if: github.event_name == 'workflow_dispatch' || contains(github.event.label.name, 'agent-task')
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
      - name: Install Pi
        run: npm install -g --ignore-scripts @earendil-works/pi-coding-agent
      - name: Run AutoCorp agent
        env:
          OPENCODE_API_KEY: ${{ secrets.OPENCODE_API_KEY }}
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: |
          pi -p "You are the AutoCorp orchestrator. Read open issues labeled 'agent-task'. Triage each. For solvable ones, create a plan, implement on a feature branch, run npm test in autocorp/, and open a PR. Escalate unsolvable ones by opening a needs-human issue. Never merge." \
            --mode json > agent-output.json
      - name: Upload output
        uses: actions/upload-artifact@v4
        with:
          name: agent-output
          path: agent-output.json

```


## Appendix: Escalation Demo

```js
function escalateIfNeeded(state){ if(state.blocked) return {escalate:true,title:"needs-human: "+state.task}; return {escalate:false}; }
console.log(JSON.stringify(escalateIfNeeded({blocked:true,task:"unclear spec"}),null,2));

```


## Worked Example: Week 10 In Practice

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

## Week 10 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Autonomous agents and escalation

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Autonomous agents and escalation. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Autonomous agents and escalation rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Autonomous agents and escalation in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Autonomous agents and escalation, consider:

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

## Hands-On Workshop: Autonomous agents and escalation

### Workshop Overview

In this workshop, you will apply Autonomous agents and escalation to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week10
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Autonomous agents and escalation.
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

1. Write a summary in `week10-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 10"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week10
   ```

### Expected Outcomes

- You have implemented a small feature related to Autonomous agents and escalation.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Autonomous agents and escalation At Scale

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

1. Explain Autonomous agents and escalation in your own words.
2. Draw the architecture for Autonomous agents and escalation.
3. What are the top 3 risks and mitigations?
4. How would you test Autonomous agents and escalation?
5. How would you scale Autonomous agents and escalation to 10 products?

---

## Week 10 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
