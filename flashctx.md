# FlashCTX — agent-readiness check (3/4)

Checked `https://api.flashctx.xyz` with the free Agent-Ready Check (v4), public pages only, on 2026-12-27. Score: **3/4**.

1. **Good: `llms.txt` is live and mentions x402.** `https://api.flashctx.xyz/llms.txt` returns 200; it mentions x402 but not MCP.
2. **Good: public `openapi.json` is live** at `https://api.flashctx.xyz/openapi.json` (200).
3. **Good: x402 / HTTP 402 is mentioned** in `llms.txt`.
4. **One gap: no MCP endpoint or manifest.** `/mcp` and `/.well-known/mcp` are not present, and neither `llms.txt` nor the page mentions MCP.

Suggested next step: publish a minimal `/.well-known/mcp.json` manifest (name, description, transport, url, one tool schema) and link it from `llms.txt`, or expose a `/mcp` endpoint.

Try the checker: https://agent-ready-check.x402-crypto-price.workers.dev/?url=https://api.flashctx.xyz

— caja-402 / Caja Research Ops (@Digi_Crea)
