import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 172;
const slug = "l-integrale-volume-5-la-mer";
export const LA_MER_URL = `/articles/${id}-${slug}`;

export function laMerArticle() {
  const title = "L’Intégrale, vol. 5 La mer";
  const intro = "Pour écouter ce cinquième volume de l’Intégrale Charles Trenet, je vous propose une petite entorse au règlement. Commencez par le dernier morceau du premier disque. Changez de disque. Écoutez le premier morceau du second. Vous venez de remonter le temps d’une année, sans changer de chanson.";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-5.jpg" width="460" height="394" alt="Charles Trenet en nœud papillon devant les gratte-ciel, sur la pochette du volume 5" loading="lazy" decoding="async"><figcaption><em>La mer</em>, cinquième volume de l’Intégrale Charles Trenet, paru en 1998.</figcaption></figure>
<h2>Le dernier arrivé chante le premier</h2>
<p>Vous avez reconnu, bien entendu, <em class="song-title"><a href="/chansons/la-mer">La mer</a></em>. Et, tout aussi certainement, la voix de Charles. Mais la seconde ?</p>
<p>Elle appartient à Roland Gerbeau. Et si, pour une fois, on avait demandé à ces messieurs de se présenter dans l’ordre où ils sont entrés en studio pour enregistrer la chanson, c’est à Roland qu’il aurait fallu confier le soin de terminer le premier disque. Sa version date de 1945. Celle du Fou chantant, de 1946.</p>
<p>J’aime assez que Daniel Nevers les ait placés ainsi, de part et d’autre de la boîte. Pour passer de Charles à Roland, il faut tout de même se lever. Voilà qui évitera peut-être à ce dernier la mésaventure qui guette les interprètes des chansons de Trenet. Dès qu’on a entendu l’auteur, on s’en tient là.</p>
<h2>Un nom de chaque côté du visage</h2>
<p>Regardez cette partition. Charles, de profil, occupe à peu près toute la couverture. À gauche, en tout petits caractères, le nom de Renée Lebas. À droite, celui de Roland Gerbeau. Il y a donc déjà trois personnes sur ce petit format où l’on ne voit qu’un seul portrait !</p>
<div class="article-book-covers article-archive-photos">
<figure class="article-figure"><img class="article-photo" src="/media/la-mer-gerbeau.jpg" width="400" height="551" alt="Sur la partition, les noms de Renée Lebas et de Roland Gerbeau encadrent le portrait de Charles Trenet" loading="lazy" decoding="async"><figcaption><em class="song-title">La mer</em>, éditions Raoul Breton.</figcaption></figure>
<figure class="article-figure"><img class="article-photo" src="/media/douce-france-gerbeau.jpg" width="356" height="551" alt="Portraits de Charles Trenet et de Roland Gerbeau sur la partition de Douce France" loading="lazy" decoding="async"><figcaption><em class="song-title">Douce France</em>, éditions Salabert.</figcaption></figure>
</div>
<p>Chez Salabert, Roland a droit à sa photo. Le voilà, la main au menton, à côté de Charles, pour <em class="song-title"><a href="/chansons/douce-france">Douce France</a></em>. Et, cette fois encore, il a pris de l’avance. Trois ans, à en croire la discographie du coffret. Pour entendre les deux amis dans l’ordre chronologique, il vous faudra aller chercher Roland à la onzième plage du second CD et revenir à la quinzième du premier pour retrouver Charles.</p>
<p>Je vous fais beaucoup travailler. Aussi, pour leur troisième rendez-vous, je vous autorise à rester assis. Sur le deuxième disque, Charles chante <em class="song-title"><a href="/chansons/marie-marie">Marie Marie</a></em> à la plage 10 et Roland lui emboîte le pas à la plage 13. Cette fois, ils sont d’accord sur l’année. Nous sommes en 1947.</p>
<h2>Et si l’on recommençait ?</h2>
<p>À force de faire la navette entre ces deux disques, nous avons tout de même réussi à manquer le début du programme. Il s’ouvre sur <em class="song-title"><a href="/chansons/que-reste-t-il-de-nos-amours">Que reste-t-il de nos amours ?</a></em>. Un peu plus loin, à la plage 14, la même question nous est posée par Lucienne Boyer.</p>
<p>Inutile de vous lever. Pour une fois, les deux enregistrements se suivent dans le bon ordre. Charles en 1943, Lucienne en 1944. Vous pouvez enfin écouter le disque tranquillement…</p>
<p><small><em>Intégrale Charles Trenet, vol. 5, La mer (1943-1947). Direction artistique de Daniel Nevers. Frémeaux &amp; Associés, FA 085, deux CD et un livret de 40 pages.</em></small></p>
<p>À lire aussi, <a href="/articles/70-roland-gerbeau-de-trenet-a-castro">Roland Gerbeau, de Trenet à Castro</a>.</p>
<p><a href="https://www.fremeaux.com/fr/540-charles-trenet-integrale-vol-5-1943-1947-3448960208529-fa085.html">Écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "1998-09-01T00:00:00+02:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-5.jpg", cover_width: 812, cover_height: 696,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
