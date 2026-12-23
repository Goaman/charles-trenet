import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 175;
const slug = "l-integrale-volume-2-y-a-d-la-joie";
export const JOIE_URL = `/articles/${id}-${slug}`;

export function joieArticle() {
  const title = "L’Intégrale, vol. 2 Y’a d’la joie !";
  const intro = "Prenez les deux petits formats reproduits ci-dessous. Cachez, du pouce, le nom du chanteur et, de la main, son portrait. Vous direz que c’est deux fois la même partition. Maintenant, retirez la main. Lequel des deux messieurs, à votre avis, a chanté le premier ?";
  const body = `
<div class="article-book-covers article-archive-photos">
<figure class="article-figure"><img class="article-photo" style="clip-path:inset(0% 0% 0% 1.72%)" src="/media/maurice-chevalier.jpg" width="174" height="270" alt="Partition de Y’a d’la joie avec le portrait de Maurice Chevalier" loading="lazy" decoding="async"><figcaption>Maurice Chevalier.</figcaption></figure>
<figure class="article-figure"><img class="article-photo" style="clip-path:inset(0 7% 5% 0)" src="/media/format-joie.jpg" width="155" height="210" alt="Partition de Y’a d’la joie avec le portrait de Charles Trenet" loading="lazy" decoding="async"><figcaption>Charles Trenet.</figcaption></figure>
</div>
<h2>Un cadeau de mariage</h2>
<p>Si vous avez répondu Maurice Chevalier, vous avez gagné. À condition, bien entendu, de préciser que nous sommes au Casino de Paris. Car il a bien fallu, auparavant, que le jeune Charles fasse entendre sa chanson à quelqu’un…</p>
<p>Ce quelqu’un, c’est Raoul Breton. Dans <a href="/articles/101-le-roman-des-vedettes#y-a-d-la-joie"><em>Le roman des vedettes</em></a>, Charles nous raconte le bien joli cadeau de mariage que Maurice avait offert à son éditeur. Il s’engageait à lancer la chanson que le nouveau marié voudrait bien lui désigner. Breton choisit <em class="song-title"><a href="/chansons/y-a-d-la-joie">Y’a d’la joie !</a></em></p>
<p>On aimerait avoir été dans la loge de Chevalier, le soir où il prit connaissance du texte. Il accepta la promenade de la tour Eiffel et l’envol du facteur. Il se montra beaucoup plus réservé sur les amours d’un garçon boucher qui allait avoir quinze ans et d’une femme agent qui en aurait bientôt cent. Charles sacrifia le couple. Quant au facteur, il lui consacrerait, quelques années plus tard, une chanson tout entière, <em class="song-title"><a href="/chansons/quand-un-facteur-s-envole">Quand un facteur s’envole</a></em>.</p>
<figure class="article-figure"><img class="article-photo" src="/media/maurice-chevalier-casino-1937.jpg" width="360" height="482" style="clip-path:inset(2% 3% 8% 10%)" alt="Maurice Chevalier sur la scène du Casino de Paris" loading="lazy" decoding="async"><figcaption>Au Casino de Paris, en 1937.<br><a href="https://commons.wikimedia.org/wiki/File:Maurice_Chevalier_dans_la_nouvelle_revue_du_Casino_de_Paris_-_btv1b9026677b.jpg">Agence Meurisse, BnF, via Wikimedia Commons</a></figcaption></figure>
<h2>Où est passé Maurice ?</h2>
<p>Je vous ai fait chercher tout à l’heure le nom du chanteur sur la partition. Essayez donc maintenant de le retrouver sur les deux disques de ce deuxième volume de l’Intégrale.</p>
<p>À la fin du premier CD, vous lisez deux fois de suite le titre de la chanson. Voilà, pensez-vous, nos deux hommes réunis. Eh bien, non ! La fiche de Frémeaux attribue la plage 21 à Charles et la suivante à Jo Bouillon. Pour entendre Maurice, il vous faudra passer au deuxième disque et patienter jusqu’à la septième plage.</p>
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-2.jpg" width="460" height="394" alt="Pochette du deuxième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>Y’a d’la joie !</em>, deuxième volume de l’Intégrale Charles Trenet, paru en 1996.</figcaption></figure>
<p>En attendant, ne brûlez surtout pas les étapes. Il y a, tout au début de ce même disque, deux chansons dont les titres pourraient tenir lieu de présentation au jeune homme qui vient de quitter Johnny Hess. <em class="song-title"><a href="/chansons/je-chante">Je chante</a></em> et <em class="song-title"><a href="/chansons/fleur-bleue">Fleur bleue</a></em>. À la huitième plage, sitôt Chevalier parti, Charles revient avec <em class="song-title"><a href="/chansons/pigeon-vole">Pigeon vole</a></em>. La neuvième plage nous ouvre les portes d’un établissement que vous connaissez bien, <em class="song-title"><a href="/chansons/le-grand-cafe">Le grand café</a></em>.</p>
<h2>Au promenoir</h2>
<p>De toute cette histoire, il est une scène que j’aurais aimé voir. Elle se passe dans la salle. Charles, encore sous les drapeaux, a emmené ses camarades de régiment au Casino de Paris. Il sait à quel moment précis il va pouvoir pousser du coude ses voisins.</p>
<p>Pour une fois, les quelques mots qu’il attend avec tant d’impatience, c’est Maurice qui va les prononcer, avant même d’avoir chanté une note.</p>
<p><em>Paroles et musique de Charles Trenet.</em></p>
<p><small><em>Intégrale Charles Trenet, vol. 2, Y’a d’la joie ! (1934-1938). Direction artistique de Daniel Nevers. Frémeaux &amp; Associés, FA 082, deux CD.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/549-charles-trenet-integrale-vol-2-1934-1938-3700368474808-fa082.html">Écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "1996-11-04T00:00:00+01:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-2.jpg", cover_width: 812, cover_height: 696,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
