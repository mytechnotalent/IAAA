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

# Week 5: Tools and Function Calling - Letting The Agent Work With Files, Shell, and Git

## What You'll Learn This Week

By the end of this week, you will be able to:

- Explain what a tool is in agent terms.
- List Pi's built-in tools and what each does.
- Understand how function calling works (model asks, harness executes).
- Control which tools Pi has access to.
- Use Pi to read, edit, search, and run commands safely.
- Connect Git operations to an agent workflow.

---

## Part 1: How Tools Work

When you give an agent a task, the model cannot directly touch your computer. Instead it emits a **tool call**: a structured request like "please run `read` on file `src/app.js`". The harness (Pi) receives that request, runs the tool, and sends the result back to the model. The model then decides the next step.

This loop - model thinks, requests tool, harness runs, model thinks again - is called the **agent loop**. It continues until the model produces a final text answer or runs out of context.

### Why This Design?

- **Safety**: You control which tools exist.
- **Observability**: You see every tool call.
- **Portability**: The same model can drive different harnesses.

### The Tool Call Format

A tool call is JSON-like:

```json
{ "tool": "read", "args": { "path": "autocorp/autocorp.js" } }
```

Pi executes it and returns the result as text to the model.

---

## Part 2: Pi's Built-In Tools

| Tool | Purpose |
|---|---|
| `read` | Read a file's contents. |
| `write` | Create or overwrite a file. |
| `edit` | Make a targeted text replacement in a file. |
| `bash` | Run a shell command. |
| `grep` | Search file contents with a regex. |
| `find` | Find files by name pattern. |

### Bash vs PowerShell

On Windows, Pi uses Git Bash by default for the `bash` tool. You can replace it with PowerShell by adding to `~/.pi/agent/settings.json`:

```json
{
  "defaultTools": ["read", "powershell", "edit", "write"]
}
```

---

## Part 3: Controlling Tool Access

You can limit tools for safety. In `settings.json`:

```json
{
  "defaultTools": ["read", "grep", "find"]
}
```

This gives Pi read-only access - it can explore but not modify. Great for code review or untrusted repositories.

You can also enable codemode (for decision/image models and MCP) with:

```json
{
  "defaultTools": ["+codemode"]
}
```

---

## Part 4: A Walkthrough - Read, Edit, Test

Let's use Pi to make a real change.

1. Create a practice project:
   ```bash
   mkdir -p ~/tool-practice && cd ~/tool-practice
   echo 'function add(a, b) { return a - b; }' > math.js
   echo 'const { add } = require("./math"); console.log(add(2,3));' > index.js
   ```
2. Start Pi:
   ```bash
   pi
   ```
3. Prompt:
   ```text
   Read math.js. The add function subtracts instead of adds. Fix it, then run `node index.js` to verify the output is 5.
   ```
4. Watch Pi use `read`, then `edit`, then `bash`. Verify the output.

This is the core agent loop in action.

---

## Part 5: Git With Agents

Pi can run git commands via the `bash` tool. A typical safe workflow:

```text
Create a new branch called fix/add-function.
Fix the bug in math.js.
Run the tests.
Commit with message "fix: correct add function".
Show me the git diff and git log.
Do NOT push.
```

Always review the diff before pushing. Agents can make mistakes.

### Rules For Agent Git Work

1. Never let an agent push to `main` directly.
2. Always require a pull request for review.
3. Use feature branches.
4. Run tests before committing.
5. Read the diff yourself.

---

## Part 6: Safety Controls

- **Permission gates**: Build your own confirmation flows with extensions (see Pi examples).
- **Path protection**: Protect sensitive files (`.env`, secrets) with extensions.
- **Sandboxing**: Run Pi in a container for untrusted work.
- **Read-only mode**: Limit tools to read-only for exploration.

---

## Part 7: Extensions And Tools

Pi's built-in tools are just the start. You can add custom tools via extensions (TypeScript) or install packages that add tools. We cover extensions in Week 11.

See `WEEK05/0x0005_tools-demo/demo.js` for a simulated tool loop.

---

## Part 8: Observability

Every tool call is shown in the Pi UI. You can review exactly what the agent did. For CI, use `--mode json` to capture tool calls as structured events.

---

## Exercises

1. Repeat the walkthrough but make Pi explain each tool call before running it (add to AGENTS.md: "Before each tool call, state what you are about to do and why.").
2. Put Pi in read-only mode (only `read`, `grep`, `find`) and ask it to audit a folder for TODO comments.
3. Ask Pi to create a git branch, make a change, commit it, and show the diff - but not push.
4. Write a short note comparing the `edit` tool (targeted replacement) vs `write` tool (full overwrite). When is each appropriate?
5. (Advanced) Read the Pi extension examples for permission gates.
6. Run the tools demo: `node WEEK05/0x0005_tools-demo/demo.js`.

## Next Week

In Week 6 we start building AutoCorp for real. See [WEEK06.md](WEEK06/WEEK06.md).


## Deep Dive: Tool Safety

### Permission Levels

- **Read-only**: read, grep, find. Safe for exploration.
- **Write**: edit, write. Can modify files.
- **Execute**: bash, powershell. Can run anything.

### Restricting Tools

In `settings.json`:
```json
{ "defaultTools": ["read", "grep", "find"] }
```

### Path Protection

Use extensions to block edits to sensitive files (`.env`, `.git/`).

### Audit Logging

In CI, use `--mode json` to capture all tool calls for review.

---

## Lab 5: Tool Restriction Experiment

1. Configure Pi with read-only tools.
2. Ask it to "fix a bug in app.js".
3. Observe that it cannot edit.
4. Switch to full tools and repeat.
5. Compare behavior and safety.

---

## Reference: All Built-In Tools

| Tool | Args | Description |
|---|---|---|
| read | path | Read file |
| write | path, content | Write file |
| edit | path, old, new | Targeted replace |
| bash | command | Run shell command |
| grep | pattern, path | Search contents |
| find | pattern, path | Find files |

---

## FAQ

**Q: Can I add custom tools?**
A: Yes, via extensions.

**Q: Are tool calls logged?**
A: Yes, in the Pi UI and JSON mode.

---

## Extended Exercises

1. Create a read-only Pi profile for code review.
2. Write an extension that blocks `.env` edits.
3. Audit a session's tool calls.
4. Compare `edit` vs `write` on a large file.


## Extended Lab 5: Hands-On Practice

This lab walks you through a complete exercise for Week 5. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK05/WEEK05.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week5-notes.md`.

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

1. Write a summary of what you learned in `week5-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week5-lab
   ```
2. Commit your notes:
   ```bash
   git add week5-notes.md
   git commit -m "docs: week 5 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week5-lab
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

## Week 5 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 5 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Appendix: demo.js Source

```js
// Simulated tool loop
const tools = {
  read: (f) => "contents of " + f,
  bash: (c) => "ran: " + c,
};
function agent(task) {
  console.log("Task:", task);
  console.log("Tool read:", tools.read("app.js"));
  console.log("Tool bash:", tools.bash("npm test"));
}
agent("fix bug");

```


## Worked Example: Week 5 In Practice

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

## Week 5 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Tools and function calling

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Tools and function calling. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Tools and function calling rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Tools and function calling in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Tools and function calling, consider:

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

## Hands-On Workshop: Tools and function calling

### Workshop Overview

In this workshop, you will apply Tools and function calling to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week5
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Tools and function calling.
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

1. Write a summary in `week5-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 5"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week5
   ```

### Expected Outcomes

- You have implemented a small feature related to Tools and function calling.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Tools and function calling At Scale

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

1. Explain Tools and function calling in your own words.
2. Draw the architecture for Tools and function calling.
3. What are the top 3 risks and mitigations?
4. How would you test Tools and function calling?
5. How would you scale Tools and function calling to 10 products?

---

## Week 5 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
