# Assist Me (`dap-me`) — Claude Code

A plugin for **Claude Code** providing the `/assist-me` skill to turn vague, rough, or shorthand user prompts into sharp, context-grounded AI instructions—including dynamic specialist role synthesis and multi-agent task delegation.

## What It Does

- **Ground before sharpening:** Decodes intent past typos/shorthand and inspects live workspace context (active plan, diffs, open files) before choosing roles or strategies.
- **Concrete specialist lenses (no persona theater):** Treats example roles (e.g., *"like a senior software engineer"*) as a quality floor rather than a constraint, pairing a context-fit role with explicit domain checks.
- **Multi-agent delegation sharpening:** Detects when a task should be split across agents, refines the decomposition (parallel vs. staged, non-overlapping scopes), sharpens each agent's brief individually, and verifies/synthesizes results on return.
- **Scoped guardrails:** Upgrades *technical framing and execution* without silently inventing product preferences, over-engineering clear asks, or over-delegating simple tasks.

## Example

**Rough input:**
> `/assist-me have a strong reviewer check the current plan, like a senior software engineer or whatever role fits these changes best`

**How `/assist-me` upgrades it:**
1. Inspects the actual plan and changed files first.
2. Synthesizes a domain-specific role (e.g., *Configuration & Secrets Migration Reviewer*) paired with concrete checks (env precedence, secret handling, startup validation, backward compatibility).
3. Delegates to an independent read-only reviewer with a self-contained brief and structured return contract.

## Structure

```text
claude/
├── .claude-plugin/
│   └── plugin.json            # Claude Code plugin manifest
├── README.md
└── skills/
    └── assist-me/
        ├── SKILL.md
        └── examples/
            └── patterns.md
```

## Installation

### Global (available in all workspaces)
Copy the `claude/` folder contents into your Claude Code skills directory, then start a new session:
- **Windows:** `%USERPROFILE%\.claude\skills\assist-me\`
- **macOS / Linux:** `~/.claude/skills/assist-me/`

### Workspace (shared via Git with a project)
Copy the `claude/` folder contents into `<project>/.claude/skills/assist-me/`. Claude Code loads it only after you trust the project folder, and only when you start Claude Code from the project root.

Either way it loads as the `assist-me@skills-dir` plugin. Invoke it as `/assist-me`, or as `/assist-me:assist-me` if another command already uses that name.

### Try it without installing
```bash
claude --plugin-dir ./dap-me/claude
```
