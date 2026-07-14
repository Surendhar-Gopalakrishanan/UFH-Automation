# Background Code Review — Invocation Prompt

Use this file to invoke the Codereview agent in background mode.
Copy the prompt below into VS Code Copilot Chat.

---

## Invocation prompt (copy and paste into Copilot Chat)

```
@agent run Codereview in background mode.

Do NOT pause for any reason.
Do NOT ask for confirmation between steps.
Do NOT print mid-loop progress to chat — write all progress to .github/agents/code-review/review-progress.log instead.
Write final output to review.md and review-reports/.
Check for an existing .github/agents/code-review/review-checkpoint.json first — if found, resume from that checkpoint rather than starting over.
If you approach an output limit mid-loop, save the checkpoint and suspend cleanly — do NOT write a partial review.md.
```

---

## Monitoring progress during a background run

While the agent is running, open a terminal and tail the progress log:

```bash
tail -f .github/agents/code-review/review-progress.log
```

Sample output you will see:
```
[09:12:03 UTC] START: fresh run — no checkpoint found
[09:12:04 UTC] STEP 1: Self-configuration complete
[09:12:05 UTC] CONFIG: ProjectKey=my-project (from review-config.json)
[09:12:06 UTC] STEP 2: Auto-discovery started
[09:12:08 UTC] STEP 3: Discovery complete — 203 files found
[09:12:08 UTC] FILES: Angular(42) React(0) Python(61) Templates(18) Styles(12) SharedTS(8) CSharp(44) Tests(18) Skipped(47)
[09:12:09 UTC] SONAR: ping OK
[09:12:11 UTC] SONAR: 87 issues fetched — building review order
[09:12:11 UTC] SONAR: QualityGate=FAILED
[09:12:12 UTC] STEP 5: Starting review loop (203 files)
[09:12:12 UTC] FILES: [1/203] src/app/auth/auth.guard.ts
[09:12:14 UTC] FILES: [2/203] src/app/auth/auth.interceptor.ts
...
[09:14:22 UTC] MILESTONE: [50/203] files reviewed
...
[09:21:45 UTC] MILESTONE: [100/203] files reviewed
...
[09:31:10 UTC] STEP 6: Running cross-file checks
[09:31:14 UTC] STEP 7: Merging and deduplicating findings
[09:31:18 UTC] STEP 8: Writing review.md
[09:31:45 UTC] STEP 9: Saving archive and cleaning up
[09:31:46 UTC] CHECKPOINT: cleared after successful completion
[09:31:46 UTC] COMPLETE: review.md written — 5c · 32m · 18min · 203 files
```

---

## Resuming an interrupted run

If the agent was interrupted mid-review, simply re-run the same invocation prompt.
The agent will detect `.github/agents/code-review/review-checkpoint.json` and resume automatically:

```
[09:45:01 UTC] RESUME: checkpoint found — resuming from file 78/203 (src/app/products/product.service.ts)
```

No files already reviewed will be re-read. The agent picks up exactly where it left off.

---

## Checking checkpoint status manually

```bash
cat .github/agents/code-review/review-checkpoint.json
```

```json
{
  "schemaVersion": 1,
  "runStarted": "2025-03-15T09:12:03Z",
  "lastCompletedFile": "src/app/orders/order.component.ts",
  "completedCount": 77,
  "totalCount": 203,
  "pendingFiles": ["src/app/products/product.service.ts", "..."],
  "findingsCount": { "critical": 3, "major": 19, "minor": 7 },
  "sonarStatus": "SUCCESS",
  "qualityGate": "FAILED"
}
```

To force a fresh run (ignoring any checkpoint), delete this file first:
```bash
rm .github/agents/code-review/review-checkpoint.json
```
