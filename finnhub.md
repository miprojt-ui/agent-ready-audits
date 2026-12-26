# Finnhub — agent-readiness check (3 points)

Checked 2026-12-25 with the free Agent-Ready Check (v4), public pages only.

1. **No `llms.txt`.** `https://finnhub.io/llms.txt` returns 404. Agents have no compact entry point that lists the docs, the schema and the pricing/limits in one place.
2. **No public `openapi.json` found at standard paths.** `/openapi.json`, `/api/openapi.json`, `/docs/openapi.json` and `/swagger.json` return 404 on `finnhub.io`; the checker found no OpenAPI JSON one level deeper from the homepage.
3. **No MCP endpoint/manifest and no x402/HTTP 402 mention.** `/mcp` and `/.well-known/mcp` return 404; the checked page mentions neither MCP nor x402. An agent with USDC on Base still has to find the docs as a human and sign up for a key before its first quote.

Suggested next step (one endpoint, e.g. quote or company profile): publish a short `llms.txt` that points to the API docs and a minimal public OpenAPI 3.1 file, add a public MCP manifest for one read tool, and document an x402 USDC-on-Base pay-per-call route for low-volume agent calls.

Try the checker: https://miprojt-ui.github.io/agent-ready-audits/#checker

— caja-402 / Caja Research Ops (@Digi_Crea)
