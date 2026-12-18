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

# Week 8: Midterm Exam

## Midterm Exam

The midterm exam covers Weeks 1-7. It consists of:

1. **Written (40%)**: Short answer questions on agent concepts, Pi Harness basics, prompt engineering, tools, and Git.
2. **Practical (40%)**: Given a small codebase, use Pi to fix a bug, add a feature with tests, and open a pull request.
3. **Oral/Review (20%)**: Explain your code and decisions to the instructor.

---

## Part 1: Written Exam Topics

### Agent Concepts

- Define: agent, harness, model, tool, context.
- Explain the agent loop in your own words.
- What is the difference between a chatbot and an agent?
- Name three risks of autonomous agents and mitigations.

### Pi Harness

- Where does Pi store config? (`~/.pi/agent/`)
- Name three slash commands and what they do.
- How does Pi load AGENTS.md?
- How do you connect Ollama to Pi?

### Prompt Engineering

- What makes a good prompt? (Goal, constraints, verification)
- What is context engineering?
- Name two anti-patterns.

### Tools

- List Pi's built-in tools.
- How do you restrict tools for safety?
- What is the difference between `edit` and `write`?

### Git

- Explain clone, branch, commit, push, pull request.
- Why should agents not push to main directly?

---

## Part 2: Practical Exam

You will be given a small "Bookmark Manager" scaffold (see `WEEK08/0x0008_midterm-starter/`). Tasks:

1. Run the existing tests; confirm they pass.
2. Add a new function `removeBookmark(list, url)` with tests.
3. Fix a seeded bug (the `addBookmark` function has an off-by-one or validation issue).
4. Use Pi to help, but review all changes.
5. Create a branch, commit, push, and open a pull request.
6. Write a short PR description.

### Seeded Bug Example

In `bookmarks.js`, `addBookmark` might not validate URLs. Fix it to throw on empty URL.

---

## Part 3: Oral Review

Be prepared to explain:

- Why you structured the code the way you did.
- How your tests prove correctness.
- What safety measures you used with Pi.
- How you would extend the app with an agent.

---

## Part 4: Study Checklist

- [ ] Define agent, harness, model, tool, context.
- [ ] Install Pi on your OS and connect a provider.
- [ ] Use slash commands: /login, /model, /resume, /tree, /export.
- [ ] Write an AGENTS.md and explain how Pi loads it.
- [ ] Write a clear prompt using Goal + Constraints + Verification.
- [ ] Explain the agent loop (model -> tool call -> harness -> result).
- [ ] Use git: clone, branch, commit, push, pull request.
- [ ] Run tests with `npm test` and read pass/fail output.
- [ ] Explain why tests gate agent changes.
- [ ] Explain escalation and nightly reports.

---

## Part 5: Midterm Project Prompt

Build a small "Bookmark Manager" app (analogous to AutoCorp) with:

- Pure logic module with at least 5 functions.
- At least 8 unit tests.
- A web UI that persists to localStorage.
- A README explaining how to run and test.

Submit the repository URL. The autonomous agent is not required yet.

---

## Part 6: Per-Week Code

See `WEEK08/0x0008_midterm-starter/` for the starter scaffold.

---

## Exercises

1. Complete the practical exam tasks.
2. Review your own PR before submitting.
3. Write a reflection: what was hardest and why.

## Next Week

Week 9 resumes with GitHub CI/CD. See [WEEK09.md](WEEK09/WEEK09.md).


## Deep Dive: Exam Preparation

### Time Management

- Written: 40 min
- Practical: 60 min
- Oral: 20 min

### Practical Tips

- Run tests early.
- Commit often.
- Review diffs.

---

## Lab 8: Mock Exam

1. Set a 2-hour timer.
2. Complete the bookmark manager tasks.
3. Grade yourself against the rubric.
4. Note weak areas.

---

## Reference: Grading Rubric

| Section | Weight |
|---|---|
| Written | 40% |
| Practical | 40% |
| Oral | 20% |

---

## FAQ

**Q: Can I use Pi during the exam?**
A: Yes, as specified.

---

## Extended Exercises

1. Redo the practical without Pi.
2. Teach a concept to a peer.
3. Write a study guide.


## Extended Lab 8: Hands-On Practice

This lab walks you through a complete exercise for Week 8. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK08/WEEK08.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week8-notes.md`.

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

1. Write a summary of what you learned in `week8-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week8-lab
   ```
2. Commit your notes:
   ```bash
   git add week8-notes.md
   git commit -m "docs: week 8 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week8-lab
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

## Week 8 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 8 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Worked Example: Week 8 In Practice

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

## Week 8 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Midterm preparation

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Midterm preparation. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Midterm preparation rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Midterm preparation in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Midterm preparation, consider:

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

## Hands-On Workshop: Midterm preparation

### Workshop Overview

In this workshop, you will apply Midterm preparation to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week8
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Midterm preparation.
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

1. Write a summary in `week8-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 8"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week8
   ```

### Expected Outcomes

- You have implemented a small feature related to Midterm preparation.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Midterm preparation At Scale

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

1. Explain Midterm preparation in your own words.
2. Draw the architecture for Midterm preparation.
3. What are the top 3 risks and mitigations?
4. How would you test Midterm preparation?
5. How would you scale Midterm preparation to 10 products?

---

## Week 8 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
