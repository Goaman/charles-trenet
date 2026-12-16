import { queries, songUrl, textUrl } from "../db.ts";
import { html, join, raw } from "../html.ts";

const titleKey = (title: string) => title.normalize("NFD").toLowerCase()
  .replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/[^a-z0-9]/g, "");

// Track titles are escaped when the catalogue is written to the database.
const trackEntities: Record<string, string> = {
  "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": "\u00a0",
};

// Alternate names and spelling differences between the sleeves and the song index.
const aliases = new Map(Object.entries({
  "Retour à Paris": "Revoir Paris",
  "Revoir Paris (Retour à Paris)": "Revoir Paris",
  "Dernier troubadour": "Le dernier troubadour",
  "En quittant une ville": "En quittant une ville (J’entends)",
  "En quittant ma ville (J’entends)": "En quittant une ville (J’entends)",
  "En quittant la ville (J’entends)": "En quittant une ville (J’entends)",
  "En quittant la ville": "En quittant une ville (J’entends)",
  "Histoire d’un monsieur": "L’histoire d’un monsieur",
  "Jardins du mois de mai": "Jardin du mois de mai",
  "Paie tes dettes": "Paye tes dettes",
  "N’y pensez pas, n’y pensez pas trop": "N’y pensez pas trop",
  "Sur le Yang Tse Kiang (la java chinoise)": "Sur le Yang-Tse-Kiang",
  "Maman, ne vends pas la maison (chanson naïve)": "Maman ne vends pas la maison",
  "Quand j’étais p’tit": "Quand j’étais petit",
  "Grand Mama it’s New York": "Grand-maman c’est New-York",
  "Y’a de la joie": "Y’a d’la joie",
  "Où irons-nous dimanche prochain": "Dimanche prochain",
  "La légende de Sainte-Catherine": "Sainte Catherine",
  "L’âme des pèotes": "L’âme des poètes",
  "Papa pique": "Papa pique et maman coud",
  "Papa pique et Mama, coud": "Papa pique et maman coud",
  "Les bruits de Paris": "Bruits de Paris (les) - Lundi au lit",
  "Les bruits de Paris (Lundi au lit)": "Bruits de Paris (les) - Lundi au lit",
  "Lundi au lit (Les bruits de Paris)": "Bruits de Paris (les) - Lundi au lit",
  "Lundi au lit": "Bruits de Paris (les) - Lundi au lit",
  "Route nationale sept": "Route nationale 7",
  "Où sont-ils ?": "Où sont-ils donc ?",
  "Oy sont-ils donc ?": "Où sont-ils donc ?",
  "Rien ne peut changer ma joi": "Rien ne peut changer ma joie",
  "La biguine à Bango": "Biguine à Bango",
  "Ah, dis, ah, dis, ah, dis, ah, bonjour": "Ah, dis, ah, dis, ah, bonjour !",
  "La p’tit’ Didi": "La p’tite Didi",
  "Ô Frédérica": "Frédérica",
  "(All of the sudden) My Heart Sings": "All a sudden my heart sings",
  "My Heart Sings": "All a sudden my heart sings",
  "Chanson du joli feu de bois": "La chanson du joli feu de bois",
  "Noël des enfants noirs": "Le Noël des enfants noirs",
  "La fenêtre d’en-haut": "De la fenêtre d’en haut",
  "Le bon roi Dagobert": "Le roi Dagobert",
  "Ne cherchez pas dans les pianos ce qu’il n’y a pas": "Ne cherchez pas dans les pianos",
  "Le tulbétulque de papa": "Le tulbétuque de papa",
  "L’hôtel borgne (2eme version)": "L’hôtel borgne",
  "La mer bis": "La mer",
  "Quand un bateau blanc et faux départs": "Quand un bateau blanc",
  "1 rendez vous sur la tour eiffel essais": "Rendez-vous sur la tour Eiffel",
  "2 rendez vous sur la tour eiffel version complete": "Rendez-vous sur la tour Eiffel",
}).map(([variant, title]) => [titleKey(variant), titleKey(title)]));

// These catalogue entries currently point to the text of a different song.
const mismatchedLyrics = new Set(["le-diable-au-village", "droles-d-idees", "terre"]);

function lyricsIndex(): Map<string, string | null> {
  const index = new Map<string, string | null>();
  const add = (title: string, url: string) => {
    const key = titleKey(title);
    index.set(key, !index.has(key) || index.get(key) === url ? url : null);
  };
  for (const song of queries.songsWithText.all()) {
    if (!song.see_also_id && !mismatchedLyrics.has(song.slug)) add(song.title, songUrl(song));
  }
  for (const text of queries.textsNotInCatalogue.all()) {
    if (text.kind === "chanson") add(text.title, textUrl(text));
  }
  return index;
}

function trackLink(label: string, index: Map<string, string | null>) {
  const title = label.trim();
  const key = titleKey(title);
  const recordingTitle = title
    .replace(/\s*\((?:prise \d+|version \d+|maquette|du film [^()]*)\)$/i, "")
    .replace(/^\d+\s+|\s+\d+$|\s*\(\d+\)$/g, "");
  const recordingKey = titleKey(recordingTitle);
  const url = index.has(key) ? index.get(key) : index.get(aliases.get(key) ?? recordingKey);
  if (!url) return label;
  const start = label.indexOf(title);
  return html`${label.slice(0, start)}<a href="${url}">${title}</a>${label.slice(start + title.length)}`;
}

/** Add links to the catalogue's generated track panels using the current lyrics index. */
export function linkDiscographyLyrics(body: string): string {
  const index = lyricsIndex();
  const catalog = body.replace(/(<h3 class="fiche-title">Intégrale vol\. \d+ – )«\s*([^»]+?)\s*»/g, "$1<em>$2</em>");
  const linked = catalog.replace(/<details class="fiche-tracks">[\s\S]*?<\/details>/g, (panel) =>
    panel.replace(/<li>([^<]+?)( <small class="fiche-recording-year">[^<]+<\/small>)?<\/li>/g, (item, content: string, date?: string) => {
      const title = content
        .replace(/^«\s*(.*?)\s*»$/, "$1")
        .replace(/^Piver, «la chanson élue»$/, "Piver, la chanson élue")
        .replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (entity) => trackEntities[entity]!);
      const presentation = title.match(/^Présentation de "(.+)"$/);
      if (presentation) {
        return html`<li><span class="track-note">Présentation de</span> ${trackLink(presentation[1]!, index)}${raw(date)}</li>`.value;
      }
      if (/^(?:Interview|Présentation|Commentaire)\b/i.test(title)) {
        return html`<li class="track-note">${title}${raw(date)}</li>`.value;
      }
      const direct = trackLink(title, index);
      if (typeof direct !== "string") return html`<li>${direct}${raw(date)}</li>`.value;
      // Tracks that contain multiple named songs keep a single track number.
      if (/^.*\bparle de\b/i.test(title)) return item;
      const parts = title.split(/(\s*\/\s*|\s+[-–]\s+)/);
      const links = parts.map((part, i) => i % 2 === 0 ? trackLink(part, index) : part);
      return html`<li>${join(links)}${raw(date)}</li>`.value;
    }));
  return linked === body ? body : linked.replace('<div class="fiches">', '<p class="fiche-lyrics-note">Les titres soulignés donnent accès aux paroles. Les années indiquées sont celles des enregistrements.</p>\n<div class="fiches">');
}
