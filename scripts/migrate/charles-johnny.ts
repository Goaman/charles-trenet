import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 176;
const slug = "l-integrale-volume-1-charles-et-johnny";
export const CHARLES_JOHNNY_URL = `/articles/${id}-${slug}`;

export function charlesJohnnyArticle() {
  const title = "L’Intégrale, vol. 1 Charles et Johnny";
  const intro = "Sur une face, il pleut en ville et l’on rêve de vacances au bord de la mer. Sur l’autre, on danse la java dans les faubourgs de Pékin. Entre les deux, tout juste l’épaisseur d’un 78 tours…";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-1.jpg" width="460" height="393" alt="Johnny Hess au piano et Charles Trenet debout, les bras ouverts, sur la pochette du premier volume" loading="lazy" decoding="async"><figcaption><em>Charles et Johnny</em>, premier volume de l’Intégrale Charles Trenet, paru en 1996.</figcaption></figure>
<h2>Cinq minutes et neuf secondes</h2>
<p>Le 16 novembre 1933, Charles Trenet a vingt ans, Johnny Hess n’a pas encore dix-huit ans. Ils enregistrent chez Pathé leur premier disque. Johnny est au piano. Pour le chant, ils s’y mettent à deux.</p>
<p>Deux minutes trente-six pour <em class="song-title"><a href="/chansons/quand-les-beaux-jours-seront-la">Quand les beaux jours seront là</a></em>. Trois secondes de moins pour <em class="song-title"><a href="/textes/sur-le-yang-tse-kiang">Sur le Yang-Tsé-Kiang</a></em>. Daniel Nevers a placé ces deux faces en tête du premier CD de l’Intégrale.</p>
<p>Si vous possédez encore le disque Pathé, faites-moi plaisir. Au bout de deux minutes trente-six, laissez donc un peu attendre les danseurs. Le temps de prendre le disque par la tranche, de le retourner, de poser délicatement l’aiguille… Voilà le seul petit entracte que l’on n’ait pu rééditer sur le CD.</p>
<figure class="article-figure"><img class="article-photo" src="/media/discographie-charles-et-johnny-1934.jpg" width="216" height="300" alt="Charles et Johnny en col ouvert, au bas de la couverture illustrée du catalogue des disques Pathé" loading="lazy" decoding="async"><figcaption>Les duettistes Charles et Johnny, catalogue Pathé d’avril 1934.</figcaption></figure>
<h2>Le dimanche soir, à l’heure de rentrer</h2>
<p>Ce qui m’amuse, chez ces deux garçons à peine sortis de l’école, c’est le plaisir qu’ils prennent déjà à nous raconter leurs souvenirs d’enfance. Dès la troisième plage, les voilà qui regrettent le temps de <em class="song-title"><a href="/chansons/l-ecole-buissoniere">L’école buissonnière</a></em>. À la treizième, les choses se gâtent. C’est dimanche soir et il faut reconduire <em class="song-title"><a href="/chansons/le-petit-pensionnaire">Le petit pensionnaire</a></em> au collège.</p>
<p>On rit des insolences du gamin à l’égard de l’oncle Jules et de la tante Ida. On rit encore du menu du réfectoire. Et puis il y a cette petite lumière bleue dans le dortoir. Je me demande combien d’anciens pensionnaires, en entendant la chanson, ont revu, tout à coup, la veilleuse de leurs dimanches soirs.</p>
<h2>Une chambre pour deux</h2>
<p>À ceux qui préfèrent descendre à l’hôtel, Charles et Johnny proposent, sur le premier disque, <em class="song-title"><a href="/chansons/l-hotel-borgne">L’hôtel borgne</a></em>. Il y a tout de même un inconvénient. La nuit, l’unique œil de la maison reste ouvert. Et le patron, lui aussi, vous a à l’œil.</p>
<p>J’allais oublier de vous signaler que, sur le second disque, les deux compères retournent dans le même établissement. La première visite avait duré deux minutes vingt-six. La seconde, deux minutes vingt-deux.</p>
<p>Quatre secondes de moins. Ils connaissaient le chemin.</p>
<p><small><em>Intégrale Charles Trenet, vol. 1, Charles et Johnny (1933-1936). Direction artistique de Daniel Nevers. Frémeaux &amp; Associés, FA 081, deux CD.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/550-charles-trenet-integrale-vol-1-1933-1936-3700368474815-fa081.html">Écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "1996-03-25T00:00:00+01:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-1.jpg", cover_width: 815, cover_height: 696,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
