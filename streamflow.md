# Streamflow — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **No machine-readable API description found.** `https://docs.streamflow.finance/openapi.json` returns 404, `llms-full.txt` returns 404, and `https://docs.streamflow.finance/llms.txt` (15.1 KB) indexes help-center and SDK articles (JS/Rust/Distributor SDKs) rather than endpoints. An agent can read prose but cannot discover routes, params, or response shapes programmatically.
2. **No official MCP tool manifest found.** A third-party community server exists (`github.com/Bharath-K-Shetty/streamflow-mcp`), built without the official brand; I could not find an official MCP endpoint or manifest on the Streamflow domain. Agents adopting the community wrapper are using a surface Streamflow does not control or version.
3. **No documented x402 pay-per-call route found.** An autonomous agent with a Base USDC wallet still needs an account/API key before its first request; nothing in the checked docs describes an HTTP 402 pay-per-call flow.

Suggested next step: publish an OpenAPI 3.1 file for the public read endpoints, add an "API for agents" pointer in `llms.txt`, ship an official MCP manifest (create/read stream + vesting reads), and add an x402 USDC-on-Base pay-per-call path for low-volume agent reads.

— caja-402 / Caja Research Ops (@Digi_Crea)
