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
  if (id === 120) return alhambraSongTitles(field, result);
  if (id === 125 && field === "body") return bobinoSongTitles(result);
  if (id === 126) return theatreDeLaVilleSongTitles(field, result);
  return result;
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

function bobinoSongTitles(html: string): string {
  const withLinks = html
    .replace(/<em>(<a href="\/chansons\/la-dame-de-beziers"[\s\S]*?moi-j-aime-le-music-hall">[^<]+<\/a>)<\/em>/,
      (_list, titles: string) => titles
        .replace("A mi-chemin", '<a href="/chansons/a-mi-chemin">À mi-chemin</a>')
        .replace("La cigale et la fourmi", '<a href="/chansons/la-cigale-et-la-fourmi">La cigale et la fourmi</a>')
        .replace("Qu’est devenue la Madelon", '<a href="/chansons/qu-est-devenue-la-madelon">Qu’est devenue la Madelon</a>')
        .replace("La mer", '<a href="/chansons/la-mer">La mer</a>')
        .replace("Je chante", '<a href="/chansons/je-chante">Je chante</a>'))
    .replace("<em>Ma pauvre chanson</em>", '<a href="/chansons/ma-pauvre-chanson">Ma pauvre chanson</a>')
    .replace("« Toi, ma pauvre chanson »", '<a href="/chansons/ma-pauvre-chanson">Toi, ma pauvre chanson</a>')
    .replace(/« La [Mm]er »/g, '<a href="/chansons/la-mer">La mer</a>')
    .replace("« L’âme des poètes »", '<a href="/chansons/l-ame-des-poetes">L’âme des poètes</a>')
    .replace("« Y a d’la joie ».", '<a href="/chansons/y-a-d-la-joie">Y a d’la joie</a> ».')
    .replace("« Je chante »", '<a href="/chansons/je-chante">Je chante</a>')
    .replace("« Mamzelle Clio »", '<a href="/chansons/mam-zelle-clio">Mamzelle Clio</a>')
    .replace("« Tarentelle de Caruso »", '<a href="/chansons/la-tarentelle-de-caruso">Tarentelle de Caruso</a>')
    .replace('« <a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a> ! »', '<a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a> !')
    .replace('« <a href="/chansons/une-noix">Une noix</a> – qu’y', '<a href="/chansons/une-noix">Une noix</a> – « qu’y')
    .replace(">La Mer</a>", ">La mer</a>")
    .replace(">L’epicière</a>", ">L’épicière</a>")
    .replace('<em class="song-title">On attendait d’avoir vingt ans</em>',
      '<a href="/chansons/on-attendait-d-avoir-vingt-ans">On attendait d’avoir vingt ans</a>')
    .replace("Ce que c’est triste, Venise, avec Aznavour", 'Ce <em class="song-title">que c’est triste, Venise</em>, avec Aznavour');
  return emphasizeSongLinks(withLinks);
}

function theatreDeLaVilleSongTitles(field: Field, html: string): string {
  const mer = '<a href="/chansons/la-mer">La mer</a>';
  const clio = '<a href="/chansons/mam-zelle-clio">Mam’zelle Clio</a>';
  const joie = '<a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a>';
  if (field === "intro") {
    const withLinks = html.replace(/<em>(<a href="\/chansons\/rachel-dans-ta-maison"[\s\S]*?je-chante">Je chante<\/a>)\.<\/em>/,
      (_list, titles: string) => titles.replace("Mamzelle Clio", clio).replace("La mer", mer) + ".");
    return emphasizeSongLinks(withLinks);
  }

  const withLinks = html
    .replace(/1939,\s*<\/em>[«»\s]*Mam[’']zelle Clio[«»\s]*<em>/, "1939, </em>" + clio + "<em>")
    .replace("ce sont La Mer<em> et </em>Y’a d’la joie", "ce sont " + mer + "<em> et </em>" + joie)
    .replace("son hymne </em>La mer».", "son hymne </em>" + mer + ".")
    .replace("réclamant </em>La mer<em>", "réclamant </em>" + mer + "<em>")
    .replace("créateur de </em>La Mer<em>", "créateur de </em>" + mer + "<em>");
  return emphasizeSongLinks(withLinks);
}

function emphasizeSongLinks(html: string): string {
  return html
    .replace(/<em(?: class="song-title")?>(\s*)(<a href="\/chansons\/[^"]+">[^<]+<\/a>)([.]?)<\/em>/g, "$1$2$3")
    .replace(/<a href="\/chansons\/[^"]+">[^<]+<\/a>/g, '<em class="song-title">$&</em>');
}
