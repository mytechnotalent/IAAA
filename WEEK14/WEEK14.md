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

# Week 14: Final Projects

## Final Project Overview

The final project is your chance to apply everything from the course. Choose one of the two options below (or propose your own with instructor approval). Submit a repository URL and a 5-minute demo video.

---

## Final Project Option 1: The Autonomous Maintainer

Build an agent that keeps a real open-source repository healthy for one week.

### Requirements

- A GitHub repository you own or have permission to automate.
- An `AGENTS.md` with clear scope and safety rules.
- A GitHub Actions workflow that runs the agent on a schedule.
- The agent triages new issues (labels, summarizes).
- The agent fixes at least one trivial issue (typo, docs) and opens a PR.
- CI must pass on agent PRs.
- A `REPORT.md` summarizing: PRs opened, CI pass rate, time saved, incidents.

### Evaluation

- Functionality (40%)
- Safety controls (25%)
- Code quality and tests (20%)
- Documentation and report (15%)

---

## Final Project Option 2: Extend AutoCorp

Extend AutoCorp into a richer autonomous engineering org.

### Requirements

- AutoCorp base app with tests and CI.
- Add a 6th agent (e.g., Documentation Agent or Security Agent).
- Implement priority scoring in triageIssue.
- Add a manager approval step before merge (GitHub environment protection).
- Agent only writes to allowed paths.
- At least 20 unit tests.
- A `README.md` with setup and usage.

### Evaluation

- Functionality (40%)
- Safety controls (25%)
- Code quality and tests (20%)
- Documentation (15%)

---

## Part 1: Project Planning

Before coding, write a one-page plan:
- Goal
- Agents and roles
- Safety boundaries
- Success metrics
- Timeline

---

## Part 2: Implementation Tips

- Start from the AutoCorp scaffold.
- Add one agent at a time.
- Write tests for each new function.
- Keep PRs small.
- Document as you go.

---

## Part 3: Submission

1. Push your project to GitHub.
2. Ensure CI is green.
3. Submit the repository URL and demo video link.
4. Include a `REFLECTION.md` with: what you learned, what was hardest, what you would do differently.

---

## Part 4: Per-Week Code

See `WEEK14/0x0014_final-starter/` for a starter scaffold.

---

## Congratulations

You have completed DC540 - Introduction To Autonomous Agentic Applications. You now have the skills to install an agent harness, connect it to models, build multi-agent applications, automate them with CI, and govern autonomous agents safely. Go build something amazing.


## Deep Dive: Project Management

### Agile For Agents

- Small iterations.
- Frequent reviews.
- Clear acceptance criteria.

### Documentation

- README
- AGENTS.md
- REPORT.md

### Metrics

- PRs opened
- CI pass rate
- Escalations
- Time saved

---

## Lab 14: Plan Your Project

1. Write a one-page plan.
2. List agents and roles.
3. Define safety boundaries.
4. Set success metrics.

---

## Reference: Submission Checklist

- [ ] Repo URL
- [ ] CI green
- [ ] Demo video
- [ ] REFLECTION.md

---

## FAQ

**Q: Can I work in a team?**
A: Yes, coordinate roles.

---

## Extended Exercises

1. Present your project.
2. Review a peer's project.
3. Write a blog post about it.


## Extended Lab 14: Hands-On Practice

This lab walks you through a complete exercise for Week 14. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK14/WEEK14.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week14-notes.md`.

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

1. Write a summary of what you learned in `week14-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week14-lab
   ```
2. Commit your notes:
   ```bash
   git add week14-notes.md
   git commit -m "docs: week 14 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week14-lab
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

## Week 14 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 14 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Worked Example: Week 14 In Practice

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

## Week 14 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Final projects

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Final projects. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Final projects rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Final projects in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Final projects, consider:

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

## Hands-On Workshop: Final projects

### Workshop Overview

In this workshop, you will apply Final projects to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week14
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Final projects.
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

1. Write a summary in `week14-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 14"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week14
   ```

### Expected Outcomes

- You have implemented a small feature related to Final projects.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Final projects At Scale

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

1. Explain Final projects in your own words.
2. Draw the architecture for Final projects.
3. What are the top 3 risks and mitigations?
4. How would you test Final projects?
5. How would you scale Final projects to 10 products?

---

## Week 14 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
