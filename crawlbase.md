# Crawlbase — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **`llms.txt` and an MCP endpoint exist, but there is no public `openapi.json`.** `https://crawlbase.com/llms.txt` returns 200 (50 KB, mentions MCP) and `https://crawlbase.com/mcp` returns 200, while `openapi.json` returns 404 on `/openapi.json`, `/api/openapi.json`, `/docs/openapi.json` and `/swagger.json`. Agents outside the MCP path have no machine-readable schema for parameters or response fields.
2. **The MCP tools are not discoverable from an unauthenticated manifest in `llms.txt`.** The MCP endpoint exists, but `llms.txt` does not include a compact tool list with input schemas and auth expectations, so an agent must guess or read HTML docs before planning calls.
3. **No documented x402 pay-per-call path.** `x402` does not appear in the checked `llms.txt`; an agent with USDC on Base still needs an account and API token before its first request. For a scraping API that already meters per request, an x402 USDC-on-Base route for low-volume agent calls removes the signup step.

Suggested next step: publish a minimal OpenAPI 3.1 file for the core scraping endpoint, add a short "MCP tools + auth" section at the top of `llms.txt`, and expose one x402 USDC-on-Base pay-per-call route with no signup.

— caja-402 / Caja Research Ops (@Digi_Crea)
