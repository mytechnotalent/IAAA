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

# Week 13: Final Q&A and Troubleshooting

## What You'll Learn This Week

This week is an open Q&A and troubleshooting session. There are no new concepts. Use it to solidify your understanding and fix lingering issues.

---

## Part 1: Common Issues And Fixes

### Pi Will Not Start

- Reinstall: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`
- Check Node version: `node --version` (need 22+).
- Check PATH.

### Model Not Available

- Run `/login` again.
- Check `OPENCODE_API_KEY` is set in the same shell.
- For Ollama, ensure `ollama serve` is running and `models.json` is valid JSON.

### Tests Fail In CI But Pass Locally

- Check Node version mismatch (CI uses 22).
- Check working directory (`autocorp/`).
- Check that dependencies are installed (`npm ci`).

### Agent Opens Bad PRs

- Tighten AGENTS.md rules.
- Restrict editable paths.
- Require tests to pass before PR creation.
- Add a human review step.

### Context Window Full

- Start a new session with a summary.
- Reduce attached files.
- Use compaction.

### Bash Not Found On Windows

- Install Git for Windows.
- Set `shellPath` in settings.json.

---

## Part 2: Troubleshooting Checklist

Run `WEEK13/0x0013_troubleshooting/checks.sh` to verify your environment.

- [ ] Node 22+
- [ ] npm works
- [ ] git works
- [ ] pi works
- [ ] provider credentials set
- [ ] tests pass locally

---

## Part 3: Q&A Topics

Bring questions on:
- Anything from Weeks 1-12.
- Your final project plans.
- Career advice for agentic/AI engineering.

---

## Part 4: Self-Assessment

Rate yourself 1-5 on each:
- [ ] I can install and run Pi on my OS.
- [ ] I can connect at least one provider.
- [ ] I can write an effective agent prompt.
- [ ] I can use Git and GitHub for a project.
- [ ] I can write and run unit tests.
- [ ] I can configure GitHub Actions CI.
- [ ] I can describe an autonomous agent workflow with safety controls.
- [ ] I can explain cloud vs local model trade-offs.
- [ ] I can manage multiple agents/models.

If any is below 3, review that week's material.

---

## Part 5: Performance Tips

- Use a fast model for triage, strong model for coding.
- Keep context small; summarize large files.
- Run tests in CI, not locally for every agent step.
- Cache dependencies in GitHub Actions.

---

## Exercises

1. Fix one lingering issue in your setup.
2. Run the troubleshooting checks.
3. Help a classmate debug their setup.
4. Write `week13-notes.md` with your top 3 lessons learned.

## Next Week

Week 14 is the final project. See [WEEK14.md](WEEK14/WEEK14.md).


## Deep Dive: Troubleshooting Methodology

### Step 1: Reproduce

Get the exact error.

### Step 2: Isolate

Minimal reproduction.

### Step 3: Check Logs

Pi, CI, Ollama logs.

### Step 4: Fix

Apply smallest change.

### Step 5: Verify

Re-run tests.

---

## Lab 13: Debug A Failure

1. Introduce a bug.
2. Run tests; see failure.
3. Use Pi to diagnose.
4. Fix and verify.

---

## Reference: Useful Commands

```bash
node --version
npm ci
npm test
git log --oneline
```

---

## FAQ

**Q: Where are Pi logs?**
A: In the UI and session files.

---

## Extended Exercises

1. Create a troubleshooting runbook.
2. Help a peer.
3. Document 5 common errors.


## Extended Lab 13: Hands-On Practice

This lab walks you through a complete exercise for Week 13. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK13/WEEK13.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week13-notes.md`.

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

1. Write a summary of what you learned in `week13-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week13-lab
   ```
2. Commit your notes:
   ```bash
   git add week13-notes.md
   git commit -m "docs: week 13 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week13-lab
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

## Week 13 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 13 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Worked Example: Week 13 In Practice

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

## Week 13 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Troubleshooting and Q&A

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Troubleshooting and Q&A. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Troubleshooting and Q&A rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Troubleshooting and Q&A in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Troubleshooting and Q&A, consider:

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

## Hands-On Workshop: Troubleshooting and Q&A

### Workshop Overview

In this workshop, you will apply Troubleshooting and Q&A to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week13
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Troubleshooting and Q&A.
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

1. Write a summary in `week13-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 13"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week13
   ```

### Expected Outcomes

- You have implemented a small feature related to Troubleshooting and Q&A.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Troubleshooting and Q&A At Scale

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

1. Explain Troubleshooting and Q&A in your own words.
2. Draw the architecture for Troubleshooting and Q&A.
3. What are the top 3 risks and mitigations?
4. How would you test Troubleshooting and Q&A?
5. How would you scale Troubleshooting and Q&A to 10 products?

---

## Week 13 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
