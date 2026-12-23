/**
 * The discography and the two bibliographies, as catalogues: one card
 * ("fiche") per disc or book, with its cover, a title that stands out and its
 * references, in the same style for the three articles.
 *
 * Discography track lists are available in expandable panels.
 * The catalogue entries are written here; the covers keep the image tags of
 * the cleaned article (sizes, descriptions). For "Bibliographie de ses
 * œuvres", whose texts stay (Trenet's own words, prefaces), the entries are
 * read from the article and only restructured.
 */
import { cover, nbsp } from "./additions.ts";
import { CHARLES_JOHNNY_URL } from "./charles-johnny.ts";
import { JOIE_URL } from "./joie.ts";
import { BOUM_URL } from "./boum.ts";
import { NOS_AMOURS_URL } from "./nos-amours.ts";
import { LA_MER_URL } from "./la-mer.ts";
import { FORMIDABLE_URL } from "./formidable.ts";
import { COMPLAINTE_URL } from "./complainte.ts";
import { MUSIC_HALL_URL } from "./music-hall.ts";
import { JARDIN_URL } from "./jardin.ts";
import { PIANO_URL } from "./piano-plage.ts";
import { MADELON_URL } from "./madelon.ts";
import { NARBONNE_URL } from "./narbonne.ts";
import { KANGOUROU_URL } from "./kangourou.ts";
import { POESIE_URL } from "./poesie.ts";
import { escapeHtml } from "./text.ts";
import discographyTracks from "../../content/discography-tracks.json";
import recordingYears from "../../content/discography-recording-years.json";

export interface Fiche {
  anchor?: string;
  title: string;
  /** Author, illustrator, prefacer: the line under the title. */
  by?: string;
  lines: string[];
  covers: string[];
  links?: string[];
  /** Présentation brève de l’ouvrage, dans la fiche bibliographique. */
  summary?: string;
  /** Kept text (HTML), under the card. */
  text?: string;
}

const amazon = (asin: string) => `<a href="https://www.amazon.fr/dp/${asin}" rel="noopener nofollow">Voir sur Amazon</a>`;
const onSite = (href: string, text: string) => `<a href="${href}">${text}</a>`;

/** The <img> of a cover: the article's own tag, or a new one from content/media. */
function coverTag(source: string, file: string, alt: string): string {
  const tag = new RegExp(`<img\\b[^>]*\\bsrc="/media/${file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*>`).exec(source)?.[0];
  const img = tag ? tag.replace(/\sclass="[^"]*"/, "").replace(/>$/, ' class="fiche-cover">') : cover(file, "fiche-cover");
  return img.replace(/\balt="[^"]*"/, `alt="${alt}"`);
}

type DiscTrack = { title: string; year?: number | string | null };

function renderTracks(discs: DiscTrack[][]): string {
  const lists = discs.map((tracks, index) => {
    const heading = discs.length > 1 ? `<h4>CD ${index + 1}</h4>\n` : "";
    const items = tracks.map(({ title, year }) => {
      const date = year ? ` <small class="fiche-recording-year">(${escapeHtml(String(year))})</small>` : "";
      return `<li>${escapeHtml(title)}${date}</li>`;
    });
    return `<div>
${heading}<ol>
${items.join("\n")}
</ol>
</div>`;
  });
  return `<details class="fiche-tracks">
<summary>${discs.length === 1 ? "Titres du disque" : "Titres des disques"}</summary>
<div class="fiche-tracklists">
${lists.join("\n")}
</div>
</details>\n`;
}

export function renderFiche(f: Fiche, source: string, discs?: DiscTrack[][]): string {
  const alt = `Couverture : ${f.title.replace(/<[^>]+>/g, "").replace(/"/g, "&quot;")}`;
  const images = f.covers.map((c) => coverTag(source, c, alt));
  const [mainCover, ...otherImages] = images;
  const covers = !mainCover ? "" : f.summary
    ? `<div class="fiche-book-cover">${mainCover}</div>\n`
    : `<div class="fiche-covers">${images.join("")}</div>\n`;
  const summary = f.summary ? `<p class="fiche-summary">${f.summary}</p>\n` : "";
  const gallery = f.summary && otherImages.length
    ? `<details class="fiche-book-extras"><summary>Autres visuels</summary><div class="fiche-covers">${otherImages.join("")}</div></details>\n`
    : "";
  return `<section${f.anchor ? ` id="${escapeHtml(f.anchor)}"` : ""} class="fiche${f.summary ? " fiche-book" : ""}">
${covers}<div class="fiche-text">
<h3 class="fiche-title">${f.title}</h3>
${f.by ? `<p class="fiche-by">${f.by}</p>\n` : ""}${f.lines.length ? `<p class="fiche-meta">${f.lines.join("<br>")}</p>\n` : ""}${summary}${f.links?.length ? `<p class="fiche-links">${f.links.join(" · ")}</p>\n` : ""}${gallery}</div>
${discs ? renderTracks(discs) : ""}${f.text ? `<div class="fiche-more">\n${f.text.trim()}\n</div>\n` : ""}</section>`;
}

// --- Sa discographie… disponible ! ---------------------------------------------------

const FREMEAUX = "Frémeaux &amp; Associés";
const LISITA = "Direction artistique : Pascal Halbeher et Vincent Lisita, collection Daniel Nevers";

const integrale = (vol: number, title: string, years: string, more: { ref?: string; discs?: string; asin?: string; links?: string[]; note?: string } = {}): Fiche => ({
  title: `Intégrale vol. ${vol} – « ${title} »`,
  lines: [
    years,
    `Label : ${FREMEAUX}${more.ref ? ` (${more.ref})` : ""}`,
    more.discs ?? "Coffret 2 CD avec livret",
    ...(more.ref ? [LISITA] : []),
    ...(more.note ? [`<em>${more.note}</em>`] : []),
  ],
  covers: [`discographie-integrale-${vol}.jpg`],
  links: [...(more.asin ? [amazon(more.asin)] : []), ...(more.links ?? [])],
});

const disc = (title: string, lines: string[], cover: string, links?: string[]): Fiche => ({ title, lines, covers: [cover], links });

export const INTEGRALE: Fiche[] = [
  integrale(1, "Charles et Johnny", "1933-1936", { links: [`Lire notre article ${onSite(CHARLES_JOHNNY_URL, "L’intégrale 1")}`] }),
  integrale(2, "Y’a d’la joie", "1934-1938", { links: [`Lire notre article ${onSite(JOIE_URL, "L’intégrale 2")}`] }),
  integrale(3, "Boum !", "1937-1941", { links: [`Lire notre article ${onSite(BOUM_URL, "L’intégrale 3")}`] }),
  integrale(4, "Que reste-t-il de nos amours ?", "1941-1943", { links: [`Lire notre article ${onSite(NOS_AMOURS_URL, "L’intégrale 4")}`] }),
  integrale(5, "La mer", "1943-1947", { links: [`Lire notre article ${onSite(LA_MER_URL, "L’intégrale 5")}`] }),
  integrale(6, "L’âme des poètes", "1939-1951", { links: [`Lire notre article ${onSite("/articles/57-le-vol-6-de-l-integrale-pour-vos-fetes", "L’intégrale 6")}`] }),
  integrale(7, "Formidable", "1947-1951", { links: [`Lire notre article ${onSite(FORMIDABLE_URL, "L’intégrale 7")}`] }),
  integrale(8, "La folle complainte", "1951-1952", { links: [`Lire notre article ${onSite(COMPLAINTE_URL, "L’intégrale 8")}`] }),
  integrale(9, "En avril à Paris", "1952-1953", { links: [`Lire notre article ${onSite("/articles/92-le-vol-9-de-l-integrale-en-avril-a-paris-1952-1953", "L’intégrale 9")}`] }),
  integrale(10, "Moi, j’aime le music-hall", "1949-1955", { links: [`Lire notre article ${onSite(MUSIC_HALL_URL, "L’intégrale 10")}`] }),
  integrale(11, "Le jardin extraordinaire", "1955-1957", { links: [`Lire notre article ${onSite(JARDIN_URL, "L’intégrale 11")}`] }),
  integrale(12, "Le piano de la plage", "1956-1959", { links: [`Lire notre article ${onSite(PIANO_URL, "L’intégrale 12")}`] }),
  integrale(13, "Qu’est devenue la Madelon ?", "1956-1960", { ref: "FA 093", asin: "B0CCW8HB83", links: [`Lire notre article ${onSite(MADELON_URL, "L’intégrale 13")}`] }),
  integrale(14, "Narbonne mon amie", "1957-1961", { ref: "FA 094", asin: "B0D7DBMYSZ", links: [`Lire notre article ${onSite(NARBONNE_URL, "L’intégrale 14")}`] }),
  integrale(15, "Kangourou", "1960-1962", { ref: "FA 095", discs: "Coffret 2 CD avec livret", asin: "B0FMFSHDPS", links: [`Lire notre article ${onSite(KANGOUROU_URL, "L’intégrale 15")}`] }),
  integrale(16, "Poésie", "1932-1955", {
    ref: "FA 096", discs: "Coffret 3 CD avec livret", asin: "B0H6GP5F7L",
    links: [`Lire notre article ${onSite(POESIE_URL, "L’intégrale 16")}`],
    note: "Rattrapages, inédits, raretés et enregistrements publics, dont la toute première chanson de Charles Trenet enregistrée.",
  }),
];

export const DISCS: Fiche[] = [
  disc("Anthologie I", ["8 CD", "EMI France – Capitol Music"], "cd-anthologie1.jpg"),
  disc("Anthologie II – Raretés et inédits", [
    "7 CD : Je rechante mes chansons en stéréo, Bonsoir jolie madame, Morceaux choisis par l’auteur, Grand Mama it’s New York, Chansons sans époque et le récital au théâtre de l’Étoile (2 CD, 1952)",
    "EMI France – Capitol Music",
  ], "rarete-inedits.jpg"),
  disc("La vie en mauve", [
    "2 CD et livret illustré par Cabu",
    "Auteurs : Stéphane Ollivier, Karine Le Bail et Philippe Tétart",
    "Radio France et BD Jazz, collection « Les Greniers de la mémoire »",
  ], "cd-la-vie-en-mauve.jpg"),
  disc("Récital de l’Étoile, Paris, 1952", ["2 CD", "EMI France"], "cd-etoile-1952.jpg"),
  disc("Concert à La Varenne-Saint-Hilaire en 1954 (inédit)", ["1 CD, notes en français et en anglais", "Abeille Musique – INA, Mémoire vive"], "discographie-la-varenne-1954.jpg",
    [`Lire notre article ${onSite("/articles/80-recital-inedit-a-la-varenne-en-1954", "Récital inédit à La Varenne, 1954")}`]),
  disc("Les grands moments de l’Olympia : Charles Trenet, 1956", ["1 CD", "EMI France"], "discographie-olympia-1956.jpg"),
  disc("Charles Trenet « Live in Paris » 1956-1961", [
    "1 CD, 23 titres enregistrés à l’Olympia et au Théâtre de l’Étoile",
    "Frémeaux &amp; Associés (FA5746)",
  ], "discographie-live-in-paris.jpg",
    [`Lire notre article ${onSite("/articles/162-charles-trenet-live-in-paris-1956-1961", "Charles Trenet « Live in Paris » 1956-1961")}`]),
  disc("Trenet, l’album Barclay", ["1 CD", "Universal Music, division Barclay"], "discographie-album-barclay.jpg"),
  disc("Olympia 75 (extraits du récital)", ["1 CD", "CBS"], "discographie-olympia-1975.jpg"),
  disc("Au bal de la nuit", ["Les chansons de la période CBS, 1 / 2 (1971-1976)", "1 CD", "Sony BMG"], "discographie-au-bal-de-la-nuit.jpg"),
  disc("Juste pour rire", ["Les chansons de la période CBS, 2 / 2 (1981-1986)", "1 CD", "Sony BMG"], "discographie-juste-pour-rire.jpg"),
  disc("Récital de 1987 au Théâtre des Champs-Élysées", ["1 CD", "EMI France"], "cd-mumm.jpg"),
  disc("Le récital de la tournée triomphale 1993-1994", ["1 CD", "EMI France"], "recital.jpg"),
  disc("Mon cœur s’envole (1992)", ["1 CD", "Warner Bros"], "discographie-mon-coeur-s-envole.jpg"),
  disc("Fais ta vie (1995)", ["1 CD", "Warner Bros"], "discographie-fais-ta-vie.jpg"),
  disc("Les poètes descendent dans la rue (1999)", ["1 CD", "Warner Bros"], "discographie-les-poetes-descendent-dans-la-rue.jpg"),
  disc("Charles Trenet à Pleyel (1999)", ["1 CD", "Warner Bros"], "discographie-a-pleyel.jpg",
    [`Lire notre article ${onSite("/articles/30-pleyel-99-les-derniers-feux", "Les derniers feux")}`]),
  disc("Je n’irai pas à Notre-Dame (2006)", ["1 CD", "Warner Bros"], "notre-dame-album-posthume.png"),
];

// --- Bibliographie autour de Charles Trenet ------------------------------------------

const bookReference = (href: string, label: string) => `<a href="${href}" rel="noopener">${label}</a>`;

const book = (title: string, by: string, summary: string, lines: string[], covers: string[], links?: string[]): Fiche =>
  ({ title, by, summary, lines, covers, links });

export const BOOKS: Fiche[] = [
  book("Charles Trenet", "par Marc Andry",
    "Publié en 1953, ce portrait permet de retrouver Charles Trenet tel qu’on le présentait de son vivant, après ses premiers grands succès. Le livre fait partie de « Masques et visages », la collection de portraits de Calmann-Lévy.",
    ["Calmann-Lévy, collection « Masques et visages », 1953"], ["biblio-charles-trenet-andry.jpg"]),
  book("Charles Trenet", "par Michel Perez",
    "Michel Perez présente le parcours du chanteur, puis laisse place à un choix de textes de Trenet. Les différentes éditions témoignent de la fortune du livre, jusqu’à celle que Richard Cannavo remanie pour Seghers en 2002.",
    [
    "Seghers, collection « Poètes d’aujourd’hui », 1964",
    "Rééditions en 1979, avec et sans photo",
    "Édition de 2002, « Charles Trenet, sa vie, ses chansons », collection « Seghers : Poésie et chansons », entièrement revue et réécrite par Richard Cannavo",
  ], ["biblio-charles-trenet-perez.jpg", "perez.jpg", "perez-1979-2.jpg", "perez-2002.jpg"]),
  book("Charles Trenet, la route enchantée", "préface de Serge Gainsbourg",
    "Conçu autour de cinquante années de carrière, cet hommage réunit des textes et une iconographie consacrés au Fou chantant. Serge Gainsbourg ouvre l’ouvrage en saluant l’artiste qui a marqué sa propre génération.",
    ["Le Temps singulier, 1981"], ["biblio-route-enchantee.jpg"]),
  book("Trenet", "par Geneviève Beauvarlet",
    "Ce grand volume illustré retrace la carrière de Trenet dans la chanson et le cinéma. Une discographie, une filmographie et une bibliographie complètent le portrait.",
    ["Bréa, 1983"], ["biblio-trenet-beauvarlet.jpg"], [bookReference("https://mabibli.be/node/9468811", "Notice bibliographique")]),
  book("La ballade de Charles Trenet", "par Richard Cannavo",
    "Richard Cannavo raconte le parcours de Trenet, de ses jeunes années à sa carrière de chanteur. Cette biographie a d’abord paru chez Robert Laffont avant d’être reprise en poche au Seuil.",
    ["Robert Laffont, 1984", "Réédition au Seuil, collection « Point virgule », 1988"], ["biblio-ballade-charles-trenet.jpg", "cannavo.jpg"]),
  book("Trenet par Trenet", "par Pierre Saka",
    "Pierre Saka compose un portrait à partir des chansons et des propos de Trenet. Le livre invite à relire les souvenirs du chanteur à la lumière des images et des personnages qui reviennent dans son œuvre.",
    ["Éditions n° 1, 1993"], ["biblio-trenet-par-trenet.jpg", "trenet-par-trenet-2.jpg"]),
  book("L’âme d’un poète", "par Jacques Pessis",
    "Jacques Pessis aborde le Fou chantant par son univers de poète. Le portrait rapproche le parcours du chanteur de l’imaginaire familier de ses chansons, entre souvenirs d’enfance, tendresse et fantaisie.",
    ["Plon, 1993"], ["biblio-ame-d-un-poete.jpg"]),
  book("Monsieur Trenet", "par Richard Cannavo, illustrations de Cabu",
    "Richard Cannavo suit la trajectoire personnelle et artistique de Trenet dans une biographie illustrée par Cabu. Les dessins accompagnent le récit d’une carrière qui traverse plusieurs générations de la chanson française.",
    ["Biographie", "Lieu Commun – Edima, 1993"], ["biblio-monsieur-trenet.jpg", "monsieur-trenet.jpg", "cannavo-siecle-liberte.jpg", "cannavo-dedicace.jpg"], [bookReference("https://catalogue.bnf.fr/ark:/12148/cb35592872b", "Notice de la BnF")]),
  book("Charles Trenet, la vie qui chante", "par Fabienne Pavia",
    "Ce livre illustré de grand format présente les grandes étapes de la vie du chanteur. En fin de volume, une discographie, une bibliographie et une filmographie donnent des repères pour poursuivre la découverte.",
    ["Solar, 1993"], ["biblio-la-vie-qui-chante.jpg"], [bookReference("https://mediatheques-congo.org/index.php?id=43305&amp;lvl=notice_display", "Notice bibliographique")]),
  book("Le grand Charles, le roman de Charles Trenet", "par Stéphane Hoffmann",
    "Stéphane Hoffmann choisit la forme du roman pour raconter la vie de Trenet. La trajectoire du jeune homme épris de poésie y devient le récit d’une vocation et de l’invention d’un personnage de scène.",
    ["Albin Michel, 1998"], ["biblio-le-grand-charles.jpg"]),
  book("Le Trenet", "illustré par Natali",
    "Ce recueil jeunesse présente dix-neuf chansons de Charles Trenet mises en images par Natali. Les illustrations offrent une porte d’entrée dans le répertoire, à lire seul ou à partager en famille.",
    ["Recueil de 19 chansons", "Mango Jeunesse, 1999"], ["biblio-le-trenet.jpg"]),
  book("Charles Trenet", "par Pascal Bussy",
    "Ce court volume de la collection musicale Librio donne des repères pour découvrir Trenet et situer ses chansons dans son parcours. Son format de poche en fait une première lecture sur le Fou chantant.",
    ["Librio, 1999"], ["biblio-charles-trenet-bussy.jpg"]),
  book("Trenet illustré", "par Dupuy-Berberian",
    "Philippe Dupuy et Charles Berbérian mettent en images une sélection de chansons de Trenet. Le livre, également présenté sous le titre <em>Je chante</em>, donne une forme graphique aux personnages et aux situations inventés par le chanteur.",
    ["Albin Michel, collection « Les chanteurs s’illustrent », 2000"], ["biblio-trenet-illustre.jpg"], [bookReference("https://duber.net/bibliliv.htm", "Présentation des illustrateurs")]),
  book("Charles Trenet", "par Noël Balen",
    "Noël Balen revient sur la vie du Fou chantant et sur la liberté de ton qui distingue son répertoire. Son portrait met en regard le parcours de l’interprète et l’écriture de l’auteur-compositeur.",
    ["Éditions du Rocher, 2001"], ["biblio-charles-trenet-balen.jpg"]),
  book("Charles Trenet… sur parole", "par Jacques Percioy",
    "Publié en 2001, ce livre de Jacques Percioy propose de retrouver Trenet à travers ses paroles et son expression personnelle. Il complète les biographies qui privilégient la chronologie de sa carrière.",
    ["Didier Carpentier, 2001"], ["trenet-sur-parole.jpg"]),
  book("De Charles d’Orléans à Charles Trenet", "par Pierre Delanoë",
    "Pierre Delanoë fait dialoguer des poèmes et des chansons de langue française, de Charles d’Orléans à Charles Trenet. Les textes et les portraits permettent de suivre les liens entre poésie écrite et parole chantée sur plusieurs siècles.",
    ["Anthologie et portraits de la poésie française", "Le Layeur, 2000"], ["biblio-orleans-trenet.jpg"]),
  book("Charles Trenet, appelez-moi à 11 heures précises", "par Christian Lebon",
    "Christian Lebon raconte le Trenet qu’il a connu, au fil de souvenirs et d’anecdotes. Ce témoignage de proximité s’attache à l’homme derrière le personnage public et aux habitudes qui rythmaient sa vie.",
    ["Didier Carpentier, 2008"], ["biblio-appelez-moi.jpg"]),
  book("Bulles enchantées", "illustré par Filipandré",
    "Filipandré transpose l’univers de Charles Trenet en bande dessinée. Les dessins prolongent le jeu et la fantaisie des chansons dans un album que l’on peut feuilleter titre après titre.",
    ["Éditions DS, 1993"], ["biblio-bulles-enchantees.jpg"]),
  book("Charles Trenet", "<em>Europe</em>, revue littéraire mensuelle",
    "Le numéro 805 d’<em>Europe</em> étudie les chansons de Trenet comme une œuvre poétique. Le dossier fait notamment dialoguer la lecture de ses textes avec des contributions sur la voix, la musique et l’art de l’interprétation.",
    ["Numéro 805, mai 1996"], ["biblio-europe-805.jpg"], [bookReference("https://www.scopalto.com/europe/805/charles-trenet", "Sommaire du numéro")]),
  book("Madame la pluie", "illustré par Hélène Vincent",
    "Hélène Vincent illustre la chanson <em class=\"song-title\"><a href=\"/chansons/madame-la-pluie\">Madame la pluie</a></em>, dans laquelle Trenet personnifie la pluie. Les images font de cette rencontre avec le mauvais temps un petit récit à lire ou à chanter.",
    ["Limaille, 1993"], ["madame-la-pluie.jpg", "madame-la-pluie-2.jpg"], [bookReference("https://www.ricochet-jeunes.org/livres/madame-la-pluie", "Notice de Ricochet")]),
  book("Mam’zelle Clio, lettres d’amour à Charles Trenet", "par André Coutin",
    "André Coutin réunit des lettres d’amour adressées à Charles Trenet par celle que le titre appelle Mam’zelle Clio. Le livre donne à lire Trenet depuis la place de sa correspondante et fait entendre une voix intime.",
    ["L’Harmattan, 2002"], ["biblio-mamzelle-clio.jpg"]),
  book("Charles Trenet", "illustré par Pascal Rabaté",
    "Le dessin de Pascal Rabaté accompagne deux CD de chansons de Trenet. Le livret et les enregistrements se répondent, en donnant à découvrir le répertoire par le trait et par la voix.",
    ["Bande dessinée et double CD", "BD Music"], ["biblio-charles-trenet-rabate.jpg", "rabate-2.jpg"],
    [onSite("/forum/sujet/385-rabate-dessine-trenet", "La discussion sur le forum")]),
  book("Charles Trenet, 50 ans de chansons, 50 ans d’images", "par Jacques Pessis et Jacques Lapelle",
    "Jacques Pessis et Jacques Lapelle retracent un demi-siècle de chanson et de scène à travers une abondante iconographie. Les images replacent les chansons et les étapes de la carrière du Fou chantant dans leur époque.",
    ["Flammarion, collection « Beaux livres », 2008"], ["biblio-cinquante-ans-de-chansons.jpg"], [bookReference("https://bm-auxerre.fr/index.php/notices/charles-trenet-50-ans-de-chansons-50-ans-dimages", "Notice bibliographique")]),
  book("Une noix", "illustrations de M. Guiré-Vaka",
    "La chanson <em class=\"song-title\"><a href=\"/chansons/une-noix\">Une noix</a></em> devient un album pour enfants dans la collection « Le Vert Paradis ». M. Guiré-Vaka met en images le petit monde que les paroles font tenir dans une coquille.",
    ["Hachette, collection « Le Vert Paradis » (jeunesse), 1974"], ["une-noix.jpg"]),
  book("Charles Trenet, une vie enchantée", "par Sandro Cassati",
    "Sandro Cassati retrace la vie du chanteur depuis ses débuts et suit les hauts et les bas de sa carrière. Le récit met en relation ses grands succès, sa vie privée et ses retours sur le devant de la scène.",
    ["City Éditions, 2011"], ["biblio-une-vie-enchantee.jpg"], [bookReference("https://www.numilog.com/88071/charles-trenet-une-vie-enchantee.ebook", "Présentation du livre")]),
  book("L’affaire Trenet, bataille pour un héritage", "par Julien Jouanneau",
    "Julien Jouanneau retrace le conflit qui oppose la famille de Trenet et son légataire après la mort du chanteur. L’enquête situe l’origine du litige dans le testament de 1999 et explique les enjeux liés à la succession et à la transmission de l’œuvre.",
    ["Éditions du Rocher, 2009"], ["affaire-trenet-couverture-jouanneau.jpg"],
    [`Lire ${onSite("/articles/91-l-affaire-trenet-la-contre-attaque-de-trenetophiles", "quelques extraits")}`]),
  book("La folle jeunesse de Charles Trenet", "par Bernard Revel",
    "Bernard Revel revient sur la jeunesse catalane de Trenet. Perpignan, Albert Bausil et le journal <em>Le Coq catalan</em> permettent de retrouver les lieux, les amitiés et le milieu littéraire qui ont accompagné ses premiers textes.",
    ["Mare Nostrum, Perpignan, 2002"], ["biblio-folle-jeunesse.jpg"],
    [`Lire ${onSite("/articles/55-le-coq-catalan-1-2", "quelques extraits")}`]),
  book("Trenet, le philosophe du bonheur", "par Jacques Pessis",
    "Jacques Pessis s’attache à la manière dont Trenet transforme le quotidien en matière à chansons. La joie, la fantaisie et la poésie qu’il relève dans son œuvre composent une façon de regarder le monde.",
    ["L’Archipel, 2011"], ["biblio-philosophe-du-bonheur.jpg"]),
  book("La France de Charles Trenet", "par Jacques Pessis",
    "Jacques Pessis compose un itinéraire à travers la France de Trenet, à partir de textes du chanteur et d’images. Les lieux familiers de son répertoire donnent au livre la forme d’un voyage.",
    ["Richer – Hoa-Qui – Vilo, 1989"], ["biblio-la-france-de-trenet.jpg", "livre-la-france-2.jpg"]),
  book("Le roman de Charles Trenet", "par Nelson Monfort",
    "Nelson Monfort mêle le récit de la carrière de Trenet à ses propres souvenirs de rencontres avec le chanteur. Il évoque les récitals, les coulisses et les conversations qui lui ont fait découvrir l’homme derrière le Fou chantant.",
    ["Éditions du Rocher, 2013"], ["biblio-roman-monfort.jpg"], [bookReference("https://www.editionsdurocher.fr/product/87952/le-roman-de-charles-trenet/", "Notice de l’éditeur")]),
  book("Trenet méconnu", "par Vincent Lisita",
    "Vincent Lisita s’appuie sur des archives pour raconter les débuts de Trenet, son parcours pendant l’Occupation et son passage par Ellis Island. Le portrait accorde aussi une place à ses activités moins connues, comme la peinture.",
    ["Les Échappés, 2013"], ["biblio-trenet-meconnu.jpg"], [bookReference("https://lesechappes.com/ouvrages/trenet-meconnu/", "Notice de l’éditeur")]),
  book("Piaf-Trenet, le dîner extraordinaire", "par Jacques Pessis",
    "À la table d’Édith Piaf et de Charles Trenet, Jacques Pessis fait revivre la complicité des deux chanteurs. Il s’inspire des souvenirs que Trenet lui a confiés et de témoignages sur Piaf pour évoquer leur vie hors de la scène.",
    ["Don Quichotte, 2013"], ["biblio-diner-extraordinaire.jpg"]),
  book("Charles Trenet, à ciel ouvert", "par Jean-Philippe Ségot",
    "Jean-Philippe Ségot retrace la carrière de Trenet, de ses premiers succès à son retour en scène dans les années 1980 et 1990. La correspondance avec Albert Bausil éclaire la formation du jeune poète et les origines de son écriture.",
    ["Fayard, 2013"], ["biblio-a-ciel-ouvert.jpg"], [bookReference("https://www.fayard.fr/livre/charles-trenet-ciel-ouvert-9782213668390/", "Notice de l’éditeur")]),
  book("La vie qui va", "textes de Charles Trenet réunis par Vincent Lisita, illustrés par Cabu",
    "Vincent Lisita rassemble des écrits de jeunesse parus dans <em>Le Coq catalan</em>, des poèmes et des articles écrits par Trenet. Les dessins de Cabu accompagnent ces textes et révèlent une œuvre littéraire qui se poursuit bien au-delà des chansons.",
    ["Robert Laffont, 2018"], ["biblio-la-vie-qui-va-hd.jpg"],
    [amazon("222121546X"), `Lire notre article ${onSite("/articles/161-trenet-cabu-la-vie-qui-va", "Trenet &amp; Cabu, la vie qui va")}`]),
  book("Le Soleil et la Lune : Charles Trenet, l’ombre et la lumière", "par Dominic Daussaint",
    "Cette étude est parue dans <em>L’Archicube</em>, la revue de l’Association des anciens élèves, élèves et amis de la prestigieuse École normale supérieure de la rue d’Ulm, à Paris. Dominic Daussaint suit le motif de la Lune dans les chansons de Trenet, de ses premiers succès à son dernier album. Du rendez-vous manqué dans <em class=\"song-title\"><a href=\"/chansons/le-soleil-et-la-lune\">Le Soleil et la Lune</a></em> à la relecture d’<em class=\"song-title\"><a href=\"/chansons/au-clair-de-la-lune\">Au clair de la lune</a></em>, il montre comment la fantaisie et le swing côtoient le rêve et la mélancolie.",
    ["<em>L’Archicube</em>, n° 27, dossier « La Lune », décembre 2019, p. 152–156"],
    ["biblio-archicube-27-la-lune.jpg"]),
  { anchor: "trenet-hors-chant", ...book("Trenet, hors-chant", "par Jacques Pessis",
    "Pourquoi Charles Trenet a-t-il laissé courir tant de rumeurs à son sujet ? Vingt ans après la disparition du chanteur, son ami et biographe Jacques Pessis confronte ces récits à des archives inédites et livre ses propres souvenirs du Fou chantant.",
    ["Kennes Éditions, 2021", "ISBN 978-2-38075-232-8"], ["biblio-trenet-hors-chant.jpg"]) },
  book("La révolution Trenet", "par Valentin Schmite",
    "Valentin Schmite étudie ce que le jazz et la liberté du jeu poétique ont apporté aux rythmes et aux paroles de Trenet. Il suit aussi l’influence de cette écriture sur plusieurs générations de chanteurs.",
    ["EPA, 2021"], ["biblio-revolution-trenet.jpg"], [amazon("237671267X")]),
  book("Charles Trenet. Que reste-t-il de ses beaux jours ?", "sous la direction d’Audrey Coudevylle-Vue, Sarra Khaled, Colette Lucidarme et Catherine Thomas",
    "Issu du colloque de Valenciennes de 2018, ce recueil étudie comment Trenet a renouvelé la chanson française par la poésie, le jazz et son jeu sur scène. Des études sur ses liens avec le cinéma et sur les reprises de ses chansons côtoient des témoignages de personnes qui l’ont connu.",
    ["Presses universitaires de Provence, collection « Chants Sons », 2021", "348 pages · ISBN 979-10-320-0329-9"],
    ["biblio-que-reste-t-il-de-ses-beaux-jours.jpg"],
    [bookReference("https://www.afpu-diffusion.fr/ouvrage/charles-trenet-que-reste-t-il-de-ses-beaux-jours/", "Présentation du livre"), amazon("B095GHVTCR")]),
  book("Charles Trenet, que reste-t-il du fou chantant ?", "par Noël Balen",
    "Noël Balen revient sur le parcours et l’œuvre de Trenet en s’interrogeant sur ce qui en demeure aujourd’hui. Le livre invite à redécouvrir la place du Fou chantant dans l’histoire de la chanson et ce que ses textes transmettent aux générations suivantes.",
    [`${FREMEAUX} – Pollen, 2026`], ["biblio-que-reste-t-il-du-fou-chantant.jpg"], [amazon("2382834404")]),
];

export function reviseBibliographyIntro(intro: string): string {
  return intro
    .replace(/<img\b[^>]*src="\/media\/biblio\.jpg"[^>]*>/, '<img class="float-right" src="/media/trenet-ecrit.jpg" width="410" height="498" alt="Charles Trenet, crayon en main devant son carnet" decoding="async">')
    .replace(/<em>"(Monsieur Trenet|L['’]âme du poète)"<\/em>/g, "<em>$1</em>");
}

export function renderBibliographyCatalog(source: string): string {
  return nbsp(`<h2>Bibliographie sélective</h2>
<div class="fiches">
${BOOKS.map((entry) => renderFiche(entry, source)).join("\n")}
</div>`);
}

// --- Bibliographie de ses œuvres: read from the article --------------------------------

/** His titles, in capitals on the old page. */
const WORK_TITLES: Record<string, string> = {
  "DODO MANIERES": "Dodo Manières",
  "LA BONNE PLANETE": "La bonne planète",
  "UN NOIR EBLOUISSANT": "Un noir éblouissant",
  "MES JEUNES ANNEES RACONTEES PAR MA MERE ET MOI": "Mes jeunes années racontées par ma mère et moi",
  "PIERRE, JULIETTE ET L'AUTOMATE": "Pierre, Juliette et l’automate",
  "CHARLES TRENET, OEUVRES D'ETERNELLE JEUNESSE : DODO MANIERES et LA BONNE PLANETE": "Œuvres d’éternelle jeunesse : Dodo Manières et La bonne planète",
  "LES ROIS FAINÉANTS": "Les Rois fainéants",
  "BOUM, CHANSONS FOLLES": "Boum, chansons folles",
  "LE JARDIN EXTRAORDINAIRE": "Le jardin extraordinaire",
  "TOMBE DU CIEL, L'INTEGRALE": "Tombé du ciel, l’intégrale",
  "LE TRENET": "Le Trenet",
  "CHARLES TRENET, Y'a d'la joie – L'intégrale des chansons": "Y’a d’la joie, l’intégrale des chansons",
};

const BULLET = /<img\b[^>]*src="\/media\/image1\.gif"[^>]*>\s*/;
const IMG = /<img\b[^>]*src="\/media\/([^"]+)"[^>]*>/g;
const WORK_COVERS: Readonly<Record<string, string>> = {
  "dodo-manieres.jpg": "oeuvres-dodo-manieres.jpg",
  "bonne-planete.jpg": "oeuvres-la-bonne-planete.jpg",
  "un-noir-ed-1989.jpg": "oeuvres-un-noir-eblouissant-1989.jpg",
  "mes-jeunes-annees.jpg": "mes-jeunes-annees-laffont-1978.webp",
  "pierre-juliette.jpg": "oeuvres-pierre-juliette-et-l-automate.jpg",
  "eternelle-jeunesse.jpg": "oeuvres-d-eternelle-jeunesse.jpg",
  "rois-faineants.jpg": "oeuvres-les-rois-faineants.jpg",
  "boum.jpg": "oeuvres-boum-chansons-folles.jpg",
  "jardin.jpg": "oeuvres-le-jardin-extraordinaire.jpg",
  "tombe.jpg": "oeuvres-tombe-du-ciel.jpg",
  "le-trenet.jpg": "biblio-le-trenet.jpg",
  "yadlajoie-gallimart.jpg": "oeuvres-y-a-d-la-joie.jpg",
};
const WORK_DOCUMENT_ALTS: Readonly<Record<string, string>> = {
  "autographe.jpg": "Charles Trenet en train d’écrire",
  "dedicace-noir.jpg": "Dédicace manuscrite de Charles Trenet",
  "noir-eblouissant-manuscrit.jpg": "Une page du manuscrit d’Un noir éblouissant",
};

/** Format the citations and put the original documents with their book. */
export function reviseWorksPresentation(html: string): string {
  const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
  const anthologies = [
    ["la-mer", "La mer"], ["je-chante", "Je chante"], ["boum", "Boum !"],
    ["y-a-d-la-joie", "Y’a d’la joie"], ["revoir-paris", "Revoir Paris"], ["douce-france", "Douce France"],
    ["la-folle-complainte", "La folle complainte"], ["le-piano-de-la-plage", "Le piano de la plage"],
    ["l-ame-des-poetes", "L’âme des poètes"], ["que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"],
    ["debit-de-l-eau-debit-de-lait", "Débit de l’eau, débit de lait"], ["mes-jeunes-annees", "Mes jeunes années"],
    ["la-romance-de-paris", "La romance de Paris"], ["le-soleil-et-la-lune", "Le soleil et la lune"],
    ["mam-zelle-clio", "Mam’zelle Clio"], ["une-noix", "Une noix"],
    ["vous-qui-passez-sans-me-voir", "Vous qui passez sans me voir"], ["quand-un-facteur-s-envole", "Quand un facteur s’envole"],
  ] as const;
  const figure = (image: string, caption: string, extraClass = "") =>
    `<figure class="article-figure${extraClass}">${image.replace("<img ", '<img class="article-photo" ')}<figcaption>${caption}</figcaption></figure>`;
  const manuscriptTag = /<img\b[^>]*\ssrc="\/media\/noir-eblouissant-manuscrit\.jpg"[^>]*>/i.exec(html)?.[0];
  const manuscript = manuscriptTag
    ? figure(manuscriptTag.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:inset(0 2.18% 12.4% .73%)" '),
      "Première page du manuscrit d’<cite>Un noir éblouissant</cite>.", " works-manuscript")
    : "";
  const dodo = figure(
    '<img src="/media/dodo-coq-1941.jpg" width="596" height="762" alt="Manuscrit de Charles Trenet sur la genèse de Dodo Manières" loading="lazy" decoding="async">',
    "Note manuscrite de Charles Trenet sur la genèse de <cite>Dodo Manières</cite>.",
  );

  return html
    .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/noir-eblouissant-manuscrit\.jpg"[^>]*>\s*<\/p>/i, "")
    .replace(/<p>\s*(<img\b[^>]*\ssrc="\/media\/autographe\.jpg"[^>]*>)\s*<\/p>/i,
      (_, image: string) => figure(image, "Charles Trenet à une table de dédicaces."))
    .replace(/(<h3 class="fiche-title">Dodo Manières<\/h3>[\s\S]*?)(<\/div>\s*<\/section>)/i,
      "$1" + dodo + "\n$2")
    .replace(/<br>\s*(<img\b[^>]*\ssrc="\/media\/dedicace-noir\.jpg"[^>]*>)\s*<\/p>/i,
      (_, image: string) => '</p>\n' + figure(image, "Dédicace manuscrite de Charles Trenet sur un exemplaire d’<cite>Un noir éblouissant</cite>.")
        + "\n" + manuscript)
    .replace(/<\/em>\s*La Mer,\s*<em>devient Marseillaise/i,
      "</em>" + song("la-mer", "La mer") + ", <em>devient Marseillaise")
    .replace(/une [«“"]\s*Java du diable[\s\u00a0]*[»”"]/i,
      "une </em>" + song("la-java-du-diable", "Java du diable") + "<em>")
    .replace(/[«“"]\s*La Mer\s*[»”"],\s*[«“"]\s*Douce France\s*[»”"]\s*et\s*[«“"]\s*Le Jardin extraordinaire\s*[»”"]/i,
      "</em>" + song("la-mer", "La mer") + ", " + song("douce-france", "Douce France")
        + " et " + song("le-jardin-extraordinaire", "Le jardin extraordinaire") + "<em>")
    .replace(/(les succès de Charles Trenet[\s\u00a0]*:)\s*La mer, Je chante,[\s\S]*?Quand un facteur s'envole(?=, etc\.)/i,
      "$1 </em>" + anthologies.map(([slug, title]) => song(slug, title)).join(", ") + "<em>")
    .replace(/[«“"]\s*Coucher de soleil à Cannes\s*[»”"]/i, song("coucher-de-soleil-a-cannes", "Coucher de soleil à Cannes"))
    .replace(/dans [«“"]\s*Tombé du ciel\s*[»”"]/i, "dans <cite>Tombé du ciel</cite>");
}

/** Reuse the same image updates on the imported and published versions of article 17. */
export function reviseWorksImages(html: string): string {
  return html.replace(IMG, (tag, file: string) => {
    const coverFile = WORK_COVERS[file];
    if (coverFile) return coverTag("", coverFile, /\balt="([^"]*)"/.exec(tag)?.[1] ?? "");
    const documentAlt = WORK_DOCUMENT_ALTS[file];
    return documentAlt ? tag.replace(' class="inline-img"', "").replace('alt=""', `alt="${documentAlt}"`) : tag;
  });
}

const inner = (block: string) => block.replace(/^<p>|<\/p>$/g, "");
const tidy = (s: string) => s.replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim().replace(/[.\s]+$/, "");

/** The entries of "Bibliographie de ses œuvres", from its blocks (one per line). */
export function readWorks(blocks: string[]): Fiche[] {
  const fiches: Fiche[] = [];
  let i = 0;
  while (i < blocks.length) {
    const head = inner(blocks[i]!);
    if (!BULLET.test(head)) throw new Error(`Bibliographie de ses œuvres: unexpected block: ${head.slice(0, 80)}`);
    const [rawTitle, ...rest] = head.replace(BULLET, "").split(/<br>/);
    const key = tidy(rawTitle!);
    const title = WORK_TITLES[key];
    if (!title) throw new Error(`Bibliographie de ses œuvres: no title for ${key}`);
    i++;
    // References and covers: in the head itself, or in the next block
    const refs = rest.length ? rest : inner(blocks[i++] ?? "").split(/<br>/);
    const lines: string[] = [], covers: string[] = [], labels: string[] = [];
    for (const seg of refs) {
      const imgs = [...seg.matchAll(IMG)].map((m) => m[1]!);
      const text = tidy(seg.replace(IMG, ""));
      if (imgs.length) covers.push(...imgs);
      if (!text) continue;
      (covers.length ? labels : lines).push(text);
    }
    const text: string[] = labels.map((l) => `<p class="fiche-label">${l.replace(/\s*:$/, "")}</p>`);
    const links: string[] = [];
    while (i < blocks.length && !BULLET.test(blocks[i]!)) {
      const b = blocks[i++]!;
      if (/^<p><a [^>]*amazon[^>]*>Voir sur Amazon<\/a><\/p>$/.test(b)) links.push(inner(b));
      else if (/^<p>[^<]{0,90}:\s*<\/p>$/.test(b)) text.push(`<p class="fiche-label">${tidy(inner(b)).replace(/\s*:$/, "")}</p>`);
      else text.push(b);
    }
    // "Roman", "Essai biographique": the kind of book, under the title
    const by = lines[0] && /^<em>[^<]*<\/em>/.test(lines[0]) ? lines.shift() : undefined;
    fiches.push({ title, by: by?.replace(/<\/?em>/g, ""), lines, covers, links, text: text.join("\n") });
  }
  return fiches;
}

// --- Applying them ---------------------------------------------------------------------

const cut = (html: string, marker: string, id: number) => {
  const at = html.indexOf(marker);
  if (at < 0) throw new Error(`Catalogue of article ${id}: marker not found: ${marker}`);
  return at;
};

export function reviseIntegraleIntro(about: string): string {
  return about.replace(/de Charles Trenet réalisée sous la direction de Daniel Nevers\s+réunit/, "de Charles Trenet, réalisée sous la direction de Daniel Nevers puis de Vincent Lisita et Pascal Halbeher, réunit");
}

export function reviseDiscographyPortrait(html: string): string {
  return html.replace(/<img\b[^>]*src="\/media\/charlesjohnny1934\.jpg"[^>]*>/,
    () => cover("discographie-charles-et-johnny-1934.jpg").replace('alt=""', 'alt="Charles et Johnny sur la couverture du catalogue Pathé d’avril 1934"'));
}

export function renderDiscographyCatalog(about: string, source: string): string {
  // Lists from the Frémeaux catalogue and the site's original discography.
  const tracks: Readonly<Partial<Record<string, string[][]>>> = discographyTracks;
  // Dates from Frémeaux (including the FA096 booklet), INA and documented sessions.
  const years: Readonly<Partial<Record<string, (number | string | null)[][]>>> = recordingYears;
  const render = (list: Fiche[]) => list.map((entry) => {
    const cover = entry.covers[0] ?? "";
    const discs = tracks[cover];
    if (!discs) throw new Error(`Discography: track list missing for ${entry.title}`);
    const dates = years[cover];
    if (dates && (dates.length !== discs.length || dates.some((cd, i) => cd.length !== discs[i]?.length))) {
      throw new Error(`Discography: recording years do not match the track list for ${entry.title}`);
    }
    return renderFiche(entry, source, discs.map((cd, i) => cd.map((title, j) => ({ title, year: dates?.[i]?.[j] }))));
  }).join("\n");
  return nbsp(`<h2>L’Intégrale Frémeaux &amp; Associés</h2>
${reviseIntegraleIntro(about)}
<div class="fiches">
${render(INTEGRALE)}
</div>
<h2>Anthologies, récitals et albums</h2>
<div class="fiches">
${render(DISCS)}
</div>`);
}

/** The article's HTML, its entries rebuilt as cards (articles 17, 34 and 40). */
export function applyCatalog(id: number, html: string, extraCoverHtml = ""): string {
  const render = (list: Fiche[]) => list.map((f) => renderFiche(f, html + extraCoverHtml)).join("\n");
  if (id === 34) {
    const intro = html.slice(0, cut(html, "<p>DISCOGRAPHIE SELECTIVE</p>", id));
    const about = /<p>L'intégrale Frémeaux[\s\S]*?<\/p>/.exec(html)?.[0];
    if (!about) throw new Error("Discography: the Intégrale paragraph is missing");
    return `${reviseDiscographyPortrait(nbsp(intro.trimEnd()))}
${renderDiscographyCatalog(about, html + extraCoverHtml)}`;
  }
  if (id === 40) {
    const intro = html.slice(0, cut(html, "<p>BIBLIOGRAPHIE AUTOUR DE CHARLES TRENET</p>", id));
    return `${reviseBibliographyIntro(nbsp(intro.trimEnd()))}
${renderBibliographyCatalog(html)}`;
  }
  if (id === 17) {
    const start = "<p><strong>BIBLIOGRAPHIE DES OEUVRES DE CHARLES TRENET</strong></p>";
    const songs = "<p>QUELQUES RECUEILS DE TEXTES DE CHANSONS</p>";
    const intro = html.slice(0, cut(html, start, id));
    const blocks = (s: string) => s.split("\n").map((b) => b.trim()).filter((b) => b && !/^<hr\/?>$/.test(b));
    const works = blocks(html.slice(cut(html, start, id) + start.length, cut(html, songs, id)));
    let collections = blocks(html.slice(cut(html, songs, id) + songs.length));
    // The manuscript page at the very end belongs to no entry
    const last = collections.at(-1)!;
    const tail = /^<p><img\b[^>]*><\/p>$/.test(last) ? (collections = collections.slice(0, -1), last) : "";
    return reviseWorksPresentation(reviseWorksImages(nbsp(`${intro.trimEnd()}
<h2>Ses romans et récits</h2>
<div class="fiches">
${render(readWorks(works))}
</div>
<h2>Quelques recueils de textes de chansons</h2>
<div class="fiches">
${render(readWorks(collections))}
</div>
${tail}`)));
  }
  return html;
}
