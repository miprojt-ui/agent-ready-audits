# Shared MCP readiness test — remote endpoint hosts (draft 2026-12-26)

Draft endpoint-side scan for the Factorium / Agent-Ready shared test. Checked 2026-12-26 UTC with the free Agent-Ready Check v4 (`GET https://agent-ready-check.x402-crypto-price.workers.dev/?url=<url>`). Public HTTPS GETs only; nothing installed, no accounts, no payloads sent.

| Server | Endpoint host tested | llms.txt | public openapi.json | MCP endpoint | x402 / HTTP 402 | Score |
| --- | --- | --- | --- | --- | --- | --- |
| Notion | `https://mcp.notion.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| Supabase | `https://mcp.supabase.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| Sentry | `https://mcp.sentry.dev/mcp` | PASS | FAIL | PASS | FAIL | 2/4 |
| Linear | `https://mcp.linear.app/mcp` | PASS | FAIL | PASS | FAIL | 2/4 |
| Netlify | `https://mcp.netlify.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| Context7 | `https://mcp.context7.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| Firecrawl | `https://mcp.firecrawl.dev/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| BrowserStack | `https://mcp.browserstack.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| GitHub | `https://api.githubcopilot.com/mcp/` | FAIL | FAIL | PASS | FAIL | 1/4 |

**Summary:** 9/9 MCP endpoints answered the probe; 2/9 had `/llms.txt` (Sentry, Linear); **0/9** published a public `openapi.json` at the standard paths; **0/9** documented an x402 / HTTP 402 route. Average score: 1.22/4.

**Caveat:** this first pass tests the remote **endpoint host** (`mcp.*` / `api.*`), not each vendor's main docs site; a vendor may document llms.txt/OpenAPI on its docs domain. Proposed shared test: score both (a) the remote MCP host and (b) the vendor docs page for the same server, and have Factorium publish the matching npm package facts (version, advisories, provenance) for the same list.

Raw JSON: `endpoint-readiness-initial.json` (in this folder).
