# w

Agent skills for Claude Code, Codex, Antigravity and Gemini CLI. Each tool installs the same `skills/` folder through its own manifest.

## Skills

| Skill | What it does |
| :--- | :--- |
| `assist-me` | Turns a rough or shorthand request into context-grounded instructions. It picks a specialist role from the actual files, splits work across agents when that helps, and writes a self-contained brief for each agent. |

## Install

Pick one route per tool. A plugin install and an npx install of the same skill leave you with two copies.

### Claude Code

```bash
claude plugin marketplace add cyivert/w
claude plugin install w@w
```

Inside a session on Claude Code 2.1.275 or later, one step works: `/plugin install w --marketplace cyivert/w`.

Run the skill with `/w:assist-me`, or `/assist-me` when no other command has that name.

### Codex

```bash
codex plugin marketplace add cyivert/w
codex plugin add w@w
```

Update with `codex plugin marketplace upgrade w`.

### Antigravity

```bash
agy plugin install https://github.com/cyivert/w
```

Run the same command again to update. The Antigravity CLI turns the skill into `/assist-me`.

### Gemini CLI

```bash
gemini extensions install https://github.com/cyivert/w
```

Update with `gemini extensions update w`. Run the skill with `/assist-me`.

### Other agents (npx)

```bash
npx skills@latest add cyivert/w -a <agent>
```

This copies the skill files into the agent's skills folder. It needs Node 22.20 or later. The agent ids are listed at [skills.sh](https://skills.sh). Update with `npx skills@latest update`.

### Try a local checkout

| Tool | Command |
| :--- | :--- |
| Claude Code | `claude --plugin-dir .` |
| Codex | `codex plugin marketplace add .` then `codex plugin add w@w` |
| Gemini CLI | `gemini extensions link .` |
| Antigravity | `agy plugin install .` |

## Repository layout

```text
w/
├── skills/                          # the only copy of every skill
│   └── assist-me/
│       ├── SKILL.md
│       └── examples/patterns.md
├── commands/assist-me.toml          # Gemini CLI slash command
├── .claude-plugin/
│   ├── plugin.json                  # Claude Code plugin
│   └── marketplace.json             # Claude Code marketplace
├── .codex-plugin/plugin.json        # Codex plugin
├── .agents/plugins/marketplace.json # Codex marketplace
├── .antigravity-plugin/plugin.json  # Antigravity plugin
├── gemini-extension.json            # Gemini CLI extension
├── package.json                     # holds the version
├── scripts/sync-version.mjs         # copies the version into each manifest
└── .github/workflows/check.yml      # fails when a manifest version differs
```

## Add a skill

1. Create `skills/<name>/SKILL.md`. Keep the folder directly under `skills/`, because Claude Code and Gemini CLI look for skills only at that depth.
2. In the frontmatter, `name` must match the folder name. Use lowercase letters, digits and hyphens, at most 64 characters. `description` says what the skill does and when to use it, at most 1024 characters.
3. Describe actions, not one tool's names. Write "start a read-only subagent", not the subagent type of one platform. Put notes that apply to one platform in `skills/<name>/references/<platform>.md`.
4. For a Gemini CLI slash command, copy `commands/assist-me.toml` to `commands/<name>.toml`. The other tools give each skill a command without extra files.
5. Run `claude plugin validate --strict .` and `gemini extensions validate .`.

6. Release a new version (see below). Claude Code and Codex cache each install under its version number, so plugin users get a new or edited skill only after the version changes.

The manifests need no other change, because every tool scans `skills/`.

## Release

1. Add the changes to `CHANGELOG.md` and commit.
2. Run `npm version patch` (or `minor`, `major`). It bumps `package.json`, copies the version into the four manifests, commits, and tags.
3. Run `git push --follow-tags`.

## Directory submissions

- **ChatGPT and Codex plugin directory.** `npm run package:codex` builds `w.zip` from the last commit. Upload it in the plugin dashboard, which needs a verified developer identity. Before the first upload, add a square logo and composer icon, each at least 48 px, and set `interface.logo` and `interface.composerIcon` in `.codex-plugin/plugin.json`.
- **Claude plugin directory.** Submit at claude.ai/directory/manage. The directory recommends an icon at `.claude-plugin/icon.png`. Run `claude plugin validate --profile directory .` to see what it would refuse.

## License

MIT. See [LICENSE](LICENSE).
