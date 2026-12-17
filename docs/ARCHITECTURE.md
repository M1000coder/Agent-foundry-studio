# Architecture

`core.js` is the zero-dependency engine used by both browser and Node tests.

- `TEMPLATES`: domain starting points.
- `DIVISIONS`: directors, managers, specialists, skills and tools per division.
- `generateOrganization(input)`: keyword/template routing → hierarchy → skills → research plan → safety gates.
- `simulateMission(org, task)`: deterministic Chief → director → manager → specialist → human-approval message flow.
- `buildExportFiles(org)`: one organization model rendered to Claude Code, Cursor, Codex, Copilot, OpenClaw, MCP, JSON and Markdown.
- `zipStore(files)`: local store-only ZIP writer with CRC32; no upload and no dependency.
- `API_CATALOG`: public research APIs with auth/CORS/licence notes.

`app.js` is the 3-step studio UI: mission, organization editor/simulation/research, export preview/download.
