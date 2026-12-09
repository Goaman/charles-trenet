import corrections from "../../content/article-song-titles.json";

type Field = "intro" | "body";
type Correction = [before: string, after: string];
type ArticleCorrections = [id: number, field: Field, edits: Correction[]];
const byArticle = new Map(
  (corrections as ArticleCorrections[]).map(([id, field, edits]) => [`${id}:${field}`, edits]),
);

/** Apply the title edits in their editorial context, without matching prose globally. */
export function applyArticleSongTitles(id: number, field: Field, source: string): string {
  const edits = byArticle.get(`${id}:${field}`);
  if (!edits) return source;

  const located = edits.flatMap(([before, after]) => {
    const start = source.indexOf(before);
    if (start < 0 || source.indexOf(before, start + 1) >= 0) return [];
    return [{ start, end: start + before.length, after }];
  }).sort((a, b) => a.start - b.start);

  const segments: string[] = [];
  let end = 0;
  for (const edit of located) {
    if (edit.start < end) continue;
    segments.push(source.slice(end, edit.start), edit.after);
    end = edit.end;
  }
  return segments.join("") + source.slice(end);
}
