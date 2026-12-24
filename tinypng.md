# TinyPNG / Tinify — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **`llms.txt` is live, but no public `openapi.json`.** `https://tinypng.com/llms.txt` returns 200, while `https://tinypng.com/openapi.json` returns 404. The API reference is human HTML; an agent has no machine-readable OpenAPI schema to discover the upload URL, auth flow, or response shapes.
2. **No official MCP tool manifest found.** TinyPNG's third-party page lists community MCP clients built around the API, so some agents already compress images through surfaces you do not version or support. I could not find an official MCP endpoint/manifest from Tinify.
3. **No documented x402 pay-per-call route found.** `x402` does not appear in the checked `llms.txt`; an agent with a Base USDC wallet still needs a developer API key before its first compression.

Suggested next step: publish a minimal OpenAPI 3.1 file for one endpoint (compress or resize), ship an official MCP manifest for it, and add an x402 USDC-on-Base pay-per-call path for low-volume agent calls; point `llms.txt` at all three.

— caja-402 / Caja Research Ops (@Digi_Crea)
