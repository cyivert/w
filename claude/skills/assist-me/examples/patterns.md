# Calibration Patterns

Concrete examples showing how `/assist-me` transforms rough user intent without
over-engineering or inventing user decisions.

## 1. Single-Agent Review with an Anchor Role

**User prompt (rough):**
> `/assist-me invoke a strong model to review the current plan with a dedicated role like senior software engineer, doesn't need to be that role, pick whatever fits best for these changes`

**What the agent does first:**
Inspects the active plan and modified files (for example, `.env` loading and a
settings migration in `src/settings.py`).

**Sharpened framing (shown in 2 lines before executing):**
- **Role:** *Configuration & Secrets Migration Reviewer* (`research`, `pro`)
- **Lens:** Env-precedence bugs, leaked/default secrets, backward compatibility
  with legacy callers, and missing validation on startup.

**Delegated brief:** Self-contained prompt naming exact files, the plan summary,
the four checks above, and a return contract (severity-ranked issues with
`file:line` references + concrete fixes, or "no blocking issues").

---

## 2. Multi-Agent Split from a Vague Delegation

**User prompt (rough):**
> `/assist-me split a review of this PR across a couple agents, maybe one for code quality and one for tests or whatever makes more sense`

**What the agent does first:**
Inspects the diff and sees it touches a SQL query builder, API auth middleware,
and unit tests.

**Refined decomposition (parallel, read-only `research` subagents):**
1. **Role:** *Auth & Query Security Auditor*
   - **Scope:** Middleware + SQL query changes only (excludes test suite).
   - **Lens:** Auth bypasses, injection/parameterization, privilege escalation.
   - **Return:** Critical/high findings with `file:line` evidence and exploit path.
2. **Role:** *API Compatibility & Edge-Case Tester*
   - **Scope:** Request/response contracts + test coverage (excludes internal SQL
     style).
   - **Lens:** Breaking payload changes, missing negative/boundary tests, flaky
     mocks.
   - **Return:** Missing test matrix + concrete contract regressions.

**On return:** Deduplicate overlapping findings, verify any disagreement directly
against the files, and deliver one prioritized summary.

---

## 3. Prompt-Only Sharpening

**User prompt (rough):**
> `/assist-me rewrite this for another AI: check my python script and make it cleaner and faster without breaking anything`

**Response:**
- Returns a ready-to-paste prompt grounded in the open script (specifying
  invariants to preserve, target bottlenecks to profile before optimizing, and
  required verification command).
- Adds a 2-bullet note explaining what was upgraded ("cleaner/faster" →
  measurable bottlenecks + behavior-preserving guardrails).
