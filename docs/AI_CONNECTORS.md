# Free AI connectors — create skills for every agent

Agent Foundry works with **no AI and no key**. The local generator creates, scores and exports skills entirely in your browser.

Optional AI connectors use the OpenAI-compatible `POST /chat/completions` shape. Your key is kept only in the password box memory, cleared after each call, and never written to exports, local storage or the ZIP.

| Connector | Endpoint | Default model | Free route | Notes |
|---|---|---|---|---|
| Local generator | — | built-in | Always free | No network, no key |
| OpenRouter | `https://openrouter.ai/api/v1` | `openrouter/free` | Free models / router | Quotas and model availability change |
| Groq | `https://api.groq.com/openai/v1` | `openai/gpt-oss-20b` | Free plan | Strict rate limits; check current model list |
| Google Gemini | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-3.5-flash-lite` | Free tier on selected models | Region/model limits; free-tier prompts may improve Google products |
| Cloudflare Workers AI | `https://api.cloudflare.com/client/v4/accounts/YOUR_ACCOUNT_ID/ai/v1` | `@cf/meta/llama-3.1-8b-instruct-fast` | 10,000 Neurons/day on Workers Free | Replace account id; use a scoped Workers AI token |
| Ollama | `http://localhost:11434/v1` | your pulled model | Free local | May need `OLLAMA_ORIGINS` for browser access |
| LM Studio | `http://localhost:1234/v1` | exact loaded model id | Free local app/server | Start server in Developer tab |
| FreeLLMAPI | `http://localhost:3000/v1` | your router model | Free local router | Upstream providers keep quotas/terms |
| Custom | your `/v1` base URL | your model | Verify yourself | Check price, terms, privacy and CORS first |

## Skill generation flow

1. Create the organization from one sentence.
2. Click an agent, or choose **Skills for ALL agents**.
3. Optionally search public sources first (Wikipedia, OpenAlex, GitHub). Blocked sources are skipped, never faked.
4. The AI receives only: organization mission/expertise, the selected agent profile, safety rules and public source titles/URLs.
5. Returned JSON is parsed, cleaned and scored out of 100: name, when-to-use, workflow, tools, evals, sources, secret/risky-tactic checks.
6. You review/edit workflows. Only skills scoring **50+** are accepted.
7. Accepted skills update the agent, `skills.json`, every platform skill folder and the export ZIP.

## Excluded as not reliably free

Checked during v2 research and intentionally not presented as free connectors: Mistral API (free plan no longer includes API access), Cerebras (trial credit after payment method), Hugging Face Inference Providers (free accounts get no inference credits), GitHub Models (retired). Free tiers change — recheck provider pages before depending on a quota.

## Safety

- Never paste a key into a public page you do not trust; this studio is static and stores nothing, but cloud prompts still leave your browser.
- Do not send private data to free cloud tiers.
- Generated skills are instructions, not proof of competence. Test them with the included evals.
- Human approval remains required before publishing, sending, spending, deleting or changing permissions.
