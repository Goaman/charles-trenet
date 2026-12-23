import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 171;
const slug = "l-integrale-volume-7-formidable";
export const FORMIDABLE_URL = `/articles/${id}-${slug}`;

export function formidableArticle() {
  const title = "L’Intégrale, vol. 7 Formidable";
  const intro = "Il y a deux sortes de collectionneurs. Ceux qui cherchent désespérément un disque qu’ils n’ont pas et ceux qui cherchent, tout aussi désespérément, un disque qu’ils ont. À lire Daniel Nevers, il faudrait prévoir une troisième catégorie pour notre ami Henri Chenut…";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-7.jpg" width="460" height="392" alt="Pochette du septième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>Formidable</em>, septième volume de l’Intégrale Charles Trenet, paru en 2005.</figcaption></figure>
<h2>Les disques qu’on ne cherche plus</h2>
<p>Ceux-là, on a tout bonnement oublié qu’on les avait ! Et, dans le cas d’Henri, excusez du peu, il s’agissait du tour de chant de Charles Trenet au Théâtre de l’Étoile, à Paris, en novembre 1947.</p>
<p>Les auditeurs de la Chaîne parisienne avaient pu, ce soir-là, assister au spectacle sans quitter leur fauteuil. Encore fallait-il, près de soixante ans plus tard, trouver le moyen de les y rejoindre. Qui donc, à l’époque, aurait eu l’idée et surtout les moyens d’enregistrer chez lui toute une soirée de radio ?</p>
<p>La Radiodiffusion française avait pris cette précaution. Les disques gravés pendant la retransmission avaient abouti dans la collection d’Henri. Fort heureusement, Claude Seris avait eu la bonne idée d’en recopier le contenu sur bande magnétique. C’est cette copie, nous raconte Daniel Nevers dans le livret, qui lui est parvenue. Merci à tous les deux !</p>
<h2>Veuillez prendre votre programme</h2>
<div class="article-book-covers article-archive-photos">
<figure class="article-figure"><img class="article-photo" src="/media/etoile-trenet-1947-1.jpg" width="322" height="429" alt="Couverture manuscrite du programme de Charles Trenet au Théâtre de l’Étoile" loading="lazy" decoding="async"><figcaption><em>Chansons et confidences</em>, Paris, 1947.</figcaption></figure>
<figure class="article-figure"><img class="article-photo" style="clip-path:inset(0% 1.82% 4.91% 0%)" src="/media/programme-chansons-confidences.jpg" width="385" height="265" alt="Liste des chansons disposées en deux colonnes dans le programme" loading="lazy" decoding="async"><figcaption>Au bas de la page, Albert Lasry, son grand orchestre et les chœurs Saint-Paul.</figcaption></figure>
</div>
<p>Et maintenant, un conseil. Si vous voulez entendre Charles, ne sautez surtout pas les présentations ! La première est confiée à un autre Charles, Oulmont, qui s’adresse aux auditeurs. Pour les confidences, laissez faire Trenet. Écoutez-le, par exemple, raconter comment il s’y prend avec le public américain avant de chanter, en deux langues, <em class="song-title">I Don’t Know Why</em>.</p>
<p>En parcourant le <a href="/articles/95-chansons-et-confidences">programme de 1947</a>, je me suis amusé à chercher le premier titre qu’allait chanter Charles. Essayez donc. Descendez la colonne de gauche, passez devant <em class="song-title"><a href="/chansons/je-chante">Je chante</a></em> et <em class="song-title"><a href="/chansons/la-mer">La mer</a></em>. Vous y êtes. <em class="song-title"><a href="/chansons/formidable">Formidable</a></em> !</p>
<p>Il pleut, il vente, l’orage menace et voilà notre homme ravi. À l’entendre, on se demande bien pourquoi les directeurs de music-hall s’obstinent à mettre leurs spectateurs à l’abri.</p>
<h2>Six minutes pour un palmier</h2>
<p>À la dixième plage du premier CD, présentation comprise, <em class="song-title"><a href="/chansons/coeur-de-palmier">Cœur de palmier</a></em> occupe six bonnes minutes. Les heureux possesseurs du 78 tours vont pouvoir compléter leur texte. À l’Étoile, Charles prend le temps de chanter tous les couplets. Un peu plus loin, voici <em class="song-title">Une vache sur un mur</em>. Nous l’avions rencontrée, grâce à un enregistrement privé, dans le <a href="/articles/57-le-vol-6-de-l-integrale-pour-vos-fetes">volume précédent</a>. Cette fois, la vache a du public.</p>
<p>Quant à <em class="song-title"><a href="/chansons/coquelicot">Coquelicot</a></em>, qui termine la première partie, on le retrouve à la fin du spectacle. Charles l’a chanté avant l’entracte. Albert Lasry et ses musiciens ont gardé la fleur pour la sortie.</p>
<p>Une dernière faveur, Henri. Si, en cherchant tout autre chose, tu retrouvais encore quelques disques dont tu as oublié l’existence, surtout, ne les range pas trop vite…</p>
<p><small><em>Intégrale Charles Trenet, vol. 7, Formidable (1947-1951). Direction artistique et livret de Daniel Nevers. Frémeaux &amp; Associés, FA 087, deux CD.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/537-charles-trenet-integrale-vol-7-1947-1951-3700368474129-fa087.html">Lire le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "2005-07-05T00:00:00+02:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-7.jpg", cover_width: 814, cover_height: 693,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
