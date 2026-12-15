# Assist Me (`dap-me`) — Gemini / Antigravity

A plugin for **Google Antigravity** and **Gemini CLI** providing the `/assist-me` skill to turn vague, rough, or shorthand user prompts into sharp, context-grounded AI instructions—including dynamic specialist role synthesis and multi-agent task delegation.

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
gemini/
├── plugin.json                # Google Antigravity plugin manifest
├── gemini-extension.json      # Gemini CLI extension manifest
├── commands/
│   └── assist-me.toml         # Gemini CLI /assist-me slash command bridge
├── README.md
└── skills/
    └── assist-me/
        ├── SKILL.md
        └── examples/
            └── patterns.md
```

## Installation

### Google Antigravity

#### One-command CLI install (from GitHub)
Replace `<owner>/dap-me` with the repository path once pushed:
```bash
agy plugin install https://github.com/<owner>/dap-me/tree/main/gemini
```

Or from a local clone:
```bash
agy plugin install ./gemini
```

#### Manual global install (available in all workspaces)
Copy the `gemini/` folder contents into your global Antigravity plugins directory:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\assist-me\`
- **macOS / Linux:** `~/.gemini/config/plugins/assist-me/`

#### Workspace install (shared via Git with a project)
Copy the `gemini/` folder contents into `<project>/.agents/plugins/assist-me/`.

---

### Gemini CLI

Clone the repository and install from the `gemini/` subfolder (Gemini CLI requires `gemini-extension.json` at the root of the installed path):

```bash
git clone https://github.com/<owner>/dap-me.git
gemini extensions install --path ./dap-me/gemini
```

*(For active local development, use `gemini extensions link ./dap-me/gemini` instead.)*

This installs both the auto-discovered `assist-me` skill (`skills/assist-me/SKILL.md`) and the explicit `/assist-me` slash command (`commands/assist-me.toml`).
