import { readFileSync } from "node:fs";
import archives from "../../content/ephemerides-archives.json";
import { escapeHtml } from "./text.ts";

type Ephemeris = {
  id: number;
  day: number;
  month: number;
  year: number | null;
  body_html: string;
};

/** Add the dated events documented by the site's articles to the legacy calendar. */
export function addEphemerides(existing: Ephemeris[], articlePath: (id: number) => string | undefined): Ephemeris[] {
  const source = readFileSync(new URL("../../content/ephemerides.tsv", import.meta.url), "utf8");
  const occupied = new Set(existing.map(({ month, day }) => month * 100 + day));
  let nextId = existing.reduce((max, entry) => Math.max(max, entry.id), 0);
  const added: Ephemeris[] = [];

  for (const line of source.trim().split(/\r?\n/)) {
    const [date, yearText, articleId, description] = line.split("\t");
    const [month, day] = (date ?? "").split("-").map(Number);
    const year = Number(yearText);
    const href = articlePath(Number(articleId));
    if (!month || !day || !year || !description || !href || new Date(Date.UTC(year, month - 1, day)).getUTCMonth() !== month - 1) {
      throw new Error("Invalid ephemeris: " + line);
    }
    const key = month * 100 + day;
    if (occupied.has(key)) continue;
    occupied.add(key);
    added.push({
      id: ++nextId, day, month, year,
      body_html: '<p>' + escapeHtml(description) + '</p><p><a href="' + escapeHtml(href) + '">Lire l’article source</a></p>',
    });
  }

  // The home page shows one entry per calendar day. Flag conflicts for review.
  const entries = [...existing, ...added];
  for (const [date, body_html] of Object.entries(archives)) {
    const instant = new Date(date);
    if (!Number.isFinite(instant.getTime()) || instant.toISOString().slice(0, 10) !== date || !body_html.trim()) {
      throw new Error("Invalid archive entry: " + date);
    }
    const year = instant.getUTCFullYear(), month = instant.getUTCMonth() + 1, day = instant.getUTCDate();
    const previous = entries.find(e => e.month === month && e.day === day);
    if (previous) {
      if (previous.year === year && previous.body_html === body_html) continue;
      throw new Error("Conflicting ephemeris: " + date);
    }
    entries.push({ id: ++nextId, day, month, year, body_html });
  }
  return entries;
}
