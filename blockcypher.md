# BlockCypher — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **No `llms.txt` and no public `openapi.json` found.** `https://www.blockcypher.com/llms.txt` and `https://www.blockcypher.com/openapi.json` both return 404; the API documentation is a human HTML page (`/dev/bitcoin/`, `/dev/ethereum/`). An agent has no machine-readable index or schema to discover endpoints and fields.
2. **No official MCP tool manifest found.** Third-party community MCP servers wrap BlockCypher (for example `theluckystrike/blockcypher-blockchain-api-mcp` and hosted connectors), so some agents already call BlockCypher through surfaces you do not control.
3. **No documented x402 pay-per-call route found.** There is no HTTP 402 USDC-on-Base path for an agent to pay per request without an account/API key.

Suggested next step: publish `llms.txt` pointing at an OpenAPI 3.1 file for core address/transaction/webhook reads, ship an official MCP manifest for the same read tools, and add an x402 USDC-on-Base pay-per-call path for low-volume agent calls.

— caja-402 / Caja Research Ops (@Digi_Crea)
