# Code review Agent

A read-only code review agent that self-configures from project files, fetches live SonarQube findings via MCP, ranks files by issue density, and produces a single unified `review.md` report — without ever modifying source code or asking the user a question.

---

## Using in GitHub Copilot

1. Open **GitHub Copilot Chat** in VS Code (`Ctrl+Alt+I`)
2. Click the agent picker dropdown at the top of the chat panel (shows the current agent name, e.g. **General Purpose**)
3. A list of available agents appears — select **Code review Agent**
4. The agent name is now shown in the input bar, confirming it is active
5. Type `review` (or any prompt) and press Enter — the agent self-starts with no additional input required

---

## How to Invoke

### Full project review

Simply trigger the agent — no arguments needed:

```
review
```

The agent auto-discovers all reviewable files, fetches SonarQube data, and produces the report.

### Resume an interrupted review

If a previous run was interrupted, just re-invoke the agent:

```
review
```

It will detect the checkpoint at `.github/agents/code-review/review-checkpoint.json` and resume from the last completed file automatically.

---

## What the Agent Does

1. **Self-configures** — reads `.github/copilot-instructions.md`, `review-config.json`, and `ignore-rules.json`
2. **Discovers files** — scans the workspace for Angular, React, Python, .NET, templates, and styles
3. **Fetches SonarQube findings** — calls `ping → getIssues → getQualityGateStatus` sequentially via MCP
4. **Ranks files** — orders all files by Sonar issue density (CRITICAL = 10 pts, MAJOR = 3 pts, MINOR = 1 pt)
5. **Reviews every file** — reads each file, applies dimension checks (Security, Performance, Patterns, etc.), and records exact-line findings
6. **Runs cross-file checks** — unused exports, missing tests, inconsistent error handling, duplicate logic
7. **Writes one unified report** — `review.md` at the workspace root, with a timestamped archive in `review-reports/`

---

## Output Files

| File | Description |
|---|---|
| `review.md` | Single unified report — always one file, never split |
| `review-reports/review-{timestamp}.md` | Timestamped archive copy |
| `.github/agents/code-review/review-progress.log` | Live progress log (append-only) |
| `.github/agents/code-review/review-checkpoint.json` | Per-file resume checkpoint (deleted on completion) |

---

## Monitoring Progress

The agent writes all progress to the log file instead of printing to chat. Monitor it with:

```powershell
Get-Content .github/agents/code-review/review-progress.log -Wait
```

---

## Configuration Files (Optional)

All configuration files are optional — the agent uses built-in defaults if they are missing.

| File | Purpose |
|---|---|
| `.github/agents/code-review/review-config.json` | SonarQube connection, severity mappings, verdict rules, checklist |
| `.github/agents/code-review/ignore-rules.json` | Folders, file patterns, and specific files to skip |
| `.github/copilot-instructions.md` | Project standards, naming conventions, architecture rules |
| `sonar-project.properties` | SonarQube project key (fallback if not set in `review-config.json`) |

---

## Prerequisites

- MCP server configured for SonarQube (see `.vscode/mcp.json`)
- Access to the SonarQube instance (if Sonar integration is enabled)
- The agent requires **read access** to the workspace — it never writes to source files

---

## Supported Languages & Frameworks

- Angular (TypeScript, HTML, SCSS)
- React (JSX, TSX)
- Python
- .NET / C#

---

## What This Agent Will Not Do

- Modify, create, or delete any source code file
- Ask the user questions or present choices mid-review
- Split the report into multiple files
- Skip files or produce a partial review
- Use cached SonarQube data from a previous run
