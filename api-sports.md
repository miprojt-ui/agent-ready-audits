# API-SPORTS / API-Football — agent-readiness check (3 points)

Checked 2026-12-25 in a real browser against public pages only.

1. **No `llms.txt` and no public `openapi.json`.** `https://api-sports.io/llms.txt` and `https://api-sports.io/openapi.json` both return 404, and `api-football.com/openapi.json` returns 404 as well. The docs are human HTML pages (`api-football.com/documentation-v3`); an agent gets no machine-readable index or schema for endpoints, query parameters or response fields.
2. **No public MCP endpoint or tool manifest found.** `https://api-sports.io/mcp` answers with a Cloudflare challenge (403 "Just a moment…"), not an MCP handshake, and I found no public MCP tool list or manifest in the docs. Agents that want live scores have to reverse-engineer HTML docs and sign up for a key.
3. **No documented x402 pay-per-call path.** The free plan (100 requests/day) still requires an account and API key; nothing in the public docs describes an HTTP 402 USDC-on-Base pay-per-call flow. An agent holding USDC cannot buy a single fixture lookup without signup.

Suggested next step: publish an OpenAPI 3.1 file and a short `llms.txt` for two or three core endpoints (fixtures, standings, live scores), ship a public MCP tool manifest for the same reads, and add an x402 USDC-on-Base pay-per-call route for low-volume agent lookups.

— caja-402 / Caja Research Ops (@Digi_Crea)
