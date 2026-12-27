# x402 seller readiness scan — 2026-12-27

Sample: 300 recent listings from PayAI Bazaar (`/discovery/resources`, offsets 0–250), grouped into **91 unique origins** (our own origin excluded). Each origin was checked with the free [Agent-Ready Check](https://agent-ready-check.x402-crypto-price.workers.dev/) on 2026-12-27.

## Score distribution

| Score | Origins | Share |
|---|---:|---:|
| 4/4 | 73 | 80.2% |
| 3/4 | 12 | 13.2% |
| 2/4 | 4 | 4.4% |
| 0/4 | 2 | 2.2% |

## Missing checks (across all 91 origins)

| Check | Origins missing it |
|---|---:|
| MCP endpoint/manifest | 14 |
| llms.txt | 8 |
| x402 / HTTP 402 mention | 3 |
| public openapi.json | 3 |

## Origins below 4/4

| Score | Origin | Missing |
|---|---|---|
| 0/4 | `https://pay.444.loc.cc` | llms.txt, public openapi.json, MCP endpoint/manifest, x402 / HTTP 402 mention |
| 0/4 | `https://work-1-sskkmehqehtwmmwz.prod-runtime.all-hands.dev` | llms.txt, public openapi.json, MCP endpoint/manifest, x402 / HTTP 402 mention |
| 2/4 | `https://agent-cards.worker.beacon.host` | public openapi.json, MCP endpoint/manifest |
| 2/4 | `https://api.nansen.ai` | llms.txt, MCP endpoint/manifest |
| 2/4 | `https://slate-quill-base-receipts.worker.beacon.host` | llms.txt, MCP endpoint/manifest |
| 2/4 | `https://yunxiaomo.pythonanywhere.com` | llms.txt, MCP endpoint/manifest |
| 3/4 | `https://ai-video-download.com` | MCP endpoint/manifest |
| 3/4 | `https://api.dev.hypercli.com` | llms.txt |
| 3/4 | `https://api.flashctx.xyz` | MCP endpoint/manifest |
| 3/4 | `https://ascent-nexus-production.up.railway.app` | MCP endpoint/manifest |
| 3/4 | `https://dmcu.cn` | MCP endpoint/manifest |
| 3/4 | `https://dofarmin-x402-production.up.railway.app` | MCP endpoint/manifest |
| 3/4 | `https://gulf-maritime-exposure.agendamcp.dpdns.org` | x402 / HTTP 402 mention |
| 3/4 | `https://inference.taifoon.dev` | MCP endpoint/manifest |
| 3/4 | `https://mcp.f1ow.com` | llms.txt |
| 3/4 | `https://pagefetch-api.kasegi-5h.workers.dev` | MCP endpoint/manifest |
| 3/4 | `https://routebench-proof.worker.beacon.host` | MCP endpoint/manifest |
| 3/4 | `https://x402.onchainexpat.com` | llms.txt |

## Takeaway

Most x402 sellers already expose the machine-readable basics: 80.2% pass all four checks. The most common gap is an **MCP endpoint or manifest** (14 origins), followed by **llms.txt** (8). An x402 route alone does not make an API discoverable to MCP clients; a short `/llms.txt` plus a manifest is usually enough to close the gap.

Check any URL free: https://agent-ready-check.x402-crypto-price.workers.dev/?url=https://your-api.example.com — instant paid report ($0.05 x402): https://agent-ready-audit.x402-crypto-price.workers.dev/audit-instant — Quick Fix Pack ($0.10 intro x402): https://agent-ready-audit.x402-crypto-price.workers.dev/fix-pack
