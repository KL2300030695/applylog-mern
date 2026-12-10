# Code0 Product Management assessment — research-backed proposal, not observed usage

Repository: https://github.com/KL2300030695/applylog-mern

**Status:** Proposals and requirements prepared from developer workflow analysis. Actual use of Frigga Code0, user interviews, usability observations, screenshots and 3–5 verified tool activities are **pending**. Treat these as hypotheses, not confirmed Code0 defects or absent features.

## User problem
Developers navigating unfamiliar repositories often lack a reliable way to verify AI-generated explanations, understand the consequences of an edit, and know whether source indexes are fresh. ApplyLog provides a small but concrete illustration: a status update touches `src/main.jsx`, `server/app.js`, `server/store.js`, plus shared status definitions.

## 12 opportunities
| Priority | Opportunity | Concrete user problem | Feasibility hypothesis |
|---|---|---|---|
| P0 | Claim-level source citations | Explanations take time to validate | Medium |
| P0 | Index freshness indicator | Uncommitted edits may invalidate responses | Medium |
| P0 | Change impact explorer | Change consequences across files are not obvious | Medium |
| P1 | Unknown-file abstention | Confidently invented symbols waste time | Low |
| P1 | API-to-database lineage | Request processing spans multiple layers | Medium–high |
| P1 | Answer snapshot with revision | Prior explanations cannot be reproduced later | Medium |
| P1 | Privacy-safe indexing exclusions | Source may contain confidential configuration | Medium |
| P1 | Test suggestions by changed function | Regression tests are hard to select | Medium |
| P2 | Setup path assistant | Developer setup steps are scattered | Medium |
| P2 | Prompt comparison workbench | Repeated response quality is hard to assess | Medium |
| P2 | Dependency explanation | Library relationships are poorly understood | Medium |
| P2 | Onboarding progress indicator | Index/authentication state is unclear | Low |

Prioritize by developer impact, usage frequency, feasibility and differentiation. Scores require validation with actual users.

## Proposal A — Evidence-first Code Answers
**Problem:** Plausible AI explanations are not actionable without evidence. **Users:** developers onboarding or reviewing changes. **Solution:** answer statements link to file and line ranges, include source snapshot/revision, and explicitly label unsupported claims. **Workflow:** ask question -> inspect grounded answer -> click citation -> confirm source -> flag mismatch. **Benefit:** faster verification and less misplaced trust. **Dependencies:** retrieval span alignment, citation rendering, git revision tracking, access-control checks.

## Proposal B — Change Impact Navigator
**Problem:** A small code change can affect multiple modules. **Users:** implementers, reviewers, technical leads. **Solution:** show incoming/outgoing references, affected routes and relevant test paths as a navigable graph. **Workflow:** choose symbol -> inspect impact -> open affected files -> run targeted tests. **Benefit:** clearer review checklist and safer refactoring. **Dependencies:** AST/LSP references, dependency graph, test mapping; dynamic calls require uncertainty labels.

## Proposal C — Index Freshness and Source Drift
**Problem:** Answers may depend on outdated source. **Users:** developers working in changing local repos. **Solution:** show indexed SHA/time and changed-file state, with refresh/reindex controls. **Workflow:** open project -> edit file -> see stale indicator -> refresh -> rerun question. **Benefit:** less outdated guidance. **Dependencies:** file watcher, incremental indexing, debounce, revision-level answer metadata, offline messaging.

## PRD — Evidence-first Code Answers
**Goal:** Make repository-specific claims checkable against the active source snapshot, not merely plausible.

**Personas / stories:** New developer wants direct file links for architecture summaries. Reviewer wants revision-aware evidence. Lead wants explicit acknowledgment when a named file cannot be found.

**Functional requirements:** FR1 cite file/line spans for supported repository claims; FR2 show branch, indexed commit, timestamp; FR3 support explicit unsupported-source state; FR4 click to navigate to source; FR5 stale-source badge; FR6 feedback on mismatched citations without uploading raw code by default.

**Non-functional:** preserve repo permissions and indexing exclusions; keyboard-accessible citation navigation; target p95 citation click <1 second when indexed; clear recovery on index errors; do not present model confidence as proof.

**Flow:** open repository -> index with SHA -> ask question -> retrieve grounded spans -> compose answer with citations or abstention -> inspect code -> flag mismatch or refresh after source drift.

### Wireframe concept
```text
+-------------------------------------------------------+
| Code0 / ApplyLog / main @ SHA / Indexed: current       |
| Ask: Where does changing status persist?             |
+-------------------------------------------------------+
| PATCH updates status... [server/app.js:28-36]         |
| Mongo write... [server/store.js:20-23]               |
| Evidence at main @ SHA   [Open] [Report mismatch]     |
+-------------------------------------------------------+
| Evidence pane: cited lines of server/app.js           |
+-------------------------------------------------------+
```

**Acceptance criteria:** (1) PATCH question links to real handler and store, (2) nonexistent `server/auth.js` yields no invented citation, (3) changed source is marked stale or refreshed, (4) file navigation opens expected source, (5) excluded paths never appear in answers, (6) missing source is visibly acknowledged.

**Metrics:** independently labeled verified-answer rate, false citation rate, median user verification time, citation clicks, unsupported-claim abstentions, answer latency. Hypothesis targets: >90% verified-answer rate, <2% fabricated citations on benchmark; validate after baseline.

**Milestones:** Week 1 user interviews and 50-task benchmark; Weeks 2–3 citation prototype; Weeks 4–5 snapshots and unsupported-source handling; Weeks 6–7 beta hardening, privacy and UX; Week 8 measured usability evaluation. Planning estimates only.

**Risks:** incorrectly attributed citations, stale local edits, unparseable languages, privacy leakage, extra latency, answer clutter. Mitigations: post-generation claim-to-span checks, revision labeling, access restrictions, progressive disclosure.

## Code0 activity reflection checklist
At least 3–5 genuine sessions: ask for architecture, status flow, missing file, regression tests, or API trace. For each record exact Code0 prompt and response, observed friction, checked file/line or test command, final outcome, screenshot. **No Code0 use is claimed here.**