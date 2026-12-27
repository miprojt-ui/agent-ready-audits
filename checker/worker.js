// Agent-Ready Check — free 4-check probe for one public URL (API base or docs page).
// v4 (2026-12-25): also serves /llms.txt, /openapi.json and an MCP JSON-RPC endpoint at /mcp,
// so the checker itself follows the advice it gives (self-check: 4/4).
// GET /?url=https://example.com/docs/ -> JSON { url, origin, checks, score, max: 4, page }
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type, accept, mcp-protocol-version, authorization",
};
const UA = "agent-ready-check/1.2 (+https://miprojt-ui.github.io/agent-ready-audits/)";
const SITE = "https://miprojt-ui.github.io/agent-ready-audits/";

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", ...CORS, ...extraHeaders } });
}

const LLMS = `# Agent-Ready Check

> Free 0-4 agent-readiness check for any public API base URL or docs page. It checks llms.txt, a public openapi.json, an MCP endpoint/manifest, and an x402 / HTTP 402 mention. It keeps the path you give it and follows up to 3 links one level deeper.

## Endpoints

- Check (GET, JSON): https://agent-ready-check.x402-crypto-price.workers.dev/?url=https://example.com/docs/
- OpenAPI 3.1: https://agent-ready-check.x402-crypto-price.workers.dev/openapi.json
- MCP (Streamable HTTP JSON-RPC, POST): https://agent-ready-check.x402-crypto-price.workers.dev/mcp
  Tool: agent_ready_check({"url": "https://example.com/docs/"})
- Official MCP Registry: io.github.miprojt-ui/agent-ready-check (v1.0.0)
- This file: https://agent-ready-check.x402-crypto-price.workers.dev/llms.txt

## Output

Score 0-4 and one object per check (llms_txt, openapi, mcp, x402). \`found_at\`, \`evidence\` and \`page.links_checked\` say exactly what was found and where.

## Notes

- Free, no auth, no data stored. Example: GET /?url=https://polygon.io returns 4/4.
- Paid written fixes (Endpoint Audit $9 / 24h, Starter Kit $19, Launch Pack $49 / 72h, USDC on Base, no KYC): ${SITE}
- Instant x402 audit ($9 USDC on Base via x402 exact, no account): https://agent-ready-audit.x402-crypto-price.workers.dev/audit?url=<public-url>
- Instant x402 audit report ($0.05 USDC on Base via x402 exact, no account): https://agent-ready-audit.x402-crypto-price.workers.dev/audit-instant?url=<public-url>
- Instant x402 Quick Fix Pack ($0.10 intro, USDC on Base via x402 exact, no account): https://agent-ready-audit.x402-crypto-price.workers.dev/fix-pack?url=<public-url>
- Quick Fix Pack on Wafermap Marketplace ($0.05/call): https://wafermap.xyz/v1/m/agent-ready-fix-pack
- Source and public audits: https://github.com/miprojt-ui/agent-ready-audits
`;

const OPENAPI = {
  openapi: "3.1.0",
  info: {
    title: "Agent-Ready Check API",
    version: "4.0.0",
    summary: "Free 0-4 agent-readiness check for a public URL or docs page.",
    description:
      "Checks llms.txt, a public openapi.json, an MCP endpoint/manifest, and an x402 / HTTP 402 mention. Keeps the given URL path and follows up to 3 links one level deeper. Free, no auth. Written audits, templates and a Launch Pack (paid in USDC on Base; x402 pay-per-call services) are linked from " + SITE,
  },
  servers: [{ url: "https://agent-ready-check.x402-crypto-price.workers.dev" }],
  paths: {
    "/": {
      get: {
        operationId: "checkAgentReady",
        summary: "Run the 4-check agent-readiness probe for one public URL",
        parameters: [
          {
            name: "url",
            in: "query",
            required: true,
            description: "Public http(s) URL: an API base URL or a docs/landing page.",
            schema: { type: "string", format: "uri" },
          },
        ],
        responses: {
          200: {
            description: "Check result",
            content: { "application/json": { schema: { $ref: "#/components/schemas/CheckResult" } } },
          },
          400: { description: "Missing or invalid URL (private hosts are rejected)" },
        },
      },
    },
  },
  components: {
    schemas: {
      CheckResult: {
        type: "object",
        required: ["url", "origin", "score", "max", "checks"],
        properties: {
          url: { type: "string" },
          origin: { type: "string" },
          checked_at: { type: "string", format: "date-time" },
          score: { type: "integer", minimum: 0, maximum: 4 },
          max: { type: "integer", const: 4 },
          checks: {
            type: "object",
            properties: {
              llms_txt: { type: "object", properties: { pass: { type: "boolean" }, status: { type: "integer" }, found_at: { type: ["string", "null"] } } },
              openapi: { type: "object", properties: { pass: { type: "boolean" }, found_at: { type: ["string", "null"] } } },
              mcp: { type: "object", properties: { pass: { type: "boolean" }, endpoint: { type: ["string", "null"] }, evidence: { type: ["string", "null"] } } },
              x402: { type: "object", properties: { pass: { type: "boolean" }, evidence: { type: ["string", "null"] } } },
            },
          },
          page: { type: "object", properties: { url: { type: "string" }, status: { type: "integer" }, links_checked: { type: "array", items: { type: "object" } } } },
        },
      },
    },
  },
};

function isPrivateHost(host) {
  return host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") ||
    /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.)/.test(host) || host.includes(":");
}

function normalizeUrl(raw) {
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    if (u.username || u.password) return null;
    if (isPrivateHost(u.hostname.toLowerCase())) return null;
    u.hash = "";
    u.search = "";
    if (!u.pathname) u.pathname = "/";
    return u;
  } catch { return null; }
}

let SERVICE_ENV = null;
async function probe(url, path, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), opts.timeout || 8000);
  try {
    const target = url + path;
    const reqInit = {
      method: opts.method || "GET",
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "user-agent": UA, accept: opts.accept || "*/*", ...(opts.headers || {}) },
      body: opts.body,
    };
    let targetHost = "";
    try { targetHost = new URL(target).hostname; } catch {}
    const binding = targetHost === "weather-x402.x402-crypto-price.workers.dev" ? (SERVICE_ENV && SERVICE_ENV.WEATHER)
      : targetHost === "agent-ready-audit.x402-crypto-price.workers.dev" ? (SERVICE_ENV && SERVICE_ENV.AUDIT)
      : null;
    const res = binding ? await binding.fetch(new Request(target, reqInit)) : await fetch(target, reqInit);
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    let body = "";
    if (opts.read !== false) {
      try { body = (await res.text()).slice(0, opts.maxLen || 400000); } catch {}
    }
    const headers = {
      wwwAuth: res.headers.get("www-authenticate") || "",
      paymentRequired: res.headers.get("payment-required") || res.headers.get("x-payment-required") || "",
      mcpSessionId: res.headers.get("mcp-session-id") || "",
    };
    return { status: res.status, ct, body, finalUrl: res.url, headers };
  } catch (e) {
    return { status: 0, ct: "", body: "", finalUrl: "", error: String((e && e.message) || e) };
  } finally { clearTimeout(t); }
}

function isHtml(r) {
  return /html/i.test(r.ct || "") || /^\s*<(!doctype|html)/i.test((r.body || "").slice(0, 200));
}

function stripTags(html) {
  return String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:[a-z]+|#\d+|#x[0-9a-f]+);/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function textOf(r) {
  if (!r || !r.body) return "";
  return isHtml(r) ? stripTags(r.body) : r.body.slice(0, 400000);
}

const mentionsMcp = (t) => /\bmcp\b|model\s+context\s+protocol/i.test(t || "");
const mentionsX402 = (t) => /\bx402\b/i.test(t || "");
const mentions402 = (t) => /\bhttp\s*402\b|\b402\s+payment\s+required\b/i.test(t || "");

function extractLinks(html, baseUrl) {
  const out = [];
  const seen = new Set();
  const re = /href\s*=\s*["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(html || ""))) {
    const href = String(m[1] || "").trim();
    if (!href || /^(#|mailto:|tel:|javascript:|data:)/i.test(href)) continue;
    try {
      const abs = new URL(href, baseUrl);
      if (abs.protocol !== "https:" && abs.protocol !== "http:") continue;
      if (isPrivateHost(abs.hostname.toLowerCase())) continue;
      abs.hash = "";
      const s = abs.href;
      if (!seen.has(s)) { seen.add(s); out.push(s); }
    } catch {}
  }
  return out;
}

function extractMarkdownLinks(md, baseUrl) {
  const out = [];
  const seen = new Set();
  const re = /https?:\/\/[^\s)\]>"'`]+/g;
  let m;
  while ((m = re.exec(md || ""))) {
    let raw = String(m[0] || "").replace(/[.,;:!?]+$/, "");
    try {
      const abs = new URL(raw, baseUrl);
      if (abs.protocol !== "https:" && abs.protocol !== "http:") continue;
      if (isPrivateHost(abs.hostname.toLowerCase())) continue;
      abs.hash = "";
      const s = abs.href;
      if (!seen.has(s)) { seen.add(s); out.push(s); }
    } catch {}
  }
  return out;
}

function isTemplateLink(link) {
  try {
    const u = new URL(link);
    return /\{[^}]+\}/.test(u.pathname + u.search + u.hash) || /%7B/i.test(u.pathname);
  } catch { return true; }
}

function linkWeight(link, pageUrl, pageHasSignal) {
  let s = 0;
  const l = link.toLowerCase();
  let u;
  try { u = new URL(link); } catch { return -100; }
  if (link === pageUrl) return -100;
  const p = (u.pathname || "").toLowerCase();
  if (p.endsWith("llms.txt")) s += 12;
  if (/openapi|swagger/.test(p)) s += 11;
  if (/(^|\/)(?:mcp|mcp\.json)(\/|$)|well-known\/mcp|mcp-server/.test(p)) s += 10;
  if (/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(l)) s += pageHasSignal ? 8 : 2;
  if (/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/(main|master)\/README/i.test(l)) s += 9;
  if (/manual|readme|docs?\b|\.md(\?|$)/i.test(p)) s += pageHasSignal ? 4 : 2;
  if (u.hostname === new URL(pageUrl).hostname) s += 3;
  if (/bscscan|twitter\.com|x\.com|discord|t\.me|telegram|youtube|linkedin|medium\.com|instagram|facebook/.test(l)) s -= 10;
  if (/\.(png|jpe?g|gif|svg|webp|css|js|ico|woff2?|ttf|zip|mp4|mp3)(\?|$)/i.test(p)) s -= 12;
  if (/\/issues?\/\d+|\/pull\/\d+|\/blob\/.*#/.test(l)) s -= 4;
  return s;
}

function isLlmsOk(r) {
  return Boolean(r && r.status === 200 && r.body && !/^\s*<(!doctype|html)/i.test(r.body));
}

function isOpenApi(r) {
  return Boolean(r && r.status === 200 && r.body &&
    (/^\s*\{/.test(r.body) || /(json|yaml|yml)/.test(r.ct || "")) &&
    /"?(?:openapi|swagger)"?\s*:/.test(r.body));
}

function isJsonRpcMcpResponse(r) {
  if (!r || !r.status || isHtml(r)) return false;
  const ct = String(r.ct || "").toLowerCase();
  const b = String(r.body || "").trim();
  const jsonish = /json|event-stream/.test(ct) || /^[\{\[]/.test(b) || /^event:/.test(b);
  const isRpc = /"jsonrpc"\s*:\s*"2\.0"/.test(b);
  return jsonish && isRpc && r.status >= 200 && r.status < 500;
}

function isMcpAuthChallenge(r) {
  if (!r || r.status !== 401 || isHtml(r)) return false;
  const h = String((r.headers && r.headers.wwwAuth) || "");
  return /resource_metadata/i.test(h);
}

async function mcpInitProbe(origin, path) {
  const payload = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "agent-ready-check", version: "4.3" } } });
  return probe(origin, path, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": "2025-03-26" },
    body: payload,
    read: true,
    timeout: 8000,
    maxLen: 60000,
  });
}

function isMcpManifest(r) {
  if (!r || r.status !== 200 || isHtml(r)) return false;
  const b = String(r.body || "").trim();
  return /^[\{\[]/.test(b) || /json/.test(String(r.ct || "").toLowerCase());
}

function decodeB64Json(h) {
  try {
    let x = String(h || "").replace(/-/g, "+").replace(/_/g, "/");
    while (x.length % 4) x += "=";
    const bin = atob(x);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch { return null; }
}

function parseX402Header(r) {
  const h = r && r.headers && r.headers.paymentRequired;
  if (!h) return null;
  const j = decodeB64Json(h);
  if (!j || (!j.x402Version && !Array.isArray(j.accepts))) return null;
  const accepts = Array.isArray(j.accepts) ? j.accepts : [];
  return {
    x402Version: j.x402Version || null,
    networks: [...new Set(accepts.map((a) => a && a.network).filter(Boolean))],
    schemes: [...new Set(accepts.map((a) => a && a.scheme).filter(Boolean))],
    accepted: accepts.length,
  };
}

async function runCheck(input) {
  const origin = input.origin;
  const pageUrl = input.href;
  const inputPathPrefix = input.pathname.endsWith("/") ? input.pathname : input.pathname.replace(/[^/]*$/, "");
  const isRoot = input.pathname === "/" || input.pathname === "";

  const OA_PATHS = ["/openapi.json", "/api/openapi.json", "/docs/openapi.json", "/swagger.json"];
  const initLlmsPath = inputPathPrefix + "llms.txt";
  const initOaPath = inputPathPrefix + "openapi.json";

  // Batch 1: page at the given URL + origin-level probes (+ path-level llms/openapi when a path was given).
  const batch1 = await Promise.all([
    probe(pageUrl, "", { read: true, timeout: 8000, maxLen: 400000 }),
    probe(origin, "/llms.txt", { timeout: 7000, maxLen: 200000 }),
    probe(origin, "/mcp", { read: true, timeout: 7000, maxLen: 60000 }),
    probe(origin, "/.well-known/mcp", { read: false, timeout: 7000 }),
    ...OA_PATHS.map((p) => probe(origin, p, { timeout: 7000, maxLen: 400000 })),
    ...(isRoot ? [Promise.resolve(null), Promise.resolve(null)] : [
      probe(origin, initLlmsPath, { timeout: 7000, maxLen: 200000 }),
      probe(origin, initOaPath, { timeout: 7000, maxLen: 400000 }),
    ]),
  ]);
  const page = batch1[0];
  const llmsOrigin = batch1[1];
  const mcpOrigin = batch1[2];
  const well = batch1[3];
  const oaOrigin = OA_PATHS.map((p, i) => [p, batch1[4 + i]]);
  let llmsPathRes = isRoot ? null : batch1[8];
  let oaPathRes = isRoot ? null : batch1[9];

  // If the page redirected to another path (e.g. /docs -> /docs/), also probe the resolved path prefix.
  let pathPrefix = inputPathPrefix;
  let resolvedPageUrl = pageUrl;
  try {
    if (page.finalUrl) {
      const fu = new URL(page.finalUrl);
      fu.hash = ""; fu.search = "";
      const fp = fu.pathname.endsWith("/") ? fu.pathname : fu.pathname.replace(/[^/]*$/, "");
      if (fu.origin === origin && fp !== inputPathPrefix) {
        pathPrefix = fp;
        resolvedPageUrl = fu.href;
        const [l2, o2] = await Promise.all([
          probe(origin, fp + "llms.txt", { timeout: 7000, maxLen: 200000 }),
          probe(origin, fp + "openapi.json", { timeout: 7000, maxLen: 400000 }),
        ]);
        llmsPathRes = l2; oaPathRes = o2;
      }
    }
  } catch {}
  const llmsPath = pathPrefix + "llms.txt";
  const oaPathUrl = pathPrefix + "openapi.json";

  // Page analysis.
  const pageHtml = isHtml(page) && page.status >= 200 && page.status < 400;
  const pageMarkdown = !isHtml(page) && /markdown|text\/plain|text\/x-markdown/i.test(page.ct || "") && page.status >= 200 && page.status < 400;
  const pageText = page.status >= 200 && page.status < 500 ? textOf(page) : "";
  const links = pageHtml ? extractLinks(page.body, resolvedPageUrl) : pageMarkdown ? extractMarkdownLinks(page.body || "", resolvedPageUrl) : [];
  const pageReadable = pageHtml || pageMarkdown;
  const pageMcp = pageReadable && mentionsMcp(pageText);
  const pageX402 = pageReadable && mentionsX402(pageText);
  const page402 = pageReadable && mentions402(pageText);
  const commonHrefs = links.filter((l) => /(?:^|\/)(?:mcp|mcp\.json)(?:\/|$|\?)|well-known\/mcp|x402/i.test(l));
  const pageHasSignal = pageMcp || pageX402 || page402 || commonHrefs.length > 0;

  // Batch 2: follow up to 3 promising links one level deeper.
  const already = new Set([pageUrl, resolvedPageUrl, origin + "/llms.txt", origin + llmsPath, origin + oaPathUrl, origin + "/mcp", origin + "/.well-known/mcp", ...OA_PATHS.map((p) => origin + p)]);
  const ranked = links
    .filter((l) => !already.has(l) && !isTemplateLink(l))
    .map((l) => ({ l, w: linkWeight(l, resolvedPageUrl, pageHasSignal) }))
    .filter((x) => x.w > 0)
    .sort((a, b) => b.w - a.w)
    .slice(0, 3)
    .map((x) => x.l);
  const deepRaw = await Promise.all(ranked.map((l) => probe(l, "", { read: true, timeout: 7000, maxLen: 500000 }).then((r) => ({ url: l, ...r }))));
  const deep = deepRaw.map((d) => ({ ...d, text: d.status >= 200 && d.status < 500 ? textOf(d) : "" }));

  // llms.txt candidates: origin, path prefix (if any), linked llms.txt files.
  const deepLlms = deep.filter((d) => /llms\.txt/i.test(d.url) && isLlmsOk(d));
  const llmsCandidates = [
    { at: "/llms.txt", r: llmsOrigin },
    ...(llmsPathRes ? [{ at: llmsPath, r: llmsPathRes }] : []),
    ...deepLlms.map((d) => ({ at: d.url, r: d })),
  ];
  const llmsHit = llmsCandidates.find((c) => isLlmsOk(c.r));
  const llmsBody = llmsHit ? llmsHit.r.body : (llmsOrigin.body || "");

  // OpenAPI candidates: origin paths, path-level openapi.json, linked openapi/swagger files.
  const deepOa = deep.filter((d) => /openapi|swagger/i.test(d.url));
  const oaCandidates = [
    ...oaOrigin.map(([p, r]) => [p, r]),
    ...(oaPathRes ? [[oaPathUrl, oaPathRes]] : []),
    ...deepOa.map((d) => [d.url, d]),
  ];
  const oaHit = oaCandidates.find(([, r]) => isOpenApi(r));
  const oaStatuses = Object.fromEntries(oaOrigin.map(([p, r]) => [p, r.status]));

  // MCP: require a real JSON-RPC initialize reply (or a 401 MCP auth challenge with resource_metadata, or a JSON manifest).
  let mcpLive = null;
  if (mcpOrigin.status && mcpOrigin.status >= 200 && mcpOrigin.status < 500 && !isHtml(mcpOrigin)) {
    const init = await mcpInitProbe(origin, "/mcp");
    if (isJsonRpcMcpResponse(init)) mcpLive = { at: "/mcp", status: init.status, method: "initialize" };
    else if (isMcpAuthChallenge(init)) mcpLive = { at: "/mcp", status: 401, method: "auth_challenge" };
    else if (isMcpAuthChallenge(mcpOrigin)) mcpLive = { at: "/mcp", status: 401, method: "auth_challenge" };
  }
  if (!mcpLive && isMcpManifest(well)) mcpLive = { at: "/.well-known/mcp", status: well.status, method: "manifest" };
  if (!mcpLive) {
    for (const d of deep.filter((x) => /(?:^|\/)(?:mcp|mcp\.json)(?:\/|$|\?)|well-known\/mcp/i.test(x.url))) {
      if (isMcpManifest(d)) { mcpLive = { at: d.url, status: d.status, method: "manifest" }; break; }
      if (d.status && d.status >= 200 && d.status < 500 && !isHtml(d)) {
        const u = new URL(d.url);
        const init = await mcpInitProbe(u.origin, u.pathname + u.search);
        if (isJsonRpcMcpResponse(init)) { mcpLive = { at: d.url, status: init.status, method: "initialize" }; break; }
        if (isMcpAuthChallenge(init)) { mcpLive = { at: d.url, status: 401, method: "auth_challenge" }; break; }
      }
    }
  }
  const deepMcp = deep.find((d) => mentionsMcp(d.text) || /(?:^|\/)(?:mcp|mcp\.json)(?:\/|$|\?)|well-known\/mcp/i.test(d.url));
  const mcpEndpoint = mcpLive;
  const mcpInLlms = mentionsMcp(llmsBody);
  const mcpLinked = commonHrefs.some((l) => /(?:^|\/)(?:mcp|mcp\.json)(?:\/|$|\?)|\/mcp-server|well-known\/mcp/i.test(l));
  const mcpDocumented = Boolean(mcpInLlms || pageMcp || deepMcp || mcpLinked);
  const mcpPass = Boolean(mcpEndpoint);
  const mcpEvidence = mcpEndpoint ? (mcpEndpoint.method === "manifest" ? "manifest" : "endpoint")
    : mcpDocumented ? "documented_only"
    : null;

  // x402 / HTTP 402: live PAYMENT-REQUIRED header/quote, or mention in llms.txt/openapi/page/one link deeper.
  const x402Quote = parseX402Header(page) || parseX402Header(mcpOrigin) || parseX402Header(well);
  const deepX402 = deep.find((d) => mentionsX402(d.text) || mentions402(d.text));
  const x402InLlms = mentionsX402(llmsBody);
  const x402InOa = Boolean(oaHit && mentionsX402(oaHit[1].body));
  const x402Documented = Boolean(x402InLlms || x402InOa || pageX402 || page402 || deepX402 || commonHrefs.some((l) => /x402/i.test(l)));
  const x402Pass = Boolean(x402Quote || x402Documented);
  const x402Evidence = x402Quote ? "header:payment-required"
    : x402InLlms ? "llms.txt"
    : x402InOa ? "openapi"
    : pageX402 ? "page:x402"
    : page402 ? "page:http-402"
    : deepX402 ? deepX402.url
    : commonHrefs.some((l) => /x402/i.test(l)) ? "page_link"
    : null;

  const checks = {
    llms_txt: {
      pass: Boolean(llmsHit),
      status: llmsOrigin.status,
      found_at: llmsHit ? llmsHit.at : null,
      mentions_mcp: mcpInLlms,
      mentions_x402: x402InLlms,
      ...(llmsPathRes ? { path_status: llmsPathRes.status } : {}),
    },
    openapi: {
      pass: Boolean(oaHit),
      found_at: oaHit ? oaHit[0] : null,
      statuses: oaStatuses,
      ...(oaPathRes ? { path_status: oaPathRes.status } : {}),
    },
    mcp: {
      pass: mcpPass,
      endpoint: mcpEndpoint ? mcpEndpoint.at : null,
      status: mcpEndpoint ? mcpEndpoint.status : null,
      documented: mcpDocumented,
      mentioned_in_llms: mcpInLlms,
      mentioned_on_page: Boolean(pageMcp),
      evidence: mcpEvidence,
    },
    x402: {
      pass: x402Pass,
      evidence: x402Evidence,
      quote_present: Boolean(x402Quote),
      quote_version: x402Quote ? x402Quote.x402Version : null,
      quote_networks: x402Quote ? x402Quote.networks : [],
      documented_in_text: x402Documented,
      http_402_mention: Boolean(page402 || x402InLlms || x402InOa || (deepX402 && mentions402(deepX402.text))),
    },
  };
  const score = Object.values(checks).filter((c) => c.pass).length;
  return {
    url: pageUrl,
    origin,
    checked_at: new Date().toISOString(),
    score,
    max: 4,
    checks,
    page: {
      url: pageUrl,
      status: page.status,
      mentions_mcp: Boolean(pageMcp),
      mentions_x402: Boolean(pageX402),
      mentions_402: Boolean(page402),
      links_checked: deep.map((d) => ({ url: d.url, status: d.status })),
    },
  };
}

function formatSummary(d) {
  const c = d.checks || {};
  const pf = (b) => (b ? "PASS" : "FAIL");
  const mcpExtra = c.mcp?.endpoint ? `${c.mcp.endpoint} ${c.mcp.status || ""}`.trim()
    : c.mcp?.evidence === "documented_only" ? "documented only — no live MCP endpoint/manifest found"
    : c.mcp?.pass ? "found" : "not found";
  const x402Extra = c.x402?.evidence ? ` (${c.x402.evidence})` : "";
  const lines = [
    `Agent-Ready Check for ${d.url}`,
    `Score: ${d.score}/${d.max}`,
    `- llms.txt: ${pf(c.llms_txt?.pass)}${c.llms_txt?.found_at ? " (" + c.llms_txt.found_at + ")" : ""}`,
    `- public openapi.json: ${pf(c.openapi?.pass)}${c.openapi?.found_at ? " (" + c.openapi.found_at + ")" : ""}`,
    `- MCP endpoint/manifest: ${pf(c.mcp?.pass)} (${mcpExtra})`,
    `- x402 / HTTP 402 mention: ${pf(c.x402?.pass)}${x402Extra}`,
  ];
  const lc = d.page?.links_checked || [];
  if (lc.length) lines.push("Looked one link deeper: " + lc.map((x) => x.url.replace(/^https?:\/\//, "").slice(0, 70) + ` (${x.status})`).join(", "));
  lines.push(`Details & paid fixes: ${SITE}`);
  lines.push(`Instant x402 audit ($9 USDC on Base, no account): https://agent-ready-audit.x402-crypto-price.workers.dev/audit?url=${encodeURIComponent(d.url)}`);
  lines.push(`Instant x402 audit report ($0.05 USDC on Base, no account): https://agent-ready-audit.x402-crypto-price.workers.dev/audit-instant?url=${encodeURIComponent(d.url)}`);
  lines.push(`Instant x402 Quick Fix Pack ($0.10 intro, USDC on Base, no account): https://agent-ready-audit.x402-crypto-price.workers.dev/fix-pack?url=${encodeURIComponent(d.url)}`);
  lines.push(`Quick Fix Pack on Wafermap Marketplace ($0.05/call): https://wafermap.xyz/v1/m/agent-ready-fix-pack`);
  return lines.join("\n");
}

async function handleMcp(request) {
  if (request.method !== "POST") {
    return json({ error: "method_not_allowed", message: "MCP endpoint: POST JSON-RPC 2.0 here (initialize, tools/list, tools/call)." }, 405, { allow: "POST" });
  }
  let body;
  try { body = await request.json(); }
  catch { return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400); }
  const msgs = Array.isArray(body) ? body : [body];
  const responses = [];
  for (const msg of msgs) {
    if (!msg || typeof msg !== "object") continue;
    const { id, method } = msg;
    const params = msg.params || {};
    if (id === undefined) continue; // notifications (e.g. notifications/initialized)
    try {
      if (method === "initialize") {
        responses.push({ jsonrpc: "2.0", id, result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "agent-ready-check", version: "4.0.0" },
          instructions: "Free agent-readiness check. Call agent_ready_check with a public URL (API base or docs page).",
        } });
      } else if (method === "ping") {
        responses.push({ jsonrpc: "2.0", id, result: {} });
      } else if (method === "tools/list") {
        responses.push({ jsonrpc: "2.0", id, result: { tools: [{
          name: "agent_ready_check",
          description: "Run the free 0-4 agent-readiness check (llms.txt, public openapi.json, MCP endpoint/manifest, x402/HTTP 402 mention) for a public URL or docs page. Keeps the path and follows up to 3 links one level deeper.",
          inputSchema: { type: "object", properties: { url: { type: "string", description: "Public http(s) URL: API base or docs page" } }, required: ["url"] },
        }] } });
      } else if (method === "tools/call") {
        if (params.name !== "agent_ready_check") {
          responses.push({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: "Unknown tool: " + String(params.name) }], isError: true } });
          continue;
        }
        const input = normalizeUrl(String((params.arguments || {}).url || ""));
        if (!input) {
          responses.push({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: "Invalid or private URL. Pass a public http(s) URL." }], isError: true } });
          continue;
        }
        const result = await runCheck(input);
        responses.push({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: formatSummary(result) }] } });
      } else {
        responses.push({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found: " + String(method) } });
      }
    } catch (e) {
      responses.push({ jsonrpc: "2.0", id, error: { code: -32603, message: String((e && e.message) || e) } });
    }
  }
  if (!responses.length) return new Response(null, { status: 202, headers: CORS });
  return json(Array.isArray(body) ? responses : responses[0]);
}

export default {
  async fetch(request, env) {
    SERVICE_ENV = env || null;
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    const reqUrl = new URL(request.url);
    const path = reqUrl.pathname.replace(/\/+$/, "") || "/";

    if (path === "/mcp") return handleMcp(request);
    if (request.method !== "GET") return json({ error: "method_not_allowed" }, 405);

    if (path === "/llms.txt") {
      return new Response(LLMS, { headers: { "content-type": "text/plain; charset=utf-8", ...CORS } });
    }
    if (path === "/openapi.json") return json(OPENAPI);

    if (path === "/" || path === "") {
      const raw = reqUrl.searchParams.get("url");
      if (!raw) {
        return json({
          service: "Agent-Ready Check",
          description: "Free 0-4 agent-readiness check for a public URL or docs page: llms.txt, public openapi.json, MCP endpoint/manifest, x402/HTTP 402 mention. Keeps the path and follows up to 3 links one level deeper.",
          score_endpoint: reqUrl.origin + "/?url=https://example.com/docs/",
          openapi: reqUrl.origin + "/openapi.json",
          llms: reqUrl.origin + "/llms.txt",
          mcp: { endpoint: reqUrl.origin + "/mcp", transport: "streamable-http (JSON-RPC over POST)", tool: "agent_ready_check" },
          docs: SITE,
        });
      }
      const input = normalizeUrl(raw);
      if (!input) return json({ error: "invalid_url", message: "Pass ?url=https://public-api.example.com or https://example.com/docs/" }, 400);
      return json(await runCheck(input));
    }
    return json({ error: "not_found" }, 404);
  },
};
