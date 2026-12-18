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

# Week 4: Prompt Engineering and Context Engineering for Agents

## What You'll Learn This Week

By the end of this week, you will be able to:

- Write clear, effective prompts for an agent.
- Provide context (files, folders) efficiently.
- Use `@file` references in Pi.
- Keep context windows healthy with compaction.
- Understand why prompt quality matters more than model choice.

---

## Part 1: What Is Prompt Engineering?

A **prompt** is the instruction you give the agent. Prompt engineering is the skill of writing instructions that produce the result you want. With agents, prompt engineering matters even more than with chatbots, because the agent will *act* on your words - possibly editing files or running commands.

### The Golden Rule

Be specific about:
1. **What** you want.
2. **Where** (which files/folders).
3. **How** (constraints, style, tests).
4. **When done** (what success looks like).

Bad prompt: "Fix the app."
Good prompt: "In autocorp/autocorp.js, the triageIssue function does not handle empty titles. Find it, fix it so it returns needs-human, and add a test. Run npm test and show me the output."

---

## Part 2: Providing Context

### The @ Syntax

In Pi, type `@` in the editor to search for and attach a file:

```text
Summarize @README.md and list three improvements.
```

You can attach multiple files:

```text
Compare @old.txt and @new.txt and explain the differences.
```

### Folders

You can reference a folder; Pi will explore it:

```text
Explain the structure of @autocorp/ and how the modules connect.
```

### Pasting Content

You can also paste code or text directly into the prompt. Use this for short snippets. For large content, prefer `@file`.

---

## Part 3: Context Engineering

The **context window** is the amount of text the model can see at once. It is limited (often 100k-1M tokens). If you fill it with irrelevant content, the model performs worse and costs more.

### Tips

1. **Start narrow.** Attach only the files relevant to the task.
2. **Summarize large files first.** Ask Pi to summarize a big file before editing it.
3. **Use AGENTS.md.** Put standing instructions there instead of repeating them in every prompt.
4. **Let Pi search.** Instead of attaching ten files, say "Find where X is defined and read it."
5. **Compact.** Pi auto-compacts older messages when approaching the limit. You can also trigger compaction manually with `/compact` (if available) or by starting a new session.

### Compaction

When a session gets long, Pi summarizes older turns to free space. This is automatic but you can customize it with extensions. For very long tasks, prefer starting a fresh session with a summary note.

---

## Part 4: Prompt Patterns That Work Well

### Pattern 1: Goal + Constraints + Verification

```text
Goal: Add a "priority" field to triageIssue.
Constraints: Use existing style. Do not add dependencies.
Verification: Run `npm test` and show output.
```

### Pattern 2: Explore Before Edit

```text
First, explore @autocorp/ and explain how triage works. Do not edit anything yet.
```

Then after reading the explanation:

```text
Now implement the change we discussed, editing only autocorp/autocorp.js.
```

### Pattern 3: Stepwise With Checkpoints

```text
Step 1: Create the new function. Stop and show me the code before writing tests.
Step 2: After I approve, add tests.
```

### Pattern 4: Role Setting

```text
Act as a senior code reviewer. Review @autocorp/autocorp.js for security issues. List findings by severity.
```

---

## Part 5: Anti-Patterns

- **Vague goals**: "Make it better."
- **No verification**: If you do not ask Pi to run tests, it may declare success without checking.
- **Huge pastes**: Pasting 5000 lines of code wastes context and confuses the model. Attach the file instead.
- **Conflicting instructions**: "Be concise" + "Explain everything in detail." Pick one.
- **Trusting without review**: Always review agent edits, especially in unfamiliar code.

---

## Part 6: Context Files And Auto-Discovery

Pi automatically loads:

- `AGENTS.md` from `~/.pi/agent/`, parent dirs, and project root.
- `SYSTEM.md` / `APPEND_SYSTEM.md` from project root or `~/.pi/agent/`.

Put your standing rules in `AGENTS.md` so you never have to repeat them. This is context engineering: curating what the model sees by default.

---

## Part 7: Prompt Library

See `WEEK04/0x0004_prompt-patterns/patterns.md` for reusable patterns.

---

## Exercises

1. Take a vague prompt you have used before and rewrite it using the Goal + Constraints + Verification pattern.
2. In a project folder, create `AGENTS.md` with your preferred style rules. Start Pi and ask it to write a small function; observe that it follows your rules.
3. Practice `@file` references: ask Pi to summarize three files in a folder.
4. Deliberately fill context by attaching a large file, then ask Pi to summarize it; note the response quality. Then start a fresh session with a narrower prompt and compare.
5. Write five anti-pattern examples and their fixes in `week4-notes.md`.

## Next Week

In Week 5 we give the agent hands: tools and function calling. See [WEEK05.md](WEEK05/WEEK05.md).


## Deep Dive: Context Window Management

### Token Budgets

Models have limited context (e.g., 128k tokens). Every message, file, and tool result consumes tokens. When full, Pi compacts older messages.

### Strategies

1. **Narrow scope**: Attach only needed files.
2. **Summarize first**: Ask Pi to summarize large files.
3. **Chunk work**: Break large tasks into sessions.
4. **Use AGENTS.md**: Avoid repeating instructions.

### Measuring Context

Pi shows token usage in the footer (if available). Watch it during long sessions.

---

## Lab 4: Context Experiment

1. Start Pi in a folder with a large file (>1000 lines).
2. Prompt: "Summarize @large-file.txt" and note response quality.
3. Start a new session.
4. Prompt: "Read @large-file.txt and explain line 500."
5. Compare quality and speed.
6. Document findings.

---

## Reference: Prompt Templates Library

| Pattern | Use When |
|---|---|
| Goal + Constraints + Verification | Most tasks |
| Explore Before Edit | Unfamiliar code |
| Stepwise With Checkpoints | Risky changes |
| Role Setting | Reviews |

---

## FAQ

**Q: What if my prompt is too long?**
A: Split into multiple messages or use @file.

**Q: Can I reuse prompts?**
A: Yes, use prompt templates in `~/.pi/agent/prompts/`.

---

## Extended Exercises

1. Rewrite 5 vague prompts using the patterns.
2. Create a prompt template for "code review".
3. Test context limits with a huge file.
4. Write a context engineering checklist.


## Extended Lab 4: Hands-On Practice

This lab walks you through a complete exercise for Week 4. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK04/WEEK04.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week4-notes.md`.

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

1. Write a summary of what you learned in `week4-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week4-lab
   ```
2. Commit your notes:
   ```bash
   git add week4-notes.md
   git commit -m "docs: week 4 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week4-lab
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

## Week 4 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 4 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Worked Example: Week 4 In Practice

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

## Week 4 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Prompt and context engineering

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Prompt and context engineering. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Prompt and context engineering rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Prompt and context engineering in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Prompt and context engineering, consider:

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

## Hands-On Workshop: Prompt and context engineering

### Workshop Overview

In this workshop, you will apply Prompt and context engineering to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week4
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Prompt and context engineering.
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

1. Write a summary in `week4-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 4"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week4
   ```

### Expected Outcomes

- You have implemented a small feature related to Prompt and context engineering.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Prompt and context engineering At Scale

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

1. Explain Prompt and context engineering in your own words.
2. Draw the architecture for Prompt and context engineering.
3. What are the top 3 risks and mitigations?
4. How would you test Prompt and context engineering?
5. How would you scale Prompt and context engineering to 10 products?

---

## Week 4 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
