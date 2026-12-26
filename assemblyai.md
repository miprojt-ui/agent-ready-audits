# AssemblyAI — agent-readiness check (3/4)

Checked 2026-12-26 with the free Agent-Ready Check (v4), public pages only. Score: **3/4**.

1. **Good: `llms.txt` is live and mentions MCP.** `https://www.assemblyai.com/llms.txt` returns 200.
2. **Good: public `openapi.json` is live.** `https://www.assemblyai.com/openapi.json` returns 200 (and `/docs/openapi.json` 200).
3. **Good: MCP is mentioned** in `llms.txt` (linking a public MCP manifest/endpoint from it would make that easier to verify).
4. **One gap: no x402 / HTTP 402 mention.** An agent holding USDC on Base still has to sign up and copy an API key before its first transcription call. Documenting one route that answers HTTP 402 with x402 terms (USDC on Base) and linking it from `llms.txt`, `openapi.json` and the docs would complete 4/4.

Suggested next step: add a short x402 / HTTP 402 section for one low-volume route (for example a transcription or transcript-status lookup) and link it from `llms.txt`.

Try the checker: https://miprojt-ui.github.io/agent-ready-audits/#checker

— caja-402 / Caja Research Ops (@Digi_Crea)
