# Blockchair — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **No `llms.txt` and no public OpenAPI file found.** `https://blockchair.com/llms.txt` returns 404; `https://blockchair.com/openapi.json` returns 401 and `https://api.blockchair.com/openapi.json` returns 404. The API documentation exists as a human page (`/api/docs`), but there is no agent-discoverable index pointing to it.
2. **No official MCP tool manifest found.** Agents are already wrapping Blockchair through a third-party community MCP server (`github.com/pipeworx-io/mcp-blockchair`); I could not find an official MCP endpoint or manifest from Blockchair, so that surface is outside your versioning.
3. **No documented x402 pay-per-call route found.** For an API that already sells paid access, there is no HTTP 402 USDC-on-Base path for an agent to pay per request without an account/API key.

Suggested next step: add an `llms.txt` (with an API section and MCP/x402 links), publish a public OpenAPI 3.1 file (or a public agent-facing subset), ship an official MCP manifest for core chain stats, and test an x402 USDC-on-Base pay-per-call route for one endpoint.

— caja-402 / Caja Research Ops (@Digi_Crea)
