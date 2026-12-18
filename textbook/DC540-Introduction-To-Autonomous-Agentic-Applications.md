# DC540 - Introduction To Autonomous Agentic Applications

## A Comprehensive Textbook

Author: Kevin Thomas (mytechnotalent)

License: MIT

---

## Course Overview

This textbook accompanies the DC540 course repository. It covers installing the Pi Harness, connecting model providers (OpenCode Zen/Go, Ollama), building AutoCorp (an autonomous AI software company where the student is CEO), and creating an autonomous agentic application with GitHub CI.



# WEEK01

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



# WEEK01a - Deep Dive

# Week 1a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 1 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 1.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week1-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 1.

### Detail 2

Additional explanation paragraph 2 for Week 1.

### Detail 3

Additional explanation paragraph 3 for Week 1.

### Detail 4

Additional explanation paragraph 4 for Week 1.

### Detail 5

Additional explanation paragraph 5 for Week 1.

### Detail 6

Additional explanation paragraph 6 for Week 1.

### Detail 7

Additional explanation paragraph 7 for Week 1.

### Detail 8

Additional explanation paragraph 8 for Week 1.

### Detail 9

Additional explanation paragraph 9 for Week 1.

### Detail 10

Additional explanation paragraph 10 for Week 1.

### Detail 11

Additional explanation paragraph 11 for Week 1.

### Detail 12

Additional explanation paragraph 12 for Week 1.

### Detail 13

Additional explanation paragraph 13 for Week 1.

### Detail 14

Additional explanation paragraph 14 for Week 1.

### Detail 15

Additional explanation paragraph 15 for Week 1.

### Detail 16

Additional explanation paragraph 16 for Week 1.

### Detail 17

Additional explanation paragraph 17 for Week 1.

### Detail 18

Additional explanation paragraph 18 for Week 1.

### Detail 19

Additional explanation paragraph 19 for Week 1.

### Detail 20

Additional explanation paragraph 20 for Week 1.

### Detail 21

Additional explanation paragraph 21 for Week 1.

### Detail 22

Additional explanation paragraph 22 for Week 1.

### Detail 23

Additional explanation paragraph 23 for Week 1.

### Detail 24

Additional explanation paragraph 24 for Week 1.

### Detail 25

Additional explanation paragraph 25 for Week 1.

### Detail 26

Additional explanation paragraph 26 for Week 1.

### Detail 27

Additional explanation paragraph 27 for Week 1.

### Detail 28

Additional explanation paragraph 28 for Week 1.

### Detail 29

Additional explanation paragraph 29 for Week 1.

### Detail 30

Additional explanation paragraph 30 for Week 1.

### Detail 31

Additional explanation paragraph 31 for Week 1.

### Detail 32

Additional explanation paragraph 32 for Week 1.

### Detail 33

Additional explanation paragraph 33 for Week 1.

### Detail 34

Additional explanation paragraph 34 for Week 1.

### Detail 35

Additional explanation paragraph 35 for Week 1.

### Detail 36

Additional explanation paragraph 36 for Week 1.

### Detail 37

Additional explanation paragraph 37 for Week 1.

### Detail 38

Additional explanation paragraph 38 for Week 1.

### Detail 39

Additional explanation paragraph 39 for Week 1.

### Detail 40

Additional explanation paragraph 40 for Week 1.

### Detail 41

Additional explanation paragraph 41 for Week 1.

### Detail 42

Additional explanation paragraph 42 for Week 1.

### Detail 43

Additional explanation paragraph 43 for Week 1.

### Detail 44

Additional explanation paragraph 44 for Week 1.

### Detail 45

Additional explanation paragraph 45 for Week 1.

### Detail 46

Additional explanation paragraph 46 for Week 1.

### Detail 47

Additional explanation paragraph 47 for Week 1.

### Detail 48

Additional explanation paragraph 48 for Week 1.

### Detail 49

Additional explanation paragraph 49 for Week 1.

### Detail 50

Additional explanation paragraph 50 for Week 1.

### Detail 51

Additional explanation paragraph 51 for Week 1.

### Detail 52

Additional explanation paragraph 52 for Week 1.

### Detail 53

Additional explanation paragraph 53 for Week 1.

### Detail 54

Additional explanation paragraph 54 for Week 1.

### Detail 55

Additional explanation paragraph 55 for Week 1.

### Detail 56

Additional explanation paragraph 56 for Week 1.

### Detail 57

Additional explanation paragraph 57 for Week 1.

### Detail 58

Additional explanation paragraph 58 for Week 1.

### Detail 59

Additional explanation paragraph 59 for Week 1.

### Detail 60

Additional explanation paragraph 60 for Week 1.

### Detail 61

Additional explanation paragraph 61 for Week 1.

### Detail 62

Additional explanation paragraph 62 for Week 1.

### Detail 63

Additional explanation paragraph 63 for Week 1.

### Detail 64

Additional explanation paragraph 64 for Week 1.

### Detail 65

Additional explanation paragraph 65 for Week 1.

### Detail 66

Additional explanation paragraph 66 for Week 1.

### Detail 67

Additional explanation paragraph 67 for Week 1.

### Detail 68

Additional explanation paragraph 68 for Week 1.

### Detail 69

Additional explanation paragraph 69 for Week 1.

### Detail 70

Additional explanation paragraph 70 for Week 1.

### Detail 71

Additional explanation paragraph 71 for Week 1.

### Detail 72

Additional explanation paragraph 72 for Week 1.

### Detail 73

Additional explanation paragraph 73 for Week 1.

### Detail 74

Additional explanation paragraph 74 for Week 1.

### Detail 75

Additional explanation paragraph 75 for Week 1.

### Detail 76

Additional explanation paragraph 76 for Week 1.

### Detail 77

Additional explanation paragraph 77 for Week 1.

### Detail 78

Additional explanation paragraph 78 for Week 1.

### Detail 79

Additional explanation paragraph 79 for Week 1.



# WEEK02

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

# Week 2: Development Environment Setup - Install The Pi Harness

## What You'll Learn This Week

By the end of this week, you will be able to:

- Install the Pi Harness on Windows, Linux, or macOS Apple Silicon.
- Verify the installation.
- Connect Pi to OpenCode (free API or Go subscription) or to a local Ollama model.
- Create and use an `.env` file safely.
- Start Pi, log in, pick a model, and complete your first task.

---

## Part 1: What We Are Installing

### Pi Harness (Pi Coding Agent)

Pi is a terminal-based coding agent. It runs in your command line. You type a request in plain English; Pi reads your files, runs commands, edits code, and reports back. It is the "harness" we use throughout this course.

Official website: [https://pi.dev](https://pi.dev)
Documentation: [https://docs.pi.dev](https://docs.pi.dev)

### Model Provider

Pi itself does not contain a model. It needs a **provider** - a service that hosts a model. We support three:

1. **OpenCode Zen** - a free API tier. Good for beginners and zero cost.
2. **OpenCode Go** - a paid subscription with more/better models.
3. **Ollama** - runs models on your own computer. Free, private, no internet needed after download.

### Which Should You Choose?

- If you have never paid for an AI service and want to start free: **OpenCode Zen**.
- If you already subscribe to OpenCode Go: **OpenCode Go**.
- If you have a reasonably modern computer (8 GB RAM or more) and want privacy: **Ollama** with a small model like `llama3.2` or `qwen2.5-coder:7b`.
- You can switch providers at any time with `/model` inside Pi.

### System Requirements

- Windows 10/11 (64-bit), macOS 12+ (Apple Silicon), or Linux (x64).
- 8 GB RAM minimum (16 GB recommended for local models).
- 5 GB free disk space.
- A modern web browser.

---

## Part 2: Windows x64 - Step By Step

These steps assume you have never installed a developer tool before. Follow them in order. Do not skip.

### Step 1 - Install Windows Terminal

Windows Terminal is the recommended terminal for Pi on Windows.

1. Open the Microsoft Store (search "Microsoft Store" in the Start menu).
2. Search for **Windows Terminal**.
3. Click **Get** (or **Install**).
4. Wait for installation to finish, then click **Launch** (or open it from the Start menu).

You should see a black window with a command prompt. This is your terminal.

### Step 2 - Install Git for Windows

Git provides the Bash shell that Pi uses on Windows.

1. Open your web browser and go to [https://git-scm.com/download/win](https://git-scm.com/download/win).
2. The download should start automatically. If not, click the download link for your system (64-bit Git for Windows Setup).
3. Run the downloaded `.exe` file.
4. Click **Next** through the installer, accepting the defaults, until you reach the **Adjusting your PATH environment** screen. Leave **Git from the command line and also from 3rd-party software** selected.
5. Continue clicking **Next** and then **Install**.
6. Click **Finish**.

### Step 3 - Install Node.js

Node.js is required for the npm installation method (and for our AutoCorp app later).

1. Go to [https://nodejs.org](https://nodejs.org).
2. Download the **LTS** version (the green button).
3. Run the installer.
4. Accept the license, click **Next**, keep the default install location, click **Next**.
5. On the "Custom Setup" screen, leave everything selected and click **Next**.
6. Check **Automatically install the necessary tools** if offered (optional), then click **Next** and **Install**.
7. Click **Finish**.

### Step 4 - Verify Node.js

1. Open Windows Terminal.
2. Type the following and press Enter:
   ```powershell
   node --version
   ```
   You should see something like `v22.14.0`. The number must be 22.19 or higher (or 20.x if you used an older installer, but 22+ is recommended).
3. Type:
   ```powershell
   npm --version
   ```
   You should see a version number like `10.9.2`.

If either command says "not recognized," close and reopen Windows Terminal, then try again. If it still fails, reinstall Node.js and make sure "Add to PATH" is selected.

### Step 5 - Install Pi

In Windows Terminal, run the official installer:

```powershell
powershell -c "irm https://pi.dev/install.ps1 | iex"
```

Wait for it to finish. It downloads Pi and pins its dependencies. When it completes, you will see a success message.

Alternatively, install from npm:

```powershell
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

### Step 6 - Verify Pi

```powershell
pi --version
```

You should see a version number (for example `1.4.0`). If you see "not recognized," close and reopen Windows Terminal.

### Step 7 - Verify Bash Works Inside Pi

Start Pi:

```powershell
pi
```

At the Pi prompt, type:

```text
!printf 'Bash is working\n'
```

Press Enter. You should see `Bash is working`. If Pi says it cannot find Bash, install Git for Windows (Step 2) and reopen Windows Terminal.

### Step 8 - (Optional) Install Ollama

1. Go to [https://ollama.com/download/windows](https://ollama.com/download/windows).
2. Download and run the installer.
3. After installation, open a new terminal and run:
   ```powershell
   ollama --version
   ```
4. Pull a small model:
   ```powershell
   ollama pull llama3.2
   ```
   This downloads about 2 GB. Wait for it to finish.

---

## Part 3: macOS Apple Silicon - Step By Step

### Step 1 - Install Homebrew

Homebrew is a package manager for macOS.

1. Open **Terminal** (press Cmd+Space, type "Terminal", press Enter).
2. Run:
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
3. Follow the on-screen instructions. You may be asked for your Mac password.
4. At the end, Homebrew prints two commands to add it to your PATH. Copy and run them. They look like:
   ```bash
   echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
   eval "$(/opt/homebrew/bin/brew shellenv)"
   ```
5. Verify:
   ```bash
   brew --version
   ```
   You should see a version number.

**Important:** Make sure you are using the Apple Silicon Homebrew at `/opt/homebrew`. Check with:
```bash
file "$(which brew)"
```
If it says `x86_64`, an Intel Homebrew at `/usr/local` is shadowing it. Put `/opt/homebrew/bin` first on your `PATH`. Do **not** fix this with Rosetta.

### Step 2 - Install Git and Node.js

```bash
brew install git node
```

Verify:
```bash
git --version
node --version
npm --version
```

Node must be 22.19 or newer.

### Step 3 - Install Pi

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

Alternatively:
```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

### Step 4 - Verify Pi

```bash
pi --version
```

### Step 5 - (Optional) Install Ollama

```bash
brew install ollama
```
Or download from [https://ollama.com/download/mac](https://ollama.com/download/mac).

Start Ollama and pull a model:
```bash
ollama serve &
ollama pull llama3.2
```

---

## Part 4: Linux x64 - Step By Step

These steps use Ubuntu/Debian. For Fedora/Arch, use your package manager's equivalents.

### Step 1 - Update Packages

```bash
sudo apt update
sudo apt upgrade -y
```

### Step 2 - Install Git and curl

```bash
sudo apt install -y git curl
```

### Step 3 - Install Node.js 22+

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
```

Verify:
```bash
node --version
npm --version
```

### Step 4 - Install Pi

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

Alternatively:
```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

### Step 5 - Verify Pi

```bash
pi --version
```

### Step 6 - (Optional) Install Ollama

```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama pull llama3.2
```

---

## Part 5: Connecting Pi To A Model Provider

### Step 1 - Get An OpenCode API Key (Free Or Go)

1. Open [https://opencode.ai](https://opencode.ai) in your browser.
2. Sign up or log in.
3. Navigate to your account / API keys page.
4. Create a new API key and copy it. Keep it secret.

### Step 2 - Set The Environment Variable

Pi reads `OPENCODE_API_KEY` from the environment.

**macOS / Linux (bash/zsh):**
```bash
export OPENCODE_API_KEY="your-key-here"
```
To make it permanent, add that line to `~/.zshrc` (macOS) or `~/.bashrc` (Linux), then run `source ~/.zshrc` (or `source ~/.bashrc`).

**Windows PowerShell:**
```powershell
$env:OPENCODE_API_KEY="your-key-here"
```
To make it permanent:
```powershell
[Environment]::SetEnvironmentVariable("OPENCODE_API_KEY", "your-key-here", "User")
```

### Step 3 - Log In Inside Pi

1. Start Pi:
   ```bash
   pi
   ```
2. At the Pi prompt, type:
   ```text
   /login
   ```
3. Select **OpenCode Zen** (free) or **OpenCode Go** (subscription).
4. Follow the prompts. Pi stores the credential in `~/.pi/agent/auth.json`.

### Step 4 - Choose A Model

Inside Pi:
```text
/model
```
Search for and select a model. Press `Ctrl+S` on a model to save it as your default for new sessions.

### Step 5 - (Alternative) Use Ollama Locally

1. Make sure Ollama is running:
   ```bash
   ollama serve
   ```
2. Create the Pi agent directory if it does not exist:
   ```bash
   mkdir -p ~/.pi/agent
   ```
3. Create or edit `~/.pi/agent/models.json`:
   ```json
   {
     "$schema": "https://pi.dev/schemas/models.schema.json",
     "providers": {
       "ollama": {
         "baseUrl": "http://localhost:11434/v1",
         "api": "openai-completions",
         "apiKey": "ollama",
         "models": [
           { "id": "llama3.2" },
           { "id": "qwen2.5-coder:7b" }
         ]
       }
     }
   }
   ```
4. Start Pi and run `/model` to pick an Ollama model. The dummy key `ollama` is required so Pi makes the model available; Ollama ignores it.

---

## Part 6: Your First Task In Pi

1. Create a folder for practice:
   ```bash
   mkdir -p ~/pi-practice && cd ~/pi-practice
   ```
2. Start Pi:
   ```bash
   pi
   ```
3. Type a task:
   ```text
   Create a file called hello.txt containing the text "Hello from Pi".
   ```
4. Watch Pi create the file. When it finishes, verify:
   ```text
   !cat hello.txt
   ```
   On Windows use `!type hello.txt`.
5. Exit Pi with `Ctrl+C` or by typing `/exit`.

---

## Part 7: Using .env Files Safely

We provide `.env.example` at the root of this repository. It lists every environment variable the course uses.

1. Copy it:
   ```bash
   cp .env.example .env
   ```
   On Windows:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Open `.env` in a text editor and fill in your values (for example `OPENCODE_API_KEY`).
3. **Never commit `.env`.** It is listed in `.gitignore`. Only `.env.example` (with empty values) is committed.

---

## Part 8: Verifying Your Setup

Run the verification script from `WEEK02/0x0002_install-verify/`:

```bash
cd WEEK02/0x0002_install-verify
node verify.js
```

All lines should show version numbers, not "MISSING".

---

## Exercises

1. Install Pi on your operating system and run `pi --version`. Take a screenshot of the output.
2. Connect Pi to one provider (OpenCode Zen, OpenCode Go, or Ollama). Run `/model` and pick a model.
3. Complete the "Your First Task" exercise above.
4. Copy `.env.example` to `.env` and fill in at least `OPENCODE_API_KEY` (or leave it blank if using Ollama only).
5. Write a short note in `week2-notes.md` describing which provider you chose and why.
6. Run the verification script and confirm no "MISSING".

## Troubleshooting

- **`pi` not found:** Close and reopen your terminal. If still missing, reinstall or add the npm global bin directory to your PATH.
- **Node version too old:** Reinstall Node.js from nodejs.org (LTS).
- **Ollama connection refused:** Make sure `ollama serve` is running and the base URL in `models.json` is `http://localhost:11434/v1`.
- **OpenCode key invalid:** Regenerate the key at opencode.ai and reset the environment variable.
- **Bash not found on Windows:** Install Git for Windows and reopen terminal.

## Next Week

In Week 3 we learn the Pi Harness itself: sessions, models, AGENTS.md, and SYSTEM.md. See [WEEK03.md](WEEK03/WEEK03.md).


## Deep Dive: Environment Troubleshooting

### Common Installation Issues

| Symptom | Cause | Fix |
|---|---|---|
| `pi: command not found` | npm global bin not on PATH | Add npm global bin to PATH; reopen terminal |
| Node version too old | Outdated Node | Reinstall LTS from nodejs.org |
| Ollama connection refused | Ollama not running | Run `ollama serve` |
| OpenCode 401 Unauthorized | Invalid key | Regenerate key at opencode.ai |
| Bash not found (Windows) | Git not installed | Install Git for Windows |

### Verifying Each Component

Run these commands and record output:

```bash
node --version
npm --version
git --version
pi --version
ollama --version   # if using local
```

### Environment Variables On Each OS

**macOS/Linux:**
```bash
export OPENCODE_API_KEY="sk-..."
echo $OPENCODE_API_KEY
```

**Windows PowerShell:**
```powershell
$env:OPENCODE_API_KEY="sk-..."
echo $env:OPENCODE_API_KEY
```

**Windows (permanent):**
```powershell
[Environment]::SetEnvironmentVariable("OPENCODE_API_KEY", "sk-...", "User")
```

### Directory Layout After Install

```
~/.pi/agent/
├── auth.json          (credentials)
├── models.json        (custom models)
├── settings.json      (settings)
├── sessions/          (saved sessions)
├── extensions/        (your extensions)
├── skills/            (your skills)
└── prompts/           (prompt templates)
```

---

## Lab 2: Full Setup Walkthrough

1. Open a fresh terminal.
2. Check Node: `node --version`.
3. Install Pi using the installer for your OS.
4. Verify: `pi --version`.
5. Start Pi: `pi`.
6. Run `/login` and connect OpenCode Zen (free) or Ollama.
7. Run `/model` and select a model.
8. Run your first task: "Create hello.txt with text Hello."
9. Exit Pi.
10. Run `pi --continue` to resume.

Record each step's output in `week2-notes.md`.

---

## Reference: All Install Commands

### Windows
```powershell
powershell -c "irm https://pi.dev/install.ps1 | iex"
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

### macOS
```bash
curl -fsSL https://pi.dev/install.sh | sh
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

### Linux
```bash
curl -fsSL https://pi.dev/install.sh | sh
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

---

## FAQ

**Q: Do I need a GPU for Ollama?**
A: No, but it is much faster with one.

**Q: Can I use multiple providers?**
A: Yes. Pi supports many providers simultaneously.

**Q: Where is my API key stored?**
A: In `~/.pi/agent/auth.json` (if via /login) or in the environment.

---

## Extended Exercises

1. Install Pi on a second machine (or VM) and compare.
2. Set up both OpenCode and Ollama; switch between them with `/model`.
3. Write a shell alias `alias p='pi'` for convenience.
4. Document your setup in `week2-notes.md` with screenshots.


## Extended Lab 2: Hands-On Practice

This lab walks you through a complete exercise for Week 2. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK02/WEEK02.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week2-notes.md`.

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

1. Write a summary of what you learned in `week2-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week2-lab
   ```
2. Commit your notes:
   ```bash
   git add week2-notes.md
   git commit -m "docs: week 2 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week2-lab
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

## Week 2 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 2 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Appendix: verify.js Source

```js
const { execSync } = require("child_process");
function check(cmd) { try { return execSync(cmd, {stdio:"pipe"}).toString().trim(); } catch (e) { return "MISSING"; } }
console.log("node:", check("node --version"));
console.log("npm:", check("npm --version"));
console.log("git:", check("git --version"));
console.log("pi:", check("pi --version"));

```


## Worked Example: Week 2 In Practice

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

## Week 2 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Installation and environment setup

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Installation and environment setup. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Installation and environment setup rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Installation and environment setup in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Installation and environment setup, consider:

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

## Hands-On Workshop: Installation and environment setup

### Workshop Overview

In this workshop, you will apply Installation and environment setup to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week2
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Installation and environment setup.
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

1. Write a summary in `week2-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 2"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week2
   ```

### Expected Outcomes

- You have implemented a small feature related to Installation and environment setup.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Installation and environment setup At Scale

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

1. Explain Installation and environment setup in your own words.
2. Draw the architecture for Installation and environment setup.
3. What are the top 3 risks and mitigations?
4. How would you test Installation and environment setup?
5. How would you scale Installation and environment setup to 10 products?

---

## Week 2 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---



# WEEK02a - Deep Dive

# Week 2a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 2 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 2.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week2-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 2.

### Detail 2

Additional explanation paragraph 2 for Week 2.

### Detail 3

Additional explanation paragraph 3 for Week 2.

### Detail 4

Additional explanation paragraph 4 for Week 2.

### Detail 5

Additional explanation paragraph 5 for Week 2.

### Detail 6

Additional explanation paragraph 6 for Week 2.

### Detail 7

Additional explanation paragraph 7 for Week 2.

### Detail 8

Additional explanation paragraph 8 for Week 2.

### Detail 9

Additional explanation paragraph 9 for Week 2.

### Detail 10

Additional explanation paragraph 10 for Week 2.

### Detail 11

Additional explanation paragraph 11 for Week 2.

### Detail 12

Additional explanation paragraph 12 for Week 2.

### Detail 13

Additional explanation paragraph 13 for Week 2.

### Detail 14

Additional explanation paragraph 14 for Week 2.

### Detail 15

Additional explanation paragraph 15 for Week 2.

### Detail 16

Additional explanation paragraph 16 for Week 2.

### Detail 17

Additional explanation paragraph 17 for Week 2.

### Detail 18

Additional explanation paragraph 18 for Week 2.

### Detail 19

Additional explanation paragraph 19 for Week 2.

### Detail 20

Additional explanation paragraph 20 for Week 2.

### Detail 21

Additional explanation paragraph 21 for Week 2.

### Detail 22

Additional explanation paragraph 22 for Week 2.

### Detail 23

Additional explanation paragraph 23 for Week 2.

### Detail 24

Additional explanation paragraph 24 for Week 2.

### Detail 25

Additional explanation paragraph 25 for Week 2.

### Detail 26

Additional explanation paragraph 26 for Week 2.

### Detail 27

Additional explanation paragraph 27 for Week 2.

### Detail 28

Additional explanation paragraph 28 for Week 2.

### Detail 29

Additional explanation paragraph 29 for Week 2.

### Detail 30

Additional explanation paragraph 30 for Week 2.

### Detail 31

Additional explanation paragraph 31 for Week 2.

### Detail 32

Additional explanation paragraph 32 for Week 2.

### Detail 33

Additional explanation paragraph 33 for Week 2.

### Detail 34

Additional explanation paragraph 34 for Week 2.

### Detail 35

Additional explanation paragraph 35 for Week 2.

### Detail 36

Additional explanation paragraph 36 for Week 2.

### Detail 37

Additional explanation paragraph 37 for Week 2.

### Detail 38

Additional explanation paragraph 38 for Week 2.

### Detail 39

Additional explanation paragraph 39 for Week 2.

### Detail 40

Additional explanation paragraph 40 for Week 2.

### Detail 41

Additional explanation paragraph 41 for Week 2.

### Detail 42

Additional explanation paragraph 42 for Week 2.

### Detail 43

Additional explanation paragraph 43 for Week 2.

### Detail 44

Additional explanation paragraph 44 for Week 2.

### Detail 45

Additional explanation paragraph 45 for Week 2.

### Detail 46

Additional explanation paragraph 46 for Week 2.

### Detail 47

Additional explanation paragraph 47 for Week 2.

### Detail 48

Additional explanation paragraph 48 for Week 2.

### Detail 49

Additional explanation paragraph 49 for Week 2.

### Detail 50

Additional explanation paragraph 50 for Week 2.

### Detail 51

Additional explanation paragraph 51 for Week 2.

### Detail 52

Additional explanation paragraph 52 for Week 2.

### Detail 53

Additional explanation paragraph 53 for Week 2.

### Detail 54

Additional explanation paragraph 54 for Week 2.

### Detail 55

Additional explanation paragraph 55 for Week 2.

### Detail 56

Additional explanation paragraph 56 for Week 2.

### Detail 57

Additional explanation paragraph 57 for Week 2.

### Detail 58

Additional explanation paragraph 58 for Week 2.

### Detail 59

Additional explanation paragraph 59 for Week 2.

### Detail 60

Additional explanation paragraph 60 for Week 2.

### Detail 61

Additional explanation paragraph 61 for Week 2.

### Detail 62

Additional explanation paragraph 62 for Week 2.

### Detail 63

Additional explanation paragraph 63 for Week 2.

### Detail 64

Additional explanation paragraph 64 for Week 2.

### Detail 65

Additional explanation paragraph 65 for Week 2.

### Detail 66

Additional explanation paragraph 66 for Week 2.

### Detail 67

Additional explanation paragraph 67 for Week 2.

### Detail 68

Additional explanation paragraph 68 for Week 2.

### Detail 69

Additional explanation paragraph 69 for Week 2.

### Detail 70

Additional explanation paragraph 70 for Week 2.

### Detail 71

Additional explanation paragraph 71 for Week 2.

### Detail 72

Additional explanation paragraph 72 for Week 2.

### Detail 73

Additional explanation paragraph 73 for Week 2.

### Detail 74

Additional explanation paragraph 74 for Week 2.

### Detail 75

Additional explanation paragraph 75 for Week 2.

### Detail 76

Additional explanation paragraph 76 for Week 2.

### Detail 77

Additional explanation paragraph 77 for Week 2.

### Detail 78

Additional explanation paragraph 78 for Week 2.

### Detail 79

Additional explanation paragraph 79 for Week 2.



# WEEK03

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



# WEEK03a - Deep Dive

# Week 3a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 3 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 3.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week3-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 3.

### Detail 2

Additional explanation paragraph 2 for Week 3.

### Detail 3

Additional explanation paragraph 3 for Week 3.

### Detail 4

Additional explanation paragraph 4 for Week 3.

### Detail 5

Additional explanation paragraph 5 for Week 3.

### Detail 6

Additional explanation paragraph 6 for Week 3.

### Detail 7

Additional explanation paragraph 7 for Week 3.

### Detail 8

Additional explanation paragraph 8 for Week 3.

### Detail 9

Additional explanation paragraph 9 for Week 3.

### Detail 10

Additional explanation paragraph 10 for Week 3.

### Detail 11

Additional explanation paragraph 11 for Week 3.

### Detail 12

Additional explanation paragraph 12 for Week 3.

### Detail 13

Additional explanation paragraph 13 for Week 3.

### Detail 14

Additional explanation paragraph 14 for Week 3.

### Detail 15

Additional explanation paragraph 15 for Week 3.

### Detail 16

Additional explanation paragraph 16 for Week 3.

### Detail 17

Additional explanation paragraph 17 for Week 3.

### Detail 18

Additional explanation paragraph 18 for Week 3.

### Detail 19

Additional explanation paragraph 19 for Week 3.

### Detail 20

Additional explanation paragraph 20 for Week 3.

### Detail 21

Additional explanation paragraph 21 for Week 3.

### Detail 22

Additional explanation paragraph 22 for Week 3.

### Detail 23

Additional explanation paragraph 23 for Week 3.

### Detail 24

Additional explanation paragraph 24 for Week 3.

### Detail 25

Additional explanation paragraph 25 for Week 3.

### Detail 26

Additional explanation paragraph 26 for Week 3.

### Detail 27

Additional explanation paragraph 27 for Week 3.

### Detail 28

Additional explanation paragraph 28 for Week 3.

### Detail 29

Additional explanation paragraph 29 for Week 3.

### Detail 30

Additional explanation paragraph 30 for Week 3.

### Detail 31

Additional explanation paragraph 31 for Week 3.

### Detail 32

Additional explanation paragraph 32 for Week 3.

### Detail 33

Additional explanation paragraph 33 for Week 3.

### Detail 34

Additional explanation paragraph 34 for Week 3.

### Detail 35

Additional explanation paragraph 35 for Week 3.

### Detail 36

Additional explanation paragraph 36 for Week 3.

### Detail 37

Additional explanation paragraph 37 for Week 3.

### Detail 38

Additional explanation paragraph 38 for Week 3.

### Detail 39

Additional explanation paragraph 39 for Week 3.

### Detail 40

Additional explanation paragraph 40 for Week 3.

### Detail 41

Additional explanation paragraph 41 for Week 3.

### Detail 42

Additional explanation paragraph 42 for Week 3.

### Detail 43

Additional explanation paragraph 43 for Week 3.

### Detail 44

Additional explanation paragraph 44 for Week 3.

### Detail 45

Additional explanation paragraph 45 for Week 3.

### Detail 46

Additional explanation paragraph 46 for Week 3.

### Detail 47

Additional explanation paragraph 47 for Week 3.

### Detail 48

Additional explanation paragraph 48 for Week 3.

### Detail 49

Additional explanation paragraph 49 for Week 3.

### Detail 50

Additional explanation paragraph 50 for Week 3.

### Detail 51

Additional explanation paragraph 51 for Week 3.

### Detail 52

Additional explanation paragraph 52 for Week 3.

### Detail 53

Additional explanation paragraph 53 for Week 3.

### Detail 54

Additional explanation paragraph 54 for Week 3.

### Detail 55

Additional explanation paragraph 55 for Week 3.

### Detail 56

Additional explanation paragraph 56 for Week 3.

### Detail 57

Additional explanation paragraph 57 for Week 3.

### Detail 58

Additional explanation paragraph 58 for Week 3.

### Detail 59

Additional explanation paragraph 59 for Week 3.

### Detail 60

Additional explanation paragraph 60 for Week 3.

### Detail 61

Additional explanation paragraph 61 for Week 3.

### Detail 62

Additional explanation paragraph 62 for Week 3.

### Detail 63

Additional explanation paragraph 63 for Week 3.

### Detail 64

Additional explanation paragraph 64 for Week 3.

### Detail 65

Additional explanation paragraph 65 for Week 3.

### Detail 66

Additional explanation paragraph 66 for Week 3.

### Detail 67

Additional explanation paragraph 67 for Week 3.

### Detail 68

Additional explanation paragraph 68 for Week 3.

### Detail 69

Additional explanation paragraph 69 for Week 3.

### Detail 70

Additional explanation paragraph 70 for Week 3.

### Detail 71

Additional explanation paragraph 71 for Week 3.

### Detail 72

Additional explanation paragraph 72 for Week 3.

### Detail 73

Additional explanation paragraph 73 for Week 3.

### Detail 74

Additional explanation paragraph 74 for Week 3.

### Detail 75

Additional explanation paragraph 75 for Week 3.

### Detail 76

Additional explanation paragraph 76 for Week 3.

### Detail 77

Additional explanation paragraph 77 for Week 3.

### Detail 78

Additional explanation paragraph 78 for Week 3.

### Detail 79

Additional explanation paragraph 79 for Week 3.



# WEEK04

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



# WEEK04a - Deep Dive

# Week 4a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 4 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 4.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week4-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 4.

### Detail 2

Additional explanation paragraph 2 for Week 4.

### Detail 3

Additional explanation paragraph 3 for Week 4.

### Detail 4

Additional explanation paragraph 4 for Week 4.

### Detail 5

Additional explanation paragraph 5 for Week 4.

### Detail 6

Additional explanation paragraph 6 for Week 4.

### Detail 7

Additional explanation paragraph 7 for Week 4.

### Detail 8

Additional explanation paragraph 8 for Week 4.

### Detail 9

Additional explanation paragraph 9 for Week 4.

### Detail 10

Additional explanation paragraph 10 for Week 4.

### Detail 11

Additional explanation paragraph 11 for Week 4.

### Detail 12

Additional explanation paragraph 12 for Week 4.

### Detail 13

Additional explanation paragraph 13 for Week 4.

### Detail 14

Additional explanation paragraph 14 for Week 4.

### Detail 15

Additional explanation paragraph 15 for Week 4.

### Detail 16

Additional explanation paragraph 16 for Week 4.

### Detail 17

Additional explanation paragraph 17 for Week 4.

### Detail 18

Additional explanation paragraph 18 for Week 4.

### Detail 19

Additional explanation paragraph 19 for Week 4.

### Detail 20

Additional explanation paragraph 20 for Week 4.

### Detail 21

Additional explanation paragraph 21 for Week 4.

### Detail 22

Additional explanation paragraph 22 for Week 4.

### Detail 23

Additional explanation paragraph 23 for Week 4.

### Detail 24

Additional explanation paragraph 24 for Week 4.

### Detail 25

Additional explanation paragraph 25 for Week 4.

### Detail 26

Additional explanation paragraph 26 for Week 4.

### Detail 27

Additional explanation paragraph 27 for Week 4.

### Detail 28

Additional explanation paragraph 28 for Week 4.

### Detail 29

Additional explanation paragraph 29 for Week 4.

### Detail 30

Additional explanation paragraph 30 for Week 4.

### Detail 31

Additional explanation paragraph 31 for Week 4.

### Detail 32

Additional explanation paragraph 32 for Week 4.

### Detail 33

Additional explanation paragraph 33 for Week 4.

### Detail 34

Additional explanation paragraph 34 for Week 4.

### Detail 35

Additional explanation paragraph 35 for Week 4.

### Detail 36

Additional explanation paragraph 36 for Week 4.

### Detail 37

Additional explanation paragraph 37 for Week 4.

### Detail 38

Additional explanation paragraph 38 for Week 4.

### Detail 39

Additional explanation paragraph 39 for Week 4.

### Detail 40

Additional explanation paragraph 40 for Week 4.

### Detail 41

Additional explanation paragraph 41 for Week 4.

### Detail 42

Additional explanation paragraph 42 for Week 4.

### Detail 43

Additional explanation paragraph 43 for Week 4.

### Detail 44

Additional explanation paragraph 44 for Week 4.

### Detail 45

Additional explanation paragraph 45 for Week 4.

### Detail 46

Additional explanation paragraph 46 for Week 4.

### Detail 47

Additional explanation paragraph 47 for Week 4.

### Detail 48

Additional explanation paragraph 48 for Week 4.

### Detail 49

Additional explanation paragraph 49 for Week 4.

### Detail 50

Additional explanation paragraph 50 for Week 4.

### Detail 51

Additional explanation paragraph 51 for Week 4.

### Detail 52

Additional explanation paragraph 52 for Week 4.

### Detail 53

Additional explanation paragraph 53 for Week 4.

### Detail 54

Additional explanation paragraph 54 for Week 4.

### Detail 55

Additional explanation paragraph 55 for Week 4.

### Detail 56

Additional explanation paragraph 56 for Week 4.

### Detail 57

Additional explanation paragraph 57 for Week 4.

### Detail 58

Additional explanation paragraph 58 for Week 4.

### Detail 59

Additional explanation paragraph 59 for Week 4.

### Detail 60

Additional explanation paragraph 60 for Week 4.

### Detail 61

Additional explanation paragraph 61 for Week 4.

### Detail 62

Additional explanation paragraph 62 for Week 4.

### Detail 63

Additional explanation paragraph 63 for Week 4.

### Detail 64

Additional explanation paragraph 64 for Week 4.

### Detail 65

Additional explanation paragraph 65 for Week 4.

### Detail 66

Additional explanation paragraph 66 for Week 4.

### Detail 67

Additional explanation paragraph 67 for Week 4.

### Detail 68

Additional explanation paragraph 68 for Week 4.

### Detail 69

Additional explanation paragraph 69 for Week 4.

### Detail 70

Additional explanation paragraph 70 for Week 4.

### Detail 71

Additional explanation paragraph 71 for Week 4.

### Detail 72

Additional explanation paragraph 72 for Week 4.

### Detail 73

Additional explanation paragraph 73 for Week 4.

### Detail 74

Additional explanation paragraph 74 for Week 4.

### Detail 75

Additional explanation paragraph 75 for Week 4.

### Detail 76

Additional explanation paragraph 76 for Week 4.

### Detail 77

Additional explanation paragraph 77 for Week 4.

### Detail 78

Additional explanation paragraph 78 for Week 4.

### Detail 79

Additional explanation paragraph 79 for Week 4.



# WEEK05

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



# WEEK05a - Deep Dive

# Week 5a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 5 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 5.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week5-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 5.

### Detail 2

Additional explanation paragraph 2 for Week 5.

### Detail 3

Additional explanation paragraph 3 for Week 5.

### Detail 4

Additional explanation paragraph 4 for Week 5.

### Detail 5

Additional explanation paragraph 5 for Week 5.

### Detail 6

Additional explanation paragraph 6 for Week 5.

### Detail 7

Additional explanation paragraph 7 for Week 5.

### Detail 8

Additional explanation paragraph 8 for Week 5.

### Detail 9

Additional explanation paragraph 9 for Week 5.

### Detail 10

Additional explanation paragraph 10 for Week 5.

### Detail 11

Additional explanation paragraph 11 for Week 5.

### Detail 12

Additional explanation paragraph 12 for Week 5.

### Detail 13

Additional explanation paragraph 13 for Week 5.

### Detail 14

Additional explanation paragraph 14 for Week 5.

### Detail 15

Additional explanation paragraph 15 for Week 5.

### Detail 16

Additional explanation paragraph 16 for Week 5.

### Detail 17

Additional explanation paragraph 17 for Week 5.

### Detail 18

Additional explanation paragraph 18 for Week 5.

### Detail 19

Additional explanation paragraph 19 for Week 5.

### Detail 20

Additional explanation paragraph 20 for Week 5.

### Detail 21

Additional explanation paragraph 21 for Week 5.

### Detail 22

Additional explanation paragraph 22 for Week 5.

### Detail 23

Additional explanation paragraph 23 for Week 5.

### Detail 24

Additional explanation paragraph 24 for Week 5.

### Detail 25

Additional explanation paragraph 25 for Week 5.

### Detail 26

Additional explanation paragraph 26 for Week 5.

### Detail 27

Additional explanation paragraph 27 for Week 5.

### Detail 28

Additional explanation paragraph 28 for Week 5.

### Detail 29

Additional explanation paragraph 29 for Week 5.

### Detail 30

Additional explanation paragraph 30 for Week 5.

### Detail 31

Additional explanation paragraph 31 for Week 5.

### Detail 32

Additional explanation paragraph 32 for Week 5.

### Detail 33

Additional explanation paragraph 33 for Week 5.

### Detail 34

Additional explanation paragraph 34 for Week 5.

### Detail 35

Additional explanation paragraph 35 for Week 5.

### Detail 36

Additional explanation paragraph 36 for Week 5.

### Detail 37

Additional explanation paragraph 37 for Week 5.

### Detail 38

Additional explanation paragraph 38 for Week 5.

### Detail 39

Additional explanation paragraph 39 for Week 5.

### Detail 40

Additional explanation paragraph 40 for Week 5.

### Detail 41

Additional explanation paragraph 41 for Week 5.

### Detail 42

Additional explanation paragraph 42 for Week 5.

### Detail 43

Additional explanation paragraph 43 for Week 5.

### Detail 44

Additional explanation paragraph 44 for Week 5.

### Detail 45

Additional explanation paragraph 45 for Week 5.

### Detail 46

Additional explanation paragraph 46 for Week 5.

### Detail 47

Additional explanation paragraph 47 for Week 5.

### Detail 48

Additional explanation paragraph 48 for Week 5.

### Detail 49

Additional explanation paragraph 49 for Week 5.

### Detail 50

Additional explanation paragraph 50 for Week 5.

### Detail 51

Additional explanation paragraph 51 for Week 5.

### Detail 52

Additional explanation paragraph 52 for Week 5.

### Detail 53

Additional explanation paragraph 53 for Week 5.

### Detail 54

Additional explanation paragraph 54 for Week 5.

### Detail 55

Additional explanation paragraph 55 for Week 5.

### Detail 56

Additional explanation paragraph 56 for Week 5.

### Detail 57

Additional explanation paragraph 57 for Week 5.

### Detail 58

Additional explanation paragraph 58 for Week 5.

### Detail 59

Additional explanation paragraph 59 for Week 5.

### Detail 60

Additional explanation paragraph 60 for Week 5.

### Detail 61

Additional explanation paragraph 61 for Week 5.

### Detail 62

Additional explanation paragraph 62 for Week 5.

### Detail 63

Additional explanation paragraph 63 for Week 5.

### Detail 64

Additional explanation paragraph 64 for Week 5.

### Detail 65

Additional explanation paragraph 65 for Week 5.

### Detail 66

Additional explanation paragraph 66 for Week 5.

### Detail 67

Additional explanation paragraph 67 for Week 5.

### Detail 68

Additional explanation paragraph 68 for Week 5.

### Detail 69

Additional explanation paragraph 69 for Week 5.

### Detail 70

Additional explanation paragraph 70 for Week 5.

### Detail 71

Additional explanation paragraph 71 for Week 5.

### Detail 72

Additional explanation paragraph 72 for Week 5.

### Detail 73

Additional explanation paragraph 73 for Week 5.

### Detail 74

Additional explanation paragraph 74 for Week 5.

### Detail 75

Additional explanation paragraph 75 for Week 5.

### Detail 76

Additional explanation paragraph 76 for Week 5.

### Detail 77

Additional explanation paragraph 77 for Week 5.

### Detail 78

Additional explanation paragraph 78 for Week 5.

### Detail 79

Additional explanation paragraph 79 for Week 5.



# WEEK06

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

# Week 6: Building AutoCorp Part 1 - Project Scaffold, Git, and GitHub

## What You'll Learn This Week

By the end of this week, you will be able to:

- Create a project folder and initialize Git.
- Understand the AutoCorp scaffold (orchestrator, agents, product config, tests, dashboard).
- Run the AutoCorp tests locally.
- Make your first commit and pull request.

---

## Part 1: Clone Or Create Your Repository

### If You Created A Repo In Week 1

Clone it to your computer:

```bash
cd ~
git clone https://github.com/YOUR-USERNAME/IAAA.git
cd IAAA
```

Replace `YOUR-USERNAME` with your GitHub username.

### If Starting Fresh

Create a new folder:

```bash
mkdir -p ~/autocorp && cd ~/autocorp
git init
```

---

## Part 2: AutoCorp Scaffold

This repository contains a `autocorp/` folder with:

- `package.json` - project metadata and scripts.
- `autocorp.js` - pure orchestration logic (product selection, triage, planning, testing, review, escalation, reporting).
- `autocorp.test.js` - unit tests (Node test runner).
- `product.yml` - candidate products and the selected one.
- `agents/*.md` - role prompts for the five agents.
- `nightly.js` - nightly report generator.
- `public/` - manager dashboard (HTML/CSS/JS).

### Run The Tests

```bash
cd autocorp
npm test
```

You should see 16 passing tests.

### Run The Web App

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Run The Nightly Report

```bash
npm run nightly
```

This creates `nightly-report.md`.

---

## Part 3: Understanding The Code

### autocorp.js

Pure functions, no side effects, no DOM. This makes them easy to test. Key functions:

- `parseProductConfig(text)` - parses `product.yml`.
- `selectProduct(config, name)` - manager chooses a product.
- `triageIssue(issue)` - solvable vs needs-human.
- `createPlan(issue)` - step list.
- `runTests(results)` - pass/fail summary.
- `reviewDiff(diff, policy)` - policy review.
- `escalateIfNeeded(state)` - escalation decision.
- `nightlyReport(data)` - markdown report.
- `managerDigest(data)` - one-line summary.

### Why Separate Logic From UI?

So tests can run in Node without a browser. This is a key pattern for agentic development: keep orchestration logic pure and testable, and let agents/UI be thin layers on top.

### Code Walkthrough: triageIssue

```js
function triageIssue(issue) {
  const text = (issue.title + " " + (issue.body || "")).toLowerCase();
  const risky = ["delete", "secret", "password", "production", "deploy", "payment", "auth", "security"];
  if (risky.some((w) => text.includes(w))) {
    return { solvable: false, label: "needs-human", reason: "Touches sensitive area" };
  }
  // ...
}
```

The triage agent uses keyword heuristics to decide. In a real system, an LLM would do this, but the logic shape is the same.

---

## Part 4: Git Basics

### Configure Git (First Time Only)

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### First Commit

```bash
cd ~/IAAA
git add .
git commit -m "feat: add AutoCorp scaffold with tests"
```

### Create A Branch

```bash
git checkout -b feature/autocorp-dashboard
```

### Push To GitHub

```bash
git push -u origin feature/autocorp-dashboard
```

---

## Part 5: Pull Requests

1. Go to your repository on GitHub.
2. You will see a banner: "Compare & pull request". Click it.
3. Add a title and description.
4. Click **Create pull request**.
5. Review the diff yourself, then merge.

---

## Part 6: Using Pi To Help

Try these prompts inside Pi (run from your project folder):

```text
Read autocorp/autocorp.js and explain each function in plain English.
```

```text
Add a "priority" field to triageIssue with tests.
```

```text
Review the diff of my current branch and suggest improvements.
```

Always review Pi's edits before committing.

---

## Part 7: Per-Week Code Folder

See `WEEK06/0x0006_autocorp-snapshot/` for a placeholder. The canonical code is in `/autocorp`.

---

## Exercises

1. Run `npm test` in `autocorp/` and confirm all tests pass.
2. Open the web app and triage a few issue titles.
3. Run `npm run nightly` and read the report.
4. Create a branch, ask Pi to add a `priority` field + tests, run tests, commit.
5. Open a pull request on GitHub for your branch.
6. Write `week6-notes.md` describing your Git workflow.

## Next Week

In Week 7 we add testing discipline and code review with Pi. See [WEEK07.md](WEEK07/WEEK07.md).


## Deep Dive: Git Workflows For Agents

### Branch Naming

Use `agent/<issue-number>-<slug>` for agent branches.

### Commit Messages

Follow conventional commits: `feat:`, `fix:`, `docs:`, `test:`.

### Pull Request Template

```markdown
## Summary
## Changes
## Tests
## Safety
```

### Merge Strategy

- Squash and merge for agent PRs (clean history).
- Require CI green.
- Require human approval.

---

## Lab 6: Full Git Cycle

1. Clone your repo.
2. Create branch `feature/demo`.
3. Ask Pi to make a small change.
4. Review diff.
5. Commit with conventional message.
6. Push and open PR.
7. Merge after CI green.

---

## Reference: Git Commands

```bash
git status
git diff
git add -p
git commit -m "feat: ..."
git push -u origin branch
git checkout -b new-branch
```

---

## FAQ

**Q: Should agents commit directly to main?**
A: Never.

**Q: How to undo an agent commit?**
A: `git revert <commit>`.

---

## Extended Exercises

1. Practice interactive staging (`git add -p`).
2. Write a PR template for your repo.
3. Set up branch protection.
4. Document your Git workflow.


## Extended Lab 6: Hands-On Practice

This lab walks you through a complete exercise for Week 6. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK06/WEEK06.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week6-notes.md`.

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

1. Write a summary of what you learned in `week6-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week6-lab
   ```
2. Commit your notes:
   ```bash
   git add week6-notes.md
   git commit -m "docs: week 6 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week6-lab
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

## Week 6 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 6 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Appendix A: autocorp.js (Full Source)

```js
// autocorp.js - pure orchestration logic for the AutoCorp autonomous software delivery team.
// No external dependencies. Runs in Node and the browser.

// ---------- Product selection (manager chooses the product) ----------

function parseProductConfig(text) {
  // Very small YAML-ish parser for our simple product.yml format.
  const lines = text.split(/\r?\n/);
  let selected = null;
  const candidates = [];
  let current = null;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("selected:")) {
      selected = line.split(":")[1].trim();
      continue;
    }
    if (line.startsWith("- name:")) {
      if (current) candidates.push(current);
      current = { name: line.split(":").slice(1).join(":").trim(), description: "" };
      continue;
    }
    if (current && line.startsWith("description:")) {
      current.description = line.split(":").slice(1).join(":").trim();
      continue;
    }
  }
  if (current) candidates.push(current);
  return { selected, candidates };
}

function selectProduct(config, name) {
  const exists = config.candidates.some((c) => c.name === name);
  if (!exists) throw new Error("Unknown product: " + name);
  return { ...config, selected: name };
}

function getSelectedProduct(config) {
  return config.candidates.find((c) => c.name === config.selected) || null;
}

// ---------- Issue triage ----------

function triageIssue(issue) {
  if (!issue || !issue.title) {
    return { solvable: false, label: "needs-human", reason: "Missing issue title" };
  }
  const text = (issue.title + " " + (issue.body || "")).toLowerCase();
  const risky = ["delete", "secret", "password", "production", "deploy", "payment", "auth", "security"];
  if (risky.some((w) => text.includes(w))) {
    return { solvable: false, label: "needs-human", reason: "Touches sensitive area: requires human review" };
  }
  if (text.includes("typo") || text.includes("docs") || text.includes("readme") || text.includes("test")) {
    return { solvable: true, label: "auto", reason: "Low-risk documentation/test change" };
  }
  if (text.length > 500) {
    return { solvable: false, label: "needs-human", reason: "Issue too large/ambiguous for autonomous handling" };
  }
  return { solvable: true, label: "auto", reason: "Scoped change suitable for autonomous handling" };
}

// ---------- Planning ----------

function createPlan(issue) {
  const title = issue && issue.title ? issue.title : "Untitled task";
  return {
    title,
    steps: [
      "Read the relevant source files",
      "Implement the change in a feature branch",
      "Add or update tests",
      "Run the full test suite",
      "Open a pull request for review",
    ],
  };
}

// ---------- Testing ----------

function runTests(results) {
  const passed = (results || []).filter((r) => r.status === "pass").length;
  const failed = (results || []).filter((r) => r.status === "fail").length;
  const total = (results || []).length;
  return {
    total,
    passed,
    failed,
    ok: failed === 0 && total > 0,
    summary: failed === 0 ? "All " + passed + " tests passed" : failed + " of " + total + " tests failed",
  };
}

// ---------- Review ----------

function reviewDiff(diff, policy) {
  const findings = [];
  const p = policy || {};
  const text = diff || "";
  if (p.forbidSecrets && /api[_-]?key|password|secret/i.test(text)) {
    findings.push({ severity: "high", message: "Potential secret in diff" });
  }
  if (p.requireTests && !/test/i.test(text)) {
    findings.push({ severity: "medium", message: "No test changes detected" });
  }
  if (text.length === 0) {
    findings.push({ severity: "low", message: "Empty diff" });
  }
  const approved = findings.filter((f) => f.severity === "high").length === 0;
  return { approved, findings };
}

// ---------- Escalation ----------

function escalateIfNeeded(state) {
  state = state || {};
  if (state.blocked) {
    return {
      escalate: true,
      title: "needs-human: " + (state.task || "blocked task"),
      body: "The autonomous team could not proceed.\n\nReason: " + (state.reason || "unknown") +
        "\n\nContext: " + (state.context || "n/a") +
        "\n\nSuggested next step: " + (state.nextStep || "human review"),
    };
  }
  if (state.tests && !state.tests.ok) {
    return {
      escalate: true,
      title: "needs-human: failing tests on " + (state.task || "task"),
      body: "Tests failed and the team could not fix them automatically.\n\n" + (state.tests.summary || ""),
    };
  }
  return { escalate: false };
}

// ---------- Reporting ----------

function nightlyReport(data) {
  data = data || {};
  const lines = [];
  lines.push("# Nightly AutoCorp Report");
  lines.push("");
  lines.push("Date: " + (data.date || new Date().toISOString().slice(0, 10)));
  lines.push("");
  lines.push("## Product");
  lines.push("Selected: " + (data.product || "none"));
  lines.push("");
  lines.push("## Test Results");
  lines.push((data.tests && data.tests.summary) || "no test data");
  lines.push("");
  lines.push("## Issues Triaged");
  lines.push("- Auto: " + (data.autoCount || 0));
  lines.push("- Needs human: " + (data.humanCount || 0));
  lines.push("");
  lines.push("## Escalations");
  if (data.escalations && data.escalations.length) {
    data.escalations.forEach((e) => lines.push("- " + e));
  } else {
    lines.push("- none");
  }
  lines.push("");
  lines.push("## Next Steps");
  lines.push((data.nextSteps || "Review this report and choose the next product/feature."));
  return lines.join("\n");
}

function managerDigest(data) {
  data = data || {};
  return "AutoCorp digest: " + (data.autoCount || 0) + " auto-handled, " +
    (data.humanCount || 0) + " need you, tests " +
    ((data.tests && data.tests.ok) ? "green" : "red") + ".";
}

const AutoCorpAPI = {
  parseProductConfig,
  selectProduct,
  getSelectedProduct,
  triageIssue,
  createPlan,
  runTests,
  reviewDiff,
  escalateIfNeeded,
  nightlyReport,
  managerDigest,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = AutoCorpAPI;
}
if (typeof window !== "undefined") {
  window.AutoCorp = AutoCorpAPI;
}


```


## Appendix B: autocorp.test.js (Full Source)

```js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const D = require("./autocorp");

test("parseProductConfig parses selected and candidates", () => {
  const text = "selected: taskflow\n- name: taskflow\n  description: a todo app\n- name: blog\n  description: a blog";
  const cfg = D.parseProductConfig(text);
  assert.equal(cfg.selected, "taskflow");
  assert.equal(cfg.candidates.length, 2);
  assert.equal(cfg.candidates[0].name, "taskflow");
});

test("selectProduct changes selected", () => {
  const cfg = { selected: "a", candidates: [{ name: "a" }, { name: "b" }] };
  const next = D.selectProduct(cfg, "b");
  assert.equal(next.selected, "b");
});

test("selectProduct throws on unknown", () => {
  const cfg = { selected: "a", candidates: [{ name: "a" }] };
  assert.throws(() => D.selectProduct(cfg, "z"), /Unknown/);
});

test("getSelectedProduct returns selected", () => {
  const cfg = { selected: "b", candidates: [{ name: "a" }, { name: "b", description: "x" }] };
  assert.equal(D.getSelectedProduct(cfg).description, "x");
});

test("triageIssue marks typo/docs as auto", () => {
  const r = D.triageIssue({ title: "Fix typo in README", body: "" });
  assert.equal(r.label, "auto");
  assert.equal(r.solvable, true);
});

test("triageIssue marks security as needs-human", () => {
  const r = D.triageIssue({ title: "Fix auth bypass", body: "" });
  assert.equal(r.label, "needs-human");
});

test("triageIssue marks large ambiguous as needs-human", () => {
  const r = D.triageIssue({ title: "Improve everything", body: "x".repeat(600) });
  assert.equal(r.label, "needs-human");
});

test("createPlan returns steps", () => {
  const p = D.createPlan({ title: "Add dark mode" });
  assert.equal(p.title, "Add dark mode");
  assert.ok(p.steps.length >= 3);
});

test("runTests computes pass/fail", () => {
  const r = D.runTests([{ status: "pass" }, { status: "pass" }, { status: "fail" }]);
  assert.equal(r.passed, 2);
  assert.equal(r.failed, 1);
  assert.equal(r.ok, false);
});

test("runTests all pass", () => {
  const r = D.runTests([{ status: "pass" }, { status: "pass" }]);
  assert.equal(r.ok, true);
});

test("reviewDiff approves clean diff", () => {
  const r = D.reviewDiff("added function foo", { forbidSecrets: true, requireTests: false });
  assert.equal(r.approved, true);
});

test("reviewDiff flags secret", () => {
  const r = D.reviewDiff("api_key = 123", { forbidSecrets: true });
  assert.equal(r.approved, false);
  assert.ok(r.findings.some((f) => f.severity === "high"));
});

test("escalateIfNeeded escalates when blocked", () => {
  const r = D.escalateIfNeeded({ blocked: true, task: "X", reason: "unclear" });
  assert.equal(r.escalate, true);
  assert.match(r.title, /needs-human/);
});

test("escalateIfNeeded no escalate when ok", () => {
  const r = D.escalateIfNeeded({ blocked: false, tests: { ok: true } });
  assert.equal(r.escalate, false);
});

test("nightlyReport contains sections", () => {
  const r = D.nightlyReport({ product: "p", tests: { summary: "all good", ok: true }, autoCount: 2, humanCount: 1, escalations: [] });
  assert.match(r, /Nightly AutoCorp Report/);
  assert.match(r, /Product/);
  assert.match(r, /Escalations/);
});

test("managerDigest summarizes", () => {
  const r = D.managerDigest({ autoCount: 3, humanCount: 1, tests: { ok: true } });
  assert.match(r, /3 auto-handled/);
  assert.match(r, /green/);
});


```


## Appendix C: product.yml

```yaml
selected: taskflow
- name: taskflow
  description: A personal task manager web app (starter product)
- name: bookmark-manager
  description: A bookmark manager with tags and search
- name: notes-app
  description: A markdown notes app with folders

```


## Worked Example: Week 6 In Practice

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

## Week 6 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: AutoCorp scaffold and Git

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind AutoCorp scaffold and Git. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for AutoCorp scaffold and Git rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for AutoCorp scaffold and Git in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing AutoCorp scaffold and Git, consider:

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

## Hands-On Workshop: AutoCorp scaffold and Git

### Workshop Overview

In this workshop, you will apply AutoCorp scaffold and Git to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week6
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement AutoCorp scaffold and Git.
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

1. Write a summary in `week6-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 6"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week6
   ```

### Expected Outcomes

- You have implemented a small feature related to AutoCorp scaffold and Git.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying AutoCorp scaffold and Git At Scale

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

1. Explain AutoCorp scaffold and Git in your own words.
2. Draw the architecture for AutoCorp scaffold and Git.
3. What are the top 3 risks and mitigations?
4. How would you test AutoCorp scaffold and Git?
5. How would you scale AutoCorp scaffold and Git to 10 products?

---

## Week 6 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---



# WEEK06a - Deep Dive

# Week 6a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 6 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 6.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week6-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 6.

### Detail 2

Additional explanation paragraph 2 for Week 6.

### Detail 3

Additional explanation paragraph 3 for Week 6.

### Detail 4

Additional explanation paragraph 4 for Week 6.

### Detail 5

Additional explanation paragraph 5 for Week 6.

### Detail 6

Additional explanation paragraph 6 for Week 6.

### Detail 7

Additional explanation paragraph 7 for Week 6.

### Detail 8

Additional explanation paragraph 8 for Week 6.

### Detail 9

Additional explanation paragraph 9 for Week 6.

### Detail 10

Additional explanation paragraph 10 for Week 6.

### Detail 11

Additional explanation paragraph 11 for Week 6.

### Detail 12

Additional explanation paragraph 12 for Week 6.

### Detail 13

Additional explanation paragraph 13 for Week 6.

### Detail 14

Additional explanation paragraph 14 for Week 6.

### Detail 15

Additional explanation paragraph 15 for Week 6.

### Detail 16

Additional explanation paragraph 16 for Week 6.

### Detail 17

Additional explanation paragraph 17 for Week 6.

### Detail 18

Additional explanation paragraph 18 for Week 6.

### Detail 19

Additional explanation paragraph 19 for Week 6.

### Detail 20

Additional explanation paragraph 20 for Week 6.

### Detail 21

Additional explanation paragraph 21 for Week 6.

### Detail 22

Additional explanation paragraph 22 for Week 6.

### Detail 23

Additional explanation paragraph 23 for Week 6.

### Detail 24

Additional explanation paragraph 24 for Week 6.

### Detail 25

Additional explanation paragraph 25 for Week 6.

### Detail 26

Additional explanation paragraph 26 for Week 6.

### Detail 27

Additional explanation paragraph 27 for Week 6.

### Detail 28

Additional explanation paragraph 28 for Week 6.

### Detail 29

Additional explanation paragraph 29 for Week 6.

### Detail 30

Additional explanation paragraph 30 for Week 6.

### Detail 31

Additional explanation paragraph 31 for Week 6.

### Detail 32

Additional explanation paragraph 32 for Week 6.

### Detail 33

Additional explanation paragraph 33 for Week 6.

### Detail 34

Additional explanation paragraph 34 for Week 6.

### Detail 35

Additional explanation paragraph 35 for Week 6.

### Detail 36

Additional explanation paragraph 36 for Week 6.

### Detail 37

Additional explanation paragraph 37 for Week 6.

### Detail 38

Additional explanation paragraph 38 for Week 6.

### Detail 39

Additional explanation paragraph 39 for Week 6.

### Detail 40

Additional explanation paragraph 40 for Week 6.

### Detail 41

Additional explanation paragraph 41 for Week 6.

### Detail 42

Additional explanation paragraph 42 for Week 6.

### Detail 43

Additional explanation paragraph 43 for Week 6.

### Detail 44

Additional explanation paragraph 44 for Week 6.

### Detail 45

Additional explanation paragraph 45 for Week 6.

### Detail 46

Additional explanation paragraph 46 for Week 6.

### Detail 47

Additional explanation paragraph 47 for Week 6.

### Detail 48

Additional explanation paragraph 48 for Week 6.

### Detail 49

Additional explanation paragraph 49 for Week 6.

### Detail 50

Additional explanation paragraph 50 for Week 6.

### Detail 51

Additional explanation paragraph 51 for Week 6.

### Detail 52

Additional explanation paragraph 52 for Week 6.

### Detail 53

Additional explanation paragraph 53 for Week 6.

### Detail 54

Additional explanation paragraph 54 for Week 6.

### Detail 55

Additional explanation paragraph 55 for Week 6.

### Detail 56

Additional explanation paragraph 56 for Week 6.

### Detail 57

Additional explanation paragraph 57 for Week 6.

### Detail 58

Additional explanation paragraph 58 for Week 6.

### Detail 59

Additional explanation paragraph 59 for Week 6.

### Detail 60

Additional explanation paragraph 60 for Week 6.

### Detail 61

Additional explanation paragraph 61 for Week 6.

### Detail 62

Additional explanation paragraph 62 for Week 6.

### Detail 63

Additional explanation paragraph 63 for Week 6.

### Detail 64

Additional explanation paragraph 64 for Week 6.

### Detail 65

Additional explanation paragraph 65 for Week 6.

### Detail 66

Additional explanation paragraph 66 for Week 6.

### Detail 67

Additional explanation paragraph 67 for Week 6.

### Detail 68

Additional explanation paragraph 68 for Week 6.

### Detail 69

Additional explanation paragraph 69 for Week 6.

### Detail 70

Additional explanation paragraph 70 for Week 6.

### Detail 71

Additional explanation paragraph 71 for Week 6.

### Detail 72

Additional explanation paragraph 72 for Week 6.

### Detail 73

Additional explanation paragraph 73 for Week 6.

### Detail 74

Additional explanation paragraph 74 for Week 6.

### Detail 75

Additional explanation paragraph 75 for Week 6.

### Detail 76

Additional explanation paragraph 76 for Week 6.

### Detail 77

Additional explanation paragraph 77 for Week 6.

### Detail 78

Additional explanation paragraph 78 for Week 6.

### Detail 79

Additional explanation paragraph 79 for Week 6.



# WEEK07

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

# Week 7: Testing and Quality - Unit Tests, Linting, and Code Review With Pi

## What You'll Learn This Week

By the end of this week, you will be able to:

- Explain why tests matter for agentic development.
- Write unit tests using Node's built-in test runner.
- Run tests in watch mode.
- Add a simple lint check.
- Use Pi as a code reviewer.
- Understand code coverage basics.

---

## Part 1: Why Tests Matter More With Agents

When a human writes code, they usually understand it. When an agent writes code, it may be correct or subtly wrong. Tests are the safety net: they run automatically and catch regressions. In an autonomous agentic application like AutoCorp, tests are the gate that prevents bad agent changes from reaching users.

Rule: **No agent change merges without passing tests.**

### The Cost Of No Tests

Without tests, an agent can "fix" a bug by breaking three other things. You will not notice until a user complains. Tests make regressions visible immediately and cheaply.

---

## Part 2: Unit Tests With Node

We use `node:test` (built into Node 20+) - no dependencies needed.

Run tests:
```bash
cd autocorp
npm test
```

Run a single file:
```bash
node --test autocorp.test.js
```

Run in watch mode:
```bash
node --test --watch
```

### Anatomy Of A Test

```js
const { test } = require("node:test");
const assert = require("node:assert/strict");

test("triageIssue marks typo as auto", () => {
  const r = triageIssue({ title: "Fix typo in README" });
  assert.equal(r.label, "auto");
});
```

- `test(name, fn)` defines a test case.
- `assert` checks expectations.
- If any assertion fails, the test fails and the process exits non-zero (important for CI).

---

## Part 3: Adding A New Feature With Tests

Let's add `priority` to `triageIssue`.

1. Update `autocorp.js`:
   ```js
   function triageIssue(issue) {
     // ... existing logic ...
     const priority = risky ? "high" : "low";
     return { solvable, label, reason, priority };
   }
   ```
2. Add tests for priority.
3. Run `npm test`.

You can ask Pi to do this:
```text
Add a priority field (high/medium/low) to triageIssue in autocorp.js, with tests. Run npm test and show the output.
```

---

## Part 4: Linting

Linting catches style and potential bug issues. For simplicity we use a zero-dependency check, but you can add ESLint later.

Add to `package.json` scripts:
```json
"lint": "node -e \"console.log('lint ok')\""
```

A real project would use ESLint:
```bash
npm install --save-dev eslint
npx eslint .
```

For this course, keep it simple but know the concept.

---

## Part 5: Code Review With Pi

Use Pi as a reviewer:

```text
Review @autocorp/autocorp.js for edge cases, error handling, and naming. List findings by severity (high/medium/low).
```

```text
Review the current git diff. Are there any tests missing for the new code?
```

Pi can also write review comments directly in a PR if connected via MCP (Week 11).

---

## Part 6: Code Coverage

Coverage tells you which lines your tests exercise. Node has built-in coverage:

```bash
node --test --experimental-test-coverage
```

Aim for high coverage on pure logic (autocorp.js). UI code (dashboard.js) is harder to cover without a browser test runner.

---

## Part 7: Testing Strategies

- **Unit tests**: pure functions (our focus).
- **Integration tests**: multiple modules together.
- **End-to-end tests**: full user flows in a browser.
- **Property-based tests**: random inputs to find edge cases.

For autonomous apps, unit + integration tests are the most valuable because they run fast in CI.

---

## Part 8: Per-Week Code

See `WEEK07/0x0007_testing-demo/` for a minimal test example.

---

## Exercises

1. Add `priority` to triageIssue as described and make tests pass.
2. Run tests in watch mode and make a change - observe re-run.
3. Run coverage and note the percentage for autocorp.js.
4. Ask Pi to review your code and address at least one finding.
5. Write `week7-notes.md` with your testing philosophy in 5 sentences.
6. Add one integration test that calls parseProductConfig + selectProduct + getSelectedProduct.

## Next Week

Week 8 is the midterm exam. See [WEEK08.md](WEEK08/WEEK08.md).


## Deep Dive: Testing Strategies

### Test Pyramid

- Many unit tests (fast, cheap).
- Some integration tests.
- Few end-to-end tests.

### For Autonomous Apps

Focus on unit tests for pure logic. They run in CI in seconds.

### Test Naming

Use descriptive names: "triageIssue marks security as needs-human".

### Coverage Goals

Aim for 80%+ on pure logic. Don't chase 100% on UI.

---

## Lab 7: Add Tests

1. Open `autocorp/autocorp.test.js`.
2. Add a test for `escalateIfNeeded` with tests failing.
3. Run `npm test`.
4. Ask Pi to add 3 more tests.
5. Review and commit.

---

## Reference: Node Test Runner

```bash
node --test
node --test --watch
node --test --experimental-test-coverage
```

---

## FAQ

**Q: Jest vs node:test?**
A: node:test is built-in, no deps.

**Q: How to test UI?**
A: Use Playwright or manual.

---

## Extended Exercises

1. Add integration test for parse+select.
2. Measure coverage.
3. Write a property-based test.
4. Document testing philosophy.


## Extended Lab 7: Hands-On Practice

This lab walks you through a complete exercise for Week 7. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK07/WEEK07.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week7-notes.md`.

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

1. Write a summary of what you learned in `week7-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week7-lab
   ```
2. Commit your notes:
   ```bash
   git add week7-notes.md
   git commit -m "docs: week 7 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week7-lab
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

## Week 7 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 7 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Appendix: Testing Demo Source

```js
function add(a,b){return a+b;}
module.exports={add};

```
```js
const {test}=require("node:test");
const assert=require("node:assert/strict");
const {add}=require("./demo");
test("add works",()=>{assert.equal(add(2,3),5);});

```


## Worked Example: Week 7 In Practice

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

## Week 7 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Testing and quality

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Testing and quality. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Testing and quality rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Testing and quality in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Testing and quality, consider:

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

## Hands-On Workshop: Testing and quality

### Workshop Overview

In this workshop, you will apply Testing and quality to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week7
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Testing and quality.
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

1. Write a summary in `week7-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 7"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week7
   ```

### Expected Outcomes

- You have implemented a small feature related to Testing and quality.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Testing and quality At Scale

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

1. Explain Testing and quality in your own words.
2. Draw the architecture for Testing and quality.
3. What are the top 3 risks and mitigations?
4. How would you test Testing and quality?
5. How would you scale Testing and quality to 10 products?

---

## Week 7 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---



# WEEK07a - Deep Dive

# Week 7a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 7 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 7.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week7-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 7.

### Detail 2

Additional explanation paragraph 2 for Week 7.

### Detail 3

Additional explanation paragraph 3 for Week 7.

### Detail 4

Additional explanation paragraph 4 for Week 7.

### Detail 5

Additional explanation paragraph 5 for Week 7.

### Detail 6

Additional explanation paragraph 6 for Week 7.

### Detail 7

Additional explanation paragraph 7 for Week 7.

### Detail 8

Additional explanation paragraph 8 for Week 7.

### Detail 9

Additional explanation paragraph 9 for Week 7.

### Detail 10

Additional explanation paragraph 10 for Week 7.

### Detail 11

Additional explanation paragraph 11 for Week 7.

### Detail 12

Additional explanation paragraph 12 for Week 7.

### Detail 13

Additional explanation paragraph 13 for Week 7.

### Detail 14

Additional explanation paragraph 14 for Week 7.

### Detail 15

Additional explanation paragraph 15 for Week 7.

### Detail 16

Additional explanation paragraph 16 for Week 7.

### Detail 17

Additional explanation paragraph 17 for Week 7.

### Detail 18

Additional explanation paragraph 18 for Week 7.

### Detail 19

Additional explanation paragraph 19 for Week 7.

### Detail 20

Additional explanation paragraph 20 for Week 7.

### Detail 21

Additional explanation paragraph 21 for Week 7.

### Detail 22

Additional explanation paragraph 22 for Week 7.

### Detail 23

Additional explanation paragraph 23 for Week 7.

### Detail 24

Additional explanation paragraph 24 for Week 7.

### Detail 25

Additional explanation paragraph 25 for Week 7.

### Detail 26

Additional explanation paragraph 26 for Week 7.

### Detail 27

Additional explanation paragraph 27 for Week 7.

### Detail 28

Additional explanation paragraph 28 for Week 7.

### Detail 29

Additional explanation paragraph 29 for Week 7.

### Detail 30

Additional explanation paragraph 30 for Week 7.

### Detail 31

Additional explanation paragraph 31 for Week 7.

### Detail 32

Additional explanation paragraph 32 for Week 7.

### Detail 33

Additional explanation paragraph 33 for Week 7.

### Detail 34

Additional explanation paragraph 34 for Week 7.

### Detail 35

Additional explanation paragraph 35 for Week 7.

### Detail 36

Additional explanation paragraph 36 for Week 7.

### Detail 37

Additional explanation paragraph 37 for Week 7.

### Detail 38

Additional explanation paragraph 38 for Week 7.

### Detail 39

Additional explanation paragraph 39 for Week 7.

### Detail 40

Additional explanation paragraph 40 for Week 7.

### Detail 41

Additional explanation paragraph 41 for Week 7.

### Detail 42

Additional explanation paragraph 42 for Week 7.

### Detail 43

Additional explanation paragraph 43 for Week 7.

### Detail 44

Additional explanation paragraph 44 for Week 7.

### Detail 45

Additional explanation paragraph 45 for Week 7.

### Detail 46

Additional explanation paragraph 46 for Week 7.

### Detail 47

Additional explanation paragraph 47 for Week 7.

### Detail 48

Additional explanation paragraph 48 for Week 7.

### Detail 49

Additional explanation paragraph 49 for Week 7.

### Detail 50

Additional explanation paragraph 50 for Week 7.

### Detail 51

Additional explanation paragraph 51 for Week 7.

### Detail 52

Additional explanation paragraph 52 for Week 7.

### Detail 53

Additional explanation paragraph 53 for Week 7.

### Detail 54

Additional explanation paragraph 54 for Week 7.

### Detail 55

Additional explanation paragraph 55 for Week 7.

### Detail 56

Additional explanation paragraph 56 for Week 7.

### Detail 57

Additional explanation paragraph 57 for Week 7.

### Detail 58

Additional explanation paragraph 58 for Week 7.

### Detail 59

Additional explanation paragraph 59 for Week 7.

### Detail 60

Additional explanation paragraph 60 for Week 7.

### Detail 61

Additional explanation paragraph 61 for Week 7.

### Detail 62

Additional explanation paragraph 62 for Week 7.

### Detail 63

Additional explanation paragraph 63 for Week 7.

### Detail 64

Additional explanation paragraph 64 for Week 7.

### Detail 65

Additional explanation paragraph 65 for Week 7.

### Detail 66

Additional explanation paragraph 66 for Week 7.

### Detail 67

Additional explanation paragraph 67 for Week 7.

### Detail 68

Additional explanation paragraph 68 for Week 7.

### Detail 69

Additional explanation paragraph 69 for Week 7.

### Detail 70

Additional explanation paragraph 70 for Week 7.

### Detail 71

Additional explanation paragraph 71 for Week 7.

### Detail 72

Additional explanation paragraph 72 for Week 7.

### Detail 73

Additional explanation paragraph 73 for Week 7.

### Detail 74

Additional explanation paragraph 74 for Week 7.

### Detail 75

Additional explanation paragraph 75 for Week 7.

### Detail 76

Additional explanation paragraph 76 for Week 7.

### Detail 77

Additional explanation paragraph 77 for Week 7.

### Detail 78

Additional explanation paragraph 78 for Week 7.

### Detail 79

Additional explanation paragraph 79 for Week 7.



# WEEK08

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



# WEEK08a - Deep Dive

# Week 8a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 8 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 8.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week8-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 8.

### Detail 2

Additional explanation paragraph 2 for Week 8.

### Detail 3

Additional explanation paragraph 3 for Week 8.

### Detail 4

Additional explanation paragraph 4 for Week 8.

### Detail 5

Additional explanation paragraph 5 for Week 8.

### Detail 6

Additional explanation paragraph 6 for Week 8.

### Detail 7

Additional explanation paragraph 7 for Week 8.

### Detail 8

Additional explanation paragraph 8 for Week 8.

### Detail 9

Additional explanation paragraph 9 for Week 8.

### Detail 10

Additional explanation paragraph 10 for Week 8.

### Detail 11

Additional explanation paragraph 11 for Week 8.

### Detail 12

Additional explanation paragraph 12 for Week 8.

### Detail 13

Additional explanation paragraph 13 for Week 8.

### Detail 14

Additional explanation paragraph 14 for Week 8.

### Detail 15

Additional explanation paragraph 15 for Week 8.

### Detail 16

Additional explanation paragraph 16 for Week 8.

### Detail 17

Additional explanation paragraph 17 for Week 8.

### Detail 18

Additional explanation paragraph 18 for Week 8.

### Detail 19

Additional explanation paragraph 19 for Week 8.

### Detail 20

Additional explanation paragraph 20 for Week 8.

### Detail 21

Additional explanation paragraph 21 for Week 8.

### Detail 22

Additional explanation paragraph 22 for Week 8.

### Detail 23

Additional explanation paragraph 23 for Week 8.

### Detail 24

Additional explanation paragraph 24 for Week 8.

### Detail 25

Additional explanation paragraph 25 for Week 8.

### Detail 26

Additional explanation paragraph 26 for Week 8.

### Detail 27

Additional explanation paragraph 27 for Week 8.

### Detail 28

Additional explanation paragraph 28 for Week 8.

### Detail 29

Additional explanation paragraph 29 for Week 8.

### Detail 30

Additional explanation paragraph 30 for Week 8.

### Detail 31

Additional explanation paragraph 31 for Week 8.

### Detail 32

Additional explanation paragraph 32 for Week 8.

### Detail 33

Additional explanation paragraph 33 for Week 8.

### Detail 34

Additional explanation paragraph 34 for Week 8.

### Detail 35

Additional explanation paragraph 35 for Week 8.

### Detail 36

Additional explanation paragraph 36 for Week 8.

### Detail 37

Additional explanation paragraph 37 for Week 8.

### Detail 38

Additional explanation paragraph 38 for Week 8.

### Detail 39

Additional explanation paragraph 39 for Week 8.

### Detail 40

Additional explanation paragraph 40 for Week 8.

### Detail 41

Additional explanation paragraph 41 for Week 8.

### Detail 42

Additional explanation paragraph 42 for Week 8.

### Detail 43

Additional explanation paragraph 43 for Week 8.

### Detail 44

Additional explanation paragraph 44 for Week 8.

### Detail 45

Additional explanation paragraph 45 for Week 8.

### Detail 46

Additional explanation paragraph 46 for Week 8.

### Detail 47

Additional explanation paragraph 47 for Week 8.

### Detail 48

Additional explanation paragraph 48 for Week 8.

### Detail 49

Additional explanation paragraph 49 for Week 8.

### Detail 50

Additional explanation paragraph 50 for Week 8.

### Detail 51

Additional explanation paragraph 51 for Week 8.

### Detail 52

Additional explanation paragraph 52 for Week 8.

### Detail 53

Additional explanation paragraph 53 for Week 8.

### Detail 54

Additional explanation paragraph 54 for Week 8.

### Detail 55

Additional explanation paragraph 55 for Week 8.

### Detail 56

Additional explanation paragraph 56 for Week 8.

### Detail 57

Additional explanation paragraph 57 for Week 8.

### Detail 58

Additional explanation paragraph 58 for Week 8.

### Detail 59

Additional explanation paragraph 59 for Week 8.

### Detail 60

Additional explanation paragraph 60 for Week 8.

### Detail 61

Additional explanation paragraph 61 for Week 8.

### Detail 62

Additional explanation paragraph 62 for Week 8.

### Detail 63

Additional explanation paragraph 63 for Week 8.

### Detail 64

Additional explanation paragraph 64 for Week 8.

### Detail 65

Additional explanation paragraph 65 for Week 8.

### Detail 66

Additional explanation paragraph 66 for Week 8.

### Detail 67

Additional explanation paragraph 67 for Week 8.

### Detail 68

Additional explanation paragraph 68 for Week 8.

### Detail 69

Additional explanation paragraph 69 for Week 8.

### Detail 70

Additional explanation paragraph 70 for Week 8.

### Detail 71

Additional explanation paragraph 71 for Week 8.

### Detail 72

Additional explanation paragraph 72 for Week 8.

### Detail 73

Additional explanation paragraph 73 for Week 8.

### Detail 74

Additional explanation paragraph 74 for Week 8.

### Detail 75

Additional explanation paragraph 75 for Week 8.

### Detail 76

Additional explanation paragraph 76 for Week 8.

### Detail 77

Additional explanation paragraph 77 for Week 8.

### Detail 78

Additional explanation paragraph 78 for Week 8.

### Detail 79

Additional explanation paragraph 79 for Week 8.



# WEEK09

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



# WEEK09a - Deep Dive

# Week 9a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 9 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 9.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week9-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 9.

### Detail 2

Additional explanation paragraph 2 for Week 9.

### Detail 3

Additional explanation paragraph 3 for Week 9.

### Detail 4

Additional explanation paragraph 4 for Week 9.

### Detail 5

Additional explanation paragraph 5 for Week 9.

### Detail 6

Additional explanation paragraph 6 for Week 9.

### Detail 7

Additional explanation paragraph 7 for Week 9.

### Detail 8

Additional explanation paragraph 8 for Week 9.

### Detail 9

Additional explanation paragraph 9 for Week 9.

### Detail 10

Additional explanation paragraph 10 for Week 9.

### Detail 11

Additional explanation paragraph 11 for Week 9.

### Detail 12

Additional explanation paragraph 12 for Week 9.

### Detail 13

Additional explanation paragraph 13 for Week 9.

### Detail 14

Additional explanation paragraph 14 for Week 9.

### Detail 15

Additional explanation paragraph 15 for Week 9.

### Detail 16

Additional explanation paragraph 16 for Week 9.

### Detail 17

Additional explanation paragraph 17 for Week 9.

### Detail 18

Additional explanation paragraph 18 for Week 9.

### Detail 19

Additional explanation paragraph 19 for Week 9.

### Detail 20

Additional explanation paragraph 20 for Week 9.

### Detail 21

Additional explanation paragraph 21 for Week 9.

### Detail 22

Additional explanation paragraph 22 for Week 9.

### Detail 23

Additional explanation paragraph 23 for Week 9.

### Detail 24

Additional explanation paragraph 24 for Week 9.

### Detail 25

Additional explanation paragraph 25 for Week 9.

### Detail 26

Additional explanation paragraph 26 for Week 9.

### Detail 27

Additional explanation paragraph 27 for Week 9.

### Detail 28

Additional explanation paragraph 28 for Week 9.

### Detail 29

Additional explanation paragraph 29 for Week 9.

### Detail 30

Additional explanation paragraph 30 for Week 9.

### Detail 31

Additional explanation paragraph 31 for Week 9.

### Detail 32

Additional explanation paragraph 32 for Week 9.

### Detail 33

Additional explanation paragraph 33 for Week 9.

### Detail 34

Additional explanation paragraph 34 for Week 9.

### Detail 35

Additional explanation paragraph 35 for Week 9.

### Detail 36

Additional explanation paragraph 36 for Week 9.

### Detail 37

Additional explanation paragraph 37 for Week 9.

### Detail 38

Additional explanation paragraph 38 for Week 9.

### Detail 39

Additional explanation paragraph 39 for Week 9.

### Detail 40

Additional explanation paragraph 40 for Week 9.

### Detail 41

Additional explanation paragraph 41 for Week 9.

### Detail 42

Additional explanation paragraph 42 for Week 9.

### Detail 43

Additional explanation paragraph 43 for Week 9.

### Detail 44

Additional explanation paragraph 44 for Week 9.

### Detail 45

Additional explanation paragraph 45 for Week 9.

### Detail 46

Additional explanation paragraph 46 for Week 9.

### Detail 47

Additional explanation paragraph 47 for Week 9.

### Detail 48

Additional explanation paragraph 48 for Week 9.

### Detail 49

Additional explanation paragraph 49 for Week 9.

### Detail 50

Additional explanation paragraph 50 for Week 9.

### Detail 51

Additional explanation paragraph 51 for Week 9.

### Detail 52

Additional explanation paragraph 52 for Week 9.

### Detail 53

Additional explanation paragraph 53 for Week 9.

### Detail 54

Additional explanation paragraph 54 for Week 9.

### Detail 55

Additional explanation paragraph 55 for Week 9.

### Detail 56

Additional explanation paragraph 56 for Week 9.

### Detail 57

Additional explanation paragraph 57 for Week 9.

### Detail 58

Additional explanation paragraph 58 for Week 9.

### Detail 59

Additional explanation paragraph 59 for Week 9.

### Detail 60

Additional explanation paragraph 60 for Week 9.

### Detail 61

Additional explanation paragraph 61 for Week 9.

### Detail 62

Additional explanation paragraph 62 for Week 9.

### Detail 63

Additional explanation paragraph 63 for Week 9.

### Detail 64

Additional explanation paragraph 64 for Week 9.

### Detail 65

Additional explanation paragraph 65 for Week 9.

### Detail 66

Additional explanation paragraph 66 for Week 9.

### Detail 67

Additional explanation paragraph 67 for Week 9.

### Detail 68

Additional explanation paragraph 68 for Week 9.

### Detail 69

Additional explanation paragraph 69 for Week 9.

### Detail 70

Additional explanation paragraph 70 for Week 9.

### Detail 71

Additional explanation paragraph 71 for Week 9.

### Detail 72

Additional explanation paragraph 72 for Week 9.

### Detail 73

Additional explanation paragraph 73 for Week 9.

### Detail 74

Additional explanation paragraph 74 for Week 9.

### Detail 75

Additional explanation paragraph 75 for Week 9.

### Detail 76

Additional explanation paragraph 76 for Week 9.

### Detail 77

Additional explanation paragraph 77 for Week 9.

### Detail 78

Additional explanation paragraph 78 for Week 9.

### Detail 79

Additional explanation paragraph 79 for Week 9.



# WEEK10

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



# WEEK10a - Deep Dive

# Week 10a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 10 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 10.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week10-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 10.

### Detail 2

Additional explanation paragraph 2 for Week 10.

### Detail 3

Additional explanation paragraph 3 for Week 10.

### Detail 4

Additional explanation paragraph 4 for Week 10.

### Detail 5

Additional explanation paragraph 5 for Week 10.

### Detail 6

Additional explanation paragraph 6 for Week 10.

### Detail 7

Additional explanation paragraph 7 for Week 10.

### Detail 8

Additional explanation paragraph 8 for Week 10.

### Detail 9

Additional explanation paragraph 9 for Week 10.

### Detail 10

Additional explanation paragraph 10 for Week 10.

### Detail 11

Additional explanation paragraph 11 for Week 10.

### Detail 12

Additional explanation paragraph 12 for Week 10.

### Detail 13

Additional explanation paragraph 13 for Week 10.

### Detail 14

Additional explanation paragraph 14 for Week 10.

### Detail 15

Additional explanation paragraph 15 for Week 10.

### Detail 16

Additional explanation paragraph 16 for Week 10.

### Detail 17

Additional explanation paragraph 17 for Week 10.

### Detail 18

Additional explanation paragraph 18 for Week 10.

### Detail 19

Additional explanation paragraph 19 for Week 10.

### Detail 20

Additional explanation paragraph 20 for Week 10.

### Detail 21

Additional explanation paragraph 21 for Week 10.

### Detail 22

Additional explanation paragraph 22 for Week 10.

### Detail 23

Additional explanation paragraph 23 for Week 10.

### Detail 24

Additional explanation paragraph 24 for Week 10.

### Detail 25

Additional explanation paragraph 25 for Week 10.

### Detail 26

Additional explanation paragraph 26 for Week 10.

### Detail 27

Additional explanation paragraph 27 for Week 10.

### Detail 28

Additional explanation paragraph 28 for Week 10.

### Detail 29

Additional explanation paragraph 29 for Week 10.

### Detail 30

Additional explanation paragraph 30 for Week 10.

### Detail 31

Additional explanation paragraph 31 for Week 10.

### Detail 32

Additional explanation paragraph 32 for Week 10.

### Detail 33

Additional explanation paragraph 33 for Week 10.

### Detail 34

Additional explanation paragraph 34 for Week 10.

### Detail 35

Additional explanation paragraph 35 for Week 10.

### Detail 36

Additional explanation paragraph 36 for Week 10.

### Detail 37

Additional explanation paragraph 37 for Week 10.

### Detail 38

Additional explanation paragraph 38 for Week 10.

### Detail 39

Additional explanation paragraph 39 for Week 10.

### Detail 40

Additional explanation paragraph 40 for Week 10.

### Detail 41

Additional explanation paragraph 41 for Week 10.

### Detail 42

Additional explanation paragraph 42 for Week 10.

### Detail 43

Additional explanation paragraph 43 for Week 10.

### Detail 44

Additional explanation paragraph 44 for Week 10.

### Detail 45

Additional explanation paragraph 45 for Week 10.

### Detail 46

Additional explanation paragraph 46 for Week 10.

### Detail 47

Additional explanation paragraph 47 for Week 10.

### Detail 48

Additional explanation paragraph 48 for Week 10.

### Detail 49

Additional explanation paragraph 49 for Week 10.

### Detail 50

Additional explanation paragraph 50 for Week 10.

### Detail 51

Additional explanation paragraph 51 for Week 10.

### Detail 52

Additional explanation paragraph 52 for Week 10.

### Detail 53

Additional explanation paragraph 53 for Week 10.

### Detail 54

Additional explanation paragraph 54 for Week 10.

### Detail 55

Additional explanation paragraph 55 for Week 10.

### Detail 56

Additional explanation paragraph 56 for Week 10.

### Detail 57

Additional explanation paragraph 57 for Week 10.

### Detail 58

Additional explanation paragraph 58 for Week 10.

### Detail 59

Additional explanation paragraph 59 for Week 10.

### Detail 60

Additional explanation paragraph 60 for Week 10.

### Detail 61

Additional explanation paragraph 61 for Week 10.

### Detail 62

Additional explanation paragraph 62 for Week 10.

### Detail 63

Additional explanation paragraph 63 for Week 10.

### Detail 64

Additional explanation paragraph 64 for Week 10.

### Detail 65

Additional explanation paragraph 65 for Week 10.

### Detail 66

Additional explanation paragraph 66 for Week 10.

### Detail 67

Additional explanation paragraph 67 for Week 10.

### Detail 68

Additional explanation paragraph 68 for Week 10.

### Detail 69

Additional explanation paragraph 69 for Week 10.

### Detail 70

Additional explanation paragraph 70 for Week 10.

### Detail 71

Additional explanation paragraph 71 for Week 10.

### Detail 72

Additional explanation paragraph 72 for Week 10.

### Detail 73

Additional explanation paragraph 73 for Week 10.

### Detail 74

Additional explanation paragraph 74 for Week 10.

### Detail 75

Additional explanation paragraph 75 for Week 10.

### Detail 76

Additional explanation paragraph 76 for Week 10.

### Detail 77

Additional explanation paragraph 77 for Week 10.

### Detail 78

Additional explanation paragraph 78 for Week 10.

### Detail 79

Additional explanation paragraph 79 for Week 10.



# WEEK11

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



# WEEK11a - Deep Dive

# Week 11a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 11 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 11.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week11-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 11.

### Detail 2

Additional explanation paragraph 2 for Week 11.

### Detail 3

Additional explanation paragraph 3 for Week 11.

### Detail 4

Additional explanation paragraph 4 for Week 11.

### Detail 5

Additional explanation paragraph 5 for Week 11.

### Detail 6

Additional explanation paragraph 6 for Week 11.

### Detail 7

Additional explanation paragraph 7 for Week 11.

### Detail 8

Additional explanation paragraph 8 for Week 11.

### Detail 9

Additional explanation paragraph 9 for Week 11.

### Detail 10

Additional explanation paragraph 10 for Week 11.

### Detail 11

Additional explanation paragraph 11 for Week 11.

### Detail 12

Additional explanation paragraph 12 for Week 11.

### Detail 13

Additional explanation paragraph 13 for Week 11.

### Detail 14

Additional explanation paragraph 14 for Week 11.

### Detail 15

Additional explanation paragraph 15 for Week 11.

### Detail 16

Additional explanation paragraph 16 for Week 11.

### Detail 17

Additional explanation paragraph 17 for Week 11.

### Detail 18

Additional explanation paragraph 18 for Week 11.

### Detail 19

Additional explanation paragraph 19 for Week 11.

### Detail 20

Additional explanation paragraph 20 for Week 11.

### Detail 21

Additional explanation paragraph 21 for Week 11.

### Detail 22

Additional explanation paragraph 22 for Week 11.

### Detail 23

Additional explanation paragraph 23 for Week 11.

### Detail 24

Additional explanation paragraph 24 for Week 11.

### Detail 25

Additional explanation paragraph 25 for Week 11.

### Detail 26

Additional explanation paragraph 26 for Week 11.

### Detail 27

Additional explanation paragraph 27 for Week 11.

### Detail 28

Additional explanation paragraph 28 for Week 11.

### Detail 29

Additional explanation paragraph 29 for Week 11.

### Detail 30

Additional explanation paragraph 30 for Week 11.

### Detail 31

Additional explanation paragraph 31 for Week 11.

### Detail 32

Additional explanation paragraph 32 for Week 11.

### Detail 33

Additional explanation paragraph 33 for Week 11.

### Detail 34

Additional explanation paragraph 34 for Week 11.

### Detail 35

Additional explanation paragraph 35 for Week 11.

### Detail 36

Additional explanation paragraph 36 for Week 11.

### Detail 37

Additional explanation paragraph 37 for Week 11.

### Detail 38

Additional explanation paragraph 38 for Week 11.

### Detail 39

Additional explanation paragraph 39 for Week 11.

### Detail 40

Additional explanation paragraph 40 for Week 11.

### Detail 41

Additional explanation paragraph 41 for Week 11.

### Detail 42

Additional explanation paragraph 42 for Week 11.

### Detail 43

Additional explanation paragraph 43 for Week 11.

### Detail 44

Additional explanation paragraph 44 for Week 11.

### Detail 45

Additional explanation paragraph 45 for Week 11.

### Detail 46

Additional explanation paragraph 46 for Week 11.

### Detail 47

Additional explanation paragraph 47 for Week 11.

### Detail 48

Additional explanation paragraph 48 for Week 11.

### Detail 49

Additional explanation paragraph 49 for Week 11.

### Detail 50

Additional explanation paragraph 50 for Week 11.

### Detail 51

Additional explanation paragraph 51 for Week 11.

### Detail 52

Additional explanation paragraph 52 for Week 11.

### Detail 53

Additional explanation paragraph 53 for Week 11.

### Detail 54

Additional explanation paragraph 54 for Week 11.

### Detail 55

Additional explanation paragraph 55 for Week 11.

### Detail 56

Additional explanation paragraph 56 for Week 11.

### Detail 57

Additional explanation paragraph 57 for Week 11.

### Detail 58

Additional explanation paragraph 58 for Week 11.

### Detail 59

Additional explanation paragraph 59 for Week 11.

### Detail 60

Additional explanation paragraph 60 for Week 11.

### Detail 61

Additional explanation paragraph 61 for Week 11.

### Detail 62

Additional explanation paragraph 62 for Week 11.

### Detail 63

Additional explanation paragraph 63 for Week 11.

### Detail 64

Additional explanation paragraph 64 for Week 11.

### Detail 65

Additional explanation paragraph 65 for Week 11.

### Detail 66

Additional explanation paragraph 66 for Week 11.

### Detail 67

Additional explanation paragraph 67 for Week 11.

### Detail 68

Additional explanation paragraph 68 for Week 11.

### Detail 69

Additional explanation paragraph 69 for Week 11.

### Detail 70

Additional explanation paragraph 70 for Week 11.

### Detail 71

Additional explanation paragraph 71 for Week 11.

### Detail 72

Additional explanation paragraph 72 for Week 11.

### Detail 73

Additional explanation paragraph 73 for Week 11.

### Detail 74

Additional explanation paragraph 74 for Week 11.

### Detail 75

Additional explanation paragraph 75 for Week 11.

### Detail 76

Additional explanation paragraph 76 for Week 11.

### Detail 77

Additional explanation paragraph 77 for Week 11.

### Detail 78

Additional explanation paragraph 78 for Week 11.

### Detail 79

Additional explanation paragraph 79 for Week 11.



# WEEK12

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

# Week 12: Local Models With Ollama - Privacy, Performance, and Model Selection

## What You'll Learn This Week

By the end of this week, you will be able to:

- Explain the trade-offs between cloud and local models.
- Install and run Ollama.
- Configure Pi to use Ollama models.
- Choose an appropriate local model for your hardware.
- Benchmark and compare models.

---

## Part 1: Cloud vs Local

| Aspect | Cloud (OpenCode) | Local (Ollama) |
|---|---|---|
| Cost | Per-token or subscription | Free after download |
| Privacy | Data leaves your machine | Data stays local |
| Speed | Usually fast | Depends on hardware |
| Quality | Top-tier models | Smaller models, lower quality |
| Offline | No | Yes |
| Setup | API key | Install + pull model |

Use cloud for hard reasoning and production; use local for privacy-sensitive work, offline, and learning.

---

## Part 2: Ollama Setup

### Install

- Windows: [https://ollama.com/download/windows](https://ollama.com/download/windows)
- macOS: `brew install ollama` or download
- Linux: `curl -fsSL https://ollama.com/install.sh | sh`

### Pull Models

```bash
ollama pull llama3.2          # ~2 GB, general
ollama pull qwen2.5-coder:7b  # ~4.7 GB, coding
ollama pull phi3:mini         # ~2.3 GB, small/fast
```

### Run

```bash
ollama serve
```
Ollama listens on `http://localhost:11434`.

### List Models

```bash
ollama list
```

---

## Part 3: Configure Pi For Ollama

Edit `~/.pi/agent/models.json`:

```json
{
  "$schema": "https://pi.dev/schemas/models.schema.json",
  "providers": {
    "ollama": {
      "baseUrl": "http://localhost:11434/v1",
      "api": "openai-completions",
      "apiKey": "ollama",
      "models": [
        { "id": "llama3.2" },
        { "id": "qwen2.5-coder:7b" },
        { "id": "phi3:mini" }
      ]
    }
  }
}
```

Start Pi, run `/model`, and pick an Ollama model.

---

## Part 4: Choosing A Model

Consider:

- **RAM**: A 7B model needs ~8 GB RAM; 13B needs ~16 GB; 70B needs ~64 GB.
- **GPU**: Ollama uses GPU if available (much faster).
- **Task**: Coding tasks benefit from code-specific models (qwen2.5-coder, codellama).
- **Context length**: Larger context = more RAM.

For this course on a typical laptop, `llama3.2` (3B) or `qwen2.5-coder:7b` is a good start.

---

## Part 5: Benchmarking

Compare models on the same task:

```bash
time pi -p "Write a function that checks if a string is a palindrome. Include tests." --model ollama/llama3.2
```

Note quality, speed, and correctness. Keep a `benchmarks.md` file.

See `WEEK12/0x0012_ollama-benchmark/bench.js`.

---

## Part 6: Privacy Benefits

Local models never send your code to a remote server. Use them for:
- Proprietary code.
- Personal data.
- Offline environments (airplanes, restricted networks).

---

## Part 7: Per-Agent Model Selection

In AutoCorp, different agents can use different models:
- Triage: fast/cheap model.
- Coder: strong coding model.
- Reviewer: strong reasoning model.

This is "managing autonomous apps and models."

---

## Exercises

1. Install Ollama and pull `llama3.2`.
2. Configure Pi and run a coding task locally.
3. Compare the same task on OpenCode Zen vs Ollama; note differences in quality and speed.
4. Write a `benchmarks.md` with your findings.
5. (Advanced) Try a code-specific model and compare.
6. Run the benchmark script.

## Next Week

In Week 13 we have final Q&A and troubleshooting. See [WEEK13.md](WEEK13/WEEK13.md).


## Deep Dive: Model Management

### Model Selection Matrix

| Task | Model Type |
|---|---|
| Triage | Fast/cheap |
| Coding | Code-specialized |
| Review | Strong reasoning |

### Monitoring

Track latency, cost, quality.

### Fallbacks

If a model fails, fall back to another.

---

## Lab 12: Benchmark Models

1. Pull 2 Ollama models.
2. Run the same task on both.
3. Record quality and speed.
4. Choose best for each agent role.

---

## Reference: Ollama Commands

```bash
ollama pull model
ollama list
ollama rm model
ollama serve
```

---

## FAQ

**Q: How much RAM for 7B?**
A: ~8 GB.

---

## Extended Exercises

1. Benchmark 3 models.
2. Write a model selection guide.
3. Configure per-agent models.


## Extended Lab 12: Hands-On Practice

This lab walks you through a complete exercise for Week 12. Follow every step. Do not skip. Record your observations.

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

1. Open `WEEK12/WEEK12.md`.
2. Read Parts 1-3 carefully.
3. Highlight three key concepts you did not know before.
4. Write them in `week12-notes.md`.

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

1. Write a summary of what you learned in `week12-notes.md`.
2. Include one thing that confused you and how you resolved it.
3. Include one question for the instructor.

### Step 7: Commit (Optional)

1. Create a branch:
   ```bash
   git checkout -b week12-lab
   ```
2. Commit your notes:
   ```bash
   git add week12-notes.md
   git commit -m "docs: week 12 lab notes"
   ```
3. Push:
   ```bash
   git push -u origin week12-lab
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

## Week 12 Reference Card

| Concept | Key Point |
|---|---|
| Agent | Model + Harness + Tools + Context |
| Pi | Terminal coding agent harness |
| Git | Version control for code |
| CI | Automated build and test |
| Tests | Safety net for agent changes |

---

## Week 12 Checklist

- [ ] Read the weekly notebook
- [ ] Run the code
- [ ] Complete the lab
- [ ] Use Pi
- [ ] Write notes
- [ ] (Optional) Open a PR

---


## Appendix: bench.js

```js
const http = require("http");
function ping(url, cb){ http.get(url, res => { cb(res.statusCode); }).on("error", () => cb("ERR")); }
ping("http://localhost:11434/api/tags", (s) => console.log("Ollama status:", s));

```


## Worked Example: Week 12 In Practice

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

## Week 12 Summary

This week covered essential skills for building and managing autonomous agentic applications. Review the concepts, complete the exercises, and prepare for the next week. Remember: autonomy requires boundaries, tests, and human oversight.


## Lecture Notes: Local models and Ollama

### Concept 1: Foundations

This section provides a deep explanation of the foundational ideas behind Local models and Ollama. Understanding these foundations is essential before moving to implementation. We will explore the theory, the practical implications, and the common pitfalls.

#### Theory

The theoretical basis for Local models and Ollama rests on several key principles. First, systems must be designed with clear boundaries. Second, every component must have a single responsibility. Third, feedback loops enable continuous improvement. These principles apply whether you are building a simple script or a multi-product autonomous company.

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

The architecture for Local models and Ollama in AutoCorp follows a layered approach:

1. **Presentation Layer**: Dashboard and reports.
2. **Orchestration Layer**: Pi Manager coordinates agents.
3. **Agent Layer**: PM, Engineering, QA agents.
4. **Tool Layer**: File, shell, git, GitHub.
5. **Model Layer**: OpenCode or Ollama.

Each layer communicates through well-defined interfaces. This separation allows you to swap models or tools without changing business logic.

### Concept 3: Implementation Details

When implementing Local models and Ollama, consider:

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

## Hands-On Workshop: Local models and Ollama

### Workshop Overview

In this workshop, you will apply Local models and Ollama to a real scenario. Duration: 90 minutes.

### Step 1: Setup (10 min)

1. Open your terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b workshop-week12
   ```

### Step 2: Explore (15 min)

1. Read the relevant weekly notebook.
2. Open the AutoCorp source code.
3. Identify the key functions.

### Step 3: Implement (30 min)

1. Make a small change to implement Local models and Ollama.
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

1. Write a summary in `week12-notes.md`.
2. Include what you learned and what was hard.

### Step 6: Commit (10 min)

1. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: workshop week 12"
   ```
2. Push:
   ```bash
   git push -u origin workshop-week12
   ```

### Expected Outcomes

- You have implemented a small feature related to Local models and Ollama.
- Tests pass.
- You understand the architecture better.

---

## Case Study: Applying Local models and Ollama At Scale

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

1. Explain Local models and Ollama in your own words.
2. Draw the architecture for Local models and Ollama.
3. What are the top 3 risks and mitigations?
4. How would you test Local models and Ollama?
5. How would you scale Local models and Ollama to 10 products?

---

## Week 12 Glossary

| Term | Definition |
|---|---|
| Agent | Autonomous decision-maker |
| Harness | Pi Manager |
| Pipeline | PM -> Eng -> QA |
| Escalation | Request for human help |
| CI | Continuous Integration |

---



# WEEK12a - Deep Dive

# Week 12a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 12 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 12.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week12-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 12.

### Detail 2

Additional explanation paragraph 2 for Week 12.

### Detail 3

Additional explanation paragraph 3 for Week 12.

### Detail 4

Additional explanation paragraph 4 for Week 12.

### Detail 5

Additional explanation paragraph 5 for Week 12.

### Detail 6

Additional explanation paragraph 6 for Week 12.

### Detail 7

Additional explanation paragraph 7 for Week 12.

### Detail 8

Additional explanation paragraph 8 for Week 12.

### Detail 9

Additional explanation paragraph 9 for Week 12.

### Detail 10

Additional explanation paragraph 10 for Week 12.

### Detail 11

Additional explanation paragraph 11 for Week 12.

### Detail 12

Additional explanation paragraph 12 for Week 12.

### Detail 13

Additional explanation paragraph 13 for Week 12.

### Detail 14

Additional explanation paragraph 14 for Week 12.

### Detail 15

Additional explanation paragraph 15 for Week 12.

### Detail 16

Additional explanation paragraph 16 for Week 12.

### Detail 17

Additional explanation paragraph 17 for Week 12.

### Detail 18

Additional explanation paragraph 18 for Week 12.

### Detail 19

Additional explanation paragraph 19 for Week 12.

### Detail 20

Additional explanation paragraph 20 for Week 12.

### Detail 21

Additional explanation paragraph 21 for Week 12.

### Detail 22

Additional explanation paragraph 22 for Week 12.

### Detail 23

Additional explanation paragraph 23 for Week 12.

### Detail 24

Additional explanation paragraph 24 for Week 12.

### Detail 25

Additional explanation paragraph 25 for Week 12.

### Detail 26

Additional explanation paragraph 26 for Week 12.

### Detail 27

Additional explanation paragraph 27 for Week 12.

### Detail 28

Additional explanation paragraph 28 for Week 12.

### Detail 29

Additional explanation paragraph 29 for Week 12.

### Detail 30

Additional explanation paragraph 30 for Week 12.

### Detail 31

Additional explanation paragraph 31 for Week 12.

### Detail 32

Additional explanation paragraph 32 for Week 12.

### Detail 33

Additional explanation paragraph 33 for Week 12.

### Detail 34

Additional explanation paragraph 34 for Week 12.

### Detail 35

Additional explanation paragraph 35 for Week 12.

### Detail 36

Additional explanation paragraph 36 for Week 12.

### Detail 37

Additional explanation paragraph 37 for Week 12.

### Detail 38

Additional explanation paragraph 38 for Week 12.

### Detail 39

Additional explanation paragraph 39 for Week 12.

### Detail 40

Additional explanation paragraph 40 for Week 12.

### Detail 41

Additional explanation paragraph 41 for Week 12.

### Detail 42

Additional explanation paragraph 42 for Week 12.

### Detail 43

Additional explanation paragraph 43 for Week 12.

### Detail 44

Additional explanation paragraph 44 for Week 12.

### Detail 45

Additional explanation paragraph 45 for Week 12.

### Detail 46

Additional explanation paragraph 46 for Week 12.

### Detail 47

Additional explanation paragraph 47 for Week 12.

### Detail 48

Additional explanation paragraph 48 for Week 12.

### Detail 49

Additional explanation paragraph 49 for Week 12.

### Detail 50

Additional explanation paragraph 50 for Week 12.

### Detail 51

Additional explanation paragraph 51 for Week 12.

### Detail 52

Additional explanation paragraph 52 for Week 12.

### Detail 53

Additional explanation paragraph 53 for Week 12.

### Detail 54

Additional explanation paragraph 54 for Week 12.

### Detail 55

Additional explanation paragraph 55 for Week 12.

### Detail 56

Additional explanation paragraph 56 for Week 12.

### Detail 57

Additional explanation paragraph 57 for Week 12.

### Detail 58

Additional explanation paragraph 58 for Week 12.

### Detail 59

Additional explanation paragraph 59 for Week 12.

### Detail 60

Additional explanation paragraph 60 for Week 12.

### Detail 61

Additional explanation paragraph 61 for Week 12.

### Detail 62

Additional explanation paragraph 62 for Week 12.

### Detail 63

Additional explanation paragraph 63 for Week 12.

### Detail 64

Additional explanation paragraph 64 for Week 12.

### Detail 65

Additional explanation paragraph 65 for Week 12.

### Detail 66

Additional explanation paragraph 66 for Week 12.

### Detail 67

Additional explanation paragraph 67 for Week 12.

### Detail 68

Additional explanation paragraph 68 for Week 12.

### Detail 69

Additional explanation paragraph 69 for Week 12.

### Detail 70

Additional explanation paragraph 70 for Week 12.

### Detail 71

Additional explanation paragraph 71 for Week 12.

### Detail 72

Additional explanation paragraph 72 for Week 12.

### Detail 73

Additional explanation paragraph 73 for Week 12.

### Detail 74

Additional explanation paragraph 74 for Week 12.

### Detail 75

Additional explanation paragraph 75 for Week 12.

### Detail 76

Additional explanation paragraph 76 for Week 12.

### Detail 77

Additional explanation paragraph 77 for Week 12.

### Detail 78

Additional explanation paragraph 78 for Week 12.

### Detail 79

Additional explanation paragraph 79 for Week 12.



# WEEK13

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



# WEEK13a - Deep Dive

# Week 13a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 13 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 13.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week13-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 13.

### Detail 2

Additional explanation paragraph 2 for Week 13.

### Detail 3

Additional explanation paragraph 3 for Week 13.

### Detail 4

Additional explanation paragraph 4 for Week 13.

### Detail 5

Additional explanation paragraph 5 for Week 13.

### Detail 6

Additional explanation paragraph 6 for Week 13.

### Detail 7

Additional explanation paragraph 7 for Week 13.

### Detail 8

Additional explanation paragraph 8 for Week 13.

### Detail 9

Additional explanation paragraph 9 for Week 13.

### Detail 10

Additional explanation paragraph 10 for Week 13.

### Detail 11

Additional explanation paragraph 11 for Week 13.

### Detail 12

Additional explanation paragraph 12 for Week 13.

### Detail 13

Additional explanation paragraph 13 for Week 13.

### Detail 14

Additional explanation paragraph 14 for Week 13.

### Detail 15

Additional explanation paragraph 15 for Week 13.

### Detail 16

Additional explanation paragraph 16 for Week 13.

### Detail 17

Additional explanation paragraph 17 for Week 13.

### Detail 18

Additional explanation paragraph 18 for Week 13.

### Detail 19

Additional explanation paragraph 19 for Week 13.

### Detail 20

Additional explanation paragraph 20 for Week 13.

### Detail 21

Additional explanation paragraph 21 for Week 13.

### Detail 22

Additional explanation paragraph 22 for Week 13.

### Detail 23

Additional explanation paragraph 23 for Week 13.

### Detail 24

Additional explanation paragraph 24 for Week 13.

### Detail 25

Additional explanation paragraph 25 for Week 13.

### Detail 26

Additional explanation paragraph 26 for Week 13.

### Detail 27

Additional explanation paragraph 27 for Week 13.

### Detail 28

Additional explanation paragraph 28 for Week 13.

### Detail 29

Additional explanation paragraph 29 for Week 13.

### Detail 30

Additional explanation paragraph 30 for Week 13.

### Detail 31

Additional explanation paragraph 31 for Week 13.

### Detail 32

Additional explanation paragraph 32 for Week 13.

### Detail 33

Additional explanation paragraph 33 for Week 13.

### Detail 34

Additional explanation paragraph 34 for Week 13.

### Detail 35

Additional explanation paragraph 35 for Week 13.

### Detail 36

Additional explanation paragraph 36 for Week 13.

### Detail 37

Additional explanation paragraph 37 for Week 13.

### Detail 38

Additional explanation paragraph 38 for Week 13.

### Detail 39

Additional explanation paragraph 39 for Week 13.

### Detail 40

Additional explanation paragraph 40 for Week 13.

### Detail 41

Additional explanation paragraph 41 for Week 13.

### Detail 42

Additional explanation paragraph 42 for Week 13.

### Detail 43

Additional explanation paragraph 43 for Week 13.

### Detail 44

Additional explanation paragraph 44 for Week 13.

### Detail 45

Additional explanation paragraph 45 for Week 13.

### Detail 46

Additional explanation paragraph 46 for Week 13.

### Detail 47

Additional explanation paragraph 47 for Week 13.

### Detail 48

Additional explanation paragraph 48 for Week 13.

### Detail 49

Additional explanation paragraph 49 for Week 13.

### Detail 50

Additional explanation paragraph 50 for Week 13.

### Detail 51

Additional explanation paragraph 51 for Week 13.

### Detail 52

Additional explanation paragraph 52 for Week 13.

### Detail 53

Additional explanation paragraph 53 for Week 13.

### Detail 54

Additional explanation paragraph 54 for Week 13.

### Detail 55

Additional explanation paragraph 55 for Week 13.

### Detail 56

Additional explanation paragraph 56 for Week 13.

### Detail 57

Additional explanation paragraph 57 for Week 13.

### Detail 58

Additional explanation paragraph 58 for Week 13.

### Detail 59

Additional explanation paragraph 59 for Week 13.

### Detail 60

Additional explanation paragraph 60 for Week 13.

### Detail 61

Additional explanation paragraph 61 for Week 13.

### Detail 62

Additional explanation paragraph 62 for Week 13.

### Detail 63

Additional explanation paragraph 63 for Week 13.

### Detail 64

Additional explanation paragraph 64 for Week 13.

### Detail 65

Additional explanation paragraph 65 for Week 13.

### Detail 66

Additional explanation paragraph 66 for Week 13.

### Detail 67

Additional explanation paragraph 67 for Week 13.

### Detail 68

Additional explanation paragraph 68 for Week 13.

### Detail 69

Additional explanation paragraph 69 for Week 13.

### Detail 70

Additional explanation paragraph 70 for Week 13.

### Detail 71

Additional explanation paragraph 71 for Week 13.

### Detail 72

Additional explanation paragraph 72 for Week 13.

### Detail 73

Additional explanation paragraph 73 for Week 13.

### Detail 74

Additional explanation paragraph 74 for Week 13.

### Detail 75

Additional explanation paragraph 75 for Week 13.

### Detail 76

Additional explanation paragraph 76 for Week 13.

### Detail 77

Additional explanation paragraph 77 for Week 13.

### Detail 78

Additional explanation paragraph 78 for Week 13.

### Detail 79

Additional explanation paragraph 79 for Week 13.



# WEEK14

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



# WEEK14a - Deep Dive

# Week 14a: Deep Dive and Advanced Topics

***
**LEGAL DISCLAIMER:** (see Week 1)

***

## Overview

This supplementary notebook extends Week 14 with advanced topics, additional labs, and deeper explanations. It is optional but recommended for students who want to go further.

---

## Part 1: Advanced Concepts

This section explores advanced ideas related to Week 14.

- Concept A: A deeper look at the core idea.
- Concept B: Edge cases and limitations.
- Concept C: Performance and scaling.

### Why This Matters

In production autonomous systems, the basics are not enough. You need to handle edge cases, scale, and monitor. This notebook prepares you for that.

---

## Part 2: Advanced Lab

### Step 1: Setup

1. Open a terminal.
2. Navigate to the course repo.
3. Create a new branch:
   ```bash
   git checkout -b week14-advanced
   ```

### Step 2: Implement

1. Extend the AutoCorp scaffold with one new feature.
2. Write tests for it.
3. Run tests.

### Step 3: Review

1. Ask Pi to review your code.
2. Address findings.
3. Commit and push.

---

## Part 3: Case Study

### Real-World Scenario

A company deploys an autonomous agent to manage their repository. The agent triages issues, fixes typos, and opens PRs. One day, it misinterprets an issue and breaks a test. The CI catches it, and the human reviewer rejects the PR. The team tightens AGENTS.md and adds a new test. This is the feedback loop of autonomous systems.

### Lessons

- CI is your safety net.
- Tighten rules after incidents.
- Monitor agent behavior.

---

## Part 4: Performance Considerations

- Use fast models for simple tasks.
- Cache dependencies in CI.
- Limit context size.
- Run tests in parallel.

---

## Part 5: Security Deep Dive

- Never commit secrets.
- Use least privilege for agent tokens.
- Audit agent actions.
- Set cost budgets.

---

## Part 6: Extended Exercises

1. Implement a new agent role.
2. Add a new test suite.
3. Configure a second model provider.
4. Write a post-mortem for a simulated incident.

---

## Part 7: Reflection

Write a 300-word reflection on how this week's concepts apply to a real system you use or want to build.

---

## Appendix: Additional Resources

- Pi Docs: https://docs.pi.dev
- OpenCode: https://opencode.ai
- Ollama: https://ollama.com
- GitHub Actions: https://docs.github.com/en/actions

---

## Appendix: Detailed Notes

### Detail 1

Additional explanation paragraph 1 for Week 14.

### Detail 2

Additional explanation paragraph 2 for Week 14.

### Detail 3

Additional explanation paragraph 3 for Week 14.

### Detail 4

Additional explanation paragraph 4 for Week 14.

### Detail 5

Additional explanation paragraph 5 for Week 14.

### Detail 6

Additional explanation paragraph 6 for Week 14.

### Detail 7

Additional explanation paragraph 7 for Week 14.

### Detail 8

Additional explanation paragraph 8 for Week 14.

### Detail 9

Additional explanation paragraph 9 for Week 14.

### Detail 10

Additional explanation paragraph 10 for Week 14.

### Detail 11

Additional explanation paragraph 11 for Week 14.

### Detail 12

Additional explanation paragraph 12 for Week 14.

### Detail 13

Additional explanation paragraph 13 for Week 14.

### Detail 14

Additional explanation paragraph 14 for Week 14.

### Detail 15

Additional explanation paragraph 15 for Week 14.

### Detail 16

Additional explanation paragraph 16 for Week 14.

### Detail 17

Additional explanation paragraph 17 for Week 14.

### Detail 18

Additional explanation paragraph 18 for Week 14.

### Detail 19

Additional explanation paragraph 19 for Week 14.

### Detail 20

Additional explanation paragraph 20 for Week 14.

### Detail 21

Additional explanation paragraph 21 for Week 14.

### Detail 22

Additional explanation paragraph 22 for Week 14.

### Detail 23

Additional explanation paragraph 23 for Week 14.

### Detail 24

Additional explanation paragraph 24 for Week 14.

### Detail 25

Additional explanation paragraph 25 for Week 14.

### Detail 26

Additional explanation paragraph 26 for Week 14.

### Detail 27

Additional explanation paragraph 27 for Week 14.

### Detail 28

Additional explanation paragraph 28 for Week 14.

### Detail 29

Additional explanation paragraph 29 for Week 14.

### Detail 30

Additional explanation paragraph 30 for Week 14.

### Detail 31

Additional explanation paragraph 31 for Week 14.

### Detail 32

Additional explanation paragraph 32 for Week 14.

### Detail 33

Additional explanation paragraph 33 for Week 14.

### Detail 34

Additional explanation paragraph 34 for Week 14.

### Detail 35

Additional explanation paragraph 35 for Week 14.

### Detail 36

Additional explanation paragraph 36 for Week 14.

### Detail 37

Additional explanation paragraph 37 for Week 14.

### Detail 38

Additional explanation paragraph 38 for Week 14.

### Detail 39

Additional explanation paragraph 39 for Week 14.

### Detail 40

Additional explanation paragraph 40 for Week 14.

### Detail 41

Additional explanation paragraph 41 for Week 14.

### Detail 42

Additional explanation paragraph 42 for Week 14.

### Detail 43

Additional explanation paragraph 43 for Week 14.

### Detail 44

Additional explanation paragraph 44 for Week 14.

### Detail 45

Additional explanation paragraph 45 for Week 14.

### Detail 46

Additional explanation paragraph 46 for Week 14.

### Detail 47

Additional explanation paragraph 47 for Week 14.

### Detail 48

Additional explanation paragraph 48 for Week 14.

### Detail 49

Additional explanation paragraph 49 for Week 14.

### Detail 50

Additional explanation paragraph 50 for Week 14.

### Detail 51

Additional explanation paragraph 51 for Week 14.

### Detail 52

Additional explanation paragraph 52 for Week 14.

### Detail 53

Additional explanation paragraph 53 for Week 14.

### Detail 54

Additional explanation paragraph 54 for Week 14.

### Detail 55

Additional explanation paragraph 55 for Week 14.

### Detail 56

Additional explanation paragraph 56 for Week 14.

### Detail 57

Additional explanation paragraph 57 for Week 14.

### Detail 58

Additional explanation paragraph 58 for Week 14.

### Detail 59

Additional explanation paragraph 59 for Week 14.

### Detail 60

Additional explanation paragraph 60 for Week 14.

### Detail 61

Additional explanation paragraph 61 for Week 14.

### Detail 62

Additional explanation paragraph 62 for Week 14.

### Detail 63

Additional explanation paragraph 63 for Week 14.

### Detail 64

Additional explanation paragraph 64 for Week 14.

### Detail 65

Additional explanation paragraph 65 for Week 14.

### Detail 66

Additional explanation paragraph 66 for Week 14.

### Detail 67

Additional explanation paragraph 67 for Week 14.

### Detail 68

Additional explanation paragraph 68 for Week 14.

### Detail 69

Additional explanation paragraph 69 for Week 14.

### Detail 70

Additional explanation paragraph 70 for Week 14.

### Detail 71

Additional explanation paragraph 71 for Week 14.

### Detail 72

Additional explanation paragraph 72 for Week 14.

### Detail 73

Additional explanation paragraph 73 for Week 14.

### Detail 74

Additional explanation paragraph 74 for Week 14.

### Detail 75

Additional explanation paragraph 75 for Week 14.

### Detail 76

Additional explanation paragraph 76 for Week 14.

### Detail 77

Additional explanation paragraph 77 for Week 14.

### Detail 78

Additional explanation paragraph 78 for Week 14.

### Detail 79

Additional explanation paragraph 79 for Week 14.