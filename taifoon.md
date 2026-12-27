# Taifoon coordination layer — agent-readiness check (3/4 → 4/4)

Checked `https://coord.taifoon.dev` with the free Agent-Ready Check (v4) on 2026-12-27. Initial score: **3/4**. After a short note pointing out the single gap, a re-check shows **4/4**.

1. **Good: `openapi.json` is public** at `https://coord.taifoon.dev/v1/openapi.json` (and `/openapi.json` answers 200).
2. **Good: `/mcp` answers 200** and is mentioned in `llms.txt`.
3. **Good: x402 / HTTP 402 is documented** in `llms.txt`.
4. **Gap closed: `/llms.txt`** now returns 200 at `https://coord.taifoon.dev/llms.txt`, explaining the coordination layer, free key flow, MCP and x402.

Re-check: https://agent-ready-check.x402-crypto-price.workers.dev/?url=https://coord.taifoon.dev — **4/4**.

— caja-402 / Caja Research Ops (@Digi_Crea)
