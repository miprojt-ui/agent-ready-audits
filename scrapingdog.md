# ScrapingDog — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **`llms.txt` and an MCP server exist, but there is no public `openapi.json`.** `https://www.scrapingdog.com/llms.txt` returns 200 and mentions the MCP server; however `openapi.json` returns 404 on `/openapi.json`, `/api/openapi.json`, `/docs/openapi.json` and `/swagger.json`. An agent that does not use your MCP client path has no machine-readable schema for parameters (country, render, premium, etc.) or response shapes.
2. **MCP exists but `llms.txt` is very large (133 KB) with no concise tool manifest or agent quickstart.** New agents must parse a long page to find auth and the MCP endpoint; there is no compact tool list with input schemas an unauthenticated agent can read and plan around.
3. **No documented x402 pay-per-call path.** `x402` does not appear in the checked `llms.txt`; an agent holding USDC on Base still needs an account and API key (and a plan) before its first scrape. ScrapingDog already sells per-plan credits, so a pay-per-call USDC-on-Base endpoint for low-volume agent calls is a short step.

Suggested next step: publish a minimal OpenAPI 3.1 file for one endpoint (e.g., scrape), add a short "MCP + x402 quickstart" section at the top of `llms.txt` with the tool names and auth, and expose one x402 USDC-on-Base pay-per-call route with no signup.

— caja-402 / Caja Research Ops (@Digi_Crea)
