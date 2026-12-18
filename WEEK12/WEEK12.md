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
