# Connect your organization to your agentic AI

Honest rule: no website can silently create agents inside your account or use your password. “Direct” means a one-click install link or prefilled form that the platform asks you to confirm. “Guided” means download the config, open the platform, few clicks. “Manual” means copy the Chief prompt / upload files; chat-only AIs simulate the hierarchy in one model.

## 🐙 GitHub repository — direct

Create the repo that every other tool opens. The button pre-fills name + description; you confirm, then upload the ZIP contents or push with git.

Open: https://github.com/new
Docs: https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository
Files: `README.md`, `AGENTS.md`, `organization.json`

Steps:
1. Click “Open GitHub (prefilled)” and confirm Create repository (empty, no README).
2. Download the complete ZIP here, unzip it.
3. Upload the unzipped files (Add file → Upload files) or push with git/gh.
4. Open that repo in Claude Code, Cursor, Codex, Copilot, Grok Build or Gemini.

Limit: GitHub cannot import a ZIP from a link; upload/push is one manual step. Never commit secrets.

## 🖱️ Cursor / Grok Build desktop — direct

One-click MCP install link (Cursor asks you to confirm), plus .cursor/rules, .cursor/agents, .cursor/skills and .cursor/mcp.json in the export.

Open: https://cursor.com/marketplace
Docs: https://grok.com/help/customization/mcp
Files: `.cursor/mcp.json`, `.cursor/rules/agent-foundry.mdc`, `.cursor/agents/`, `.cursor/skills/`

Steps:
1. Download the Cursor pack ZIP and unzip it into your project folder.
2. Click “Install MCP in Cursor” — Cursor opens and asks you to confirm.
3. Open the project; rules/agents/skills load from .cursor/.
4. Ask Chief to plan and delegate.

Limit: The install link points at mcp/server.mjs inside your project, so unzip the pack first. Cursor/Grok Build plans and features vary.

## 🧑‍✈️ GitHub Copilot + VS Code — direct

One-click VS Code MCP install link, plus .github/agents/*.agent.md, .github/skills, copilot-instructions and .vscode/mcp.json.

Open: https://github.com/copilot/agents
Docs: https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-custom-agents
Files: `.github/agents/`, `.github/skills/`, `.github/copilot-instructions.md`, `.vscode/mcp.json`

Steps:
1. Push/unzip the pack into a GitHub repo or local folder.
2. Click “Install MCP in VS Code” and confirm trust.
3. Open Copilot Chat, pick a custom agent from the agents dropdown.
4. Ask Chief to plan; approve risky actions yourself.

Limit: Custom agents/MCP availability depends on Copilot plan, org policy and surface. Local MCP servers run code on your machine — review before trusting.

## 🟠 Claude Code — guided

CLAUDE.md + .claude/agents/*.md subagents + .claude/skills + .mcp.json. Open the folder and Claude Code reads the hierarchy.

Open: https://code.claude.com/docs
Docs: https://code.claude.com/docs
Files: `CLAUDE.md`, `.claude/agents/`, `.claude/skills/`, `.mcp.json`

Steps:
1. Download the Claude Code pack ZIP, unzip into a folder/repo.
2. Open that folder in Claude Code and sign in there (never here).
3. Approve the project MCP server if asked.
4. Ask: “Chief, plan this mission and assign divisions.”

Limit: No web link can install agents into your Claude account; files in a folder you control are the official route. Models/quotas depend on your plan.

## 🟢 ChatGPT Codex — guided

AGENTS.md + .codex/agents/*.toml + .agents/skills + .codex/config.toml MCP. Open the repo in Codex.

Open: https://learn.chatgpt.com/docs/customization/overview
Docs: https://learn.chatgpt.com/docs/customization/overview
Files: `AGENTS.md`, `.codex/agents/`, `.agents/skills/`, `.codex/config.toml`

Steps:
1. Download the Codex pack ZIP, unzip into a repo.
2. Open the repo in Codex (CLI/IDE/cloud) and sign in there.
3. Ask Codex to assign the named agents to independent tasks.
4. Review diffs before merging.

Limit: Subagent behaviour and model access depend on Codex surface/plan. ChatGPT chat alone only simulates the hierarchy.

## ♊ Gemini / Antigravity (ex-Duet AI) — guided

GEMINI.md + gemini-extension.json (MCP + context) + .agents/skills. Duet AI was renamed Gemini; use Gemini CLI/Antigravity or AI Studio.

Open: https://aistudio.google.com/docs/coding-agents
Docs: https://google-gemini.github.io/gemini-cli/docs/extensions/getting-started-extensions.html
Files: `GEMINI.md`, `gemini-extension.json`, `.gemini/settings.json`, `.agents/skills/`

Steps:
1. Download the Gemini pack ZIP, unzip into a folder.
2. Open it with Gemini CLI / Antigravity, or link the extension: gemini extensions link .
3. Sign in inside Google’s tool, never here.
4. Ask Chief to plan and delegate.

Limit: Google renamed Duet AI to Gemini and moved consumer tiers around; check current eligibility/free limits in Google’s docs.

## 𝕏 Grok / Grok Build — guided

.grok/config.toml MCP + .cursor/rules/skills (read by Grok Build) + a Cloud Agents API payload template with custom subagents.

Open: https://grok.com/help/customization/mcp
Docs: https://docs.grok.com/build/agents-window/learn/customizing-agents
Files: `.grok/config.toml`, `.cursor/rules/`, `.cursor/skills/`, `grok/cloud-agent-payload.json`

Steps:
1. Download the Grok pack ZIP, unzip into your project.
2. Open the project in Grok Build; MCP servers load from .grok/config.toml / .cursor/mcp.json.
3. Or send grok/cloud-agent-payload.json to the Cloud Agents API with your own xAI key.
4. Ask Chief to plan; approve tool use.

Limit: Cloud Agents API is beta and needs your own xAI account/key; this studio never asks for your password. Grok chat alone only simulates the hierarchy.

## 🦞 OpenClaw — guided

openclaw/ workspace: AGENTS.md, SOUL.md, IDENTITY.md, TOOLS.md, USER.md + skills/*/SKILL.md + MCP config snippet.

Open: https://docs.openclaw.ai
Docs: https://docs.openclaw.ai
Files: `openclaw/AGENTS.md`, `openclaw/SOUL.md`, `openclaw/skills/`, `openclaw/mcp-config.json`

Steps:
1. Download the OpenClaw pack ZIP.
2. Copy openclaw/ contents into your OpenClaw workspace (default ~/.openclaw/workspace).
3. Add the MCP snippet to your OpenClaw config if you want the organization tools.
4. Start a session and ask Chief to plan.

Limit: Channels, memory, tools and permissions are configured in OpenClaw itself, not by Markdown files.

## 💬 Claude web / Projects — manual

Copy the Chief prompt or upload AGENTS.md + organization.json into a Project. One model simulates the hierarchy.

Open: https://code.claude.com/docs
Docs: https://code.claude.com/docs
Files: `prompts/chief-prompt.md`, `AGENTS.md`, `organization.json`

Steps:
1. Click “Copy Chief prompt”.
2. Open Claude, create/open a Project, paste the prompt (or upload AGENTS.md).
3. Give one mission sentence.

Limit: Chat-only: no true parallel subagents, no file execution unless the platform provides tools/connectors.

## 💬 ChatGPT — manual

Copy the Chief prompt or upload AGENTS.md + organization.json. For real agents/files, use Codex with the repo.

Open: https://learn.chatgpt.com/docs/customization/overview
Docs: https://learn.chatgpt.com/docs/customization/overview
Files: `prompts/chief-prompt.md`, `AGENTS.md`, `organization.json`

Steps:
1. Click “Copy Chief prompt”.
2. Open ChatGPT, paste it, then give your mission.
3. For execution, switch to the Codex card with the GitHub repo.

Limit: Chat-only simulation; custom GPT/agent creation stays inside your OpenAI account and plan.

## ✨ Gemini chat / AI Studio — manual

Copy the Chief prompt into Gemini/AI Studio, or use the Gemini CLI/Antigravity card for real files and MCP.

Open: https://aistudio.google.com/docs/coding-agents
Docs: https://aistudio.google.com/docs/coding-agents
Files: `prompts/chief-prompt.md`, `GEMINI.md`, `organization.json`

Steps:
1. Click “Copy Chief prompt”.
2. Open Gemini or AI Studio and paste it.
3. Give one mission sentence.

Limit: Chat-only simulation unless you use Gemini CLI/Antigravity with the exported folder.

## 🔌 Generic MCP client — guided

Zero-dependency local MCP server: list_agents, get_agent, list_skills, research_plan, simulate_mission.

Open: https://modelcontextprotocol.io
Docs: https://modelcontextprotocol.io
Files: `.mcp.json`, `mcp/server.mjs`, `organization.json`

Steps:
1. Download the MCP pack ZIP, unzip it.
2. Point your MCP client at .mcp.json, or run: node mcp/server.mjs
3. Approve the server in your client and call list_agents.

Limit: MCP exposes organization data/tools; the client model still does reasoning and execution. Review any local server before trusting it.

## One-click links generated by the studio

- GitHub: prefilled https://github.com/new form (name + description), you confirm creation.
- Cursor / Grok Build desktop: cursor:// MCP install link carrying the local stdio config {command: node, args: [mcp/server.mjs]} base64-encoded; Cursor asks you to confirm.
- VS Code / Copilot: vscode:mcp/install link carrying the same config as URL-encoded JSON; VS Code asks you to review/trust.
- Every card also offers: open platform, download a per-platform pack ZIP, copy the Chief prompt, official docs.

The exported repository contains connect.json (machine-readable plan) and docs/CONNECT.md (plan for that specific organization).
