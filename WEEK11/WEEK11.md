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

# Week 11: MCP Servers and Extensions - Connecting Pi To GitHub and Custom Tools

## What You'll Learn This Week

By the end of this week, you will be able to:

- Explain what MCP (Model Context Protocol) is.
- Connect Pi to an MCP server.
- Use the GitHub MCP server to let Pi manage issues and PRs.
- Write a simple Pi extension (TypeScript) that adds a tool.
- Install and manage Pi packages.

---

## Part 1: What Is MCP?

**Model Context Protocol (MCP)** is a standard way to connect tools and data sources to agents. Instead of every agent inventing its own tool format, MCP provides a common protocol. An MCP server exposes tools (like "create GitHub issue" or "query database"); the agent's harness connects to it and makes those tools available.

Pi supports MCP via extensions or built-in MCP (newer versions). See Pi docs for the current MCP setup.

### Why MCP Matters

- Reusable tools across agents.
- Standardized security boundaries.
- Easier integration with external systems (GitHub, databases, APIs).

---

## Part 2: GitHub MCP Server

The GitHub MCP server lets Pi interact with GitHub: list issues, create PRs, read files, etc.

High-level setup (details in Pi/MCP docs):

1. Install the GitHub MCP server (via npm or as a Pi package).
2. Configure it with your `GITHUB_TOKEN`.
3. Start Pi; the GitHub tools appear.

Example Pi package install:
```bash
pi install npm:@modelcontextprotocol/server-github
```
(Use the actual package name from the MCP registry.)

Once connected, you can prompt:
```text
List open issues in this repo. Summarize each in one sentence.
```
```text
Create an issue titled "Add dark mode" with a description.
```

---

## Part 3: Writing A Pi Extension

Extensions are TypeScript modules in `~/.pi/agent/extensions/`. They can add tools, commands, and event handlers.

Minimal extension (`~/.pi/agent/extensions/hello.ts`):

```ts
import { type ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  pi.registerTool({
    name: "hello",
    description: "Say hello",
    parameters: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
    execute: async (_id, params) => {
      return { content: [{ type: "text", text: `Hello, ${params.name}!` }] };
    },
  });
}
```

Restart Pi or run `/reload`. The tool is now available to the model.

See `WEEK11/0x0011_extension-example/hello.ts`.

---

## Part 4: Installing Pi Packages

Bundle extensions, skills, prompts, and themes as packages:

```bash
pi install npm:@foo/pi-tools
pi install git:github.com/user/repo
```

List installed:
```bash
pi list
```

Remove:
```bash
pi remove <source>
```

---

## Part 5: Skills

A skill is a Markdown file with instructions, loaded on demand. Create `~/.pi/agent/skills/review.md`:

```markdown
# Code Review Skill

When asked to review code:
1. Check for security issues (injection, secrets, auth).
2. Check for missing tests.
3. Suggest performance improvements.
4. Output findings as a numbered list by severity.
```

Reference skills in prompts or configure auto-loading.

---

## Part 6: Prompt Templates

Reusable prompts as Markdown files in `~/.pi/agent/prompts/`. Type `/name` to expand.

Example `~/.pi/agent/prompts/pr.md`:
```markdown
Create a pull request for the current branch. Title: $1. Body: summarize the changes and link the issue.
```

Usage in Pi: `/pr "Add dark mode toggle"`.

---

## Part 7: Custom Escalation Tool

For AutoCorp, you could add an extension that exposes an `escalate` tool, letting the agent open a `needs-human` issue with one call.

---

## Exercises

1. Install a Pi package (any from pi.dev/packages) and use it.
2. Write the hello extension above and verify the tool works.
3. Create a skill file for "writing tests" and invoke it.
4. Create a prompt template for opening PRs.
5. (Advanced) Connect Pi to the GitHub MCP server and list issues.
6. Add an `escalate` extension and test it.

## Next Week

In Week 12 we run local models with Ollama. See [WEEK12.md](WEEK12/WEEK12.md).


## Deep Dive: Extending Pi

### Extension API

- registerTool
- registerCommand
- on(event, handler)

### Packaging

Bundle as npm package for reuse.

### MCP Integration

Connect external tools via MCP servers.

---

## Lab 11: Build An Extension

1. Create `~/.pi/agent/extensions/hello.ts`.
2. Register a tool.
3. Restart Pi.
4. Test the tool.

---

## Reference: Extension Locations

- `~/.pi/agent/extensions/` (global)
- Project-local (if supported)

---

## FAQ

**Q: TypeScript required?**
A: Yes for extensions.

---

## Extended Exercises

1. Build an `escalate` tool.
2. Install a community package.
3. Write a skill.


## Extended Lab 11: Hands-On Practice

This lab walks you through a complete exercise for Week 11. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK11/WEEK11.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week11-notes.md`.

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

1. Write a summary of what you learned in `week11-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week11-lab
   ```
2. Commit your notes:
   ```bash
   git add week11-notes.md
   git commit -m "docs: week 11 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week11-lab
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

## Week 11 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 11 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Appendix: hello.ts Extension

```ts
import { type ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  pi.registerTool({
    name: "hello",
    description: "Say hello",
    parameters: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
    execute: async (_id, params) => ({ content: [{ type: "text", text: "Hello, " + params.name }] }),
  });
}

```


## Worked Example: Week 11 In Practice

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

## Week 11 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: MCP and extensions

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind MCP and extensions. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for MCP and extensions rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for MCP and extensions in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing MCP and extensions, consider:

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

## Hands-On Workshop: MCP and extensions

### Workshop Overview

In this workshop, you will apply MCP and extensions to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week11
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement MCP and extensions.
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

1. Write a summary in `week11-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 11"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week11
   ```

### Expected Outcomes

- You have implemented a small feature related to MCP and extensions.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying MCP and extensions At Scale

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

1. Explain MCP and extensions in your own words.
2. Draw the architecture for MCP and extensions.
3. What are the top 3 risks and mitigations?
4. How would you test MCP and extensions?
5. How would you scale MCP and extensions to 10 products?

---

## Week 11 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
