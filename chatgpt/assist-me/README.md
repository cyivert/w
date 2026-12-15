# Assist Me (`dap-me`)

A ChatGPT plugin providing the `@assist-me` skill to turn vague, rough, or shorthand user prompts into sharp, context-grounded AI instructions—including dynamic specialist role synthesis and multi-agent task delegation.

## What It Does

- **Ground before sharpening:** Decodes intent past typos/shorthand and inspects live workspace context (active plan, diffs, open files) before choosing roles or strategies.
- **Concrete specialist lenses (no persona theater):** Treats example roles (e.g., *"like a senior software engineer"*) as a quality floor rather than a constraint, pairing a context-fit role with explicit domain checks.
- **Multi-agent delegation sharpening:** Detects when a task should be split across agents, refines the decomposition (parallel vs. staged, non-overlapping scopes), sharpens each agent's brief individually, and verifies/synthesizes results on return.
- **Scoped guardrails:** Upgrades *technical framing and execution* without silently inventing product preferences, over-engineering clear asks, or over-delegating simple tasks.

## Example

**Rough input:**
> `@assist-me have a strong reviewer check the current plan, like a senior software engineer or whatever role fits these changes best`

**How `@assist-me` upgrades it:**
1. Inspects the actual plan and changed files first.
2. Synthesizes a domain-specific role (e.g., *Configuration & Secrets Migration Reviewer*) paired with concrete checks (env precedence, secret handling, startup validation, backward compatibility).
3. Delegates to an independent read-only reviewer with a self-contained brief and structured return contract.

## Structure

```text
assist-me/
├── plugin.json
├── README.md
└── skills/
    └── assist-me/
        ├── SKILL.md
        └── examples/
            └── patterns.md
```

## Installation

Upload `assist-me.zip` in ChatGPT where plugin uploads are enabled. Install
**Assist Me**, then start a new chat and type `@` to select **Assist Me**.
Independent reviews require a session with subagent support.
