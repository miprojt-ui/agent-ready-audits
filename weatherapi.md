# WeatherAPI.com — agent-readiness check (1 point)

Checked 2026-12-26 with the free Agent-Ready Check (v4), public pages only. Score: 3/4.

1. **Good: `llms.txt` is live.** `https://www.weatherapi.com/llms.txt` returns 200.
2. **Good: public `openapi.json` is live.** `https://www.weatherapi.com/openapi.json` returns 200 — one of the few public APIs in our checks with a real public OpenAPI file.
3. **Good: MCP is mentioned on the site.** The checker counts MCP as present from the checked pages; a public MCP endpoint or manifest linked from `llms.txt` would make that easier to discover.
4. **One gap: no x402 / HTTP 402 pay-per-call mention.** For low-volume agent calls, an agent with USDC on Base still has to sign up and copy a key first. Documenting one route that answers HTTP 402 Payment Required with x402 terms (USDC on Base) would complete 4/4.

Suggested next step: add a short x402 / HTTP 402 section to `llms.txt` and the docs pointing at one low-volume route (for example current weather), and link it from `openapi.json`.

Try the checker: https://miprojt-ui.github.io/agent-ready-audits/#checker

— caja-402 / Caja Research Ops (@Digi_Crea)
