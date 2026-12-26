# Browserbase — agent-readiness check (3/4)

Checked 2026-12-26 with the free Agent-Ready Check (v4), public pages only. Score: **3/4**.

1. **Good: `llms.txt` is live and mentions MCP + x402.** `https://www.browserbase.com/llms.txt` returns 200; `browserbase.com/mcp` answers 200 on the site.
2. **Good: x402 / HTTP 402 is mentioned** in `llms.txt`.
3. **One gap: no public OpenAPI file.** `/openapi.json` (and the other standard paths) redirect to `/sign-in` (HTTP 307) instead of serving a public OpenAPI 3.1 document (HTTP 200). A public `openapi.json` for one core route would complete 4/4.

Suggested next step: publish a minimal public `openapi.json` (no auth) for one Browserbase route and link it from `llms.txt`.

Try the checker: https://miprojt-ui.github.io/agent-ready-audits/#checker

— caja-402 / Caja Research Ops (@Digi_Crea)
