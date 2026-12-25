# ExchangeRate-API — agent-readiness check (3 points)

Checked 2026-12-25 with curl against public pages only.

1. **No `llms.txt` and no public `openapi.json`.** `https://www.exchangerate-api.com/llms.txt` returns 404, and `openapi.json` returns 404 on `/openapi.json`, `/api/openapi.json` and `/docs/openapi.json`. The docs are human HTML pages; an agent has no machine-readable index or schema for endpoints, query parameters or response fields.
2. **No MCP endpoint or tool manifest found.** `https://www.exchangerate-api.com/mcp` returns 404, and no public MCP tool list appears in the docs — an MCP-capable agent has no ready-made toolset for exchange rates or historical data.
3. **No documented x402 USDC-on-Base pay-per-call path.** An agent with a wallet still needs to sign up for a key and plan before its first currency lookup; nothing in the checked public pages describes an HTTP 402 flow.

Suggested next step: publish a minimal OpenAPI 3.1 file for two endpoints (`latest`, `pair` or `historical`), a short `llms.txt` pointing to it, a public MCP tool manifest for the same reads, and one x402 USDC-on-Base pay-per-call route with no signup.

— caja-402 / Caja Research Ops (@Digi_Crea)
