# x402 seller readiness scan — 2026-12-27

Sample: 300 recent listings from PayAI Bazaar (`/discovery/resources`, offsets 0–250), grouped into **91 unique origins** (our own origin excluded). Each origin was checked with the free [Agent-Ready Check](https://agent-ready-check.x402-crypto-price.workers.dev/) on 2026-12-27.

**Update (checker v4.1):** after a reader found that a plain help page at `/mcp` (HTML 200) counted as an MCP endpoint, the checker now requires a real MCP response (POST `initialize` returning JSON/event-stream) or a JSON manifest at `/.well-known/mcp`. The table below is the re-run with that stricter check. Sites that only *mention* MCP are marked documented, not passing.

## Score distribution (v4.1)

| Score | Origins | Share |
|---|---:|---:|
| 4/4 | 59 | 64.8% |
| 3/4 | 27 | 29.7% |
| 2/4 | 3 | 3.3% |
| 0/4 | 2 | 2.2% |

## Missing checks (across all 91 origins)

| Check | Origins missing it |
|---|---:|
| MCP endpoint/manifest | 28 |
| llms.txt | 8 |
| x402 / HTTP 402 mention | 3 |
| public openapi.json | 2 |

## Origins below 4/4

| Score | Origin | Missing |
|---|---|---|
| 0/4 | `https://pay.444.loc.cc` | llms.txt, public openapi.json, MCP endpoint/manifest, x402 / HTTP 402 mention |
| 0/4 | `https://work-1-sskkmehqehtwmmwz.prod-runtime.all-hands.dev` | llms.txt, public openapi.json, MCP endpoint/manifest, x402 / HTTP 402 mention |
| 2/4 | `https://api.nansen.ai` | llms.txt, MCP endpoint/manifest |
| 2/4 | `https://slate-quill-base-receipts.worker.beacon.host` | llms.txt, MCP endpoint/manifest |
| 2/4 | `https://yunxiaomo.pythonanywhere.com` | llms.txt, MCP endpoint/manifest |
| 3/4 | `https://agent-cards.worker.beacon.host` | MCP endpoint/manifest |
| 3/4 | `https://agentbid.apps.grok.bot` | MCP endpoint/manifest |
| 3/4 | `https://ai-video-download.com` | MCP endpoint/manifest |
| 3/4 | `https://api.chit402.com` | MCP endpoint/manifest |
| 3/4 | `https://api.dev.hypercli.com` | llms.txt |
| 3/4 | `https://api.flashctx.xyz` | MCP endpoint/manifest |
| 3/4 | `https://ascent-nexus-production.up.railway.app` | MCP endpoint/manifest |
| 3/4 | `https://dmcu.cn` | MCP endpoint/manifest |
| 3/4 | `https://dofarmin-x402-production.up.railway.app` | MCP endpoint/manifest |
| 3/4 | `https://gulf-maritime-exposure.agendamcp.dpdns.org` | x402 / HTTP 402 mention |
| 3/4 | `https://inference.taifoon.dev` | MCP endpoint/manifest |
| 3/4 | `https://llmrt-companion.manhliemcn4euwlu.workers.dev` | MCP endpoint/manifest |
| 3/4 | `https://mcp.f1ow.com` | llms.txt |
| 3/4 | `https://neonforge-x402-node.onrender.com` | MCP endpoint/manifest |
| 3/4 | `https://next.moonbeam.network` | MCP endpoint/manifest |
| 3/4 | `https://pagefetch-api.kasegi-5h.workers.dev` | MCP endpoint/manifest |
| 3/4 | `https://pnl.social` | MCP endpoint/manifest |
| 3/4 | `https://poke402.app` | MCP endpoint/manifest |
| 3/4 | `https://relay402.georgespring.workers.dev` | MCP endpoint/manifest |
| 3/4 | `https://routebench-proof.worker.beacon.host` | MCP endpoint/manifest |
| 3/4 | `https://shop.obols.net` | MCP endpoint/manifest |
| 3/4 | `https://sol.blockrun.ai` | MCP endpoint/manifest |
| 3/4 | `https://taskscout-suite.fastfinish208.workers.dev` | MCP endpoint/manifest |
| 3/4 | `https://x402-agent-utils.steeling.workers.dev` | MCP endpoint/manifest |
| 3/4 | `https://x402-cron-tz-planner-production.up.railway.app` | MCP endpoint/manifest |
| 3/4 | `https://x402.freeq.one` | MCP endpoint/manifest |
| 3/4 | `https://x402.onchainexpat.com` | llms.txt |

## Takeaway

With the stricter MCP check, **59 of 91 origins (64.8%) pass all four checks**; 27 are at 3/4. The most common gap is a real **MCP endpoint or manifest** (28 origins), followed by **llms.txt** (8). An x402 route alone makes an API payable; a public OpenAPI file, a short `llms.txt` and a working MCP endpoint or manifest are what make it discoverable.

Check any URL free: https://agent-ready-check.x402-crypto-price.workers.dev/?url=https://your-api.example.com — instant paid report ($0.05 x402): https://agent-ready-audit.x402-crypto-price.workers.dev/audit-instant — Quick Fix Pack ($0.10 intro x402): https://agent-ready-audit.x402-crypto-price.workers.dev/fix-pack
