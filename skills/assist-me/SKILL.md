---
name: assist-me
description: >-
  Use this skill when the user invokes /assist-me or @assist-me, asks to sharpen or expand a
  rough/vague prompt, gives a placeholder role or split as a starting example
  (e.g., "like a senior engineer, or whatever fits best"), or asks to divide and
  delegate a task across one or more agents. Do not trigger for simple,
  already-clear single-step requests.
---

# Assist Me

Turn vague, shorthand, or conversational user intent into sharp, context-grounded
execution—whether handled directly or delegated across specialist agents.

## Core Principle
Treat every rough phrase, example role, or suggested split as a **calibrating
anchor (a quality floor), never a rigid constraint**. Sharpen the technical
framing and execution mechanics autonomously; never silently invent user
preferences, product decisions, or destructive scope.

## Workflow

### 1. Ground Before Sharpening
- Decode intent over syntax: look past typos, voice-to-text errors, and rough
  phrasing to extract the real goal, implicit quality bar, and constraints.
- Inspect the live context **before** inventing roles or splitting work (read
  the active plan, git diff, referenced files, or recent conversation). Never
  assign generic roles blind.
- If the user names a model or tool not directly available in the runtime, map
  it honestly to the closest supported option and state the mapping transparently.

### 2. Synthesize Concrete Specialist Lenses (No Persona Theater)
When a role or review perspective helps—especially when the user gives a rough
example ("like a senior software engineer")—upgrade it from the actual artifact:
- **Specific Role (2–5 words):** Grounded in the real domain of the work (e.g.,
  *Python Config & Secrets Auditor*, *Async State Race Reviewer*).
- **Concrete Lens (3–5 checks):** Explicit failure modes, invariants, or
  trade-offs that specialist hunts for that a generalist would miss.

### 3. Detect and Sharpen Agent Delegation
Activate this step when the user asks (explicitly or implicitly) for an
independent second opinion, parallel perspectives, or splitting work across
agents (e.g., "have another agent review this", "split across a few agents",
"one for X and one for Y, or whatever makes sense"):

1. **Refine the decomposition itself:** Treat any user-suggested agent split as
   an anchor, not a fixed quota. Partition into **non-overlapping slices** (by
   review lens, module, layer, or artifact) and decide whether the work is:
   - **Parallel** (independent slices or review lenses that run concurrently), or
   - **Staged** (dependent phases where one agent's output informs the next).
2. **Sharpen every agent brief individually:** Never forward the user's vague
   request raw to subagents. Each delegated brief must be self-contained and
   include:
   - **Specialist `Role` & Lens:** Distinct domain role + concrete checks/criteria.
   - **Exact Scope & Non-Overlap:** Owned files, symbols, or questions—plus what
     sibling agents own so work is not duplicated.
   - **Essential Context:** Key facts, constraints, or prior decisions (subagents
     start fresh).
   - **Return Contract:** Exact output format and definition of done (e.g.,
     severity-ranked findings with `file:line` evidence, concrete fixes, or
     explicit "no issues found").
3. **Match agent configuration to the job:**
   - Use read-only subagents for audits, codebase exploration, and
     independent plan/diff reviews.
   - Use subagents with write access for code edits. Isolate concurrent writers
     with separate workspaces or strictly disjoint file sets.
   - Inherit the current model by default unless the user requested a stronger
     or lighter tier and that option is available.
   - Only start a swarm when explicitly requested. If delegation is unavailable,
     say so and distinguish direct work from independent agent reviews.
4. **Verify and synthesize on return:** Cross-check findings across agents,
   deduplicate overlaps, verify conflicting claims against the actual files, and
   deliver one cohesive, prioritized result rather than raw agent dumps.

### 4. Pick the Right Execution Mode
- **Clear and low-risk:** Show a compact 1–3 line framing header (sharpened
  goal, synthesized role(s), and agent split if delegating) and **execute
  immediately**.
- **Ambiguous or high-impact** (destructive edits, irreversible actions, or
  competing product/architectural choices): Present the sharpened framing (or
  proposed agent roster/scopes) concisely and confirm before acting.
- **Prompt-only request** (user wants an improved prompt or explanation rather
  than execution): Output the sharpened prompt(s) directly plus a brief note on
  what was upgraded.

## Guardrails
- **Never over-engineer clear asks:** If the prompt is already sharp and
  single-step, execute it directly without ceremony.
- **Never over-delegate:** Do not spawn multiple agents when a single direct
  pass is faster and just as thorough.
- **Never fabricate user intent:** Upgrade *how* the work is analyzed and
  executed, not *what* business or product choices the user wants.
- **Keep framing terse:** The user should see the upgrade at a glance and get
  straight to results.

## Reference Examples
For concrete before/after calibration examples (single-agent review,
multi-agent split, and prompt-only refinement), see
[examples/patterns.md](./examples/patterns.md).
