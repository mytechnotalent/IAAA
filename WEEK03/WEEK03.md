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

# Week 3: Pi Harness Basics - CLI, Sessions, Models, AGENTS.md, and SYSTEM.md

## What You'll Learn This Week

By the end of this week, you will be able to:

- Start Pi in different modes (interactive, print, JSON).
- Resume and branch sessions.
- Switch models mid-session.
- Create an `AGENTS.md` file to give Pi persistent instructions.
- Create a `SYSTEM.md` file to customize the system prompt.
- Understand Pi's configuration directory layout.

---

## Part 1: Pi's Directory Layout

Pi stores everything under `~/.pi/agent/`:

| Path | Purpose |
|---|---|
| `~/.pi/agent/auth.json` | Stored credentials (API keys, OAuth tokens). Keep private. |
| `~/.pi/agent/models.json` | Custom model/provider configuration. |
| `~/.pi/agent/settings.json` | Pi settings (tools, shell path, etc.). |
| `~/.pi/agent/sessions/` | Saved conversation sessions. |
| `~/.pi/agent/extensions/` | Your extensions (TypeScript). |
| `~/.pi/agent/skills/` | Your skills (Markdown). |
| `~/.pi/agent/prompts/` | Prompt templates. |

**Never commit `auth.json` or `models.json` if they contain secrets.**

### Directory Layout Diagram

```
~/.pi/agent/
├── auth.json
├── models.json
├── settings.json
├── sessions/
├── extensions/
├── skills/
└── prompts/
```

---

## Part 2: Starting Pi

### Interactive Mode (Default)

```bash
cd /path/to/your/project
pi
```

This opens the full terminal UI. You type at the bottom; Pi responds above.

### Print Mode (One-Shot)

Run a single prompt and exit:

```bash
pi -p "Summarize the README.md file in this folder."
```

Useful for scripts and CI.

### JSON Mode

Stream events as JSON:

```bash
pi -p "List the files in this folder." --mode json
```

### RPC Mode

JSON protocol over stdin/stdout for non-Node integrations. See the Pi docs for details.

---

## Part 3: Essential Slash Commands

Inside Pi, type these at the prompt:

| Command | What It Does |
|---|---|
| `/login` | Authenticate with a provider. |
| `/logout` | Remove stored credentials. |
| `/model` | Pick a model. |
| `/thinking` | Set thinking level (low/medium/high). |
| `/resume` | Resume a previous session. |
| `/tree` | Navigate session branches. |
| `/export` | Export session to HTML. |
| `/share` | Upload session to a GitHub gist. |
| `/scoped-models` | Control which models `Ctrl+P` cycles through. |
| `/exit` | Exit Pi. |

Shortcuts:

- `Ctrl+P` - cycle through scoped models.
- `Ctrl+S` - save selected model/thinking level as default.
- `Ctrl+L` - open model picker.
- `Enter` - send a steering message while the agent works.
- `Alt+Enter` - send a follow-up message.

---

## Part 4: Sessions

Pi saves every session automatically. Sessions are stored as trees, so you can branch.

### Resume The Most Recent Session

```bash
pi --continue
```

### Resume A Specific Session

Inside Pi, run `/resume` and pick from the list.

### Branching

Inside Pi, run `/tree` to navigate to any previous point and continue from there. All branches live in a single file. This is powerful for exploring different approaches without losing work.

### Export And Share

```text
/export
/share
```

`/share` uploads to a GitHub gist and returns a URL.

---

## Part 5: AGENTS.md - Persistent Instructions

`AGENTS.md` is a Markdown file containing instructions Pi should follow whenever it works in a folder. Pi loads it from:

1. `~/.pi/agent/AGENTS.md` (global)
2. Parent directories of your project
3. Your project's root directory

### Create A Project AGENTS.md

In your project folder, create `AGENTS.md`:

```markdown
# Project Instructions

You are helping build AutoCorp, an autonomous software delivery team of AI agents.

## Rules
- Always run the tests before committing.
- Use Node.js built-in test runner.
- Never commit secrets or .env files.
- Prefer small, focused commits with clear messages.
- When in doubt, ask before making large changes.
```

Pi reads this at startup and follows it. You can ask Pi to edit its own `AGENTS.md` ("Add a rule that all functions must have docstrings").

### Global AGENTS.md

Create `~/.pi/agent/AGENTS.md` for instructions that apply to every project, such as your preferred coding style or your name.

### Example File

See `WEEK03/0x0003_pi-basics/AGENTS.md.example`.

---

## Part 6: SYSTEM.md - Custom System Prompt

`SYSTEM.md` replaces or appends to Pi's default system prompt. Place it in your project root or `~/.pi/agent/`.

- If the file is named `SYSTEM.md`, it **replaces** the default system prompt entirely.
- If the file is named `APPEND_SYSTEM.md`, its contents are **appended** to the default.

Example `APPEND_SYSTEM.md`:

```markdown
Always respond in a friendly, encouraging tone suitable for a beginner.
Explain any technical term the first time you use it.
```

Use this sparingly; AGENTS.md is usually the right place for project rules.

---

## Part 7: Settings

Pi's settings live in `~/.pi/agent/settings.json`. Example:

```json
{
  "defaultTools": ["read", "bash", "edit", "write"],
  "shellPath": "/bin/bash"
}
```

On Windows, you might set:

```json
{
  "defaultTools": ["read", "powershell", "edit", "write"]
}
```

Restart Pi after changing settings.

---

## Part 8: Model Cycling

Use `/scoped-models` to choose which models `Ctrl+P` cycles through. Save with `Ctrl+S`. This is handy for switching between a fast cheap model (for quick edits) and a powerful model (for hard reasoning).

---

## Part 9: Context Files Auto-Discovery

Pi automatically loads:

- `AGENTS.md` from `~/.pi/agent/`, parent dirs, and project root.
- `SYSTEM.md` / `APPEND_SYSTEM.md` from project root or `~/.pi/agent/`.

Put your standing rules in `AGENTS.md` so you never have to repeat them.

---

## Exercises

1. Create a project folder `~/autocorp-practice` and an `AGENTS.md` in it with at least five rules.
2. Start Pi in that folder, ask it to summarize your AGENTS.md, and confirm it read it.
3. Start a session, ask Pi to create a file, then exit and resume with `pi --continue`.
4. Create `APPEND_SYSTEM.md` asking Pi to explain every technical term. Start a new session and ask "What is a pull request?" - observe the explanation style.
5. Try print mode: `pi -p "What files are in this folder?"`.
6. Copy the example AGENTS.md from `WEEK03/0x0003_pi-basics/`.

## Next Week

In Week 4 we learn prompt engineering and context engineering. See [WEEK04.md](WEEK04/WEEK04.md).


## Deep Dive: Session Management

### Session Storage Format

Sessions are stored as JSON trees in `~/.pi/agent/sessions/`. Each session file contains:
- Messages (user, assistant, tool calls, tool results)
- Branch points
- Model and thinking level changes

### Branching Workflow

1. Start a session and explore approach A.
2. Use `/tree` to go back to a previous point.
3. Try approach B.
4. Compare results.
5. Continue from the better branch.

### Exporting Sessions

- `/export` creates an HTML file you can share.
- `/share` uploads to a GitHub gist.

### Session Hygiene

- Start a new session for each distinct task.
- Use `/compact` or new sessions to manage context.
- Name sessions descriptively (if supported).

---

## Lab 3: Session Branching

1. Start Pi in a project folder.
2. Ask: "Create a file a.txt with 'version 1'."
3. Then ask: "Now change it to 'version 2'."
4. Use `/tree` to go back to after step 2.
5. Ask: "Instead, create b.txt."
6. Observe two branches.
7. Document in `week3-notes.md`.

---

## Reference: Configuration Files

### settings.json
```json
{
  "defaultTools": ["read", "bash", "edit", "write"],
  "shellPath": "/bin/bash"
}
```

### models.json (Ollama example)
```json
{
  "$schema": "https://pi.dev/schemas/models.schema.json",
  "providers": {
    "ollama": {
      "baseUrl": "http://localhost:11434/v1",
      "api": "openai-completions",
      "apiKey": "ollama",
      "models": [{ "id": "llama3.2" }]
    }
  }
}
```

---

## FAQ

**Q: Can I use multiple AGENTS.md files?**
A: Yes, Pi merges them from global to project.

**Q: Does SYSTEM.md replace AGENTS.md?**
A: No, they serve different purposes.

---

## Extended Exercises

1. Create a global AGENTS.md with your coding preferences.
2. Create a project AGENTS.md with project-specific rules.
3. Test that Pi follows both.
4. Write a SYSTEM.md that changes Pi's tone.
5. Compare sessions with and without context files.


## Extended Lab 3: Hands-On Practice

This lab walks you through a complete exercise for Week 3. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK03/WEEK03.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week3-notes.md`.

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

1. Write a summary of what you learned in `week3-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week3-lab
   ```
2. Commit your notes:
   ```bash
   git add week3-notes.md
   git commit -m "docs: week 3 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week3-lab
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

## Week 3 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 3 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Worked Example: Week 3 In Practice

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

## Week 3 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Pi Harness internals

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Pi Harness internals. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Pi Harness internals rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Pi Harness internals in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Pi Harness internals, consider:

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

## Hands-On Workshop: Pi Harness internals

### Workshop Overview

In this workshop, you will apply Pi Harness internals to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week3
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Pi Harness internals.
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

1. Write a summary in `week3-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 3"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week3
   ```

### Expected Outcomes

- You have implemented a small feature related to Pi Harness internals.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Pi Harness internals At Scale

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

1. Explain Pi Harness internals in your own words.
2. Draw the architecture for Pi Harness internals.
3. What are the top 3 risks and mitigations?
4. How would you test Pi Harness internals?
5. How would you scale Pi Harness internals to 10 products?

---

## Week 3 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
