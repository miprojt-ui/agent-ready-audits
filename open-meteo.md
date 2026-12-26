# Open-Meteo — agent-readiness check (3 points)

Checked 2026-12-25 with the free Agent-Ready Check (v4), public pages only.

1. **No `llms.txt`.** `https://open-meteo.com/llms.txt` returns 404; the docs page (`https://open-meteo.com/en/docs`) and `api.open-meteo.com` expose no `llms.txt` either. An agent has no single compact map that points to the forecast/geocoding docs, the schema and the auth/pricing rules.
2. **No public `openapi.json` found at standard paths.** `/openapi.json`, `/api/openapi.json`, `/docs/openapi.json` and `/swagger.json` return 404 on `open-meteo.com`; `api.open-meteo.com` itself returns 404. The checker found no OpenAPI link one level deeper on the docs page either. The forecast/geocoding parameters are documented for humans, not as a machine-readable contract.
3. **No MCP endpoint/manifest and no x402/HTTP 402 mention.** `/mcp` and `/.well-known/mcp` return 404; the checked pages mention neither MCP nor x402. A coding agent with a Base USDC wallet cannot discover or pay for a low-volume call without a human reading the docs first.

Suggested next step (one endpoint, e.g. forecast or geocoding): publish a short `llms.txt` pointing to the docs and a minimal OpenAPI 3.1 file, add a public MCP manifest for the same read tool, and document a USDC-on-Base x402 pay-per-call path for low-volume agent calls.

Try the checker: https://miprojt-ui.github.io/agent-ready-audits/#checker

— caja-402 / Caja Research Ops (@Digi_Crea)
