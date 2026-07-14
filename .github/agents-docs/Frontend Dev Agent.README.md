# Frontend Dev Agent

An Angular frontend engineering agent that implements features from ADO  and performs scoped code modifications using the UPS Design System.

---

## Using in GitHub Copilot

1. Open **GitHub Copilot Chat** in VS Code (`Ctrl+Alt+I`)
2. Click the agent picker dropdown at the top of the chat panel (shows the current agent name, e.g. **General Purpose**)
3. A list of available agents appears — select **Frontend Dev Agent**
4. The agent name is now shown in the input bar, confirming it is active
5. Type your request and press Enter


---

## How to Invoke

### New Feature Implementation

Provide an ADO ticket link and a Figma file link:

```
https://dev.azure.com/org/project/_workitems/edit/12345
```

> If the Figma link is not inside the ADO ticket, you need to provide it separately.

### Code Modification

Describe the change directly — no links needed:

```
Update the phone input to show an inline error when the value is invalid.
```

---

## ADO Ticket Requirements

> **⚠️ The ADO ticket MUST contain complete and detailed Acceptance Criteria before invoking this agent.**

The agent relies entirely on the ADO ticket as the functional source of truth. It will not proceed if:

- Acceptance criteria are missing
- Acceptance criteria are vague or incomplete
- The ticket does not describe the expected behavior clearly

**Before invoking, ensure the ADO ticket includes:**

- All acceptance criteria written in clear, testable statements
- Expected UI behavior for each scenario (default, error, loading, empty states)
- Any business rules or validation logic
- A Figma link (or provide it separately in the prompt)

---

## Prerequisites

- `.env` file at project root with `UPS_URL` pointing to the running app
- `npm test` configured and working in the Angular project
- Access to the ADO organization and Figma workspace
- MCP servers configured for ADO, Figma, and Playwright (see .vscode/mcp.json)

---

## What This Agent Will Not Do

- Backend or API development
- Non-Angular frameworks (React, Vue, Next.js, etc.)
- Answer general questions
- Proceed without complete ADO acceptance criteria
