import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 170;
const slug = "l-integrale-volume-8-la-folle-complainte";
export const COMPLAINTE_URL = `/articles/${id}-${slug}`;

export function complainteArticle() {
  const title = "L’Intégrale, vol. 8 La folle complainte";
  const intro = "On est prié de rechercher un chat. Il a disparu à Paris, rue Pelouze, le 12 novembre 1951. Aux dernières nouvelles, on l’aurait retrouvé deux mois plus tard, avenue de Wagram, sous une table, au Théâtre de l’Étoile…";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-8.jpg" width="460" height="393" alt="Pochette du huitième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>La folle complainte</em>, huitième volume de l’Intégrale Charles Trenet, paru en 2008.</figcaption></figure>
<h2>Un couplet en promenade</h2>
<p>Si vous avez la curiosité de suivre, <em class="song-title"><a href="/chansons/la-folle-complainte">La folle complainte</a></em> sous les yeux, le disque enregistré par Charles au studio Pelouze, vous allez bien vite perdre le fil. À peine aurez-vous tourné les yeux vers le deuxième couplet que Charles en sera déjà au troisième. Vous aurez beau remettre le disque au début, le chat manquera toujours à l’appel.</p>
<p>Passez donc à la douzième plage du second CD. Cette fois, le petit garçon a tout loisir de se cacher sous la table, de se faire griffer et de transformer, le temps de deux vers, le chat de la maison en tigre. Et voici même les pantoufles de grand-mère qui, elles aussi, avaient disparu de la circulation !</p>
<p>Il faut remercier Daniel Nevers d’avoir attiré notre attention, dans son livret, sur cette différence entre les deux versions. J’imagine assez bien la tête de celui qui, connaissant par cœur son 78 tours, se sera avisé, un soir de janvier 1952, de chanter tout bas avec Charles…</p>
<h2>De quelle couleur était la mer ?</h2>
<p>Voici les deux microsillons Columbia du <a href="/articles/118-charles-trenet-triomphe-au-theatre-de-l-etoile-a-paris">récital de l’Étoile</a>. Ceux qui ont conservé ces deux précieux 25 centimètres vont pouvoir, à leur tour, se livrer au petit jeu des différences.</p>
<div class="article-book-covers" style="clear:both">
<figure class="article-figure"><img class="article-photo" src="/media/etoile-1952-columbia-1.jpg" width="357" height="357" alt="Portrait de Charles Trenet et liste des titres imprimés en rouge" loading="lazy" decoding="async"><figcaption>Première partie, Columbia 33 FS 1004.</figcaption></figure>
<figure class="article-figure"><img class="article-photo" src="/media/etoile-1952-columbia-2.jpg" width="357" height="365" alt="Portrait de Charles Trenet et liste des titres imprimés en bleu" loading="lazy" decoding="async"><figcaption>Deuxième partie, Columbia 33 FS 1005.</figcaption></figure>
</div>
<p>Sur laquelle des deux pochettes figure <em class="song-title"><a href="/chansons/la-mer">La mer</a></em> ? La bleue, bien entendu ! Regardez-y d’un peu plus près. Vous ne la trouverez pas davantage sur la rouge. Pour loger le tour de chant sur quatre faces, il avait fallu faire des sacrifices. Et quels sacrifices ! <em class="song-title"><a href="/chansons/la-cite-de-carcassonne">La cité de Carcassonne</a></em> et <em class="song-title"><a href="/chansons/mon-vieux-cine">Mon vieux ciné</a></em> avaient subi le même sort.</p>
<p>Autre surprise. Sur la pochette rouge, <em class="song-title"><a href="/chansons/le-serpent-python">Le serpent python</a></em> arrive tout de suite après <em class="song-title"><a href="/chansons/dans-les-rues-de-quebec">Dans les rues de Québec</a></em>. Entre les deux, le public de l’Étoile avait eu le temps de sortir, de prendre un verre et de rentrer pour entendre <em class="song-title"><a href="/chansons/revoir-paris">Revoir Paris</a></em> !</p>
<h2>À vous de faire l’entracte</h2>
<p>Frémeaux a eu la bonne idée de nous laisser, à nous aussi, le temps de prendre un verre. Charles termine la première partie à Québec. Pour rentrer à Paris, il vous faudra changer de CD.</p>
<p>Mais avant de ranger le premier, revenez un instant à la plage 10. C’est là que commence le récital. À qui appartient donc le premier solo de la soirée ? À Albert Lasry. Au piano, il marie <em class="song-title"><a href="/chansons/boum">Boum !</a></em> et <em class="song-title"><a href="/chansons/mes-jeunes-annees">Mes jeunes années</a></em>. Charles peut encore rester un peu dans la coulisse. Son pianiste vient de faire entrer en scène le gamin de Narbonne.</p>
<p>Celui qui, tout à l’heure, ira se cacher sous la table.</p>
<p><small><em>Intégrale Charles Trenet, vol. 8, La folle complainte (1951-1952). Direction artistique et livret de Daniel Nevers. Frémeaux &amp; Associés, FA 088, deux CD.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/3910-charles-trenet-integrale-vol-8-1951-1952-3448960208826-fa088.html">Lire le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "2008-06-01T00:00:00+02:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-8.jpg", cover_width: 815, cover_height: 697,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
