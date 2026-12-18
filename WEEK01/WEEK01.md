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

# Week 1: Introduction and Overview of Autonomous Agentic Applications

## What You'll Learn This Week

By the end of this week, you will be able to:

- Explain in plain English what an AI agent is and how it differs from a chatbot.
- Describe the four parts of an agent: model, harness, tools, and context.
- Understand what the Pi Harness is and why we use it.
- Understand what an autonomous agentic application is.
- Understand the ethics of giving an AI agent the ability to act on your behalf.
- Set up a GitHub account and create your course repository.

---

## Part 1: What Is An AI Agent?

### From Chatbots To Agents

A **chatbot** answers questions. You type "What is the capital of France?" and it replies "Paris." The conversation ends there. The chatbot never touches your files, never runs a command, never changes anything in the real world.

An **agent** is different. An agent is given a **goal** and is allowed to **take actions** to reach that goal. Instead of just answering "Paris," an agent might:

1. Read a file on your computer.
2. Search the web.
3. Run a program.
4. Edit a document.
5. Send an email.
6. Open a pull request on GitHub.

The agent decides *which* actions to take, *in what order*, and *when it is done*. You give it a goal in plain English; it figures out the steps.

### A Simple Analogy

Imagine you hire a personal assistant. A chatbot is like a reference book the assistant can read to answer your questions. An agent is like the assistant themselves: you say "Please organize my inbox and reply to the urgent emails," and they go do it, reporting back when finished.

### Why Agents Are The Future Of Work

Over the next decade, most knowledge work will be assisted or performed by agents. Learning to *manage* agents - setting goals, boundaries, and review processes - is a career skill. This course teaches that skill using a concrete, relatable project: a software delivery team.

---

## Part 2: The Four Parts Of An Agent

Every agent, no matter how fancy, is made of four parts.

### 1. The Model (The Brain)

The **model** is a large language model (LLM) such as GPT-5, Claude, or a local model like Llama. The model reads text and writes text. It is the "thinking" part. It does not, by itself, have hands - it cannot open files or run commands. It can only produce text.

### 2. The Harness (The Body)

The **harness** is the program that wraps the model and gives it hands. The harness:

- Sends your message to the model.
- Receives the model's reply.
- If the model asks to run a tool (for example "read file X"), the harness runs that tool and sends the result back to the model.
- Repeats until the model says it is done.
- Shows you the final answer.

In this course our harness is **Pi** (from [pi.dev](https://pi.dev)). Pi is a minimal, extensible terminal coding agent. It is open source and runs on Windows, macOS, and Linux.

### 3. Tools (The Hands)

**Tools** are the actions the agent is allowed to perform. Common tools include:

- `read` - read a file.
- `write` - create or overwrite a file.
- `edit` - make a targeted change to a file.
- `bash` - run a shell command.
- `grep` - search file contents.
- `find` - find files by name.

The model never runs these directly. It *asks* the harness to run them, and the harness does. This is important for safety: you control which tools are available.

### 4. Context (The Memory)

**Context** is everything the model can "see" right now: your message, the files it has read, the results of tools it has run, and any instructions you have given it (via `AGENTS.md` files, for example). Models have a limited context window, so the harness manages what stays and what is summarized away.

### How The Four Parts Interact (The Agent Loop)

1. You send a goal.
2. The harness sends goal + context to the model.
3. The model replies with either a final answer or a tool request.
4. If tool request: harness runs tool, adds result to context, go to step 2.
5. If final answer: harness shows it to you.

This loop can run dozens of times for a single task. Watching it is the best way to understand agents.

---

## Part 3: What Is An Autonomous Agentic Application?

An **autonomous agentic application** is a real program (a web app, a service, a script) that contains or is driven by an agent, and that can act **on its own** without a human typing every step. Examples:

- A bot that watches a GitHub repository, triages new issues, and opens pull requests to fix typos.
- A personal assistant that reads your inbox every morning and drafts replies.
- A monitoring service that detects an error, investigates the logs, and files a bug report.

The word **autonomous** means "self-governing." The agent makes decisions within the boundaries you set. The word **agentic** means "built around an agent." The word **application** means it is a real, usable program, not just a demo.

In this course we will build **AutoCorp**, an autonomous software delivery team of AI agents. It triages issues, plans, codes, tests, reviews, and opens PRs, with human escalation and nightly reports.

---

## Part 4: Ethics Of Agentic Systems

Giving an AI the ability to act on your behalf is powerful and risky. Before we build anything, we set ground rules.

### Rule 1: Least Privilege

Give the agent only the permissions it needs. If it only needs to read files, do not give it write access. If it only needs one repository, do not give it access to your whole GitHub account.

### Rule 2: Human In The Loop For Destructive Actions

For anything that cannot be undone (deleting data, sending money, publishing publicly), require a human to approve. Agents make mistakes.

### Rule 3: Transparency

Always know what the agent did. Read its logs. Review its pull requests. Never blindly merge agent-generated code.

### Rule 4: Own Your Data

Understand where your prompts and code go. A cloud model sends your text to a remote server. A local Ollama model keeps everything on your machine. Choose deliberately.

### Rule 5: Legal And Terms Of Service

Only automate systems you own or have written permission to automate. Never use an agent to scrape, spam, or attack systems you do not own.

### Rule 6: Cost Awareness

Agents can run many model calls. Set budgets and monitor spend. A runaway agent loop can cost real money.

---

## Part 5: GitHub Account Setup

We will use GitHub throughout this course. If you do not have an account, create one now.

1. Open your web browser and go to [https://github.com/signup](https://github.com/signup).
2. Enter your email address and click **Continue**.
3. Create a strong password and click **Continue**.
4. Choose a username. This will be part of your public profile. Click **Continue**.
5. Solve the verification puzzle and click **Create account**.
6. Enter the launch code sent to your email.
7. (Optional) Answer the personalization questions or skip them.

### Create Your Course Repository

1. After signing in, click the **+** icon in the top-right corner and choose **New repository**.
2. Repository name: `IAAA` (or any name you like).
3. Description: `DC540 - Introduction To Autonomous Agentic Applications`.
4. Choose **Public** (so you can share your work) or **Private**.
5. Check **Add a README file**.
6. Click **Create repository**.

You now have a home for your work. We will clone it to your computer in Week 6.

---

## Part 6: Glossary

- **Agent**: A program that uses a model to decide and take actions toward a goal.
- **Harness**: The program that runs the model and executes its requested tools.
- **Model**: A large language model that reads and writes text.
- **Tool**: An action the agent can ask the harness to perform.
- **Context**: Everything the model currently sees.
- **LLM**: Large Language Model.
- **CI**: Continuous Integration - automatically building and testing code on every change.
- **PR**: Pull Request - a proposed change to a repository.
- **MCP**: Model Context Protocol - a standard way to connect tools to agents.
- **Escalation**: When an agent stops and asks a human for help.
- **Autonomous**: Self-governing within set boundaries.

---

## Exercises

1. In your own words, write three sentences explaining the difference between a chatbot and an agent. Save them in a file called `week1-notes.md`.
2. List five tasks you do on your computer regularly that you wish an agent could do for you. For each, note whether it is safe to fully automate or needs human approval.
3. Create your GitHub account and course repository as described above. Paste the repository URL into `week1-notes.md`.
4. Draw the agent loop on paper and label the four parts.

## Next Week

In Week 2 we install the Pi Harness on your operating system and connect it to a model provider. See [WEEK02.md](WEEK02/WEEK02.md).


## Deep Dive: The Agent Loop In Detail

Let's trace a concrete example. Suppose you ask Pi: "Add a priority field to triageIssue."

1. **You** type the goal.
2. **Pi harness** sends goal + AGENTS.md + project context to the model.
3. **Model** replies: "I need to read autocorp/autocorp.js first." (tool request)
4. **Harness** runs `read` on that file and returns contents.
5. **Model** replies: "Now I'll edit the function." (tool request `edit`)
6. **Harness** applies the edit.
7. **Model** replies: "Run tests." (tool request `bash: npm test`)
8. **Harness** runs tests and returns output.
9. **Model** replies: "All tests pass. Done." (final answer)

Each step is visible in the Pi UI. You can interrupt, steer, or stop at any point.

### What Can Go Wrong

- The model might read the wrong file. (Mitigation: be specific in your prompt.)
- The model might edit incorrectly. (Mitigation: tests catch it.)
- The model might run a dangerous command. (Mitigation: restrict tools, review.)
- The model might loop forever. (Mitigation: Pi has limits; you can Ctrl+C.)

### Context Window Management

As the loop runs, context grows. Pi auto-compacts older messages. You can also:
- Start a new session with a summary.
- Use `/compact` if available.
- Keep AGENTS.md concise.

### Security Considerations

- Never give an agent production credentials.
- Use read-only mode for exploration.
- Run untrusted code in containers.
- Audit tool calls in CI logs.

---

## Lab 1: Observe The Agent Loop

1. Open a terminal and create a practice folder:
   ```bash
   mkdir -p ~/loop-lab && cd ~/loop-lab
   ```
2. Create a file `math.js`:
   ```bash
   echo 'function add(a,b){return a-b;}' > math.js
   ```
3. Start Pi:
   ```bash
   pi
   ```
4. Prompt:
   ```text
   Read math.js. The add function subtracts. Fix it and run node -e "console.log(require('./math').add(2,3))".
   ```
5. Watch each tool call. Count how many iterations occur.
6. Write the count in `week1-notes.md`.

---

## Reference: Key Terms

| Term | Definition |
|---|---|
| Agent | A program that uses a model to decide and take actions toward a goal. |
| Harness | The program that runs the model and executes tools. |
| Model | A large language model that reads and writes text. |
| Tool | An action the agent can request. |
| Context | Everything the model currently sees. |
| Escalation | When an agent stops and asks a human. |

---

## FAQ

**Q: Can an agent run without internet?**
A: Yes, if using Ollama locally.

**Q: Can an agent delete my files?**
A: Only if you give it the `bash` or `write` tool and it chooses to. Restrict tools for safety.

**Q: How do I stop a runaway agent?**
A: Press Ctrl+C. Pi stops immediately.

---

## Extended Exercises

1. Explain the agent loop to a friend in 60 seconds.
2. List three tools you would never give an agent on a production system.
3. Draw the agent loop and label each part.
4. Write a 200-word reflection on the ethics of autonomous agents.


## Extended Lab 1: Hands-On Practice

This lab walks you through a complete exercise for Week 1. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK01/WEEK01.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week1-notes.md`.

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

1. Write a summary of what you learned in `week1-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week1-lab
   ```
2. Commit your notes:
   ```bash
   git add week1-notes.md
   git commit -m "docs: week 1 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week1-lab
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

## Week 1 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 1 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Worked Example: Week 1 In Practice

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

## Week 1 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Agent fundamentals and ethics

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Agent fundamentals and ethics. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Agent fundamentals and ethics rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Agent fundamentals and ethics in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Agent fundamentals and ethics, consider:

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

## Hands-On Workshop: Agent fundamentals and ethics

### Workshop Overview

In this workshop, you will apply Agent fundamentals and ethics to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week1
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Agent fundamentals and ethics.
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

1. Write a summary in `week1-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 1"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week1
   ```

### Expected Outcomes

- You have implemented a small feature related to Agent fundamentals and ethics.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Agent fundamentals and ethics At Scale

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

1. Explain Agent fundamentals and ethics in your own words.
2. Draw the architecture for Agent fundamentals and ethics.
3. What are the top 3 risks and mitigations?
4. How would you test Agent fundamentals and ethics?
5. How would you scale Agent fundamentals and ethics to 10 products?

---

## Week 1 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---
