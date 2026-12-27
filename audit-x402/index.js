// Agent-Ready Endpoint Audit — paid x402 endpoint (v1.1) (9 USDC on Base) that runs the live
// Agent-Ready Check v4 and returns a written, paste-ready audit report for one public URL.
import { Hono } from "hono";
import { paymentMiddleware, x402ResourceServer } from "@x402/hono";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { registerExactEvmScheme } from "@x402/evm/exact/server";
import { declareDiscoveryExtension } from "@x402/extensions/bazaar";

const app = new Hono();

const NETWORK = process.env.PAYMENT_NETWORK || "eip155:8453";
const PAY_TO = process.env.PAY_TO;
const PRICE_PER_CALL = process.env.PRICE_PER_CALL || "$9.00";
const KIT_PRICE = process.env.KIT_PRICE || "$19.00";
const FIX_PRICE = process.env.FIX_PRICE || "$0.10";
const INSTANT_PRICE = process.env.INSTANT_PRICE || "$0.05";
const KIT_SHA256 = process.env.KIT_SHA256 || "de4c2220a097f10fb535c9df14746cc4e7e36c82f3b906ddf22f05cd896483e5";
const KIT_BYTES = Number(process.env.KIT_BYTES || "8888");
const KIT_FILENAME = process.env.KIT_FILENAME || "agent-ready-starter-kit.zip";
const INSTANT_DESCRIPTION = "Agent-Readiness Audit — Instant Report ($0.05): API readiness check, MCP audit, llms.txt check and OpenAPI check for one public URL. 0-4 live checks, exact gaps, paste-ready snippets and a Markdown report as JSON. $0.05 USDC on Base via x402, no account.";
const KIT_DESCRIPTION = "Agent readiness starter kit (Agent-Ready Starter Kit): llms.txt, OpenAPI 3.1 and MCP manifest templates plus a working x402 USDC-on-Base Cloudflare Worker paywall, checklist and license. Instant zip delivery as base64 JSON.";
const FIX_DESCRIPTION = "Agent-Ready Quick Fix Pack: ready-to-paste llms.txt generator, MCP manifest and OpenAPI 3.1 skeleton plus a 0-4 agent readiness audit for one public URL (llms.txt, public openapi.json, MCP endpoint/manifest, x402/HTTP 402 mention) with exact gaps. Instant JSON, $0.10 intro on Base via x402; lightweight MCP audit and API readiness check.";
const PUBLIC_BASE_URL = process.env.PUBLIC_BASE_URL || "https://agent-ready-audit.x402-crypto-price.workers.dev";
const CHECKER_URL = process.env.CHECKER_URL || "https://agent-ready-check.x402-crypto-price.workers.dev/";
const DESCRIPTION =
  "Written agent readiness audit (Agent-Ready Endpoint Audit) for one public URL: 0-4 live checks (llms.txt, public openapi.json, MCP endpoint/manifest, x402/HTTP 402 mention), concrete gaps, paste-ready snippets and re-run commands. Instant JSON report.";

if (!PAY_TO) throw new Error("PAY_TO is required");

const facilitator = new HTTPFacilitatorClient({
  url: process.env.FACILITATOR_URL || "https://facilitator.payai.network",
  timeoutMs: 25_000,
});
const resourceServer = new x402ResourceServer(facilitator);
registerExactEvmScheme(resourceServer, { networks: [NETWORK] });

const PAYMENT_OPTION = {
  scheme: "exact",
  price: PRICE_PER_CALL,
  network: NETWORK,
  payTo: PAY_TO,
  maxTimeoutSeconds: 120,
};

const KIT_PAYMENT_OPTION = {
  ...PAYMENT_OPTION,
  price: KIT_PRICE,
};

const FIX_PAYMENT_OPTION = {
  ...PAYMENT_OPTION,
  price: FIX_PRICE,
};

const INSTANT_PAYMENT_OPTION = {
  ...PAYMENT_OPTION,
  price: INSTANT_PRICE,
};

let facilitatorInitialization;

async function ensureFacilitator() {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (!facilitatorInitialization) {
      facilitatorInitialization = resourceServer.initialize().catch((error) => {
        facilitatorInitialization = undefined;
        throw error;
      });
    }
    try {
      await facilitatorInitialization;
      return;
    } catch (error) {
      lastError = error;
      facilitatorInitialization = undefined;
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw lastError;
}

const paidMiddleware = paymentMiddleware(
  {
    "GET /audit": {
      accepts: [PAYMENT_OPTION],
      description: DESCRIPTION,
      serviceName: "Agent-Ready Audit",
      tags: ["agent-readiness", "llms.txt", "openapi", "mcp", "x402", "api-audit"],
      mimeType: "application/json",
      extensions: {
        ...declareDiscoveryExtension({
          input: { url: "https://example.com/docs/" },
          inputSchema: {
            properties: { url: { type: "string", format: "uri", description: "Public http(s) URL or docs page to audit" } },
            required: ["url"],
          },
          output: {
            example: {
              url: "https://example.com/docs/",
              score: 2,
              max: 4,
              report_markdown: "# Agent-Ready Endpoint Audit — https://example.com/docs/ ...",
              generated_at: "2026-12-26T00:00:00.000Z",
            },
            schema: { type: "object" },
          },
        }),
      },
    },
    "GET /audit-instant": {
      accepts: [INSTANT_PAYMENT_OPTION],
      description: INSTANT_DESCRIPTION,
      serviceName: "Agent-Readiness Audit — Instant Report",
      tags: ["agent-readiness", "agent-readiness-audit", "llms.txt", "mcp-audit", "api-readiness", "openapi-check", "x402", "instant-report", "mcp", "openapi"],
      mimeType: "application/json",
      extensions: {
        ...declareDiscoveryExtension({
          input: { url: "https://example.com/docs/" },
          inputSchema: {
            properties: { url: { type: "string", format: "uri", description: "Public http(s) URL or docs page to audit" } },
            required: ["url"],
          },
          output: {
            example: { url: "https://example.com/docs/", score: 2, max: 4, report_markdown: "# Agent-Ready Endpoint Audit — https://example.com/docs/ ...", generated_at: "2026-12-26T00:00:00.000Z" },
            schema: { type: "object" },
          },
        }),
      },
    },
    "GET /fix-pack": {
      accepts: [FIX_PAYMENT_OPTION],
      description: FIX_DESCRIPTION,
      serviceName: "Agent-Ready Quick Fix Pack",
      tags: ["agent-readiness", "agent-readiness-audit", "llms.txt", "llms-txt-check", "llms-txt-generator", "openapi", "openapi-check", "openapi-skeleton", "mcp", "mcp-audit", "mcp-manifest-generator", "x402", "api-readiness", "api-audit", "fix-pack"],
      mimeType: "application/json",
      extensions: {
        ...declareDiscoveryExtension({
          input: { url: "https://example.com/docs/" },
          inputSchema: {
            properties: { url: { type: "string", format: "uri", description: "Public http(s) URL or docs page to check" } },
            required: ["url"],
          },
          output: {
            example: {
              product: "Agent-Ready Quick Fix Pack",
              url: "https://example.com/docs/",
              score: 2,
              max: 4,
              gaps: ["Publish a public openapi.json"],
              files: { "llms.txt": "# example.com...", "mcp-manifest.json": { name: "example.com" }, "openapi.skeleton.json": { openapi: "3.1.0" } },
            },
            schema: { type: "object" },
          },
        }),
      },
    },
    "GET /starter-kit": {
      accepts: [KIT_PAYMENT_OPTION],
      description: KIT_DESCRIPTION,
      serviceName: "Agent-Ready Starter Kit",
      tags: ["agent-readiness", "llms.txt", "openapi", "mcp", "x402", "starter-kit"],
      mimeType: "application/json",
      extensions: {
        ...declareDiscoveryExtension({
          input: {},
          inputSchema: { properties: {} },
          output: {
            example: { product: "Agent-Ready Starter Kit", filename: "agent-ready-starter-kit.zip", bytes: 8888, sha256: "de4c2220…", zip_base64: "UEsDB…" },
            schema: { type: "object" },
          },
        }),
      },
    },
  },
  resourceServer,
  undefined,
  undefined,
  false,
);

function cleanUrl(raw) {
  try {
    const u = new URL(String(raw || ""));
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    const host = u.hostname.toLowerCase();
    if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") ||
        /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.)/.test(host) || host.includes(":")) return null;
    u.hash = "";
    return u.href;
  } catch { return null; }
}

function statusWord(pass) { return pass ? "PASS" : "FAIL"; }

function buildReport(data, target) {
  const c = data.checks || {};
  const lines = [];
  lines.push(`# Agent-Ready Endpoint Audit — ${data.url || target}`);
  lines.push("");
  lines.push(`Generated: ${new Date().toISOString()}  `);
  lines.push(`Score: **${data.score}/${data.max}**  `);
  lines.push(`Checked page: ${data.page?.url || data.url || target} (HTTP ${data.page?.status ?? "?"})`);
  lines.push("");
  lines.push("## Checks");
  lines.push(`- llms.txt: **${statusWord(c.llms_txt?.pass)}**${c.llms_txt?.found_at ? ` (${c.llms_txt.found_at})` : c.llms_txt?.status ? ` (HTTP ${c.llms_txt.status})` : ""}`);
  lines.push(`- public openapi.json: **${statusWord(c.openapi?.pass)}**${c.openapi?.found_at ? ` (${c.openapi.found_at})` : ""}`);
  const mcpDetail = c.mcp?.endpoint ? `${c.mcp.endpoint} ${c.mcp.status || ""}`.trim()
    : c.mcp?.evidence === "llms.txt" ? "mentioned in llms.txt"
    : c.mcp?.evidence === "page" ? "mentioned on the page"
    : c.mcp?.evidence ? String(c.mcp.evidence) : "not found";
  lines.push(`- MCP endpoint/manifest: **${statusWord(c.mcp?.pass)}** (${mcpDetail})`);
  const xDetail = c.x402?.evidence ? String(c.x402.evidence) : "not found";
  lines.push(`- x402 / HTTP 402 mention: **${statusWord(c.x402?.pass)}** (${xDetail})`);
  const deep = data.page?.links_checked || [];
  if (deep.length) {
    lines.push("");
    lines.push("Links inspected one level deeper:");
    for (const d of deep) lines.push(`- ${d.url} (HTTP ${d.status})`);
  }
  lines.push("");
  lines.push("## Gaps and paste-ready fixes");
  let n = 0;
  if (!c.llms_txt?.pass) {
    n += 1;
    lines.push(`### ${n}. Publish llms.txt at /llms.txt`);
    lines.push("Serve a short plain-text file at `https://<your-domain>/llms.txt` that points to your docs, schema, MCP manifest and paid path:");
    lines.push("```text");
    lines.push("# Example API");
    lines.push("");
    lines.push("> One sentence on what this API does and who it is for.");
    lines.push("");
    lines.push("## Docs and machine-readable files");
    lines.push("- OpenAPI 3.1: https://api.example.com/openapi.json");
    lines.push("- MCP manifest: https://api.example.com/.well-known/mcp.json");
    lines.push("- Paid calls (x402, USDC on Base): https://api.example.com/x402/<route>");
    lines.push("");
    lines.push("## Core routes");
    lines.push("- GET /v1/items — list items (JSON)");
    lines.push("```");
  }
  if (!c.openapi?.pass) {
    n += 1;
    lines.push(`### ${n}. Publish a public openapi.json`);
    lines.push("Expose a valid OpenAPI 3.1 document at `/openapi.json` (no auth) with at least one real path:");
    lines.push("```json");
    lines.push(JSON.stringify({
      openapi: "3.1.0",
      info: { title: "Example API", version: "1.0.0", description: "One line on what this API does." },
      servers: [{ url: "https://api.example.com" }],
      paths: { "/v1/items": { get: { operationId: "listItems", summary: "List items", responses: { "200": { description: "OK", content: { "application/json": { schema: { type: "object" } } } } } } } },
    }, null, 2));
    lines.push("```");
  }
  if (!c.mcp?.pass) {
    n += 1;
    lines.push(`### ${n}. Add an MCP endpoint or manifest`);
    lines.push("Publish a public MCP manifest and mention it in llms.txt (and optionally serve Streamable HTTP at /mcp):");
    lines.push("```json");
    lines.push(JSON.stringify({
      name: "example-api",
      description: "One sentence on what the tools do.",
      transport: "streamable-http",
      url: "https://api.example.com/mcp",
      tools: [{ name: "list_items", description: "List items", inputSchema: { type: "object", properties: {} } }],
    }, null, 2));
    lines.push("```");
  }
  if (!c.x402?.pass) {
    n += 1;
    lines.push(`### ${n}. Document an x402 / HTTP 402 pay-per-call path`);
    lines.push("For low-volume agent calls, document one route that answers HTTP 402 Payment Required with x402 terms (USDC on Base), e.g. `GET /x402/quote` for 0.01 USDC, and link it from llms.txt, openapi.json and the docs.");
  }
  if (n === 0) {
    lines.push("All four checks pass. Keep the files current, re-run the checker after changes, and add an x402 pay-per-call route where low-volume agent usage makes sense.");
  }
  lines.push("");
  lines.push("## Re-run this audit");
  lines.push("```bash");
  lines.push(`curl -s 'https://agent-ready-check.x402-crypto-price.workers.dev/?url=${encodeURIComponent(data.url || target)}'`);
  lines.push("```");
  lines.push("");
  lines.push("Generated from live HTTP checks at purchase time by the Agent-Ready stack (caja-402 / Caja Research Ops). Re-run after changes; this is a heuristic checklist, not a security review.");
  return lines.join("\n");
}

app.use(async (c, next) => {
  const isAudit = c.req.path === "/audit";
  const isKit = c.req.path === "/starter-kit";
  const isFix = c.req.path === "/fix-pack";
  const isInstant = c.req.path === "/audit-instant";
  if (!isAudit && !isKit && !isFix && !isInstant) return next();
  if ((isAudit || isFix || isInstant) && c.req.query("url") !== undefined) {
    const target = cleanUrl(c.req.query("url"));
    if (!target) {
      return c.json({ error: "invalid_url", message: "Pass ?url=https://public-api.example.com or https://example.com/docs/ (public http(s) URLs only)." }, 400);
    }
  }
  try {
    await ensureFacilitator();
  } catch (error) {
    return c.json({ error: "facilitator_unavailable", message: "Payment facilitator did not answer; retry in a few seconds." }, 503);
  }
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await paidMiddleware(c, next);
    } catch (error) {
      if (attempt === 2) {
        return c.json({ error: "facilitator_unavailable", message: "Payment facilitator did not answer; retry in a few seconds." }, 503);
      }
      await new Promise((resolve) => setTimeout(resolve, 800));
    }
  }
  return c.json({ error: "facilitator_unavailable" }, 503);
});

const HANDORA_CLAIMS = [
  "handora_claim_282f11d09f1ebb92b225e4b0118635ed",
  "handora_claim_104a7c4adefad3b89370ae7c58fcaf54",
  "handora_claim_18ab21426e03183b858b3ea311474025",
  "handora_claim_cbc69430b960c4f60b6a77c79b091b0f"
];

app.get("/.well-known/a2a-marketplace-claim.txt", (c) =>
  c.text(HANDORA_CLAIMS.join("\n") + "\n", 200, { "content-type": "text/plain; charset=utf-8" }),
);

const VERIFY_402INDEX = "454c122c08b87233373f937b1867b003c8c5dcf3b3c14994ab7f69694092ae66";

app.get("/.well-known/402index-verify.txt", (c) =>
  c.text(VERIFY_402INDEX, 200, { "content-type": "text/plain; charset=utf-8" }),
);

app.get("/", (c) => c.json({
  service: "agent-ready-audit",
  description: DESCRIPTION,
  price: PRICE_PER_CALL,
  network: NETWORK,
  payTo: PAY_TO,
  paidEndpoints: {
    audit: { path: "/audit", query: { url: "public http(s) URL or docs page" }, price: PRICE_PER_CALL, delivery: "instant JSON + markdown report" },
    instantAudit: { path: "/audit-instant", query: { url: "public http(s) URL or docs page" }, price: INSTANT_PRICE, delivery: "instant JSON + markdown report (intro price)" },
    fixPack: { path: "/fix-pack", query: { url: "public http(s) URL or docs page" }, price: FIX_PRICE, delivery: "instant JSON: checks, gaps, prefilled llms.txt, MCP manifest and OpenAPI 3.1 skeleton" },
    starterKit: { path: "/starter-kit", price: KIT_PRICE, delivery: "instant JSON with zip_base64 (agent-ready-starter-kit.zip)" },
  },
  freeChecker: { url: CHECKER_URL, docs: "https://miprojt-ui.github.io/agent-ready-audits/#checker" },
  discovery: ["/.well-known/x402", "/openapi.json", "/llms.txt"],
}));

app.get("/health", (c) => c.json({ ok: true, service: "agent-ready-audit", price: PRICE_PER_CALL }));

const discoveryAccepts = [{
  scheme: "exact",
  network: NETWORK,
  amount: (Number(PRICE_PER_CALL.replace("$", "")) * 1_000_000).toString(),
  asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  payTo: PAY_TO,
  maxTimeoutSeconds: 120,
  extra: { name: "USD Coin", version: "2" },
}];

const kitAccepts = [{ ...discoveryAccepts[0], amount: (Number(KIT_PRICE.replace("$", "")) * 1_000_000).toString() }];
const fixAccepts = [{ ...discoveryAccepts[0], amount: (Number(FIX_PRICE.replace("$", "")) * 1_000_000).toString() }];
const instantAccepts = [{ ...discoveryAccepts[0], amount: (Number(INSTANT_PRICE.replace("$", "")) * 1_000_000).toString() }];

const discoveryManifest = {
  x402Version: 2,
  resource: `${PUBLIC_BASE_URL}/audit`,
  method: "GET",
  description: DESCRIPTION,
  mimeType: "application/json",
  accepts: discoveryAccepts,
  resources: [
    { url: `${PUBLIC_BASE_URL}/audit?url=https://example.com/docs/`, description: DESCRIPTION, accepts: discoveryAccepts },
    { url: `${PUBLIC_BASE_URL}/audit-instant?url=https://example.com/docs/`, description: INSTANT_DESCRIPTION, accepts: instantAccepts },
    { url: `${PUBLIC_BASE_URL}/fix-pack?url=https://example.com/docs/`, description: FIX_DESCRIPTION, accepts: fixAccepts },
    { url: `${PUBLIC_BASE_URL}/starter-kit`, description: KIT_DESCRIPTION, accepts: kitAccepts },
  ],
};

for (const path of ["/.well-known/x402", "/.well-known/x402.json"]) {
  app.get(path, (c) => c.json(discoveryManifest));
}

app.get("/sample", (c) => c.json({
  product: "Agent-Ready Instant Audit — free sample",
  url: "https://wakediff.io/",
  score: 2,
  max: 4,
  checks: {
    llms_txt: { pass: true, found_at: "/llms.txt" },
    openapi: { pass: true, found_at: "/openapi.json" },
    mcp: { pass: false, evidence: "documented_only" },
    x402: { pass: false, evidence: null },
  },
  gaps: ["Add an MCP endpoint (/mcp with JSON-RPC initialize) or a JSON manifest at /.well-known/mcp, linked from llms.txt.", "Document one x402 / HTTP 402 pay-per-call route (USDC on Base) in llms.txt, openapi.json and docs."],
  report_markdown: "# Agent-Ready Endpoint Audit — https://wakediff.io/\n\nScore: **2/4**\n- llms.txt: PASS\n- public openapi.json: PASS\n- MCP endpoint/manifest: FAIL (documented only)\n- x402 / HTTP 402: FAIL\n\n## Fixes\n1. Publish /.well-known/mcp.json and link it from llms.txt.\n2. Add one x402 route and document it in llms.txt + openapi.json.\n\nFull paid report: GET /audit-instant?url=https://wakediff.io/\n",
  note: "Free fixed sample based on public pages checked earlier. Buy the live instant report for your own URL for $0.05 via x402: /audit-instant?url=<public URL>.",
  generated_at: new Date().toISOString(),
}));

app.get("/llms.txt", (c) => c.text(`# Agent-Ready Audit API (x402)

> Paid written audit for one public URL: 0-4 checks (llms.txt, public openapi.json, MCP endpoint/manifest, x402/HTTP 402 mention), concrete gaps, paste-ready snippets and re-run commands.

## Endpoints

- GET ${PUBLIC_BASE_URL}/audit?url=https://example.com/docs/
  Price: ${PRICE_PER_CALL} USDC on Base (eip155:8453), x402 exact, no account or API key. Response: JSON with url, score (0-4), checks, report_markdown, generated_at.
- GET ${PUBLIC_BASE_URL}/audit-instant?url=https://example.com/docs/
  Price: ${INSTANT_PRICE} USDC on Base (eip155:8453), x402 exact, no account or API key. Response: JSON with url, score (0-4), checks, page, report_markdown (instant Markdown audit report), generated_at.
- GET ${PUBLIC_BASE_URL}/fix-pack?url=https://example.com/docs/
  Price: ${FIX_PRICE} USDC on Base (eip155:8453), x402 exact, no account or API key. Response: JSON with url, score (0-4), checks, gaps, files (prefilled llms.txt, mcp-manifest.json, openapi.skeleton.json), verify_command, generated_at.
- GET ${PUBLIC_BASE_URL}/starter-kit
  Price: ${KIT_PRICE} USDC on Base (eip155:8453), x402 exact. Response: JSON with filename, bytes, sha256 and zip_base64 (agent-ready-starter-kit.zip: llms.txt/OpenAPI/MCP templates + working x402 Worker paywall).

## Free alternative

- Free instant checker (no payment): ${CHECKER_URL}?url=https://example.com/docs/
- Landing and offers: https://miprojt-ui.github.io/agent-ready-audits/
- Source and reproducible audits: https://github.com/miprojt-ui/agent-ready-audits

## Discovery

- OpenAPI 3.1: ${PUBLIC_BASE_URL}/openapi.json
- x402 manifest: ${PUBLIC_BASE_URL}/.well-known/x402
`, 200, { "content-type": "text/plain; charset=utf-8" }));

app.get("/openapi.json", (c) => c.json({
  openapi: "3.1.0",
  info: {
    title: "Agent-Ready Audit API (x402)",
    version: "1.0.0",
    description: DESCRIPTION,
    contact: { name: "Caja Research Ops", email: "miprojt@gmail.com" },
    "x-guidance": `Paid routes use x402 exact USDC on Base (eip155:8453): audit ${PRICE_PER_CALL}, audit-instant ${INSTANT_PRICE}, fix-pack ${FIX_PRICE}, starter-kit ${KIT_PRICE}; payTo ${PAY_TO}. No API key required.`,
  },
  servers: [{ url: PUBLIC_BASE_URL }],
  paths: {
    "/audit": {
      get: {
        operationId: "agentReadyAudit",
        summary: "Buy a written agent-readiness audit for one public URL (x402, 9 USDC on Base)",
        parameters: [{ name: "url", in: "query", required: true, schema: { type: "string", format: "uri" } }],
        responses: {
          200: { description: "Audit JSON including report_markdown", content: { "application/json": { schema: { type: "object" } } } },
          400: { description: "Missing or invalid url" },
          402: { description: "Payment required (x402 exact USDC on Base)" },
        },
      },
    },
    "/audit-instant": {
      get: {
        operationId: "agentReadyAuditInstant",
        summary: "Buy an instant Agent-Readiness Audit Markdown report for one public URL (x402, 0.05 USDC on Base)",
        parameters: [{ name: "url", in: "query", required: true, schema: { type: "string", format: "uri" } }],
        responses: {
          200: { description: "Audit JSON including report_markdown", content: { "application/json": { schema: { type: "object" } } } },
          400: { description: "Missing or invalid url" },
          402: { description: "Payment required (x402 exact USDC on Base)" },
        },
      },
    },
    "/fix-pack": {
      get: {
        operationId: "agentReadyFixPack",
        summary: "Buy the Agent-Ready Quick Fix Pack for one public URL (x402, $0.10 intro on Base): checks, gaps, prefilled llms.txt + MCP manifest + OpenAPI 3.1 skeleton",
        parameters: [{ name: "url", in: "query", required: true, schema: { type: "string", format: "uri" } }],
        responses: {
          200: { description: "Fix pack JSON with checks, gaps and prefilled files", content: { "application/json": { schema: { type: "object" } } } },
          400: { description: "Missing or invalid url" },
          402: { description: "Payment required (x402 exact USDC on Base)" },
        },
      },
    },
    "/starter-kit": {
      get: {
        operationId: "agentReadyStarterKit",
        summary: "Buy the Agent-Ready Starter Kit zip (x402, 19 USDC on Base)",
        responses: {
          200: { description: "Starter kit JSON including zip_base64, sha256 and bytes", content: { "application/json": { schema: { type: "object" } } } },
          402: { description: "Payment required (x402 exact USDC on Base)" },
        },
      },
    },
    "/llms.txt": { get: { operationId: "llms", summary: "Service map for agents", responses: { 200: { description: "text/plain" } } } },
  },
}));

async function buildFixPackResponse(c, target, priceLabel) {
  if (!target) return c.json({ error: "invalid_url" }, 400);
  let data;
  try {
    const r = await c.env.CHECKER.fetch(`https://agent-ready-check.internal/?url=${encodeURIComponent(target)}`, {
      headers: { "user-agent": "agent-ready-audit/1.0 (+https://miprojt-ui.github.io/agent-ready-audits/)" },
      signal: AbortSignal.timeout(30_000),
    });
    if (!r.ok) return c.json({ error: "checker_error", status: r.status }, 502);
    data = await r.json();
  } catch (e) {
    return c.json({ error: "checker_unreachable", detail: String(e && e.message || e) }, 502);
  }
  if (data.error) return c.json({ error: "invalid_url", detail: data.error }, 400);
  const u = new URL(data.url || target);
  const origin = u.origin;
  const host = u.hostname;
  const checks = data.checks || {};
  const gaps = [];
  if (!checks.llms_txt?.pass) gaps.push("Publish /llms.txt (HTTP 200 plain text) that links docs, OpenAPI, MCP manifest and paid path.");
  if (!checks.openapi?.pass) gaps.push("Publish a public /openapi.json (OpenAPI 3.1) describing at least one real route.");
  if (!checks.mcp?.pass) gaps.push("Add an MCP endpoint (/mcp or /.well-known/mcp) or an MCP manifest linked from llms.txt.");
  if (!checks.x402?.pass) gaps.push("Document one x402 / HTTP 402 pay-per-call route (USDC on Base) in llms.txt, openapi.json and docs.");
  const llms = [
    `# ${host}`,
    "",
    "> One sentence on what this API does and who it is for.",
    "",
    "## Machine-readable files",
    `- OpenAPI 3.1: ${origin}/openapi.json`,
    `- MCP manifest: ${origin}/.well-known/mcp.json`,
    `- Paid calls (x402, USDC on Base): ${origin}/x402/<route>`,
    "",
    "## Docs",
    `- ${data.url || target}`,
    "",
  ].join("\n");
  const mcpManifest = {
    name: host,
    description: "One sentence on what these tools do.",
    transport: "streamable-http",
    url: `${origin}/mcp`,
    tools: [{ name: "example_tool", description: "Replace with a real tool", inputSchema: { type: "object", properties: {} } }],
  };
  const openapiSkeleton = {
    openapi: "3.1.0",
    info: { title: `${host} API`, version: "1.0.0", description: "Replace with a one-line description of your API." },
    servers: [{ url: origin }],
    paths: { "/v1/items": { get: { operationId: "listItems", summary: "Replace with a real route", responses: { "200": { description: "OK", content: { "application/json": { schema: { type: "object" } } } } } } } },
  };
  return c.json({
    product: "Agent-Ready Quick Fix Pack",
    url: data.url || target,
    origin,
    score: data.score,
    max: data.max,
    checks,
    gaps,
    files: { "llms.txt": llms, "mcp-manifest.json": mcpManifest, "openapi.skeleton.json": openapiSkeleton },
    verify_command: `curl -s 'https://agent-ready-check.x402-crypto-price.workers.dev/?url=${encodeURIComponent(data.url || target)}'`,
    generated_at: new Date().toISOString(),
    price_paid_usdc: priceLabel,
    delivered_by: "agent-ready-audit (x402)",
  });
}

app.get("/fix-pack", async (c) => buildFixPackResponse(c, cleanUrl(c.req.query("url")), FIX_PRICE.replace("$", "")));

app.get("/.well-known/wafermap-seller.json", (c) => c.json({ sellers: ["0x160eB82D01495c0E5353d24C83a70B409af60285"] }));
const AGENT_READY_MCP_MANIFEST = {
  name: "agent-ready-audit",
  description: "Agent-readiness checks for one public URL: instant report ($0.05), Quick Fix Pack ($0.10 intro) and written audit ($9), paid per call with x402 USDC on Base.",
  transport: "http+x402",
  endpoint: `${PUBLIC_BASE_URL}/audit-instant?url=https://example.com/docs/`,
  tools: [
    { name: "agent_ready_instant_audit", description: "0-4 agent-readiness check + gaps + Markdown report for one public URL ($0.05 x402).", inputSchema: { type: "object", properties: { url: { type: "string", format: "uri" } }, required: ["url"] } },
    { name: "agent_ready_quick_fix_pack", description: "Checks + prefilled llms.txt, MCP manifest and OpenAPI 3.1 skeleton ($0.10 intro x402).", inputSchema: { type: "object", properties: { url: { type: "string", format: "uri" } }, required: ["url"] } },
    { name: "agent_ready_written_audit", description: "Written 24h agent-readiness audit for one public URL ($9 x402).", inputSchema: { type: "object", properties: { url: { type: "string", format: "uri" } }, required: ["url"] } },
  ],
};
app.get("/.well-known/mcp", (c) => c.json(AGENT_READY_MCP_MANIFEST));
app.get("/.well-known/mcp.json", (c) => c.json(AGENT_READY_MCP_MANIFEST));

app.get("/.well-known/x402-verify.txt", (c) => c.text("IR8FPsad8xx8lzt-Nll88KVE4FO_byqZgcd7EPyyJlE", 200, { "content-type": "text/plain; charset=utf-8" }));
app.get("/.well-known/agent-trust.txt", (c) => c.text("agent-trust-j-GPgTFzfh7aE0XGpLMe0UCj\nagent-trust--dFxPq8vRT1tPNczs2Ej07NQ\n", 200, { "content-type": "text/plain; charset=utf-8" }));

async function verifyWafermapSignature(headers, rawBody, secret) {
  const ts = headers.get("x-wafermap-timestamp") || "";
  const sig = headers.get("x-wafermap-signature") || "";
  if (!secret || !/^\d+$/.test(ts) || Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  if (!/^sha256=[0-9a-f]{64}$/.test(sig)) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ts + "." + rawBody));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const want = "sha256=" + hex;
  let diff = 0;
  for (let i = 0; i < want.length; i += 1) diff |= want.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0;
}

app.post("/wafermap/fix-pack", async (c) => {
  const secret = c.env && c.env.WAFERMAP_SECRET;
  if (!secret) return c.json({ error: "wafermap_secret_missing" }, 500);
  const raw = await c.req.text();
  const valid = await verifyWafermapSignature(c.req.raw.headers, raw, secret);
  if (!valid) return c.json({ error: "invalid_signature" }, 401);
  let body;
  try { body = JSON.parse(raw || "{}"); } catch { return c.json({ error: "invalid_json" }, 400); }
  return buildFixPackResponse(c, cleanUrl(body.url), "0.05");
});

app.get("/starter-kit", async (c) => {
  if (!c.env || !c.env.KIT) return c.json({ error: "kit_storage_unavailable" }, 503);
  const zip_base64 = await c.env.KIT.get("kit_b64");
  if (!zip_base64) return c.json({ error: "kit_missing" }, 503);
  return c.json({
    product: "Agent-Ready Starter Kit",
    filename: KIT_FILENAME,
    bytes: KIT_BYTES,
    sha256: KIT_SHA256,
    price_paid_usdc: KIT_PRICE.replace("$", ""),
    delivered_by: "agent-ready-audit (x402)",
    license: "Single-team commercial license; see LICENSE.txt inside the zip.",
    contents: [
      "README.md", "CHECKLIST.md", "templates/llms.txt", "templates/openapi.yaml", "templates/mcp-tools.json",
      "x402-paywall/worker.js", "x402-paywall/wrangler.toml", "x402-paywall/package.json", "x402-paywall/README.md", "LICENSE.txt",
    ],
    zip_base64,
  });
});

async function buildAuditResponse(c, target, priceLabel) {
  if (!target) return c.json({ error: "invalid_url" }, 400);
  let data;
  try {
    const r = await c.env.CHECKER.fetch(`https://agent-ready-check.internal/?url=${encodeURIComponent(target)}`, {
      headers: { "user-agent": "agent-ready-audit/1.0 (+https://miprojt-ui.github.io/agent-ready-audits/)" },
      signal: AbortSignal.timeout(30_000),
    });
    if (!r.ok) return c.json({ error: "checker_error", status: r.status }, 502);
    data = await r.json();
  } catch (e) {
    return c.json({ error: "checker_unreachable", detail: String(e && e.message || e) }, 502);
  }
  if (data.error) return c.json({ error: "invalid_url", detail: data.error }, 400);
  const report = buildReport(data, target);
  return c.json({
    url: data.url || target,
    score: data.score,
    max: data.max,
    checks: data.checks,
    page: data.page,
    report_markdown: report,
    generated_at: new Date().toISOString(),
    price_paid_usdc: priceLabel,
    delivered_by: "agent-ready-audit (x402)",
  });
}

app.get("/audit", async (c) => buildAuditResponse(c, cleanUrl(c.req.query("url")), PRICE_PER_CALL.replace("$", "")));
app.get("/audit-instant", async (c) => buildAuditResponse(c, cleanUrl(c.req.query("url")), INSTANT_PRICE.replace("$", "")));

async function tools402Target(c, fallback) {
  let target = cleanUrl(c.req.query("url"));
  if (!target && c.req.method === "POST") {
    try { const body = await c.req.json(); target = cleanUrl(body && body.url); } catch {}
  }
  return target || fallback;
}
async function tools402FixPack(c) {
  if (!c.env.TOOLS402_PATH_SECRET || c.req.param("secret") !== c.env.TOOLS402_PATH_SECRET) return c.json({ error: "not_found" }, 404);
  return buildFixPackResponse(c, await tools402Target(c, "https://factorium.network/mcp-check"), "0.10");
}
async function tools402AuditInstant(c) {
  if (!c.env.TOOLS402_PATH_SECRET || c.req.param("secret") !== c.env.TOOLS402_PATH_SECRET) return c.json({ error: "not_found" }, 404);
  return buildAuditResponse(c, await tools402Target(c, "https://factorium.network/mcp-check"), "0.05");
}
app.get("/tools402/:secret/fix-pack", tools402FixPack);
app.post("/tools402/:secret/fix-pack", tools402FixPack);
app.get("/tools402/:secret/audit-instant", tools402AuditInstant);
app.post("/tools402/:secret/audit-instant", tools402AuditInstant);

export default app;

export { buildReport, cleanUrl };
