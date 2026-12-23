import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 167;
const slug = "l-integrale-volume-12-le-piano-de-la-plage";
export const PIANO_URL = `/articles/${id}-${slug}`;

export function pianoArticle() {
  const title = "L’Intégrale, vol. 12 Le piano de la plage";
  const intro = "Vous sortez de l’Olympia, ravi de la soirée que vous venez de passer en compagnie de Charles Trenet. Dans le hall, on vous propose le disque du spectacle. Vous l’achetez. Et, de retour chez vous, vous applaudissez avec le public… de la veille !";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-12.jpg" width="460" height="393" alt="Charles Trenet saluant le public sur la pochette du douzième volume de l’Intégrale" loading="lazy" decoding="async"><figcaption><em>Le piano de la plage</em>, volume 12 de l’Intégrale Charles Trenet, paru le 25 mars 2016.</figcaption></figure>
<p>Voilà ce qui pouvait arriver au spectateur de la première du 20 novembre 1956. À condition, bien sûr, d’avoir emporté de quoi s’offrir un 33 tours et de posséder, à la maison, un appareil capable de lire les microsillons.</p>
<h2>Un disque pressé, très pressé…</h2>
<p>Daniel Nevers raconte dans le livret de ce douzième volume comment Charles avait mis sa maison de disques au défi de sortir son récital avant qu’il ait quitté l’affiche de l’Olympia. Il comptait rester un mois boulevard des Capucines. On allait lui faire la démonstration qu’une nuit pouvait suffire.</p>
<p>Le 19 novembre, on enregistre la générale. À la fin du spectacle, on raccourcit les applaudissements, on supprime quelques silences et on passe à la gravure. Les laques prennent le chemin de Chatou où, dès le lendemain matin, vers neuf heures, les premiers disques sortent des presses.</p>
<div class="article-book-covers olympia-photos">
<figure class="article-figure"><img class="article-photo" src="/media/album-olympia-1956-01.jpg" width="275" height="265" alt="Charles en chapeau sur la pochette du 33 tours Columbia" loading="lazy" decoding="async"><figcaption>Le 33 tours Columbia FSX 122.</figcaption></figure>
<figure class="article-figure"><img class="article-photo" src="/media/album-olympia-1956-02.jpg" width="295" height="265" alt="Mention du tirage original limité à mille exemplaires" loading="lazy" decoding="async"><figcaption>L’encart du premier pressage.</figcaption></figure>
</div>
<p>Si vous avez la chance de posséder l’un de ces mille exemplaires, retournez donc la pochette. Vous y chercherez en vain la liste des chansons. Quant au portrait de Charles, on avait eu le temps de le choisir… près de vingt ans auparavant !</p>
<p>Pour retrouver <a href="/articles/119-charles-trenet-un-cru-de-grande-qualite-a-l-olympia">Charles à l’Olympia</a>, rendez-vous à la plage 4 du premier CD. À la plage 19, surtout, laissez tourner le disque. Vous allez entendre deux fois de suite <em class="song-title"><a href="/chansons/boum">Boum !</a></em> La première fois, Charles termine le 33 tours. La seconde, le pianiste Georges Arvanitas prend le relais avec son trio. Nous voilà en 1958.</p>
<h2>Mais qui joue sur la plage ?</h2>
<p>Sur le second CD, nouvelle occasion de jouer aux devinettes. Plages 2 et 3, deux fois <em class="song-title"><a href="/chansons/le-piano-de-la-plage">Le piano de la plage</a></em>. Si vous avez reconnu Mouloudji dès les premiers mots, bravo ! Mais savez-vous qui est au piano derrière lui ? Le livret nous donne la réponse. C’est Gaby Wagenheim.</p>
<p>La version de Mouloudji, que Daniel Nevers situe aux environs du mois de mai 1958, précède de peu celle de Charles. Pour cette dernière, il faut quitter le bord de mer et gagner le 25 bis de la rue Jenner, à Paris. Les 9 et 10 juin, Charles y retrouve Guy Luypaerts et son orchestre. Il y tient, à cet orchestre !</p>
<h2>Où sont passés les musiciens ?</h2>
<p>Le 15 février, on lui avait demandé de chanter sur un accompagnement enregistré à l’avance. Charles s’était exécuté. Puis il avait refusé les quatre enregistrements. En juin, on recommence donc <em class="song-title"><a href="/chansons/tu-n-as-plus-de-coeur">Tu n’as plus de cœur</a></em>, <em class="song-title"><a href="/chansons/en-tournee">En tournée</a></em>, <em class="song-title"><a href="/chansons/pauvre-georges-andre">Pauvre Georges André</a></em> et <em class="song-title"><a href="/chansons/mon-vieil-atlantique">Mon vieil Atlantique</a></em>. Mêmes arrangements, mais cette fois les musiciens sont là, en chair et en os.</p>
<p>Daniel Nevers a comparé les deux séries de prises sans relever de différence sensible. Il y en avait pourtant une que le disque ne pouvait guère restituer. Entre deux prises, Charles pouvait tout de même dire un mot aux musiciens. Allez donc faire la conversation à un magnétophone !</p>
<p>Les quatre chansons occupèrent les deux faces du super 45 tours Columbia ESRF 1186. Et la cinquième, enregistrée au cours de ces mêmes séances ? Faute de place, elle dut attendre un autre disque, le Columbia ESRF 1239.</p>
<p>C’était <em class="song-title">Le piano de la plage</em>.</p>
<p>Il y a quelque chose de savoureux à retrouver, sur la couverture de cette Intégrale, la chanson qu’on n’avait pas réussi à caser sur le petit disque. Et à songer que, deux ans plus tôt, on avait trouvé le moyen de fabriquer tout un 33 tours en une nuit…</p>
<p><small><em>Intégrale Charles Trenet, vol. 12, Le piano de la plage (1956-1959). Direction artistique et livret de Daniel Nevers. Frémeaux &amp; Associés, FA 092, deux CD.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/3859-charles-trenet-integrale-vol-12-1956-1959-3448960209229-fa092.html">Lire le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "2016-03-25T00:00:00+01:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-12.jpg", cover_width: 815, cover_height: 697,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
