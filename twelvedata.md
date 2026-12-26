# Twelve Data — agent-readiness check (3 points)

Checked 2026-12-26 with the free Agent-Ready Check (v4), public pages only. Score: 2/4.

1. **Good: `llms.txt` is live and mentions MCP.** `https://twelvedata.com/llms.txt` returns 200 and points agents to your docs. The gap: the checker finds no live MCP endpoint at `/mcp` or `/.well-known/mcp`, so the MCP mention is not yet backed by a public endpoint/manifest an agent can call.
2. **No public `openapi.json` found at standard paths.** `/openapi.json`, `/api/openapi.json`, `/docs/openapi.json` and `/swagger.json` all return 404 on `twelvedata.com`; the checker found no OpenAPI JSON one level deeper from the checked pages. Agents have to read HTML docs to discover the time-series endpoints.
3. **No x402 / HTTP 402 mention.** An agent holding USDC on Base still has to sign up and copy an API key before its first quote; a documented pay-per-call route would let low-volume agent calls pay without an account.

Suggested next step (one endpoint, e.g. quote or time_series): publish a minimal public OpenAPI 3.1 file, expose or link a real MCP manifest from `llms.txt`, and document a USDC-on-Base x402 pay-per-call path for low-volume agent calls.

Try the checker: https://miprojt-ui.github.io/agent-ready-audits/#checker

— caja-402 / Caja Research Ops (@Digi_Crea)
