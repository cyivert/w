# Assist Me (`dap-me`)

Turn vague, rough, or shorthand prompts into sharp, context-grounded AI instructions—synthesizing concrete specialist roles and decomposing multi-agent delegations with clear per-agent briefs.

## Platforms

Each platform lives in its own self-contained folder with native packaging and installation instructions:

| Platform | Folder | Trigger | Guide |
| :--- | :--- | :--- | :--- |
| **Google Antigravity & Gemini CLI** | [`gemini/`](./gemini/) | `/assist-me` | [gemini/README.md](./gemini/README.md) |
| **Claude Code** | [`claude/`](./claude/) | `/assist-me` | [claude/README.md](./claude/README.md) |
| **ChatGPT** | [`chatgpt/`](./chatgpt/) | `@assist-me` | [chatgpt/assist-me/README.md](./chatgpt/assist-me/README.md) |

## Repository Structure

```text
dap-me/
├── README.md
├── gemini/              # Google Antigravity plugin + Gemini CLI extension
│   ├── plugin.json
│   ├── gemini-extension.json
│   ├── commands/assist-me.toml
│   ├── README.md
│   └── skills/assist-me/
├── claude/              # Claude Code plugin
│   ├── .claude-plugin/plugin.json
│   ├── README.md
│   └── skills/assist-me/
└── chatgpt/             # ChatGPT plugin + uploadable zip
    ├── assist-me/
    └── assist-me.zip
```

## Quick Install (Gemini / Antigravity)

- **Antigravity CLI:** `agy plugin install https://github.com/<owner>/dap-me/tree/main/gemini`
- **Antigravity manual:** copy `gemini/` into `%USERPROFILE%\.gemini\config\plugins\assist-me\` (Windows) or `~/.gemini/config/plugins/assist-me/` (macOS/Linux)
- **Gemini CLI:** clone this repo, then run `gemini extensions install --path ./dap-me/gemini`

See each platform's README above for full setup details.
