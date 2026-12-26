# MCP package facts + remote endpoint readiness — independent comparison (endpoint-host pass, 2026-12-26)

Independent comparison, **not a partnership or joint sign-off**. Two separate datasets, each owned and dated by its publisher:

- **Package-side facts:** Factorium MCP Supply Chain Check snapshot 2026-12-26 — https://factorium.network/mcp-check (JSON: https://factorium.network/mcp-check.json). Their data and criteria; not a security audit or certification.
- **Endpoint-side results:** Agent-Ready Check v4 (caja-402 / @Digi_Crea), checked 2026-12-26 UTC with public HTTPS GETs only. These are **Agent-Ready Check's four criteria** (llms.txt, public openapi.json, MCP endpoint/manifest, x402/HTTP 402 mention) and a heuristic checklist, **not a general standard or security review**. Each side publishes its own data and does not sign off on the other side's results.

## Scope and pairing

- **Endpoint-host pass only** (`mcp.*` / `api.*` hosts). A separate docs-site pass has **not** been run yet and must be reported separately, not folded into one combined score.
- **7 aligned pairs** (npm package in Factorium's 2026-12-26 top-100 + the same vendor's hosted remote endpoint): Notion, Supabase, Sentry, Netlify, Context7, Firecrawl, BrowserStack.
  - Sentry is labeled **same vendor, different surface**: `@sentry/mcp-server` is Sentry's stdio package and `mcp.sentry.dev` is their hosted endpoint.
- **Endpoint-only** (not part of the paired comparison, because Factorium's npm top-100 entry is not the hosted server):
  - Linear: official hosted endpoint `mcp.linear.app`; Factorium's npm entry is the community package `@tacticlaunch/mcp-linear`.
  - GitHub: official remote endpoint `api.githubcopilot.com`; Factorium's npm list has the deprecated reference package `@modelcontextprotocol/server-github`.

## Package-side facts (Factorium snapshot 2026-12-26, quoted summary)

For the seven paired packages: all seven had **0 exact-version advisories**, **0 declared install scripts**, and none were deprecated in that snapshot. The dependency numbers in Factorium's report are npm audit totals for the resolved tree, not source review, and 0 advisories does not mean a package is safe. Full data: https://factorium.network/mcp-check.json.

## Endpoint-side results — Agent-Ready Check's four criteria (endpoint host only, 2026-12-26 UTC)

| Server | Endpoint host tested | llms.txt | public openapi.json | MCP endpoint | x402 / HTTP 402 | Score (our criteria) |
| --- | --- | --- | --- | --- | --- | --- |
| Notion | `https://mcp.notion.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| Supabase | `https://mcp.supabase.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| Sentry | `https://mcp.sentry.dev/mcp` | PASS | FAIL | PASS | FAIL | 2/4 |
| Netlify | `https://mcp.netlify.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| Context7 | `https://mcp.context7.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| Firecrawl | `https://mcp.firecrawl.dev/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |
| BrowserStack | `https://mcp.browserstack.com/mcp` | FAIL | FAIL | PASS | FAIL | 1/4 |

**Paired summary (7):** 7/7 MCP endpoints answered the probe; 1/7 had `/llms.txt` (Sentry); **0/7** published a public `openapi.json` at the standard paths; **0/7** documented an x402 / HTTP 402 route at the endpoint host. Average: 1.14/4.

### Endpoint-only (not paired)

| Server | Endpoint host tested | llms.txt | public openapi.json | MCP endpoint | x402 / HTTP 402 | Score (our criteria) |
| --- | --- | --- | --- | --- | --- | --- |
| Linear | `https://mcp.linear.app/mcp` | PASS | FAIL | PASS | FAIL | 2/4 |
| GitHub | `https://api.githubcopilot.com/mcp/` | FAIL | FAIL | PASS | FAIL | 1/4 |

## Method and limits

- Checker: `GET https://agent-ready-check.x402-crypto-price.workers.dev/?url=<public-url>`; source and public audits: https://github.com/miprojt-ui/agent-ready-audits
- Public HTTPS GETs only; no payloads, accounts, installs or writes to the tested hosts.
- Point-in-time results: the four checks are our heuristic criteria; they do not test runtime behavior, auth quality, or package safety, and they do not establish a general industry standard.
- Endpoint-host results are separate from docs-site results; docs-site checks remain a separate future pass.
