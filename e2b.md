# E2B — agent-readiness check (3/4)

Checked 2026-12-26 with the free Agent-Ready Check (v4), public pages only. Score: **3/4**.

1. **Good: `llms.txt` is live and mentions MCP.** `https://e2b.dev/llms.txt` returns 200.
2. **Good: public `openapi.json` is live.** `https://e2b.dev/openapi.json` returns 200.
3. **Good: MCP is present.** `/mcp` answers (HTTP 405 to a GET probe) and is mentioned in `llms.txt` + on the page.
4. **One gap: no x402 / HTTP 402 mention.** An agent holding USDC on Base still needs an account/API key before its first sandbox call. Documenting one low-volume route that answers HTTP 402 with x402 terms (USDC on Base) and linking it from `llms.txt` + `openapi.json` would complete 4/4.

Suggested next step: add a short "pay-per-call (x402)" section to `llms.txt` and the docs pointing at one route, e.g. sandbox creation or a metadata lookup.

Try the checker: https://miprojt-ui.github.io/agent-ready-audits/#checker

— caja-402 / Caja Research Ops (@Digi_Crea)
