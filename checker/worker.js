// Agent-Ready Checker — free 4-check probe for one public base URL.
// GET /?url=https://example.com -> JSON { url, checks, score, max: 4 }
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "content-type",
};
const UA = "agent-ready-check/1.0 (+https://miprojt-ui.github.io/agent-ready-audits/)";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", ...CORS } });
}

function normalizeUrl(raw) {
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    const host = u.hostname.toLowerCase();
    if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") || /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.)/.test(host) || host.includes(":")) return null;
    u.hash = "";
    u.search = "";
    return u.origin;
  } catch { return null; }
}

async function probe(url, path, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), opts.timeout || 8000);
  try {
    const res = await fetch(url + path, { method: opts.method || "GET", redirect: "follow", signal: ctrl.signal, headers: { "user-agent": UA, accept: "*/*" } });
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    let body = "";
    if (opts.read !== false) { try { body = (await res.text()).slice(0, 400000); } catch {} }
    return { status: res.status, ct, body };
  } catch (e) {
    return { status: 0, ct: "", body: "", error: String(e && e.message || e) };
  } finally { clearTimeout(t); }
}

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (request.method !== "GET") return json({ error: "method_not_allowed" }, 405);
    const u = new URL(request.url);
    const base = normalizeUrl(u.searchParams.get("url") || "");
    if (!base) return json({ error: "invalid_url", message: "Pass ?url=https://public-api.example.com" }, 400);

    const [llms, oa1, oa2, oa3, sw, mcp, well] = await Promise.all([
      probe(base, "/llms.txt"),
      probe(base, "/openapi.json"),
      probe(base, "/api/openapi.json"),
      probe(base, "/docs/openapi.json"),
      probe(base, "/swagger.json"),
      probe(base, "/mcp", { read: true }),
      probe(base, "/.well-known/mcp", { read: false }),
    ]);

    const llmsOk = llms.status === 200 && !/^\s*<(!doctype|html)/i.test(llms.body);
    const oaCandidates = [["/openapi.json", oa1], ["/api/openapi.json", oa2], ["/docs/openapi.json", oa3], ["/swagger.json", sw]];
    const oaHit = oaCandidates.find(([, r]) => r.status === 200 && (/^\s*\{/.test(r.body) || /(json|yaml|yml)/.test(r.ct)) && /"?openapi"?\s*:/.test(r.body));
    const llmsMentionsMcp = /mcp/i.test(llms.body);
    const mcpHttp = [mcp, well].find((r) => [200, 400, 401, 405, 415].includes(r.status));
    const mcpFound = Boolean(mcpHttp) || llmsMentionsMcp;
    const x402Found = /x402/i.test(llms.body) || Boolean(oaHit && /x402/i.test(oaHit[1].body));

    const checks = {
      llms_txt: { pass: llmsOk, status: llms.status, mentions_mcp: llmsMentionsMcp, mentions_x402: /x402/i.test(llms.body) },
      openapi: { pass: Boolean(oaHit), found_at: oaHit ? oaHit[0] : null, statuses: Object.fromEntries(oaCandidates.map(([p, r]) => [p, r.status])) },
      mcp: { pass: mcpFound, endpoint: mcpHttp ? (mcp === mcpHttp ? "/mcp" : "/.well-known/mcp") : null, status: mcpHttp ? mcpHttp.status : null, mentioned_in_llms: llmsMentionsMcp },
      x402: { pass: x402Found },
    };
    const score = Object.values(checks).filter((c) => c.pass).length;
    return json({ url: base, checked_at: new Date().toISOString(), score, max: 4, checks });
  },
};
