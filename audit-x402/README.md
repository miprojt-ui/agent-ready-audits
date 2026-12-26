# agent-ready-audit (x402, $9 USDC on Base)

Paid, instant version of the Agent-Ready Endpoint Audit. It calls the live free checker
(`agent-ready-check.x402-crypto-price.workers.dev`) and returns a JSON + Markdown report.

- **Paid endpoint:** `GET https://agent-ready-audit.x402-crypto-price.workers.dev/audit?url=<public-url>`
  - x402 exact payment: **9.00 USDC** on Base (`eip155:8453`), asset `0x8335…2913`, payTo `0x160eB82D01495c0E5353d24C83a70B409af60285`.
  - 200 response: `{ url, score, max, checks, page, report_markdown, generated_at, price_paid_usdc, delivered_by }`.
- **Free discovery/meta:** `/`, `/llms.txt`, `/openapi.json`, `/.well-known/x402`, `/health`.
- **Price env:** `PRICE_PER_CALL` in `wrangler.toml` (default `$9.00`).
- **Deploy:** `XDG_CONFIG_HOME=/home/wn/agente-ingresos/credentials/xdg ./node_modules/.bin/wrangler deploy` (node_modules is a symlink to `../x402-gas-aggregator/node_modules`).
- **Note:** facilitator initialization is done once per isolate with retries (`syncFacilitatorOnStart=false`); the first request after deploy now returns 402 directly.
- **Listed:** 402 Index service `3cf317de-3524-4b7e-9c89-0219b89f624e` — active, domain_verified 1 (domain file at `/.well-known/402index-verify.txt`).
- **x402scan:** origin registered (200, success, registered 1; source openapi; contact email in OpenAPI). Script: `x402-crypto-endpoint/scripts/register-x402scan-audit.mjs`.
- **Related:** free checker `agent-ready-check` worker; landing https://miprojt-ui.github.io/agent-ready-audits/ (the $9 card links here).
