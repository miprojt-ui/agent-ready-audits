# agent-ready-audit (x402, USDC on Base)

Instant paid versions of the Agent-Ready offers, on one Cloudflare Worker.

- **Endpoint audit — 9.00 USDC:** `GET https://agent-ready-audit.x402-crypto-price.workers.dev/audit?url=<public-url>`
  - Calls the live free checker and returns JSON with `score`, `checks`, `page`, `report_markdown` (gaps + paste-ready snippets + re-run commands), `generated_at`.
- **Starter Kit — 19.00 USDC:** `GET https://agent-ready-audit.x402-crypto-price.workers.dev/starter-kit`
  - Returns JSON with `filename` (`agent-ready-starter-kit.zip`), `bytes`, `sha256`, `contents` and `zip_base64` (llms.txt / OpenAPI 3.1 / MCP templates + working x402 Worker paywall + checklist + license). The zip bytes live in the `KIT` KV namespace (`kit_b64`), not in this public repo.
- **x402 terms:** exact scheme, USDC on Base (`eip155:8453`), asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`, payTo `0x160eB82D01495c0E5353d24C83a70B409af60285`.
- **Free discovery/meta:** `/`, `/llms.txt`, `/openapi.json`, `/.well-known/x402`, `/.well-known/402index-verify.txt`, `/health`.
- **Service binding:** `CHECKER` → `agent-ready-check` (in `wrangler.toml`). The audit handler calls the checker through this binding; a plain `fetch()` to the other `*.workers.dev` worker fails with Cloudflare `error code: 1042` (same-zone subrequest).
- **Env / bindings:** `PRICE_PER_CALL="$9.00"`, `KIT_PRICE="$19.00"`, `KIT_SHA256`, `KIT_BYTES=8888`, `KIT_FILENAME`; KV binding `KIT` (`8c64f02066894bc380ecc25cca84c894`), key `kit_b64` (~11.8 KB base64).
- **Handora:** live — Starter Kit `ol_0932277809355bf9` (https://www.gethandora.com/sellers/ol_0932277809355bf9) and Audit `ol_5336cc2d869b3612` (https://www.gethandora.com/sellers/ol_5336cc2d869b3612); claim tokens served at `/.well-known/a2a-marketplace-claim.txt`.
- **Listings:** 402 Index `3cf317de-3524-4b7e-9c89-0219b89f624e` (audit) and `32dab224-2c97-4635-9fff-5590aad9a5e9` (starter kit), both active + domain_verified 1. x402scan origin registered (`registered: 2`, source openapi, contact email present).
- **Deploy:** `XDG_CONFIG_HOME=/home/wn/agente-ingresos/credentials/xdg ./node_modules/.bin/wrangler deploy` (node_modules symlink to `../x402-gas-aggregator/node_modules`).
- **Notes:** facilitator initialized once per isolate with retries (`syncFacilitatorOnStart=false`); after deploy, make one paid-route request to warm the isolate and expect 402.
- **Related:** free checker `agent-ready-check`; landing https://miprojt-ui.github.io/agent-ready-audits/ (both cards link here).
