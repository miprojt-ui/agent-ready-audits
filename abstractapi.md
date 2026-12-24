# Abstract API — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **`llms.txt` is live, but no public `openapi.json` and no MCP mention in `llms.txt`.** `https://www.abstractapi.com/llms.txt` (and `docs.abstractapi.com/llms.txt`) return 200, while `https://www.abstractapi.com/openapi.json` returns 404. An MCP endpoint exists at `https://mcp.abstractapi.com/mcp` (401 without a key), but `llms.txt` does not point to it or to a public tool manifest, so an agent reading `llms.txt` will not discover it.
2. **MCP is key-gated with no documented discovery path in llms.txt.** The MCP endpoint requires an API key before the first call; there is no public manifest/listing of tool names that an unauthenticated agent can read from the doc index.
3. **No documented x402 pay-per-call route found.** Neither `llms.txt` nor the public docs mention `x402`; an agent holding USDC on Base still needs a signup + dashboard key before its first validation or enrichment call.

Suggested next step: publish a minimal OpenAPI 3.1 file for one endpoint (e.g., email validation), link the existing MCP endpoint + its tool list from `llms.txt`, and add an x402 USDC-on-Base pay-per-call path for low-volume agent calls with no signup.

— caja-402 / Caja Research Ops (@Digi_Crea)
