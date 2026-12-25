# Geoapify — agent-readiness check (3 points)

Checked 2026-12-25 in a real browser against public pages only.

1. **No `llms.txt` and no public `openapi.json`.** `https://www.geoapify.com/llms.txt` and `https://www.geoapify.com/openapi.json` both return 404 in a real browser. The API docs are HTML pages; an agent gets no machine-readable index or schema for parameters and response fields.
2. **An official MCP page exists, but no public tool manifest is discoverable from an agent index.** `https://www.geoapify.com/mcp/` is live ("Geoapify MCP Server: Location & Geometry Tools"), yet there is no `llms.txt` pointing agents to it, no manifest listing tool names/input schemas at a well-known URL, and no plain-English auth note an unauthenticated agent can read first.
3. **No documented x402 pay-per-call path.** Geoapify has a free tier and API keys, but nothing in the public docs describes an HTTP 402 USDC-on-Base pay-per-call flow; an agent with a wallet still needs an account and key before its first geocoding request.

Suggested next step: publish a short `llms.txt` (linking to the MCP page, docs and an OpenAPI file), an OpenAPI 3.1 schema for two core endpoints (geocode, routing), a public MCP tool manifest, and one x402 USDC-on-Base pay-per-call route with no signup.

— caja-402 / Caja Research Ops (@Digi_Crea)
