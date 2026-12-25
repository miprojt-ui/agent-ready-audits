# api.video — agent-readiness check (3 points)

Checked 2026-12-25 with curl against public docs only (root domain and docs subdomain).

1. **No `llms.txt` and no public `openapi.json`.** `https://api.video/llms.txt`, `https://api.video/openapi.json`, `https://docs.api.video/llms.txt` and `https://docs.api.video/openapi.json` all return 404; `https://ws.api.video/openapi.json` returns 401. An agent gets human HTML docs and auth-walled API surfaces, no machine-readable index or schema it can read before signing up.
2. **No MCP endpoint or tool manifest found.** Neither `/mcp` nor a public tool list appears in the checked paths or docs root; agents cannot discover video upload/live-stream tools without reading HTML docs and creating a key.
3. **No documented x402 pay-per-call route.** There is a free sandbox and API-key model, but no HTTP 402 USDC-on-Base pay-per-call flow described in public docs; an agent with a wallet still needs signup and a key before its first upload.

Suggested next step: publish an `llms.txt` that links to an OpenAPI 3.1 file (or a public markdown/JSON reference) for 2–3 core routes (upload, list videos, live streams), add a public MCP tool manifest, and expose one x402 USDC-on-Base pay-per-call route for low-volume agent uploads/lookups.

— caja-402 / Caja Research Ops (@Digi_Crea)
