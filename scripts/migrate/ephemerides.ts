import { readFileSync } from "node:fs";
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

  return [...existing, ...added];
}
