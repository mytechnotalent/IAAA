# DC540 - Introduction To Autonomous Agentic Applications

![DC540 - Introduction To Autonomous Agentic Applications](https://img.shields.io/badge/DC540-Autonomous%20Agentic%20Applications-blue)

## LEGAL DISCLAIMER

The information, tools, and code provided in this repository and course are strictly for educational, research, and defensive purposes only.

You are explicitly prohibited from using any materials contained herein to access, test, modify, or exploit any device, network, or system that you do not own 100% or for which you do not have explicit, documented, and legally binding authorization to interact with.

By using this repository and course, you acknowledge and agree that:

1. Any illegal, unauthorized, or malicious use of this information is solely your responsibility.
2. The author(s) and contributor(s) of this repository and course shall not be held liable for any damages, legal repercussions, criminal charges, or unauthorized actions resulting from the use, misuse, or abuse of the contents herein.
3. You will comply with all applicable local, state, national, and international laws regarding cybersecurity and computer fraud.

**IF YOU DO NOT AGREE WITH THESE TERMS, DO NOT USE THIS REPOSITORY AND COURSE.**

---

# FREE Book [Download](https://github.com/mytechnotalent/IAAA/blob/main/textbook/DC540-Introduction-To-Autonomous-Agentic-Applications.pdf)

---

# DC540 Introduction To Autonomous Agentic Applications

A FREE comprehensive step-by-step course covering the installation of the **Pi Harness** on Windows, Linux, and macOS Apple Silicon, and the design and construction of an **autonomous agentic application** that integrates with **GitHub CI**.

---

## What You Will Build

By the end of this course you will have built **AutoCorp**, an autonomous AI software company. You are the **CEO**. The **Pi Harness** is your **Manager**. The company builds **N products**, and each product runs a full **Product Management -> Engineering -> QA** pipeline in CI, 100% autonomously, with escalation to you when needed. It includes:

- A dashboard to view the selected product and triage issues.
- A multi-agent pipeline (Triage, Planner, Coder, Tester, Reviewer) with clear roles.
- Escalation to you (the CEO) when an agent cannot proceed.
- A nightly report and digest for the manager.
- Manager selection of which product the team builds next.
- Automated tests that run on every push.
- GitHub Actions CI, nightly, and agent workflows.

AutoCorp is intentionally focused on **agentic orchestration, safety, and CI**, not on framework complexity, so the lessons transfer to any autonomous application.

---

## Required Skills

Students must have a working understanding of the following items:

- **No prior programming experience required.** This course is written for absolute beginners. We will explain every concept in plain English before using it.
- **Basic computer literacy:** You must be able to open a web browser, download a file, and type on a keyboard.
- **Command Line Interface (CLI) Proficiency:** You will learn this during the course. We will show every command and explain what it does.
  - Training Link [HERE](https://www.freecodecamp.org/news/command-line-commands-cli-tutorial)
- **Git and GitHub basics:** You will learn these during the course.
  - Training Link [HERE](https://docs.github.com/en/get-started/start-your-journey/hello-world)

---

## Architecture Diagrams

Reference diagrams for the AutoCorp system:

- [System Overview](hardware/system-overview.png)
- [Agent Pipeline](hardware/agent-pipeline.png)

---

## Development Environment Setup

Everything installs natively on Windows, macOS (Apple Silicon), and Linux x64 - **no VM required**. The core tool is the **Pi Harness** (the Pi coding agent from [pi.dev](https://pi.dev)), which installs on all three platforms. You then connect Pi to a model provider: either the **OpenCode** free API (OpenCode Zen), the **OpenCode Go** subscription, or a **local Ollama** model. A starter `.env.example` is provided at the root of this repository.

### Windows x64

1. Install [Windows Terminal](https://aka.ms/terminal) (recommended) and [Git for Windows](https://git-scm.com/download/win). Git for Windows provides the Git Bash shell that Pi uses on Windows.
2. Install [Node.js 22.19 or newer](https://nodejs.org/) (LTS). Verify with `node --version`.
3. Open Windows Terminal and install Pi with the official installer:
   ```powershell
   powershell -c "irm https://pi.dev/install.ps1 | iex"
   ```
   Alternatively, install from npm:
   ```powershell
   npm install -g --ignore-scripts @earendil-works/pi-coding-agent
   ```
4. Verify the installation:
   ```powershell
   pi --version
   ```
5. (Optional, for local models) Install [Ollama for Windows](https://ollama.com/download/windows), then pull a model:
   ```powershell
   ollama pull llama3.2
   ```

### macOS Apple Silicon

1. Install [Homebrew](https://brew.sh/) if you do not already have it. Make sure you use the Apple Silicon Homebrew at `/opt/homebrew`:
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
   If `file "$(which brew)"` reports `x86_64`, an Intel Homebrew at `/usr/local` is shadowing it - put `/opt/homebrew/bin` first on your `PATH`. Do **not** fix this with Rosetta.
2. Install Git and Node.js:
   ```bash
   brew install git node
   ```
3. Install Pi with the official installer:
   ```bash
   curl -fsSL https://pi.dev/install.sh | sh
   ```
   Alternatively, install from npm:
   ```bash
   npm install -g --ignore-scripts @earendil-works/pi-coding-agent
   ```
4. Verify the installation:
   ```bash
   pi --version
   ```
5. (Optional, for local models) Install [Ollama for macOS](https://ollama.com/download/mac), then pull a model:
   ```bash
   ollama pull llama3.2
   ```

### Linux x64

1. Update your package manager and install Git, curl, and Node.js 22.19+:
   ```bash
   sudo apt update
   sudo apt install -y git curl
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
   sudo apt install -y nodejs
   ```
2. Install Pi with the official installer:
   ```bash
   curl -fsSL https://pi.dev/install.sh | sh
   ```
   Alternatively, install from npm:
   ```bash
   npm install -g --ignore-scripts @earendil-works/pi-coding-agent
   ```
3. Verify the installation:
   ```bash
   pi --version
   ```
4. (Optional, for local models) Install [Ollama for Linux](https://ollama.com/download/linux), then pull a model:
   ```bash
   curl -fsSL https://ollama.com/install.sh | sh
   ollama pull llama3.2
   ```

---

## Connecting Pi To A Model Provider

Pi supports many providers. For this course we recommend one of these three:

### Option A - OpenCode Zen (FREE API)

1. Create a free account at [opencode.ai](https://opencode.ai) and generate an API key.
2. Set the environment variable before starting Pi:
   ```bash
   export OPENCODE_API_KEY=your-key-here
   ```
   On Windows PowerShell:
   ```powershell
   $env:OPENCODE_API_KEY="your-key-here"
   ```
3. Start Pi, run `/login`, choose **OpenCode Zen**, and pick a free model. In Pi the provider id is `opencode`.

### Option B - OpenCode Go (SUBSCRIPTION)

1. Subscribe to OpenCode Go at [opencode.ai](https://opencode.ai).
2. Set the same environment variable:
   ```bash
   export OPENCODE_API_KEY=your-key-here
   ```
3. Start Pi, run `/login`, choose **OpenCode Go**. In Pi the provider id is `opencode-go`.

### Option C - Ollama (LOCAL MODELS)

1. Make sure Ollama is running (`ollama serve`).
2. Create or edit `~/.pi/agent/models.json` and add Ollama as a compatible endpoint:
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
3. Start Pi and run `/model` to select an Ollama model.

You can copy `.env.example` to `.env` and fill in `OPENCODE_API_KEY` or the Ollama settings. Pi reads `OPENCODE_API_KEY` from the environment automatically.

---

## Syllabus

## Week 1

### Week 1 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK01/WEEK01-SLIDES.pdf)

### Week 1 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK01/WEEK01.md)

### Week 1a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK01/WEEK01a.md)

Introduction and Overview of Autonomous Agentic Applications: Ethics, Concepts, and What An Agent Is.

## Week 2

### Week 2 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK02/WEEK02-SLIDES.pdf)

### Week 2 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK02/WEEK02.md)

### Week 2a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK02/WEEK02a.md)

Development Environment Setup: Install the Pi Harness on Windows, Linux, and macOS Apple Silicon.

## Week 3

### Week 3 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK03/WEEK03-SLIDES.pdf)

### Week 3 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK03/WEEK03.md)

### Week 3a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK03/WEEK03a.md)

Pi Harness Basics: CLI, Sessions, Models, AGENTS.md, and SYSTEM.md.

## Week 4

### Week 4 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK04/WEEK04-SLIDES.pdf)

### Week 4 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK04/WEEK04.md)

### Week 4a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK04/WEEK04a.md)

Prompt Engineering and Context Engineering for Agents.

## Week 5

### Week 5 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK05/WEEK05-SLIDES.pdf)

### Week 5 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK05/WEEK05.md)

### Week 5a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK05/WEEK05a.md)

Tools and Function Calling: Letting The Agent Work With Files, Shell, and Git.

## Week 6

### Week 6 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK06/WEEK06-SLIDES.pdf)

### Week 6 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK06/WEEK06.md)

### Week 6a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK06/WEEK06a.md)

Building AutoCorp Part 1: Project Scaffold, Git, and GitHub.

## Week 7

### Week 7 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK07/WEEK07-SLIDES.pdf)

### Week 7 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK07/WEEK07.md)

### Week 7a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK07/WEEK07a.md)

Testing and Quality: Unit Tests, Linting, and Code Review With Pi.

## Week 8

### Midterm Exam

## Week 9

### Week 9 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK09/WEEK09-SLIDES.pdf)

### Week 9 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK09/WEEK09.md)

### Week 9a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK09/WEEK09a.md)

GitHub CI/CD: Actions Workflows, Automated Tests, Build, and Deploy.

## Week 10

### Week 10 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK10/WEEK10-SLIDES.pdf)

### Week 10 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK10/WEEK10.md)

### Week 10a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK10/WEEK10a.md)

The Autonomous Agent: Issues, Branches, Commits, and Pull Requests.

## Week 11

### Week 11 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK11/WEEK11-SLIDES.pdf)

### Week 11 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK11/WEEK11.md)

### Week 11a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK11/WEEK11a.md)

MCP Servers and Extensions: Connecting Pi To GitHub and Custom Tools.

## Week 12

### Week 12 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK12/WEEK12-SLIDES.pdf)

### Week 12 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK12/WEEK12.md)

### Week 12a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK12/WEEK12a.md)

Local Models With Ollama: Privacy, Performance, and Model Selection.

## Week 13

### Week 13 Slides [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK13/WEEK13-SLIDES.pdf)

### Week 13 Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK13/WEEK13.md)

### Week 13a Notebook [HERE](https://github.com/mytechnotalent/IAAA/blob/main/WEEK13/WEEK13a.md)

Final Q&A and Troubleshooting.

## Week 14

### Final Projects

#### Final Project Option 1: The Autonomous Maintainer

Build an agent that keeps a real open-source repository healthy for one week: it triages new issues, fixes trivial bugs, opens pull requests, and reports its work in a daily summary issue.

#### Final Project Option 2: The Personal Productivity Agent

Extend AutoCorp with an agent that reads your calendar and email, creates tasks automatically, prioritizes them, and sends you a daily digest - all running through GitHub Actions on a schedule.

---

## Datasheets and References

- [Pi Documentation](https://docs.pi.dev/latest)
- [Pi Models Catalog](https://pi.dev/models)
- [OpenCode](https://opencode.ai)
- [Ollama](https://ollama.com)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io)

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
