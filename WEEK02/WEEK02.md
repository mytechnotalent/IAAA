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
