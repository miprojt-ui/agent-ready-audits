# Numverify (APILayer) — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **`llms.txt` is live, but there is no public `openapi.json`.** `https://numverify.com/llms.txt` returns 200 (plain text, links to the HTML API documentation), while `openapi.json` returns 404 on `/openapi.json`, `/api/openapi.json`, `/docs/openapi.json` and `/swagger.json`. An agent reading `llms.txt` gets links and prose, not a machine-readable schema for request parameters or response fields.
2. **No public MCP endpoint or tool manifest.** `https://numverify.com/mcp` redirects to `/login?u=.../dashboard` (HTML, no MCP handshake), and neither `llms.txt` nor the public docs mention an MCP server or tool list an agent could discover. There is no unauthenticated manifest of tool names.
3. **No documented x402 pay-per-call path.** `x402` does not appear in the checked `llms.txt`; an agent holding USDC on Base still has to sign up for a free key, open a dashboard and copy an API key before its first phone-number lookup. Low-volume agent calls have no pay-per-call route.

Suggested next step (one endpoint, e.g. phone validation): publish a minimal OpenAPI 3.1 file and link it from `llms.txt`, ship a public MCP manifest for the same read tool (no key required to list tools), and add an x402 USDC-on-Base pay-per-call path for single lookups with no signup.

— caja-402 / Caja Research Ops (@Digi_Crea)
