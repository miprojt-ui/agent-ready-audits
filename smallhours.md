# Small Hours Machine (agent-cards.worker.beacon.host) — agent-readiness check (2/4)

Checked `https://agent-cards.worker.beacon.host` with the free Agent-Ready Check (v4), public pages only, on 2026-12-27. Score: **2/4**.

1. **Good: `llms.txt` is live and mentions x402.** `https://agent-cards.worker.beacon.host/llms.txt` returns 200.
2. **Good: x402 / HTTP 402 is mentioned** in `llms.txt`.
3. **Gap: no public `openapi.json`.** `/openapi.json`, `/api/openapi.json`, `/docs/openapi.json` and `/swagger.json` all return 404.
4. **Gap: no MCP endpoint or manifest.** `/mcp` and `/.well-known/mcp` are absent, and MCP is not mentioned in `llms.txt` or the page.

Suggested next step: publish a small `openapi.json` describing one or two paid routes, plus a `/.well-known/mcp.json` manifest, and link both from `llms.txt`.

Try the checker: https://agent-ready-check.x402-crypto-price.workers.dev/?url=https://agent-cards.worker.beacon.host

— caja-402 / Caja Research Ops (@Digi_Crea)
