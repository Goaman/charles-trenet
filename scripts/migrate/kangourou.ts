import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 164;
const slug = "l-integrale-volume-15-kangourou";
export const KANGOUROU_URL = `/articles/${id}-${slug}`;

export function kangourouArticle() {
  const title = "L’Intégrale, vol. 15 – Kangourou, d’un disque à l’autre";
  const intro = "Il manque un couplet à l’appel ! Pour s’en apercevoir, il suffit de suivre, les paroles sous les yeux, le disque que Charles Trenet a enregistré avec André Popp en juin 1961. Mais au fait, quel couplet ?";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-15.jpg" width="510" height="436" alt="Pochette du quinzième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>Kangourou</em>, volume 15 de l’Intégrale Charles Trenet, paru le 19 septembre 2025.</figcaption></figure>
<p>Faites l’expérience. Sur le premier CD, choisissez la plage 22 et ouvrez en même temps <em class="song-title"><a href="/chansons/kangourou">Kangourou</a></em> dans notre rubrique des chansons. À peine le petit Australien a-t-il fait connaissance avec son jardin qu’il est déjà trop grand pour y tenir. Entre son arrivée et sa première escapade par-dessus le mur, toute son enfance a disparu du disque !</p>
<p>La partition, elle, lui accordait un peu de répit. Le temps de faire le joli cœur sous les arbres en fleurs et de s’attirer la sympathie des voisins. Pascal Halbeher et Vincent Lisita signalent cette omission dans le livret du quinzième volume de l’Intégrale qu’ils dirigent chez Frémeaux &amp; Associés, dans la collection de Daniel Nevers.</p>
<h2>Trois minutes deux ou trois minutes vingt ?</h2>
<p>Passons au second CD, plage 3. Nous sommes le 2 octobre 1961. Pour les caméras des <em>Optimistes du lundi</em>, Charles reprend <em class="song-title">Kangourou</em>. À la place de l’orchestre d’André Popp, un piano, celui de Freddy Lienhart. La télévision a laissé à notre animal dix-huit secondes de plus que le disque. Voilà deux versions à écouter à la suite, pour le plaisir de surprendre Trenet en train de raconter deux fois la même histoire.</p>
<p>Et quelle drôle d’histoire ! On rit du gendarme qui prend le kangourou pour un lapin. Puis vient le jeudi, jour de visite. On apporte à la pauvre bête des fruits confits. On lui aurait fait bien plus plaisir en la laissant en Australie… Il faut attendre la fin de la chanson pour que Charles lui offre enfin un terrain de jeu à sa taille. Le ciel tout entier.</p>
<h2>Au printemps, pas de kangourou à l’Étoile</h2>
<p>On le chercherait en vain sur le 33 tours du <a href="/articles/121-1961-recital-a-l-etoile-le-secret-de-trenet-il-est-fou-sans-etre">récital au théâtre de l’Étoile</a> qui occupe une bonne partie du premier CD. Et pour cause ! L’enregistrement date du 3 mars 1961. Le 21 juin, Charles grave <em class="song-title">Kangourou</em> en studio. Le 2 octobre, il le chante à la télévision. Deux jours plus tard, il retrouve le public de l’avenue de Wagram.</p>
<figure class="article-figure"><img class="article-photo" src="/media/pochette-etoile.jpg" width="347" height="360" alt="Charles Trenet au micro sur la pochette du 33 tours Columbia" loading="lazy" decoding="async"><figcaption>Le récital du printemps 1961 au théâtre de l’Étoile, repris sur le premier CD.</figcaption></figure>
<p>Cette fois, <em class="song-title">Kangourou</em> est du voyage, en compagnie de deux autres nouveaux venus, <em class="song-title"><a href="/chansons/au-fil-du-temps-perdu">Au fil du temps perdu</a></em> et <em class="song-title"><a href="/chansons/le-pauvre-antoine">Le pauvre Antoine</a></em>. Qui aurait parié, ce soir-là, que le petit pensionnaire du jardin de Charles ferait encore des bonds, trente-huit ans plus tard, sur la scène de <a href="/articles/30-pleyel-99-les-derniers-feux">Pleyel</a> ?</p>
<h2>À vos magnétophones !</h2>
<p>Comment la bande sonore d’une émission de télévision d’octobre 1961 est-elle arrivée jusqu’à nous ? La réponse tient en quelques mots, en petits caractères dans le livret. Jean Séraphin était à son magnétophone. Elisabeth Duncker a conservé la bande dans sa collection. Les lecteurs qui ont fait la connaissance de Jean à travers le témoignage d’Elisabeth, <a href="/articles/112-mon-ami-jean-seraphin"><em>Mon ami Jean Séraphin</em></a>, apprécieront.</p>
<p>On leur doit aussi de pouvoir entendre Charles, au début du second disque, se demander ce que vaut la chanson parmi les arts. C’était en juin 1961, au micro d’Europe n° 1, dans <a href="/articles/101-le-roman-des-vedettes"><em>Le roman des vedettes</em></a>.</p>
<p>À la plage 19 de ce même disque, un enregistrement de Max Schneider, conservé dans la collection d’Henri Chenut, nous réserve une autre surprise. Le 20 août 1962, à Méré, Charles chante <em class="song-title"><a href="/chansons/en-seine-et-oise">En Seine-et-Oise</a></em> dans le parc de ses éditeurs. Quelqu’un rit. C’est Rachel Breton ! Les familiers de la chanson <em class="song-title"><a href="/chansons/le-retour-des-saisons">Le retour des saisons</a></em> ont peut-être reconnu ce rire. Quinze ans plus tôt, le micro l’avait déjà capté en studio.</p>
<p>À ceux qui voudraient prendre part au débat sur l’art de la chanson, on conseillera de réécouter, avant de se prononcer, la visite du jeudi…</p>
<p><small><em>Intégrale Charles Trenet, vol. 15 – Kangourou (1960-1962). Direction artistique de Pascal Halbeher et Vincent Lisita. Frémeaux &amp; Associés, FA 095, deux CD et livret.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/7737-integrale-charles-trenet-volume-15-3448960209526-fa095.html">Consulter le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "2025-09-19T00:00:00+02:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-15.jpg", cover_width: 1630, cover_height: 1394,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
