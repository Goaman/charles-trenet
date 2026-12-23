import { cover, nbsp } from "./additions.ts";
import { excerpt, readingMinutes, stripTags } from "./text.ts";

const id = 163;
const slug = "l-integrale-volume-16-poesie";
const title = "L'intégrale vol.16, 3 CD riches en découvertes !";
export const POESIE_URL = `/articles/${id}-${slug}`;

function figure(file: string, alt: string, caption?: string): string {
  const img = cover(file, "article-photo").replace('alt=""', `alt="${alt}"`);
  return `<figure class="article-figure">${img}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
}

export function poesieArticle() {
  const intro = "Avec « Poésie », Frémeaux &amp; Associés poursuit son exploration de l’œuvre de Charles Trenet et nous réserve quelques surprises de taille. Enregistrements rarissimes, chansons oubliées, improvisations et documents radiophoniques : ce nouveau volume nous entraîne dans les coulisses de la création du Fou chantant, entre 1932 et 1955.";
  const body = `
${figure("integrale-16-poesie.png", "Couverture du volume 16 de l’Intégrale Charles Trenet, Poésie", 'Poésie, volume 16 de l’Intégrale Charles Trenet.<br><a href="https://www.fremeaux.com/fr/7986-integrale-charles-trenet-vol-16-3448960209625-fa096.html">Voir le livret et les pistes des trois CD chez Frémeaux &amp; Associés</a>')}
<p>Trente ans après le lancement de cette remarquable Intégrale par Daniel Nevers, <strong>Pascal Halbener et Vincent Lisita</strong> nous proposent un seizième volume particulièrement précieux, constitué en grande partie d'enregistrements quasi inconnus et longtemps demeurés inaccessibles.</p>
<p>Tous deux passionnés de longue date par l'œuvre de Charles Trenet, ils accomplissent depuis des années un formidable travail de recherche, d'identification et de sauvegarde. Leur patience, leur érudition et leur ténacité permettent aujourd'hui de redécouvrir des trésors sonores que l'on croyait parfois définitivement perdus.</p>
${figure("lisita-halbeher-integrale.png", "Vincent Lisita et Pascal Halbener devant les volumes 13 à 16 de l’Intégrale Charles Trenet", "Vincent Lisita et Pascal Halbener, en charge de l’Intégrale depuis le décès de Daniel Nevers.<br>Source : page Instagram de Vincent Lisita.")}
<h2>Les enregistrements retrouvés</h2>
<p>Parmi les découvertes les plus passionnantes figure une <strong>version primitive de <em class="song-title"><a href="/chansons/la-mer">La mer</a></em>, enregistrée à Bruxelles en mai 1942</strong>, avec Léo Chauliac et ses musiciens. Ce document exceptionnel permet de situer la naissance de la célèbre chanson un an plus tôt que la date généralement retenue. On y découvre un Trenet encore à la recherche de l'interprétation qui fera bientôt le tour du monde. Je m’interroge sur l’avenir international hypothétique qu’aurait connu cette œuvre dans cet état d’ébauche.</p>
${figure("leo-chauliac-charles-trenet.png", "Léo Chauliac et Charles Trenet sur une coupure de presse", "Léo Chauliac et Charles Trenet.")}
<p>Autre retour aux sources : les chansons du film <em>Bariole</em>, réalisé en 1932 par Benno Vigny, beau-père de Charles. Le jeune poète, alors âgé de dix-neuf ans, en avait écrit les textes sur des musiques de Jane Bos. Ces premiers enregistrements, confiés notamment à Hélène Régelly, Robert Burnier et Germaine Roger, retrouvent ici une nouvelle vie.</p>
${figure("helene-regelly-1936.jpg", "Portrait d’Hélène Régelly publié dans Comœdia en 1936", 'Hélène Régelly enregistre <em class="song-title">Hélène</em> en 1932, la première chanson de Trenet gravée sur disque.<br>Photo Arnal, <em>Comœdia</em> du 3 octobre 1936, <a href="https://www.ecmf.fr/cm/indexf286.html">BnF/Gallica via l’Encyclopédie de la comédie musicale en France</a>.')}
<p>Le coffret réserve bien d'autres curiosités : des chansons interprétées par Claude Trenet, demi-frère de Charles, des improvisations au piano, des couplets disparus des versions commerciales, des imitations savoureuses et même quelques réclames chantées ! Sans oublier de nombreux extraits d'émissions radiophoniques et de concerts qui permettent de retrouver toute la spontanéité et la fantaisie de l'artiste.</p>
<h2>Hommage à Henri Chenut</h2>
<p><strong>Ce volume constitue aussi un hommage à Henri Chenut (1924-2018)</strong>, collectionneur infatigable et grand spécialiste de Charles Trenet. Avec son ami Max Schneider, il avait patiemment recueilli et enregistré des centaines de documents sonores, souvent sur de fragiles disques Pyral. Ces archives, dont certaines constituent les seules traces d'émissions ou de chansons disparues, ont nécessité trois années de recherches et un important travail de restauration sonore.</p>
${figure("dominic-daussaint-henri-chenut.jpg", "Dominic Daussaint et Henri Chenut échangent devant les vitrines de l’exposition", 'Dominic Daussaint et Henri Chenut à l’<a href="https://www.lefigaro.fr/musique/2013/06/06/03006-20130606ARTFIG00354-charles-trenet-le-fou-chantant-sur-tous-les-tons.php">exposition « Trenet : Le fou chantant, de Narbonne à Paris »</a>, à la Galerie des bibliothèques de Paris en 2013. (Collection privée D. Daussaint)')}
<p>C'est donc une véritable chasse aux trésors que nous proposent Pascal Halbener et Vincent Lisita, avec le concours de Christophe Hénault pour la restauration des enregistrements. Un travail de passionnés, aussi minutieux qu'enthousiaste, qui mérite toute notre reconnaissance.</p>
<p>Il nous revient qu’un volume 17 est en préparation. Il nous offrira une émission radio inédite de 1951 dans laquelle Charles Trenet évoque ses tournées à l’étranger. On y entendra certaines interprétations méconnues et un récital au Palais de Chaillot en 1950 quasiment disparu (nous l’évoquions dans l’article « <a href="/articles/106-1950-premier-concert-a-la-varenne">1950… premier concert à La Varenne</a> »). Pour des raisons de droits d’auteur, il faudra être (très) patient avant de découvrir le volume 18.</p>
<p>En attendant, ce nouvel opus nous rappelle combien l'œuvre de Charles Trenet reste vaste, inventive et souvent encore méconnue.</p>
<p><strong>Un magnifique cadeau pour les amoureux du Fou chantant, et un hommage mérité à ceux qui ont consacré tant d'énergie à préserver et transmettre son patrimoine musical.</strong></p>
<p><small><em>Intégrale Charles Trenet – Volume 16 : « Poésie » – Rattrapages, inédits, raretés, live (1932-1955). Collection Daniel Nevers. Direction Pascal Halbener et Vincent Lisita. Frémeaux &amp; Associés, 2026.</em></small></p>`.trim();

  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "2026-11-29T00:00:00+01:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: excerpt(stripTags(intro), 240),
    cover_url: "/media/integrale-16-poesie.png", cover_width: 1012, cover_height: 864,
    reading_minutes: readingMinutes(stripTags(`${intro}\n${body}`)), legacy_views: 0, comment_count: 0,
  };
}
