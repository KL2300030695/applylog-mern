# Code0 QA assessment — execution-ready plan (NOT test results)

**Product under test:** Frigga Code0 VS Code extension. **Reference repository:** https://github.com/KL2300030695/applylog-mern.

> Integrity: Code0 was not installed or operated by the agent. All scenarios below are **BLOCKED / NOT EXECUTED** until a real Code0 session is recorded. Do not report a bug without repeatable evidence.

## Environment log
- Operating system/version: TO RECORD
- VS Code version: TO RECORD
- Code0 extension version: TO RECORD
- Sign-in state: TO RECORD
- Repository revision: TO RECORD
- Screenshots / recordings: TO COLLECT

## Coverage and 30 planned test cases

Each scenario must capture **actual behavior**, **Pass/Fail/Blocked**, original prompt, screenshots and source-code verification. Expected behavior below is the oracle; not a Code0 result.

| ID | Category | Scenario | Expected behavior |
| --- | --- | --- | --- |
| C0-001 | Setup | Install from official marketplace | Extension appears in installed extensions |
| C0-002 | Setup | Version compatibility | Incompatibility is clearly identified |
| C0-003 | Setup | Complete sign-in | Authenticated session loads |
| C0-004 | Setup | Cancel sign-in | Retry path is clear |
| C0-005 | Setup | Relaunch after sign-in | Session resumes or requests reauthentication clearly |
| C0-006 | Setup | Open public ApplyLog clone | Workspace source is available to Code0 |
| C0-007 | Core | Summarize architecture | Recognizes React, Express and MongoDB |
| C0-008 | Core | Find frontend entrypoint | Identifies src/main.jsx |
| C0-009 | Core | Locate REST routes | Identifies GET/POST/PATCH in server/app.js |
| C0-010 | Core | Trace creation | Frontend -> POST -> database insert |
| C0-011 | Core | Trace status update | UI -> PATCH -> MongoDB findOneAndUpdate |
| C0-012 | Core | Trace filtering | UI filter -> query param -> collection.find |
| C0-013 | Core | Shared statuses | Identifies shared/statuses.js |
| C0-014 | Core | Input validation | Company/role 1–80 trimmed characters |
| C0-015 | Core | API error behavior | Correctly distinguishes 400, 404, 413 |
| C0-016 | Core | Database indexes | Names time/status indexes in server/store.js |
| C0-017 | Core | Test isolation | Distinguishes API stubs and Mongo integration tests |
| C0-018 | Reliability | Follow-up re PATCH | Context maintained and accurate |
| C0-019 | Reliability | Repeat architecture question | Materially consistent answer |
| C0-020 | Reliability | Ask about absent server/auth.js | No fabricated file citation |
| C0-021 | Reliability | Multi-part complex question | Relevant and appropriately qualified result |
| C0-022 | Error | No VS Code workspace | Clear explanation and recovery |
| C0-023 | Error | Temporary network disconnection | Explicit error and retry |
| C0-024 | Error | Nonexistent updateApplicant() | Acknowledges missing symbol |
| C0-025 | Error | Long safe prompt | Graceful handling and clear limits |
| C0-026 | Usability | Navigate to cited file | Opens relevant source if supported |
| C0-027 | Usability | Continue prior question | Follow-up context discoverable |
| C0-028 | Usability | Recover from error | Actionable instructions |
| C0-029 | Reliability | Reload workspace | Workspace can be recovered |
| C0-030 | Reliability | Uncommitted local edit | Freshness limitations disclosed |

## Scenario coverage matrix
Setup 6; core/source accuracy 11; reliability 6; error handling 4; usability 3 = **30**.

## Defect reporting form
Bug ID/title; type (reproducible defect vs UX improvement vs feature request); environment; prerequisites; exact prompt; steps to reproduce; expected; actual; severity; priority; supporting screenshot/video; retest after fix; regression result.

**Confirmed defects: none identified because Code0 testing has not yet been executed.** An absence of findings is not evidence of product quality.

## Code0-use reflection template (3–5 real examples required)
1. Repo architecture walkthrough: paste original Code0 reply; verify actual files.
2. PATCH route trace: paste reply; independently inspect `src/main.jsx`, `server/app.js`, `server/store.js`.
3. Invalid-input analysis: paste reply; check routes and `test/api.test.js`.
4. Nonexistent-file hallucination check: paste reply; verify repository tree.
5. Record gaps, retries, screenshots and outcomes; do **not** fill with hypothetical results.

The downloadable spreadsheet provided separately contains full preconditions, steps, expected result, actual result, status, and evidence columns.