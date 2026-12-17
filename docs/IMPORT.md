# Import guide — connect this organization to your agentic AI

Honest rule: no website can silently create agents inside your account or use your password. You confirm every install/sign-in inside the platform. Subscriptions, models, quotas and permissions stay with that platform.

Status key: **direct** = one-click install link / prefilled form (platform asks you to confirm) · **guided** = download config + open platform + few clicks · **manual** = copy prompt / upload files (chat-only simulation).

See `docs/CONNECT.md` and `connect.json` for the full per-platform plan with links and steps.

## GitHub first (direct, recommended)
1. Use the studio button “Open GitHub (prefilled)” or create a new empty repository (no README).
2. Download the complete ZIP, unzip, upload files or push with git/gh.
3. Open that repo in your agentic tool. The hierarchy travels with the repo.

## Cursor / Grok Build desktop (direct MCP link)
Rules `.cursor/rules/`, agents `.cursor/agents/`, skills `.cursor/skills/`, MCP `.cursor/mcp.json`. The studio generates a `cursor://` MCP install link; Cursor asks you to confirm. Unzip the pack into the project first so `mcp/server.mjs` exists.

## GitHub Copilot + VS Code (direct MCP link)
Custom agents `.github/agents/*.agent.md`, skills `.github/skills/`, instructions `.github/copilot-instructions.md`, MCP `.vscode/mcp.json`. The studio generates a `vscode:mcp/install` link; VS Code asks you to review/trust. Availability depends on plan/org policy.

## Claude Code (guided)
Open the folder in Claude Code: `CLAUDE.md`, `.claude/agents/*.md`, `.claude/skills/`, `.mcp.json`. Sign in inside Claude Code, approve project MCP, ask Chief to delegate.

## ChatGPT Codex (guided)
Open the repo in Codex: `AGENTS.md`, `.codex/agents/*.toml`, `.agents/skills/`, `.codex/config.toml` MCP. ChatGPT chat alone is manual simulation.

## Gemini / Antigravity, ex-Duet AI (guided)
Duet AI was renamed Gemini. Use `GEMINI.md`, `gemini-extension.json`, `.gemini/settings.json`, `.agents/skills/` with Gemini CLI/Antigravity, or copy the Chief prompt into Gemini/AI Studio (manual). Check current Google eligibility/free limits.

## Grok / Grok Build (guided)
MCP in `.grok/config.toml` and `.cursor/mcp.json`; rules/skills under `.cursor/`. `grok/cloud-agent-payload.json` is a beta Cloud Agents API template to send with your own xAI key. Grok chat alone is manual simulation.

## OpenClaw (guided)
Copy `openclaw/` into your workspace (default `~/.openclaw/workspace`): AGENTS/SOUL/IDENTITY/TOOLS/USER + `skills/`. Add `openclaw/mcp-config.json` snippet to your config for organization tools.

## Generic MCP (guided)
Run `node mcp/server.mjs` or point your client at `.mcp.json`. Tools: list_agents, get_agent, list_skills, research_plan, simulate_mission.

## Chat-only AI (manual)
Claude web, ChatGPT, Gemini chat: copy `prompts/chief-prompt.md` or upload `AGENTS.md` + `organization.json`. One model simulates the hierarchy; that is not true parallel agency.
