// Agent-Ready Checker — free 4-check probe for one public URL (API base or docs page).
// GET /?url=https://example.com/docs/ -> JSON { url, origin, checks, score, max: 4, page }
// v3 (2026-12-25): keeps the given path, reads the page at that URL and follows up to 3 links
// one level deeper (repo/docs) to find llms.txt, openapi, MCP and x402/HTTP 402 evidence.
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "content-type",
};
const UA = "agent-ready-check/1.1 (+https://miprojt-ui.github.io/agent-ready-audits/)";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", ...CORS } });
}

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

async function probe(url, path, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), opts.timeout || 8000);
  try {
    const res = await fetch(url + path, {
      method: opts.method || "GET",
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "user-agent": UA, accept: "*/*" },
    });
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    let body = "";
    if (opts.read !== false) {
      try { body = (await res.text()).slice(0, opts.maxLen || 400000); } catch {}
    }
    return { status: res.status, ct, body };
  } catch (e) {
    return { status: 0, ct: "", body: "", error: String((e && e.message) || e) };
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
    /"?openapi"?\s*:/.test(r.body));
}

function mcpEndpointStatus(r) {
  return [200, 400, 401, 405, 415].includes(r && r.status);
}

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (request.method !== "GET") return json({ error: "method_not_allowed" }, 405);
    const reqUrl = new URL(request.url);
    const input = normalizeUrl(reqUrl.searchParams.get("url") || "");
    if (!input) return json({ error: "invalid_url", message: "Pass ?url=https://public-api.example.com or https://example.com/docs/" }, 400);

    const origin = input.origin;
    const pageUrl = input.href;
    const pathPrefix = input.pathname.endsWith("/") ? input.pathname : input.pathname.replace(/[^/]*$/, "");
    const isRoot = input.pathname === "/" || input.pathname === "";

    const OA_PATHS = ["/openapi.json", "/api/openapi.json", "/docs/openapi.json", "/swagger.json"];
    const llmsPath = pathPrefix + "llms.txt";
    const oaPathUrl = pathPrefix + "openapi.json";

    // Batch 1: page at the given URL + origin-level probes (+ path-level llms/openapi when a path was given).
    const batch1 = await Promise.all([
      probe(pageUrl, "", { read: true, timeout: 8000, maxLen: 400000 }),
      probe(origin, "/llms.txt", { timeout: 7000, maxLen: 200000 }),
      probe(origin, "/mcp", { read: true, timeout: 7000, maxLen: 60000 }),
      probe(origin, "/.well-known/mcp", { read: false, timeout: 7000 }),
      ...OA_PATHS.map((p) => probe(origin, p, { timeout: 7000, maxLen: 400000 })),
      ...(isRoot ? [Promise.resolve(null), Promise.resolve(null)] : [
        probe(origin, llmsPath, { timeout: 7000, maxLen: 200000 }),
        probe(origin, oaPathUrl, { timeout: 7000, maxLen: 400000 }),
      ]),
    ]);
    const page = batch1[0];
    const llmsOrigin = batch1[1];
    const mcpOrigin = batch1[2];
    const well = batch1[3];
    const oaOrigin = OA_PATHS.map((p, i) => [p, batch1[4 + i]]);
    const llmsPathRes = isRoot ? null : batch1[8];
    const oaPathRes = isRoot ? null : batch1[9];

    // Page analysis.
    const pageHtml = isHtml(page) && page.status >= 200 && page.status < 400;
    const pageText = page.status >= 200 && page.status < 500 ? textOf(page) : "";
    const links = pageHtml ? extractLinks(page.body, pageUrl) : [];
    const pageMcp = pageHtml && mentionsMcp(pageText);
    const pageX402 = pageHtml && mentionsX402(pageText);
    const page402 = pageHtml && mentions402(pageText);
    const commonHrefs = links.filter((l) => /(?:^|\/)(?:mcp|mcp\.json)(?:\/|$|\?)|well-known\/mcp|x402/i.test(l));
    const pageHasSignal = pageMcp || pageX402 || page402 || commonHrefs.length > 0;

    // Batch 2: follow up to 3 promising links one level deeper.
    const already = new Set([pageUrl, origin + "/llms.txt", origin + "/mcp", origin + "/.well-known/mcp", ...OA_PATHS.map((p) => origin + p)]);
    const ranked = links
      .filter((l) => !already.has(l))
      .map((l) => ({ l, w: linkWeight(l, pageUrl, pageHasSignal) }))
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

    // MCP: live endpoint/manifest, mention in llms.txt, mention on the page, or one link deeper.
    const deepMcp = deep.find((d) => mentionsMcp(d.text) || /(?:^|\/)(?:mcp|mcp\.json)(?:\/|$|\?)|well-known\/mcp/i.test(d.url));
    const deepMcpEndpoint = deep.find((d) => /(?:^|\/)(?:mcp|mcp\.json)(?:\/|$|\?)|well-known\/mcp/i.test(d.url) && mcpEndpointStatus(d));
    const mcpEndpoint = mcpEndpointStatus(mcpOrigin) ? { at: "/mcp", status: mcpOrigin.status }
      : mcpEndpointStatus(well) ? { at: "/.well-known/mcp", status: well.status }
      : deepMcpEndpoint ? { at: deepMcpEndpoint.url, status: deepMcpEndpoint.status } : null;
    const mcpInLlms = mentionsMcp(llmsBody);
    const mcpLinked = commonHrefs.some((l) => /(?:^|\/)(?:mcp|mcp\.json)(?:\/|$|\?)|\/mcp-server|well-known\/mcp/i.test(l));
    const mcpPass = Boolean(mcpEndpoint || mcpInLlms || pageMcp || deepMcp || mcpLinked);
    const mcpEvidence = mcpEndpoint ? "endpoint"
      : mcpInLlms ? "llms.txt"
      : pageMcp ? "page"
      : deepMcp ? deepMcp.url
      : mcpLinked ? "page_link"
      : null;

    // x402 / HTTP 402: mention in llms.txt, an openapi file, the page, or one link deeper.
    const deepX402 = deep.find((d) => mentionsX402(d.text) || mentions402(d.text));
    const x402InLlms = mentionsX402(llmsBody);
    const x402InOa = Boolean(oaHit && mentionsX402(oaHit[1].body));
    const x402Pass = Boolean(x402InLlms || x402InOa || pageX402 || page402 || deepX402 || commonHrefs.some((l) => /x402/i.test(l)));
    const x402Evidence = x402InLlms ? "llms.txt"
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
        mentioned_in_llms: mcpInLlms,
        mentioned_on_page: Boolean(pageMcp),
        evidence: mcpEvidence,
      },
      x402: {
        pass: x402Pass,
        evidence: x402Evidence,
        http_402_mention: Boolean(page402 || x402InLlms || x402InOa || (deepX402 && mentions402(deepX402.text))),
      },
    };
    const score = Object.values(checks).filter((c) => c.pass).length;
    return json({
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
    });
  },
};
