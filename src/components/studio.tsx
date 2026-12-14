import { useMemo, useState } from "react";
import { Check, Download, ImagePlus, Loader2, Search, Square } from "lucide-react";
import mark from "@/assets/pincode-mark.svg";
import { findVisuals, makeFrames } from "@/lib/media.functions";
import { previewPathPrefix } from "@/lib/preview-path-prefix";

type Hit = {
  id: string;
  title: string;
  thumb: string;
  full: string;
  page: string;
  source: string;
  license: string;
  creator: string;
};

type Board = {
  title: string;
  direction: string;
  queries: string[];
  hits: Hit[];
  notes: string[];
};

const SAMPLE =
  "Grey-label forex broker site. Dark-mode MT4 and MT5 candlestick charts, a multi-monitor dealing desk, a clean client CRM dashboard, and a quiet server room that suggests liquidity and uptime. No cash piles, no handshakes.";

const COUNTS = [12, 24, 36];

function apiPath(path: string): string {
  if (typeof window === "undefined") return path;
  const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
  return prefix ? `${prefix}${path}` : path;
}

export function Studio() {
  const [brief, setBrief] = useState(SAMPLE);
  const [count, setCount] = useState(24);
  const [sites, setSites] = useState("");
  const [busy, setBusy] = useState(false);
  const [packing, setPacking] = useState(false);
  const [making, setMaking] = useState(false);
  const [error, setError] = useState("");
  const [board, setBoard] = useState<Board | null>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [frames, setFrames] = useState<{ id: string; url: string }[]>([]);

  const selectedHits = useMemo(
    () => board?.hits.filter((hit) => picked.has(hit.id)) ?? [],
    [board, picked],
  );

  async function onSearch() {
    setBusy(true);
    setError("");
    setFrames([]);
    try {
      const extra = sites
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean);
      const result = await findVisuals({ data: { brief, count, sites: extra } });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setBoard(result);
      setPicked(new Set(result.hits.map((hit) => hit.id)));
    } catch {
      setError("Search did not finish. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function toggle(id: string) {
    setPicked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function download(urls: string[], name: string) {
    if (urls.length === 0) return;
    setPacking(true);
    setError("");
    try {
      const res = await fetch(apiPath("/api/pack"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ urls: urls.slice(0, 24) }),
      });
      if (!res.ok) {
        setError("Some images did not come back. Select others and download again.");
        return;
      }
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = href;
      link.download = name;
      link.click();
      URL.revokeObjectURL(href);
    } catch {
      setError("Download did not finish.");
    } finally {
      setPacking(false);
    }
  }

  async function copyLinks(urls: string[]) {
    try {
      await navigator.clipboard.writeText(urls.join("\n"));
    } catch {
      setError("Could not copy the links.");
    }
  }

  async function onGenerate() {
    setMaking(true);
    setError("");
    try {
      const result = await makeFrames({
        data: { brief, direction: board?.direction ?? "" },
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setFrames(result.images);
    } catch {
      setError("Could not make the frames.");
    } finally {
      setMaking(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-5 sm:px-6">
          <a href="https://www.pincodeit.com/" className="flex items-center gap-3" target="_blank" rel="noreferrer">
            <img src={mark} alt="" className="size-9" />
            <span>
              <span className="block text-xs font-extrabold tracking-widest text-green uppercase">
                Design · Engineering · Support
              </span>
              <span className="block text-lg font-extrabold tracking-tight">PINCODE IT</span>
            </span>
          </a>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-muted sm:block">
            Coding made simple. Find the frames before the build.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold tracking-widest text-green uppercase">01 / Visual desk</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Find the right frames.</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Paste a project brief. PINCODE IT names the scenes, then brings commercially usable photos into one board.
          </p>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[22rem_1fr]">
        <section className="lg:sticky lg:top-6 lg:self-start">
          <form
            className="space-y-5 rounded-2xl border border-line bg-card p-5"
            onSubmit={(event) => {
              event.preventDefault();
              void onSearch();
            }}
          >
            <div>
              <label htmlFor="brief" className="text-sm font-semibold">
                Project brief
              </label>
              <textarea
                id="brief"
                value={brief}
                onChange={(event) => setBrief(event.target.value)}
                rows={8}
                className="mt-2 w-full resize-y rounded-xl border border-line bg-paper px-3 py-3 text-sm leading-relaxed outline-none focus:border-green"
              />
            </div>

            <fieldset>
              <legend className="text-sm font-semibold">How many</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {COUNTS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setCount(value)}
                    className={
                      count === value
                        ? "h-11 rounded-xl bg-deep text-on-green text-sm font-semibold"
                        : "h-11 rounded-xl border border-line bg-paper text-sm font-semibold"
                    }
                  >
                    {value}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="sites" className="text-sm font-semibold">
                Extra sites
              </label>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                One link per line. Those pages are searched with the libraries. Leave this blank if you have none.
              </p>
              <textarea
                id="sites"
                value={sites}
                onChange={(event) => setSites(event.target.value)}
                rows={3}
                placeholder={"https://example.com/about"}
                className="mt-2 w-full resize-y rounded-xl border border-line bg-paper px-3 py-3 text-sm outline-none focus:border-green"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green text-sm font-semibold text-on-green disabled:opacity-60"
            >
              {busy ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />}
              {busy ? "Searching…" : "Find frames"}
            </button>
            <p className="text-xs leading-relaxed text-muted">
              The brief can be Bangla or English. Photos come from Openverse and Wikimedia. The license stays on the card.
            </p>
          </form>
        </section>

        <section className="min-w-0 space-y-5">
          {error ? (
            <p className="rounded-xl border border-line bg-card px-4 py-3 text-sm text-green" role="alert">
              {error}
            </p>
          ) : null}

          {!board && !busy ? (
            <div className="rounded-2xl border border-dashed border-line px-6 py-16 text-center">
              <p className="font-sans font-extrabold tracking-tight text-3xl">The board is empty</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                The sample brief is a forex desk. Run it, or replace it with your own project.
              </p>
            </div>
          ) : null}

          {busy ? (
            <div className="rounded-2xl border border-line bg-card px-6 py-14 text-center">
              <Loader2 className="mx-auto size-6 animate-spin text-green" />
              <p className="mt-4 font-sans font-extrabold tracking-tight text-3xl">Reading the brief</p>
              <p className="mt-2 text-sm text-muted">A few scenes are searched together next.</p>
            </div>
          ) : null}

          {board && !busy ? (
            <>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-xl">
                  <h2 className="font-sans font-extrabold tracking-tight text-4xl leading-none">{board.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{board.direction}</p>
                </div>
                <p className="text-sm font-semibold">{board.hits.length} frames</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {board.queries.map((query) => (
                  <span key={query} className="rounded-full bg-mint px-3 py-1 text-xs font-medium text-deep">
                    {query}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setPicked(new Set(board.hits.map((hit) => hit.id)))}
                  className="h-11 rounded-xl border border-line bg-card px-4 text-sm font-semibold"
                >
                  Select all
                </button>
                <button
                  type="button"
                  onClick={() => setPicked(new Set())}
                  className="h-11 rounded-xl border border-line bg-card px-4 text-sm font-semibold"
                >
                  Clear
                </button>
                <button
                  type="button"
                  disabled={packing || selectedHits.length === 0}
                  onClick={() =>
                    void download(
                      selectedHits.map((hit) => hit.full),
                      "pincode-selected.zip",
                    )
                  }
                  className="flex h-11 items-center gap-2 rounded-xl bg-deep px-4 text-sm font-semibold text-on-green disabled:opacity-50"
                >
                  {packing ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
                  Selected ({selectedHits.length})
                </button>
                <button
                  type="button"
                  disabled={packing}
                  onClick={() =>
                    void download(
                      board.hits.map((hit) => hit.full),
                      "pincode-all.zip",
                    )
                  }
                  className="h-11 rounded-xl border border-line bg-card px-4 text-sm font-semibold disabled:opacity-50"
                >
                  Download all
                </button>
                <button
                  type="button"
                  onClick={() => void copyLinks(selectedHits.map((hit) => hit.full))}
                  className="h-11 rounded-xl border border-line bg-card px-4 text-sm font-semibold"
                >
                  Copy links
                </button>
                <button
                  type="button"
                  disabled={making}
                  onClick={() => void onGenerate()}
                  className="flex h-11 items-center gap-2 rounded-xl border border-green px-4 text-sm font-semibold text-green disabled:opacity-50"
                >
                  {making ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
                  4 original frames
                </button>
              </div>

              {frames.length > 0 ? (
                <div>
                  <h3 className="mb-3 text-sm font-semibold">Original frames</h3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {frames.map((frame) => (
                      <a key={frame.id} href={frame.url} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-xl border border-line">
                        <img src={frame.url} alt="" referrerPolicy="no-referrer" className="aspect-video w-full object-cover" />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}

              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {board.hits.map((hit) => {
                  const on = picked.has(hit.id);
                  return (
                    <li key={hit.id} className="overflow-hidden rounded-2xl border border-line bg-card">
                      <button
                        type="button"
                        onClick={() => toggle(hit.id)}
                        className="relative block w-full text-left"
                        aria-pressed={on}
                      >
                        <img src={hit.thumb} alt={hit.title} referrerPolicy="no-referrer" className="aspect-video w-full object-cover" />
                        <span
                          className={
                            on
                              ? "absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-green text-on-green"
                              : "absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-card text-ink"
                          }
                        >
                          {on ? <Check className="size-4" /> : <Square className="size-4" />}
                        </span>
                      </button>
                      <div className="space-y-1 px-3 py-3">
                        <p className="line-clamp-2 text-sm font-medium">{hit.title}</p>
                        <p className="text-xs text-muted">
                          {hit.source} · {hit.license}
                          {hit.creator ? ` · ${hit.creator}` : ""}
                        </p>
                        <a href={hit.page} target="_blank" rel="noreferrer" className="text-xs font-semibold text-green">
                          Source
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <p className="text-xs leading-relaxed text-muted">{board.notes.join(" ")}</p>
            </>
          ) : null}
        </section>
        </div>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-muted sm:px-6">
          <p>PINCODE IT · Design, engineering, support</p>
          <a href="https://www.pincodeit.com/" className="font-semibold text-green" target="_blank" rel="noreferrer">
            pincodeit.com
          </a>
        </div>
      </footer>
    </div>
  );
}
