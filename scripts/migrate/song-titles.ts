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
  if (!edits) return id === 120 ? alhambraSongTitles(field, source) : source;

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
  const result = segments.join("") + source.slice(end);
  return id === 120 ? alhambraSongTitles(field, result) : result;
}

function alhambraSongTitles(field: Field, html: string): string {
  if (field === "intro") return html.replace(/[“«]\s*Ma pomme\s*[”»]/, "<em>Ma pomme</em>");

  const mer = '<a href="/chansons/la-mer">La mer</a>';
  const clio = '<a href="/chansons/mam-zelle-clio">Mam’zelle Clio</a>';
  return html
    .replace("<em>La mer</em>", `<em>${mer}</em>`)
    .replace(/<em>(Les coupeurs de bois, .*?), et une nouveauté:\s*(<a href="\/chansons\/tu-n-as-plus-de-coeur">.*?<\/a>),<\/em>/,
      (_list, songs: string, last: string) => {
        const titles = songs.replace("Les coupeurs de bois", '<a href="/chansons/les-coupeurs-de-bois">Les coupeurs de bois</a>')
          .replace("Mamzelle Clio", clio)
          .split(", ")
          .map((song) => `<em>${song}</em>`).join(", ");
        return `${titles}, et une nouveauté : <em>${last}</em>,`;
      })
    .replace(/«\s*Ménilmontant\s*»/, '<a href="/chansons/menilmontant">Ménilmontant</a>')
    .replace("Mamzelle Clio, La mer, le bon roi Dagobert", `${clio}, ${mer}, Le bon roi Dagobert`)
    .replace(/«\s*Boum\s*»/, '<a href="/chansons/boum">Boum !</a>')
    .replace(/(<a href="\/chansons\/boum">)Boum(<\/a>)/g, "$1Boum !$2")
    .replace(/«\s*La mer\s*»/g, `<em>${mer}</em>`)
    .replace(/«\s*La Mère Michel\s*» ou «\s*À la claire fontaine\s*»/, "La Mère Michel ou À la claire fontaine");
}
