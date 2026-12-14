import { createServerFn } from "@tanstack/react-start";

type SearchIn = { brief?: unknown; count?: unknown; sites?: unknown };
type GenIn = { brief?: unknown; direction?: unknown };

function readSearch(input: SearchIn) {
  const brief = String(input.brief ?? "").trim();
  if (brief.length < 12) throw new Error("Write at least one sentence.");
  if (brief.length > 8000) throw new Error("Keep the brief under 8,000 characters.");
  const count = Math.min(36, Math.max(6, Math.round(Number(input.count) || 24)));
  const sites = Array.isArray(input.sites)
    ? input.sites.map((site) => String(site).trim()).filter(Boolean).slice(0, 4)
    : [];
  return { brief, count, sites };
}

export const findVisuals = createServerFn({ method: "POST" })
  .validator((input: SearchIn) => input)
  .handler(async ({ data }) => {
    try {
      const parsed = readSearch(data);
      const { searchVisuals } = await import("./media.server");
      return await searchVisuals(parsed);
    } catch (error) {
      return { ok: false as const, error: error instanceof Error ? error.message : "Search did not finish." };
    }
  });

export const makeFrames = createServerFn({ method: "POST" })
  .validator((input: GenIn) => input)
  .handler(async ({ data }) => {
    const brief = String(data.brief ?? "").trim();
    const direction = String(data.direction ?? "").trim();
    if (brief.length < 12) return { ok: false as const, error: "Add the project brief first." };
    const { generateFrames } = await import("./media.server");
    return generateFrames({ brief: brief.slice(0, 4000), direction: direction.slice(0, 400) });
  });
