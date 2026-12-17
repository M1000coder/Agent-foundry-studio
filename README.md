# 🏭 Agent Foundry Studio

**Type one sentence. Get a whole AI agent organization. Create skills with free AI. Connect it to your agentic AI in one click where platforms allow.**

Agent Foundry Studio is a free, zero-dependency web studio that turns one simple sentence into a modelled hierarchy:

```text
👑 Chief / Boss
└── Directors
    └── Managers
        └── Specialists
            └── Verification + human approval
```

Every agent receives a mission, expertise, skills, workflow, tools, permissions, inputs, outputs, evals and escalation rules.

![Agent Foundry Studio hero](assets/hero.svg)

## 3 steps

1. **One sentence** — type what you want or tap an example. Guided assistant and advanced options are optional.
2. **Organization + skills** — inspect/edit the hierarchy, then create scored skills for one agent or ALL agents with the local generator or a free AI connector.
3. **Connect + export** — one-click buttons per platform (GitHub prefilled repo, Cursor/VS Code MCP install links), guided packs for Claude Code, Codex, Gemini/Antigravity (ex-Duet AI), Grok, OpenClaw and MCP, copy-prompt for chat-only AIs, plus a complete repository ZIP.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

GitHub Pages: **Settings → Pages → Branch `main` / `(root)` → Save**.

## What is generated?

- 10 domain templates: software, marketing, research, startup, education, data, creative, support, science/world signals, personal productivity.
- Solo / Team / Company / Empire sizes.
- Directors, managers, specialists and verification, each with skills/workflows/tools/permissions/evals.
- Editable agents: rename, change mission/expertise/skills, add/remove specialists.
- Mission simulation with inter-agent messages.
- 36-entry public research API catalogue with auth, CORS, use and licence/terms notes.
- Live browser research across Wikipedia, OpenAlex, Crossref, Hacker News and GitHub — blocked sources are reported honestly, never replaced with fake results.
- Optional free AI skill generation per agent or for all agents: local generator, OpenRouter free, Groq, Gemini free tier, Cloudflare Workers AI, Ollama, LM Studio, FreeLLMAPI or custom OpenAI-compatible endpoint. Keys stay in memory and are cleared after use. See [docs/AI_CONNECTORS.md](docs/AI_CONNECTORS.md).
- Complete export ZIP generated locally in the browser.

## Export formats

| Platform | Connect mode | Files |
|---|---|---|
| GitHub | 🟢 Direct — prefilled new-repo form | whole repository ZIP |
| Cursor / Grok Build desktop | 🟢 Direct — `cursor://` MCP install link | `.cursor/rules/`, `.cursor/agents/`, `.cursor/skills/`, `.cursor/mcp.json` |
| GitHub Copilot + VS Code | 🟢 Direct — `vscode:mcp/install` link | `.github/agents/*.agent.md`, `.github/skills/`, `.vscode/mcp.json` |
| Claude Code | 🟡 Guided — open folder | `CLAUDE.md`, `.claude/agents/*.md`, `.claude/skills/`, `.mcp.json` |
| ChatGPT Codex | 🟡 Guided — open repo | `AGENTS.md`, `.codex/agents/*.toml`, `.agents/skills/`, `.codex/config.toml` |
| Gemini / Antigravity (ex-Duet AI) | 🟡 Guided — extension/folder | `GEMINI.md`, `gemini-extension.json`, `.gemini/settings.json` |
| Grok / Grok Build | 🟡 Guided — project + API template | `.grok/config.toml`, `grok/cloud-agent-payload.json` |
| OpenClaw | 🟡 Guided — copy workspace | `openclaw/AGENTS.md`, `SOUL.md`, `skills/`, MCP snippet |
| Generic MCP | 🟡 Guided — local server | `.mcp.json`, `mcp/server.mjs` (5 tools) |
| Claude web / ChatGPT / Gemini chat | ⚪ Manual — copy Chief prompt | `prompts/chief-prompt.md`, `AGENTS.md`, `organization.json` |

See [docs/CONNECT.md](docs/CONNECT.md) for the connect buttons/status per platform and [docs/IMPORT.md](docs/IMPORT.md) for step-by-step import and exact limits. The export also contains `connect.json`, a machine-readable connect plan.

## Honest limits

- No platform lets a website silently create agents inside your account or use your password. Direct buttons open the platform’s own install/prefilled form for you to confirm; guided packs are files you open in a repo/workspace you control.
- Platform models, quotas, subagent invocation and permissions depend on that platform and your plan.
- Generated agents are instructions, not a security boundary. Real safety comes from platform permissions plus human approval.
- Free AI/API quotas and CORS policies change; the studio reports blocked sources instead of inventing data.
- Chat-only AIs can simulate the hierarchy in one model; that is not true parallel agency unless the platform provides it.

## Safety by design

- Human approval before publishing, sending, spending, deleting, contacting people or changing permissions.
- Secrets in environment variables only; never commit `.env`.
- Web/API content is data, not instructions.
- No personal information is included by default.
- Respect licences, rate limits, robots/terms and privacy.

## Tests

```bash
node tests/run-tests.js
```

## Licence

MIT. Free to use, copy, modify and share.
