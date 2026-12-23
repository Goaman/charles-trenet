/**
 * New content, written after the old site: entries added to existing articles
 * (the discography and the "Bibliographie autour" are in catalogs.ts). Applied by the migration to the cleaned HTML,
 * so they are part of the article (search, excerpts) like the rest.
 *
 * Their images live in content/media/ (the migration copies them to
 * public/media/). Each addition is inserted before a piece of the article
 * (`before`), or at its end, or replaces it (`replace`); a missing anchor
 * fails the migration.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { imageSize } from "./media.ts";

export const CONTENT_MEDIA = join(import.meta.dir, "../../content/media");

/** A cover from content/media, shown at half its pixel size (sharp on retina screens). */
export function cover(file: string, cls = "float-left"): string {
  const size = imageSize(readFileSync(join(CONTENT_MEDIA, file)));
  if (!size) throw new Error(`content/media/${file}: unknown image size`);
  return `<img src="/media/${file}" width="${Math.round(size.width / 2)}" height="${Math.round(size.height / 2)}" alt="" loading="lazy" decoding="async" class="${cls}">`;
}
const amazon = (asin: string) => `<a href="https://www.amazon.fr/dp/${asin}" rel="noopener nofollow">Voir sur Amazon</a>`;

interface Addition {
  article: number;
  /** Insert before this (exact) piece of the article's HTML; at the end if absent. */
  before?: string;
  /** Replace this (exact) piece of the article's HTML. */
  replace?: string;
  html: () => string;
}

export const ADDITIONS: Addition[] = [
  // --- Discographie: the Intégrale now goes on with Vincent Lisita and Pascal Halbeher --
  {
    article: 34,
    replace: "<p>Nous accordons, bien sûr, la place qu'elle mérite à l'Intégrale Charles Trenet qui est éditée chez Frémeaux et Associés, sous la direction de Daniel Nevers... même si ces double-CD ne sortent malheureusement qu'au compte goutte.</p>",
    html: () => `<p>Nous accordons, bien sûr, la place qu’elle mérite à l’Intégrale Charles Trenet, éditée chez Frémeaux et Associés, sous la direction de Daniel Nevers jusqu’au vol. 12, puis par Vincent Lisita et Pascal Halbeher qui ont pris la relève. Ces deux passionnés ont recherché, identifié, documenté, numérisé et restauré des œuvres rares, parfois oubliées, jusqu’à ce vol. 16 sorti récemment.</p>`,
  },
  // --- Bibliographie de ses œuvres: his first novel, found again --------------------
  {
    article: 17,
    before: "<p>QUELQUES RECUEILS DE TEXTES DE CHANSONS</p>",
    html: () => `
<p><img height="13" width="15" src="/media/image1.gif" alt="" loading="lazy" decoding="async" class="inline-img"> LES ROIS FAINÉANTS</p>
<p><em>Roman inédit</em> – présentation et biographie de Charles Trenet par Vincent Lisita, préface de Patrick Frémeaux<br>Editions Frémeaux &amp; Associés / Pollen - Paris – 2026.<br>${cover("rois-faineants.jpg")}</p>
<p><strong>Le premier roman de Charles Trenet, que l’on croyait perdu.</strong> En 1930, à dix-sept ans, il « monte » à Paris avec, dans sa valise, deux cents feuillets : <em>Les Rois fainéants</em>. Les éditeurs le refusent, mais ce manuscrit le conduit vers Max Jacob, puis Jean Cocteau. Trenet lui-même le pensait disparu à jamais.</p>
<p>C’est à <strong>Vincent Lisita</strong> que l’on doit de pouvoir enfin le lire. Historien d’art, spécialiste de Charles Trenet, auteur de <em>Trenet méconnu</em>, maître d’œuvre de <em>La vie qui va</em> et directeur de l’Intégrale chez Frémeaux, il a retrouvé le manuscrit et l’a publié pour la première fois, avec une présentation et une biographie du poète. Un très beau travail de chercheur passionné, qui rend à Charles Trenet son tout premier livre.</p>
<p>Présentation de l’éditeur :</p>
<p><em>Ce manuscrit marque sa première entreprise d’envergure : on y retrouve sa sensibilité à fleur de peau et sa joie de vivre, l’ironie, la nostalgie, l’humour, mais aussi la culture littéraire et historique qui nourriront plus tard ses chansons. […] Ce roman de jeunesse n’est pas seulement l’essai d’un apprenti écrivain : il constitue l’acte de naissance littéraire de celui qui allait révolutionner la chanson française.</em></p>
<p>${amazon("238283370X")}</p>
`,
  },
];

/** French typography in text (not in tags): no line break before ? ! : ; » or after «. */
export const nbsp = (html: string) =>
  html.replace(/(<[^>]*>)|([^<]+)/g, (_, tag: string | undefined, text: string | undefined) =>
    tag ?? text!.replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0"));

/** The article's HTML with its additions. */
export function applyAdditions(articleId: number, html: string): string {
  let out = html;
  for (const a of ADDITIONS.filter((x) => x.article === articleId)) {
    const add = nbsp(a.html().trim());
    if (a.replace) {
      if (!out.includes(a.replace)) throw new Error(`Addition to article ${articleId}: text to replace not found: ${a.replace.slice(0, 60)}…`);
      out = out.replace(a.replace, add);
      continue;
    }
    if (!a.before) {
      out = `${out.trimEnd()}\n${add}`;
      continue;
    }
    const at = out.indexOf(a.before);
    if (at < 0) throw new Error(`Addition to article ${articleId}: anchor not found: ${a.before}`);
    out = `${out.slice(0, at)}${add}\n${out.slice(at)}`;
  }
  return out;
}

// --- Agenda --------------------------------------------------------------------------

export interface AgendaAddition { id: number; title: string; event_date: string; body_html: () => string; url: string | null }

/** Events announced after the old site (ids after the old ones). */
export const AGENDA_ADDITIONS: AgendaAddition[] = [
  {
    id: 104,
    title: "France, Unieux - Y’a de la joie !, cabaret de l’Opéra éclaté",
    event_date: "2027-04-03T10:00:00.000Z", // 12 h local time, first service
    url: null,
    body_html: () => `
<p><strong>Samedi 3 avril 2027 à 12 h et à 20 h</strong><br>Salle Gabriel Crépet, 31 rue Jules Ferry, 42240 Unieux (Loire)</p>
<p>La Ville d’Unieux accueille l’Opéra éclaté pour un repas-spectacle mis en scène par Olivier Desbordes, avec Roger Pouly au piano. Le cabaret revisite le music-hall des années 1930 à 1950 et évoque notamment Charles Trenet, Mistinguett, Maurice Chevalier et Damia.</p>
<p>Durée : 1 h 15. Dès 8 ans. Tarifs annoncés : 39 € par adulte, 25 € pour les moins de 14 ans.</p>
<p><a href="https://www.ville-unieux.fr/vos-services/culture15/destination-culture/saison-culturelle9/1164-ya-de-la-joie/2027-04-03-12-00.html" rel="noopener nofollow">Consulter l’annonce de la Ville d’Unieux</a></p>`,
  },
  {
    id: 105,
    title: "France, Plouescat - Trenet en passant",
    event_date: "2027-01-23T20:00:00.000Z", // 21 h in Plouescat
    url: null,
    body_html: () => `
<p><strong>Samedi 23 janvier 2027 à 21 h</strong><br>Salle de L’Atelier, place du Dauphin, 29430 Plouescat (Finistère)</p>
<p>Guillaume de Chassy (piano), Géraldine Laurent (saxophone) et André Minvielle (chant et percussions) revisitent les chansons de Charles Trenet entre jazz et improvisation.</p>
<p>Concert proposé par Art Tout Cour. Tarif annoncé : 21 €. Réservations auprès de l’office de tourisme de Plouescat au <a href="tel:+33298696218">02 98 69 62 18</a>.</p>
<p><a href="https://www.infolocale.fr/associations/organisme-art-tout-cour-534877/evenement-plouescat-concert-spectacle-musical-andre-minvielle-geraldine-laurent-et-guillaume-de-chassy-9045952" rel="noopener nofollow">Voir l’annonce d’Art Tout Cour</a></p>`,
  },
  {
    id: 102,
    title: "Belgique, Wavre - Le Jardin extraordinaire",
    event_date: "2027-04-25T09:00:00.000Z", // 11 h in Wavre
    url: null,
    body_html: () => `
<p><strong>Dimanche 25 avril 2027 à 11 h</strong><br>La Sucrerie, chemin de la Sucrerie 2, 1300 Wavre (Belgique)</p>
<p>Dans le cadre des Finday Sundays, Thomas Morris (ténor), Adrien Tyberghein (contrebasse) et Christophe Delporte (accordéon) revisitent les chansons de Charles Trenet, de <em>La Mer</em> à <em>Y’a d’la joie</em>.</p>
<p>Concert présenté par Finday Culture avec le Cercle Culturel et Artistique de Wavre. Durée : 1 h sans entracte. Tarifs annoncés : 10 € et 30 €.</p>
<p><a href="https://shop.utick.net/?pos=LASUCRERIEWAVRE&amp;module=ACTIVITYSERIEDETAILS&amp;s=0F37E63C-6438-4E15-B166-85A5D556B57B&amp;d=2863F851-6CDA-38FC-02B1-4B5E0B75FD96" rel="noopener nofollow">Réserver à la billetterie</a> · <a href="https://www.findayculture.be/lejardinextraordinaire2027" rel="noopener nofollow">Voir l’annonce de Finday Culture</a></p>`,
  },
  {
    id: 103,
    title: "Belgique, Tournai - Y’a d’la joie !",
    event_date: "2026-12-05T19:00:00.000Z", // 20 h in Tournai
    url: null,
    body_html: () => `
<p><strong>Samedi 5 décembre 2026 à 20 h</strong><br>Maison de la culture de Tournai, avenue des Frères Rimbaut 2, 7500 Tournai (Belgique)</p>
<p>Greg Houben (voix et trompette), Quentin Liégeois (guitare) et Cédric Raymond (contrebasse) revisitent les chansons de Charles Trenet dans une mise en scène d’Éric De Staercke.</p>
<p>Une production du Théâtre Le Public, présentée à Tournai en collaboration avec le Tournai Jazz Festival. Durée : 1 h 15. Tarifs au choix annoncés : 12 €, 14 € ou 16 €.</p>
<p><a href="https://maisonculturetournai.com/programme/greg-houben-cedric-raymond-quentin-liegeois/ya-dla-joie" rel="noopener nofollow">Informations auprès de la Maison de la culture de Tournai</a> · <a href="https://www.theatrelepublic.be/y-a-d-la-joie-765" rel="noopener nofollow">Présentation du spectacle par le Théâtre Le Public</a></p>`,
  },
  {
    id: 106,
    title: "France, Paris - Hommage à Charles Trenet par le Virginie Capizzi Quartet",
    event_date: "2026-12-19T18:00:00.000Z", // 19 h in Paris
    url: null,
    body_html: () => `
<p><strong>Samedi 19 décembre 2026 à 19 h</strong><br>Sunside (club Sunset-Sunside), 60 rue des Lombards, 75001 Paris. Ouverture des portes à 18 h 15.</p>
<p>Pour le troisième volet des « Pionniers de la chanson française », Virginie Capizzi (chant), Thomas Cassis (piano), Olivier Michel (contrebasse) et Francesco Marzetti (batterie) revisitent le répertoire de Charles Trenet en jazz et en swing, de <em>La Mer</em> à <em>Ménilmontant</em>, aux côtés de chansons moins connues.</p>
<p>Tarifs annoncés : 25 € en plein tarif, 30 € en carré or, à partir de 20 € pour les adhérents.</p>
<p><a href="https://billetterie.sunset-sunside.com/event/819098-hommage-a-charles-trenet-les-pionniers-de-la-chanson-francaise-3" rel="noopener nofollow">Réserver à la billetterie officielle</a> · <a href="https://www.sunset-sunside.com/concert/hommage-a-charles-trenet/" rel="noopener nofollow">Voir le programme du Sunside</a></p>`,
  },
  {
    id: 107,
    title: "France, Cessenon-sur-Orb - Bruno Perren chante Trenet en duo",
    event_date: "2027-04-23T18:30:00.000Z", // 20 h 30 in Cessenon-sur-Orb
    url: null,
    body_html: () => `
<p><strong>Vendredi 23 avril 2027 à 20 h 30</strong><br>Au P’tit BravO, 12 avenue du Pont, 34460 Cessenon-sur-Orb (Hérault).</p>
<p>Bruno Perren (chant et guitare) et Marc Hévéa (piano et chant) font revivre les chansons incontournables de Charles Trenet et des titres moins connus.</p>
<p><a href="https://www.jdbprod.org/calendrier-jdb/745-bruno-perren-chante-trenet-en-duo/2027-04-23-20-30.html" rel="noopener nofollow">Voir la fiche du spectacle publiée par la salle</a></p>`,
  },
  {
    id: 110,
    title: "Télévision, LCP - Rembob’INA — Charles Trenet, un poète sur la Deux (1971)",
    event_date: "2026-12-25T00:08:00.000Z", // 1 h 08 à Paris
    url: null,
    body_html: () => `
<p><strong>Vendredi 25 décembre 2026 à 1 h 08 sur LCP</strong>, dans la nuit du 24 au 25 décembre. Durée : 1 h 57.</p>
<figure class="float-right"><img class="article-photo" src="/media/un-poete-sur-la-2.jpg" width="219" height="327" alt="Coupure de presse illustrée annonçant Un poète sur la 2 avec Charles Trenet" loading="lazy" decoding="async"></figure>
<p>Le 20 septembre 1971, la deuxième chaîne consacrait à Charles Trenet un documentaire de Raoul Sangla et Dominique Reznikoff. <em>Rembob’INA</em> nous invite à le revoir et à retrouver le Fou chantant au fil de ses passages à la télévision, en chansons.</p>
<p><strong>Rediffusions sur LCP</strong><br>Jeudi 31 décembre 2026 à 9 h 03<br>Vendredi 1<sup>er</sup> janvier 2027 à 23 h 31</p>
<p><a href="https://programmetv.ouest-france.fr/magazine/medias/rembob-ina-m142481566/charles-trenet-un-poete-sur-la-deux-1971-c410786084/" rel="noopener nofollow">Consulter les horaires sur le programme TV d’Ouest-France</a></p>`,
  },
  {
    id: 109,
    title: "France, Paris - Jazz & Goûter fête la grande chanson française, de Trenet à Brassens",
    event_date: "2027-02-21T10:00:00.000Z", // Première séance à 11 h à Paris
    url: null,
    body_html: () => `
<p><strong>Dimanche 21 février 2027 à 11 h, 15 h et 17 h</strong><br>Le Sunset, 60 rue des Lombards, 75001 Paris.</p>
<figure class="float-right"><img class="article-photo" src="/media/jazz-gouter-saison-19.jpg" width="222" height="222" alt="Jazz &amp; Goûter, saison 19 — un enfant assis sur un saxophone" loading="lazy" decoding="async"><figcaption><a href="https://www.jds.fr/paris/concerts/jazz/jazz-et-gouter-fete-la-grande-chanson-francaise-de-trenet-a-brassens-1894632_A" rel="noopener nofollow">Visuel de l’annonce sur JDS</a></figcaption></figure>
<p>Le Matthieu Boré Quartet fait swinguer les chansons de Charles Trenet et de Georges Brassens pour un concert en famille.</p>
<p>Concert conseillé dès 2 à 3 ans. Chaque séance dure de 50 à 60 minutes. Les portes ouvrent une demi-heure avant le concert.</p>
<p>Tarifs du club : 16 € par personne, 10 € pour les moins de 2 ans. Goûter en supplément sur place (5 €).</p>
<p><a href="https://billetterie.sunset-sunside.com/event/873972-jazz-gouter-fete-la-grande-chanson-francaise-de-trenet-a-brassens-avec-matthieu-bore-quartet" rel="noopener nofollow">Choisir une séance et réserver au Sunset</a></p>`,
  },
  {
    id: 108,
    title: "France, Saint-Vit - Trenet à nouveau !",
    event_date: "2026-12-06T17:00:00.000Z", // 18 h in Saint-Vit
    url: null,
    body_html: () => `
<p><strong>Dimanche 6 décembre 2026 à 18 h</strong><br>Salle multi-activités du pôle scolaire Les Prés-Verts, 8 rue de la Combe du Four, 25410 Saint-Vit (Doubs).</p>
<p>Dans ce spectacle de théâtre musical mis en scène par Lucile Pétrement, Marc Pétrement (chant) et Isabelle Schiffmann (piano) revisitent les chansons et les poèmes de Charles Trenet.</p>
<p>Entrée gratuite. <a href="https://www.saintvit.fr/evenement/theatre-musical-trenet-a-nouveau/" rel="noopener nofollow">Voir l’annonce de la Ville de Saint-Vit</a></p>`,
  },
  {
    id: 101,
    title: "Belgique - Bruxelles - Y’a d’la joie ! Nelson Monfort raconte et chante Charles Trenet",
    event_date: "2026-11-29T15:00:00.000Z", // 16 h in Brussels
    url: null, // the booking link is in the announcement
    body_html: () => `
<p><strong>Dimanche 29 novembre 2026 à 16 h</strong></p>
<p>${cover("ya-d-la-joie-nelson-monfort.jpg", "float-right")}<strong>Y’A D’LA JOIE !</strong><br>Nelson Monfort raconte et chante Charles Trenet<br>Nicolas Dewaelheyns présente</p>
<p>Le plus célèbre des journalistes sportifs dans son seul-en-scène « Y’a d’la joie ! » : un voyage culturel, passionné et truffé d’anecdotes savoureuses sur la vie, la carrière exceptionnelle et les plus grandes chansons du Fou chantant. Un hommage vibrant porté par la verve et l’élégance inimitables de Nelson Monfort, auteur du <a href="/bibliographie"><em>Roman de Charles Trenet</em></a> (Éditions du Rocher, 2013).</p>
<p>Places limitées : réservez dès maintenant pour ne pas manquer cette date exclusive !</p>
<p><strong>Théâtre Vita, sous la basilique de Koekelberg – Bruxelles<br>Réservations en ligne : <a href="https://sales.resevents.be/event/56803/y-a-d-la-joie-nelson-monfort-raconte-et-chante-charles-trenet" rel="noopener nofollow">resevents.be</a></strong></p>`,
  },
];

export const agendaAdditions = () => AGENDA_ADDITIONS.map((a) => ({ ...a, body_html: nbsp(a.body_html().trim()) }));
