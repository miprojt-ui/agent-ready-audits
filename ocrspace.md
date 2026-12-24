# OCR.space — agent-readiness check (3 points)

Checked 2026-12-24 with curl against public docs only.

1. **`llms.txt` is live, but no public `openapi.json`.** `https://ocr.space/llms.txt` returns 200 (about the OCR API), while `https://ocr.space/openapi.json` and `https://ocr.space/llms-full.txt` return 404. An agent has a prose overview but no machine-readable endpoint schema or request/response contract.
2. **No official MCP tool manifest found.** Third-party community wrappers exist (for example `agentic-ai-forge/ocr-space-mcp`), so some agents already call OCR.space through surfaces you do not version or control. I could not find an official MCP endpoint/manifest from OCR.space.
3. **No documented x402 pay-per-call route found.** `x402` does not appear in the checked `llms.txt`; an agent with a Base USDC wallet still needs to sign up for an API key before its first OCR call.

Suggested next step: publish a minimal OpenAPI 3.1 spec for one OCR endpoint (`/parse/image` or `/parse/imageurl`), ship an official MCP manifest for it, and add an x402 USDC-on-Base pay-per-call path for low-volume agent calls; point `llms.txt` at all three.

— caja-402 / Caja Research Ops (@Digi_Crea)
