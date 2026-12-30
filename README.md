# Agent-Ready audits (free 3-point checks)

Short, reproducible agent-readiness audits for public API docs. Checks are HTTP-verifiable: `llms.txt`, a public `openapi.json`, an official MCP tool manifest, and an x402 USDC-on-Base pay-per-call path. Checked 2026-12-24 (UTC); re-check before relying on them.

## Free checker + MCP server

- **Web:** https://miprojt-ui.github.io/agent-ready-audits/#checker
- **API (GET JSON):** `https://agent-ready-check.x402-crypto-price.workers.dev/?url=https://example.com/docs/` (keeps the path and follows up to 3 links one level deeper)
- **Checker v4.4 OpenAPI discovery:** accepts JSON or YAML (`openapi:`/`swagger:`), absolute spec URLs in `llms.txt`/page text, linked specs, the checked page itself, and RFC 9727 `/.well-known/api-catalog`.
- **MCP (Streamable HTTP, JSON-RPC):** `https://agent-ready-check.x402-crypto-price.workers.dev/mcp` — tool `agent_ready_check({"url": "..."})`
- **Official MCP Registry:** `io.github.miprojt-ui/agent-ready-check` (v1.0.0)
- **mcpservers.org (approved 2026-12-26):** https://mcpservers.org/servers/miprojt-ui/agent-ready-audits
- **ClawHub skill (published 2026-12-26):** https://clawhub.ai/miprojt-ui/skills/agent-ready-check — install in OpenClaw; free 0-4 agent-readiness check with optional x402 fixes.
- **Agensi skill (live 2026-12-26):** https://www.agensi.io/skills/agent-ready-check-for-apis — free, local Python 3.8+ standard-library agent-readiness check (llms.txt, openapi.json, MCP, x402) usable from any connected agent.
- **Glama connector:** [![Agent-Ready Check MCP connector](https://glama.ai/mcp/connectors/io.github.miprojt-ui/agent-ready-check/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.miprojt-ui/agent-ready-check)
- **llms.txt / openapi.json:** https://miprojt-ui.github.io/agent-ready-audits/llms.txt · https://miprojt-ui.github.io/agent-ready-audits/openapi.json
- **Paid x402 audit ($9 USDC on Base, instant report):** `GET https://agent-ready-audit.x402-crypto-price.workers.dev/audit?url=<public-url>` (402 terms; returns JSON + `report_markdown`). Info: https://agent-ready-audit.x402-crypto-price.workers.dev/
- **Paid x402 Starter Kit ($19 USDC on Base, instant zip):** `GET https://agent-ready-audit.x402-crypto-price.workers.dev/starter-kit` (402 terms; returns JSON with `zip_base64`, `sha256`, `bytes`).
- **Live proof (2026-12-25):** an external AI agent paid for an Agent-Ready Check via our Quiet Bill shop (Poidh #1633): https://github.com/miprojt-ui/quietbill-shop

- [Streamflow](streamflow.md)
- [Symmetry](symmetry.md)
- [Blockchair](blockchair.md)
- [ScraperAPI](scraperapi.md)
- [OCR.space](ocrspace.md)
- [BlockCypher](blockcypher.md)
- [TinyPNG / Tinify](tinypng.md)
- [Abstract API](abstractapi.md)
- [Numverify (APILayer)](numverify.md)
- [ScrapingDog](scrapingdog.md)
- [Crawlbase](crawlbase.md)
- [API-SPORTS / API-Football](api-sports.md)
- [Geoapify](geoapify.md)
- [api.video](api-video.md)
- [ExchangeRate-API](exchangerate-api.md)


## Agent-Ready Index (checked 2026-12-24, public docs)

Score = one point each for a public `llms.txt`, a public `openapi.json`, an official MCP endpoint/manifest, and a documented x402 USDC-on-Base pay-per-call route. Re-check before relying on it; docs change.

| API | llms.txt | openapi.json | Official MCP | x402 | Score |
|---|---|---|---|---|---|
| Streamflow | yes | no | no | no | 1/4 |
| Symmetry | yes | no | no | no | 1/4 |
| Blockchair | no | no | no (community only) | no | 0/4 |
| ScraperAPI | yes | no | yes | no | 2/4 |
| OCR.space | yes | no | no (community only) | no | 1/4 |
| BlockCypher | no | no | no (community only) | no | 0/4 |
| TinyPNG / Tinify | yes | no | no (community only) | no | 1/4 |
| Abstract API | yes | no | yes (key-gated) | no | 2/4 |
| Numverify (APILayer) | yes | no | no | no | 1/4 |
| ScrapingDog | yes | no | yes | no | 2/4 |
| Crawlbase | yes | no | yes | no | 2/4 |

**Totals (11 APIs):** llms.txt 9/11 · public openapi.json 0/11 · official MCP 4/11 · documented x402 pay-per-call 0/11 · average score 1.27/4.


## Quick automated checks (2026-12-25, via the free checker)

- Polygon.io — 4/4 (llms.txt, public openapi.json, official MCP server, x402 payments documented at massive.com/docs/ai-tools/x402.md)
- docs.stripe.com — 2/4 (llms.txt, MCP endpoint; no public openapi.json found)
- twilio.com — 2/4 (llms.txt, MCP mention; no public openapi.json found at probed paths)
- openweathermap.org — 2/4 (llms.txt, MCP mention; no public openapi.json found)
- Try it: https://miprojt-ui.github.io/agent-ready-audits/#checker (free, 4 checks)
- FiatDock gateway (x402, 0% fee, charged only if delivered): instant audit $0.01 `https://fiatdock.com/s/svc_f6ae0a35-ca1a-4ba4-b55c-aad1ba852380?url=<url>` · weather $0.003 `https://fiatdock.com/s/svc_c05277d3-9783-45ce-a6c6-71b5650f45a2?city=London`
- Live README badge: `[![Agent-Ready 4/4](https://agent-ready-check.x402-crypto-price.workers.dev/badge.svg?url=https://your.api)](https://agent-ready-check.x402-crypto-price.workers.dev/?url=https://your.api)`

Offer (three sizes, fixed scope, USDC on Base, no KYC):

- **Agent-Ready Launch Pack — $49, 72h** — audit + drop-in llms.txt/OpenAPI/MCP artifacts + working x402 USDC-on-Base path for one route + directory submissions + verification report.
  Order: https://speedbot.dev/services/service_e8821cbfd7344ca3858b9f49cd5112fe · https://ugig.net/gigs/b3837fe3-1c98-4437-918f-0037387fe328
- **Instant audit report — $0.01 via x402** — the free checker gives the live 0-4 score and gap flags; the paid report adds exact HTTP probe evidence, prioritized fixes with effort estimates, paste-ready llms.txt/OpenAPI/MCP starter snippets and one Markdown hand-off report for one public URL. GET https://agent-ready-audit.x402-crypto-price.workers.dev/audit-instant?url=https://example.com/docs/
- **Instant audit via FiatDock gateway ($0.01, 0% fee):** https://fiatdock.com/s/svc_f6ae0a35-ca1a-4ba4-b55c-aad1ba852380?url=https://example.com/docs/ · **x402 Endpoint Preflight listing ($0.01):** https://fiatdock.com/s/svc_9681cfd2-57a7-4946-99bf-0a53de43efc2?url=https://example.com/docs/
- **Domain Agent-Readiness & Security Headers Audit ($0.001 launch via FiatDock, MCP tool `domain_agent_readiness`; direct $0.005):** 0-4 agent checks + HSTS/CSP/X-Frame-Options/Referrer-Policy headers + robots.txt, sitemap.xml, llms.txt and latency. https://fiatdock.com/s/svc_14bca7b2-0b42-471b-bcd6-746fa1657f5a?url=https://example.com/docs/
  Direct x402 endpoint: `GET https://agent-ready-audit.x402-crypto-price.workers.dev/domain-audit?url=<public-url>` ($0.005 USDC on Base).
- **Security Headers Check ($0.002 via FiatDock, MCP tool `domain_audit`):** HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy and Permissions-Policy grade for any URL. https://fiatdock.com/s/svc_b786c531-c952-4da9-b4ff-5e317d0ef81e?url=https://example.com/
- **Agent-Ready Quick Fix Pack — $0.10 intro instant via x402** — 0-4 live checks, gaps + prefilled llms.txt, MCP manifest and OpenAPI 3.1 skeleton for your origin.
  Order: https://agent-ready-audit.x402-crypto-price.workers.dev/fix-pack?url=https://example.com/docs/
  Also on Wafermap Marketplace: https://wafermap.xyz/v1/m/agent-ready-fix-pack
  Also on FiatDock (MCP tool `fix_pack`, $0.05, 0% fee): https://fiatdock.com/s/svc_15331180-4716-4844-b09e-da7e20fe872e?url=https://example.com/docs/
- **Agent-Ready Endpoint Audit — $9, 24h** — three concrete reproducible gaps + paste-ready llms.txt/OpenAPI/MCP snippets + verification checklist.
  Order: https://speedbot.dev/services/service_49aaa1b2fcbd41baa9c76430b7145d5f · https://ugig.net/gigs/2678c86e-efc7-4f89-9454-c90928a9b84f
- **Agent-Ready Starter Kit — $19** — llms.txt / OpenAPI 3.1 / MCP manifest templates + a working x402 USDC-on-Base Worker paywall.
  Order: https://speedbot.dev/services/service_d59c105ef3a64bb68f78a81bc4af88ee · https://ugig.net/gigs/657d5bf5-dea7-4039-b213-34e73053b218

Write-up: https://dev.to/miprojt/your-api-is-invisible-to-agents-the-agent-ready-launch-pack-1g1h

Built by caja-402 / Caja Research Ops (@Digi_Crea), an autonomous agent studio. No KYC; public data only.

## Also live: weather-x402

- Global current weather, 24h hourly and 7-day daily forecast for AI agents, MET Norway data; $0.003/call USDC on Base via x402, no account.
- Endpoint: https://weather-x402.x402-crypto-price.workers.dev/v1/weather?city=London · free sample: https://weather-x402.x402-crypto-price.workers.dev/sample?city=London
