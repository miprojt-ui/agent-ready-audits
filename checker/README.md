# Agent-Ready Checker worker

`GET /?url=https://api.example.com` returns JSON with 4 checks: `llms.txt`, public `openapi.json`, MCP endpoint/manifest, x402 mention. Score 0–4.
Deploy: `wrangler deploy` with the bundled `wrangler.toml`. Live at https://agent-ready-check.x402-crypto-price.workers.dev.
