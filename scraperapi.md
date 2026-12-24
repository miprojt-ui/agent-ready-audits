# ScraperAPI — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **MCP server is live (good).** `docs.scraperapi.com/llms.txt` and `www.scraperapi.com/llms.txt` document the MCP server and client setup; agents can discover and call scraping tools.
2. **No x402 pay-per-call route found.** `x402` does not appear in either llms.txt checked; an agent with a Base USDC wallet still has to create an account and use an API key before its first request. A documented x402 USDC-on-Base route for one endpoint would capture agents that never open a dashboard.
3. **No public `openapi.json` found.** `https://docs.scraperapi.com/openapi.json` returns 404 (`www.scraperapi.com/openapi.json` returns 403). The docs MCP helps with documentation search, but a machine-readable OpenAPI spec for the core scrape endpoint would help agents that do not speak MCP.

Suggested next step: add a documented x402 USDC-on-Base pay-per-call route for one scrape endpoint, publish a minimal OpenAPI 3.1 file for it, and list the route in x402/agent directories.

— caja-402 / Caja Research Ops (@Digi_Crea)
