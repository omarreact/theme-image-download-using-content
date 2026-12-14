const UA = "PINCODE-IT/1.0 (project visual research)";

export type Hit = {
  id: string;
  title: string;
  thumb: string;
  full: string;
  page: string;
  source: string;
  license: string;
  creator: string;
};

export type SearchResult = {
  ok: true;
  title: string;
  direction: string;
  queries: string[];
  hits: Hit[];
  notes: string[];
};

type Plan = { title: string; direction: string; queries: string[] };

function hashId(value: string): string {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

export function isSafePublicUrl(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return false;
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "0.0.0.0" ||
    host === "::1"
  ) {
    return false;
  }
  if (isPrivateIp(host)) return false;
  return true;
}

function isPrivateIp(host: string): boolean {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (!m) return false;
  const n = m.slice(1).map((p) => Number(p));
  if (n.some((x) => x > 255)) return true;
  const [a, b] = n;
  if (a === 10 || a === 127 || a === 0) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}

async function fetchPublic(
  url: string,
  ms: number,
  accept: string,
): Promise<{ res: Response; finalUrl: string } | null> {
  let current = url;
  for (let hop = 0; hop < 4; hop++) {
    if (!isSafePublicUrl(current)) return null;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(current, {
        signal: ctrl.signal,
        redirect: "manual",
        headers: { "User-Agent": UA, Accept: accept },
      });
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get("location");
        await res.body?.cancel().catch(() => undefined);
        if (!loc) return null;
        current = new URL(loc, current).toString();
        continue;
      }
      return { res, finalUrl: current };
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

async function readCapped(res: Response, bytes: number): Promise<{ data: Uint8Array; overflow: boolean } | null> {
  const reader = res.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let total = 0;
  let overflow = false;
  while (total < bytes) {
    const { done, value } = await reader.read();
    if (done || !value) break;
    const room = bytes - total;
    if (value.length > room) {
      chunks.push(value.subarray(0, room));
      total += room;
      overflow = true;
      break;
    }
    chunks.push(value);
    total += value.length;
  }
  reader.cancel().catch(() => undefined);
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }
  return { data: merged, overflow };
}

async function fetchText(url: string, ms: number, bytes: number): Promise<string | null> {
  const got = await fetchPublic(url, ms, "text/html,application/json");
  if (!got || !got.res.ok) return null;
  const buf = await readCapped(got.res, bytes);
  if (!buf) return null;
  return new TextDecoder().decode(buf.data);
}

function stripTags(value: string): string {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/&/g, "&")
    .replace(/"/g, '"')
    .replace(/&#39;|'/g, "'")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

async function planBrief(brief: string): Promise<Plan> {
  const fallback: Plan = {
    title: "Project",
    direction: "Concrete scenes: screens, desks, rooms, and materials. Not logos or piles of cash.",
    queries: fallbackQueries(brief),
  };
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return fallback;

  const res = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "grok-4.5",
      temperature: 0.3,
      max_tokens: 420,
      messages: [
        {
          role: "system",
          content:
            "You plan stock-photo searches. The brief may be Bangla or English. Reply with JSON only: {\"title\": string (short English name), \"direction\": string (one English sentence), \"queries\": string[4]}. Each query is 3 to 5 plain English words a photo library can match, such as \"candlestick chart screen\" or \"server room racks\". No sentences, no brand names, no celebrity names, no currency piles, handshakes, or logos.",
        },
        { role: "user", content: brief.slice(0, 6000) },
      ],
    }),
  });
  if (!res.ok) return fallback;
  const body = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const raw = body.choices?.[0]?.message?.content ?? "";
  const parsed = parsePlan(raw);
  if (!parsed) return fallback;
  return parsed;
}

function parsePlan(raw: string): Plan | null {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const data = JSON.parse(raw.slice(start, end + 1)) as {
      title?: unknown;
      direction?: unknown;
      queries?: unknown;
    };
    const queries = Array.isArray(data.queries)
      ? data.queries.map((q) => String(q).trim()).filter((q) => q.length > 2).slice(0, 4)
      : [];
    if (queries.length === 0) return null;
    return {
      title: String(data.title ?? "Project").slice(0, 80),
      direction: String(data.direction ?? "").slice(0, 280),
      queries,
    };
  } catch {
    return null;
  }
}

function fallbackQueries(brief: string): string[] {
  const words = brief
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);
  const head = [...new Set(words)].slice(0, 6).join(" ");
  if (head.length < 8) {
    return ["professional workspace with monitors", "close up of a data dashboard on a screen"];
  }
  return [head, `${head} workspace photograph`].slice(0, 4);
}

type OpenverseHit = {
  id?: string;
  title?: string;
  url?: string;
  thumbnail?: string;
  foreign_landing_url?: string;
  license?: string;
  creator?: string;
  source?: string;
  width?: number;
  tags?: { name?: string }[];
};

function contentWords(query: string): string[] {
  const stop = new Set(["and", "the", "with", "from", "into", "over", "that", "this", "your"]);
  return query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 3 && !stop.has(word));
}

function keepRelevant(query: string, hits: Hit[], extra: (hit: Hit) => string): Hit[] {
  const words = contentWords(query);
  if (words.length === 0) return hits;
  const scored = hits
    .map((hit) => {
      const title = hit.title.toLowerCase();
      const more = extra(hit).toLowerCase().slice(0, 240);
      let titleScore = 0;
      let extraScore = 0;
      for (const word of words) {
        if (title.includes(word)) titleScore += 1;
        else if (more.includes(word)) extraScore += 1;
      }
      return { hit, titleScore, extraScore };
    })
    .filter((item) => item.titleScore > 0 || item.extraScore >= 2)
    .sort((a, b) => b.titleScore - a.titleScore || b.extraScore - a.extraScore);
  return scored.map((item) => item.hit);
}

function queryVariants(query: string): string[] {
  const stop = new Set(["and", "the", "with", "on", "of", "a", "an", "for", "from", "into", "over"]);
  const words = query
    .split(/\s+/)
    .map((word) => word.replace(/[^a-z0-9-]/gi, ""))
    .filter((word) => word.length > 2 && !stop.has(word.toLowerCase()));
  const variants = [query.trim()];
  if (words.length > 3) variants.push(words.slice(0, 4).join(" "));
  if (words.length > 2) variants.push(words.slice(0, 3).join(" "));
  return [...new Set(variants.filter((item) => item.length > 2))];
}

async function searchOpenverse(query: string, pageSize: number): Promise<Hit[]> {
  for (const variant of queryVariants(query)) {
    const hits = await searchOpenverseOnce(variant, pageSize);
    if (hits.length > 0) return hits;
  }
  return [];
}

async function searchOpenverseOnce(query: string, pageSize: number): Promise<Hit[]> {
  const url = new URL("https://api.openverse.org/v1/images/");
  url.searchParams.set("q", query);
  url.searchParams.set("page_size", "20");
  url.searchParams.set("license_type", "commercial");
  url.searchParams.set("mature", "false");
  const text = await fetchText(url.toString(), 12000, 900_000);
  if (!text) return [];
  let data: { results?: OpenverseHit[] };
  try {
    data = JSON.parse(text) as { results?: OpenverseHit[] };
  } catch {
    return [];
  }
  const ranked: { hit: Hit; extra: string }[] = [];
  for (const item of data.results ?? []) {
    if (!item.url || !isSafePublicUrl(item.url)) continue;
    if (item.width && item.width < 480) continue;
    const full = item.url;
    const tags = (item.tags ?? [])
      .map((tag) => tag.name ?? "")
      .filter(Boolean)
      .join(" ");
    ranked.push({
      extra: tags,
      hit: {
        id: `ov-${item.id ?? hashId(full)}`,
        title: (item.title || query).slice(0, 140),
        thumb: item.thumbnail && isSafePublicUrl(item.thumbnail) ? item.thumbnail : full,
        full,
        page: item.foreign_landing_url && isSafePublicUrl(item.foreign_landing_url) ? item.foreign_landing_url : full,
        source: item.source || "openverse",
        license: (item.license || "commercial").toUpperCase(),
        creator: item.creator || "",
      },
    });
  }
  const hits = keepRelevant(
    query,
    ranked.map((item) => item.hit),
    (hit) => ranked.find((item) => item.hit === hit)?.extra ?? "",
  );
  return hits.slice(0, pageSize);
}

async function searchWikimedia(query: string, limit: number): Promise<Hit[]> {
  for (const variant of queryVariants(query)) {
    const hits = await searchWikimediaOnce(variant, limit);
    if (hits.length > 0) return hits;
  }
  return [];
}

async function searchWikimediaOnce(query: string, limit: number): Promise<Hit[]> {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("generator", "search");
  url.searchParams.set("gsrsearch", `${query} filetype:bitmap`);
  url.searchParams.set("gsrnamespace", "6");
  url.searchParams.set("gsrlimit", String(Math.min(10, limit)));
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url|mime|extmetadata");
  url.searchParams.set("iiurlwidth", "960");
  url.searchParams.set("format", "json");
  const text = await fetchText(url.toString(), 12000, 900_000);
  if (!text) return [];
  type Info = {
    thumburl?: string;
    url?: string;
    mime?: string;
    descriptionurl?: string;
    extmetadata?: Record<string, { value?: string }>;
  };
  let data: { query?: { pages?: Record<string, { title?: string; imageinfo?: Info[] }> } };
  try {
    data = JSON.parse(text);
  } catch {
    return [];
  }
  const ranked: { hit: Hit; extra: string }[] = [];
  for (const page of Object.values(data.query?.pages ?? {})) {
    const info = page.imageinfo?.[0];
    if (!info?.url || !info.mime?.startsWith("image/")) continue;
    if (info.mime.includes("svg") || info.mime.includes("tiff")) continue;
    if (!isSafePublicUrl(info.url)) continue;
    const license = stripTags(info.extmetadata?.LicenseShortName?.value ?? "Wikimedia");
    const creator = stripTags(info.extmetadata?.Artist?.value ?? "").slice(0, 80);
    const title = (page.title ?? query).replace(/^File:/, "");
    ranked.push({
      extra: stripTags(info.extmetadata?.ImageDescription?.value ?? ""),
      hit: {
        id: `wm-${hashId(info.url)}`,
        title: title.slice(0, 140),
        thumb: info.thumburl && isSafePublicUrl(info.thumburl) ? info.thumburl : info.url,
        full: info.url,
        page: info.descriptionurl && isSafePublicUrl(info.descriptionurl) ? info.descriptionurl : info.url,
        source: "wikimedia",
        license: license.slice(0, 40),
        creator,
      },
    });
  }
  return keepRelevant(query, ranked.map((item) => item.hit), (hit) => ranked.find((item) => item.hit === hit)?.extra ?? "");
}

function extractImages(html: string, base: string, source: string): Hit[] {
  const found = new Set<string>();
  const push = (raw: string | undefined) => {
    if (!raw) return;
    try {
      const abs = new URL(raw, base).toString();
      if (!isSafePublicUrl(abs)) return;
      if (/\.(svg|gif|ico)(\?|$)/i.test(abs)) return;
      if (/sprite|favicon|logo|icon|pixel|1x1|badge/i.test(abs)) return;
      found.add(abs);
    } catch {
      /* skip */
    }
  };
  const og =
    html.match(/property=["']og:image(?::url)?["'][^>]*content=["']([^"']+)["']/i) ??
    html.match(/content=["']([^"']+)["'][^>]*property=["']og:image(?::url)?["']/i);
  push(og?.[1]);
  for (const match of html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) {
    push(match[1]);
    if (found.size >= 10) break;
  }
  return [...found].slice(0, 8).map((full) => {
    const file = decodeURIComponent(full.split("/").pop()?.split("?")[0] ?? source)
      .replace(/\.[a-z0-9]+$/i, "")
      .replace(/[-_]+/g, " ")
      .trim();
    return {
      id: `site-${hashId(full)}`,
      title: (file || source).slice(0, 140),
      thumb: full,
      full,
      page: base,
      source,
      license: "site",
      creator: "",
    };
  });
}

async function searchSite(raw: string): Promise<Hit[]> {
  if (!isSafePublicUrl(raw)) return [];
  let page: URL;
  try {
    page = new URL(raw);
  } catch {
    return [];
  }
  const html = await fetchText(page.toString(), 9000, 400_000);
  if (!html) return [];
  return extractImages(html, page.toString(), page.hostname.replace(/^www\./, ""));
}

function mix(groups: Hit[][], count: number): Hit[] {
  const seen = new Set<string>();
  const out: Hit[] = [];
  const idx = groups.map(() => 0);
  let progress = true;
  while (out.length < count && progress) {
    progress = false;
    for (let g = 0; g < groups.length; g++) {
      const group = groups[g] ?? [];
      while (idx[g]! < group.length) {
        const hit = group[idx[g]!]!;
        idx[g]! += 1;
        const key = hit.full.split("?")[0] ?? hit.full;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(hit);
        progress = true;
        break;
      }
      if (out.length >= count) break;
    }
  }
  return out;
}

export async function searchVisuals(input: {
  brief: string;
  count: number;
  sites: string[];
}): Promise<SearchResult | { ok: false; error: string }> {
  const plan = await planBrief(input.brief);
  const perQuery = Math.min(16, Math.max(8, Math.ceil(input.count / Math.max(1, plan.queries.length)) + 4));
  const jobs = plan.queries.flatMap((query) => [
    searchOpenverse(query, perQuery),
    searchWikimedia(query, 6),
  ]);
  const siteJobs = input.sites.slice(0, 4).map((site) => searchSite(site));
  const [stockSettled, siteSettled] = await Promise.all([
    Promise.allSettled(jobs),
    Promise.allSettled(siteJobs),
  ]);
  const groups: Hit[][] = [];
  for (const item of siteSettled) {
    if (item.status === "fulfilled" && item.value.length > 0) groups.push(item.value);
  }
  const byQuery = new Map<string, Hit[]>();
  plan.queries.forEach((query, index) => {
    const open = stockSettled[index * 2];
    const wiki = stockSettled[index * 2 + 1];
    const bucket: Hit[] = [];
    if (open?.status === "fulfilled") bucket.push(...open.value);
    if (wiki?.status === "fulfilled") bucket.push(...wiki.value);
    if (bucket.length > 0) byQuery.set(query, bucket);
  });
  for (const bucket of byQuery.values()) groups.push(bucket);
  const notes = [
    "Photos come from Openverse (including commercially licensed Flickr) and Wikimedia. The license stays on each card. Pexels, Unsplash, and Pixabay block automated collection — paste a page link if you want the images that page shows.",
  ];
  if (!process.env.XAI_API_KEY) {
    notes.unshift("Grok is unavailable here, so the search used plain keywords from the brief.");
  }
  const picked = mix(groups, input.count);
  if (picked.length === 0) {
    return { ok: false, error: "Nothing matched this brief. Name a concrete scene and try again." };
  }
  return {
    ok: true,
    title: plan.title,
    direction: plan.direction,
    queries: plan.queries,
    hits: picked,
    notes,
  };
}

export async function generateFrames(input: {
  brief: string;
  direction: string;
}): Promise<{ ok: true; images: { id: string; url: string }[] } | { ok: false; error: string }> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return { ok: false, error: "Original frames are unavailable in this environment." };
  const prompt = [
    "Editorial photograph, no text, no watermark, no logo, no collage.",
    input.direction || "A precise, modern workspace related to the project.",
    "Project context:",
    input.brief.slice(0, 500),
  ].join(" ");
  const res = await fetch("https://api.x.ai/v1/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "grok-imagine-image",
      prompt: prompt.slice(0, 1200),
      n: 4,
      response_format: "url",
    }),
  });
  if (!res.ok) {
    return { ok: false, error: `Could not make frames (${res.status}). Try again in a moment.` };
  }
  const body = (await res.json()) as { data?: { url?: string }[] };
  const images = (body.data ?? [])
    .map((item, index) => ({ id: `gen-${index}-${hashId(item.url ?? String(index))}`, url: item.url ?? "" }))
    .filter((item) => item.url && isSafePublicUrl(item.url));
  if (images.length === 0) return { ok: false, error: "No frames came back." };
  return { ok: true, images };
}

function crc32(buf: Uint8Array): number {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i]!;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function zipStore(files: { name: string; data: Uint8Array }[]): Uint8Array {
  const enc = new TextEncoder();
  const parts: Uint8Array[] = [];
  const centrals: Uint8Array[] = [];
  let offset = 0;
  for (const file of files) {
    const name = enc.encode(file.name);
    const crc = crc32(file.data);
    const local = new Uint8Array(30 + name.length);
    const view = new DataView(local.buffer);
    view.setUint32(0, 0x04034b50, true);
    view.setUint16(4, 20, true);
    view.setUint32(14, crc, true);
    view.setUint32(18, file.data.length, true);
    view.setUint32(22, file.data.length, true);
    view.setUint16(26, name.length, true);
    local.set(name, 30);
    parts.push(local, file.data);
    const central = new Uint8Array(46 + name.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, file.data.length, true);
    cv.setUint32(24, file.data.length, true);
    cv.setUint16(28, name.length, true);
    cv.setUint32(42, offset, true);
    central.set(name, 46);
    centrals.push(central);
    offset += local.length + file.data.length;
  }
  const centralSize = centrals.reduce((n, b) => n + b.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  const out = new Uint8Array(offset + centralSize + 22);
  let p = 0;
  for (const part of parts) {
    out.set(part, p);
    p += part.length;
  }
  for (const central of centrals) {
    out.set(central, p);
    p += central.length;
  }
  out.set(eocd, p);
  return out;
}

async function pullImage(url: string): Promise<{ ext: string; data: Uint8Array } | null> {
  const got = await fetchPublic(url, 15000, "image/*");
  if (!got || !got.res.ok) return null;
  const type = (got.res.headers.get("content-type") ?? "").split(";")[0]?.trim() ?? "";
  if (!type.startsWith("image/") || type.includes("svg")) return null;
  const len = Number(got.res.headers.get("content-length") ?? "0");
  if (len > 6_000_000) return null;
  const buf = await readCapped(got.res, 6_000_000);
  if (!buf || buf.overflow || buf.data.byteLength < 800) return null;
  const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : "jpg";
  return { ext, data: buf.data };
}

export async function packImages(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response("invalid", { status: 400 });
  }
  const urls = Array.isArray((body as { urls?: unknown }).urls)
    ? (body as { urls: unknown[] }).urls.map((u) => String(u)).slice(0, 24)
    : [];
  const unique = [...new Set(urls)].filter(isSafePublicUrl).slice(0, 24);
  if (unique.length === 0) return new Response("no images", { status: 400 });
  const pulled = await Promise.all(unique.map((url) => pullImage(url)));
  const files: { name: string; data: Uint8Array }[] = [];
  pulled.forEach((item, index) => {
    if (!item) return;
    files.push({ name: `pincode-${String(index + 1).padStart(2, "0")}.${item.ext}`, data: item.data });
  });
  if (files.length === 0) {
    return new Response("The hosts did not return those images.", { status: 422 });
  }
  const zip = zipStore(files);
  const copy = new ArrayBuffer(zip.byteLength);
  new Uint8Array(copy).set(zip);
  return new Response(new Blob([copy]), {
    headers: {
      "content-type": "application/zip",
      "content-disposition": 'attachment; filename="pincode-frames.zip"',
      "cache-control": "no-store",
    },
  });
}
