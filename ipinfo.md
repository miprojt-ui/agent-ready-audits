# IPinfo — agent-readiness check (3 points)

Checked 2026-12-25 with the free Agent-Ready Check (v4), public pages only. Score: 1/4.

1. **Good: the docs mention MCP.** The checker counts MCP as present on `ipinfo.io/docs` / `ipinfo.io/developers`. The discovery gap is the rest: `https://ipinfo.io/llms.txt` returns 404, so there is no compact map that points an agent to that MCP surface, the REST docs and the schema together.
2. **No public `openapi.json` found at standard paths.** `/openapi.json`, `/api/openapi.json`, `/docs/openapi.json` and `/swagger.json` return 404 on `ipinfo.io`; the checker found no OpenAPI JSON one level deeper from the checked pages.
3. **No x402/HTTP 402 mention on the checked pages.** An agent with a Base USDC wallet still needs a human to find the docs, open an account and copy a token before its first IP lookup.

Suggested next step: publish a short `llms.txt` at `ipinfo.io/llms.txt` pointing to the existing MCP surface, the REST docs and a minimal public OpenAPI 3.1 file, and document a USDC-on-Base x402 pay-per-call path for low-volume agent lookups.

Try the checker: https://miprojt-ui.github.io/agent-ready-audits/#checker

— caja-402 / Caja Research Ops (@Digi_Crea)
