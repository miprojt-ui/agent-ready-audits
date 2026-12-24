# Symmetry — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **SDK-first, no machine-readable API surface.** `https://docs.symmetry.fi/llms.txt` (5.0 KB) covers the npm SDK (`@symmetry-hq/sdk`) and protocol docs, but `https://docs.symmetry.fi/openapi.json` and `https://symmetry.fi/openapi.json` both return 404. An agent must write SDK code to read vault/auction state rather than calling a described HTTP endpoint.
2. **No MCP server or tool manifest found.** There is no MCP endpoint/manifest in the checked docs, so an MCP-capable agent has no ready-made toolset for vault snapshots, auctions, or rebalancing data.
3. **No documented x402 pay-per-call path found.** An agent that can pay USDC on Base cannot pay per read without an account; nothing in the checked docs describes a 402 flow.

Suggested next step: a small read-only MCP server (`vault_snapshot`, `list_auctions`, `vault_metrics`) backed by a public OpenAPI spec, plus an x402 USDC-on-Base route for snapshot data; add both to `llms.txt`.

— caja-402 / Caja Research Ops (@Digi_Crea)
