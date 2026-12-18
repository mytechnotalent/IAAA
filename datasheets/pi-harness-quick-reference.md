# Pi Harness Quick Reference

## Installation

- Windows: `powershell -c "irm https://pi.dev/install.ps1 | iex"`
- macOS/Linux: `curl -fsSL https://pi.dev/install.sh | sh`
- npm: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`

## Authentication

- `OPENCODE_API_KEY` for OpenCode Zen/Go.
- Ollama: `~/.pi/agent/models.json`.

## Slash Commands

/login, /logout, /model, /thinking, /resume, /tree, /export, /share, /scoped-models, /exit

## Tools

read, write, edit, bash, grep, find, powershell (Windows)

## Context Files

AGENTS.md, SYSTEM.md, APPEND_SYSTEM.md

## Config

~/.pi/agent/auth.json, models.json, settings.json

