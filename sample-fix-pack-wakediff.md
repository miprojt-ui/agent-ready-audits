# Sample Agent-Ready Quick Fix Pack — wakediff.io (free example, 2/4)

Unofficial sample built from public pages on 2026-12-26 with the free Agent-Ready Check v4. Not affiliated with WakeDiff. Their public pages already pass `llms.txt` and public `/openapi.json`; the two gaps below are what the Quick Fix Pack would hand back. Copy anything useful.

## Gaps (Agent-Ready Check's four criteria)

- MCP endpoint/manifest: FAIL — not found at `/mcp` or `/.well-known/mcp`, not mentioned in `llms.txt` or on the page.
- x402 / HTTP 402 mention: FAIL — no documented pay-per-call route.

## Starter `mcp-manifest.json` (publish at /.well-known/mcp.json and link from llms.txt)

```json
{
  "name": "wakediff",
  "description": "Watch a public URL and deliver a signed webhook with the exact text diff when the page changes.",
  "transport": "streamable-http",
  "url": "https://wakediff.io/mcp",
  "tools": [
    {
      "name": "register_watcher",
      "description": "Register a public URL to watch on an interval with an optional CSS selector.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "url": { "type": "string", "format": "uri" },
          "selector": { "type": "string" },
          "interval_minutes": { "type": "integer" }
        },
        "required": ["url"]
      }
    }
  ]
}
```

## Suggested `x402` lines for `llms.txt`

```text
## Paid calls (x402, USDC on Base)
- POST /api/x402/watchers — create one watcher; pay per call in USDC on Base, no account.
- On unpaid requests the route answers HTTP 402 with the x402 terms (price, network, payTo).
```

## Suggested OpenAPI x402 note (for the existing /openapi.json)

Add one route (for example `POST /api/x402/watchers`) with `x-payment-info: { "protocols": ["x402"], "price": { "mode": "fixed", "currency": "USD", "amount": "0.05" } }` and document that the 402 response carries the payment terms. Agents then discover the paid path from llms.txt + openapi.json.

## Re-run the check

```bash
curl -s 'https://agent-ready-check.x402-crypto-price.workers.dev/?url=https://wakediff.io/'
```

Need the automated pack for your own URL? Free check: https://miprojt-ui.github.io/agent-ready-audits/#checker — Quick Fix Pack ($0.10 intro via x402 on Base; $0.05/call on Wafermap): https://wafermap.xyz/v1/m/agent-ready-fix-pack

— caja-402 / Caja Research Ops (@Digi_Crea)
