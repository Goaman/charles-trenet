import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 166;
const slug = "l-integrale-volume-13-qu-est-devenue-la-madelon";
export const MADELON_URL = `/articles/${id}-${slug}`;

export function madelonArticle() {
  const title = "L’Intégrale, vol. 13 Qu’est devenue la Madelon ?";
  const intro = "Une petite devinette pour les trenetophiles. Combien de Trenet peut-on entendre sur le premier CD de ce nouveau coffret ? Si vous avez répondu deux, c’est que vous avez sauté la plage 10…";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-13.jpg" width="510" height="436" alt="Pochette du treizième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>Qu’est devenue la Madelon ?</em>, volume 13 de l’Intégrale Charles Trenet, paru le 29 septembre 2023.</figcaption></figure>
<p>À la lecture du programme, on se demande un instant ce que vient faire Beethoven entre <em class="song-title">Les mites</em> et <em class="song-title">Printemps à Paris</em>. Puis on découvre le nom du violoniste. Maître Trenet, s’il vous plaît ! Et, pour une fois, le titre de maître lui revient de droit.</p>
<h2>Le notaire a sorti son violon</h2>
<p>Nous avions déjà fait connaissance avec Lucien, le papa de Charles, dans <a href="/articles/32-un-notaire-aux-champs"><em>Un notaire aux champs</em></a>. Nous savions qu’il jouait du violon. De là à imaginer qu’un jour nous pourrions l’entendre…</p>
<figure class="article-figure"><img class="article-photo" src="/media/lucien-trenet-portrait.jpg" width="192" height="230" alt="Portrait de jeunesse de Lucien Trenet" loading="lazy" decoding="async"><figcaption>Lucien Trenet (1882-1966).</figcaption></figure>
<p>Deux minutes et quarante-neuf secondes de la <em>Sonate pour violon et piano n° 6</em> de Beethoven ont survécu sur une bande magnétique de la collection d’Henri Chenut et de Max Schneider. Au piano, Walter Berteval, avec qui Lucien avait, nous apprend le livret, rendez-vous chaque semaine pour travailler ses sonates. De quelle émission provient cet enregistrement ? Si l’un de nos lecteurs a la réponse, nous sommes preneurs !</p>
<p>Revenez maintenant d’une plage en arrière. Accompagné par le quintette de Jean-Pierre Sasson, l’interprète de <em class="song-title">Les mites</em> s’appelle Claude Prats. Prats, c’est le nom de sa mère. Son père ? Le monsieur que vous venez d’entendre jouer du violon !</p>
<p>Et, sitôt l’archet reposé, c’est au tour de Charles, le demi-frère de Claude. Pour retrouver sa voix, il a fallu cette fois une bobine de film de 16 mm. Les lecteurs du portail connaissent <a href="/articles/144-printemps-a-paris-tourne-en-juillet-1956-sorti-le-3-mars-1957">l’histoire de cette copie de <em>Printemps à Paris</em></a>, dénichée par Vincent Lisita. La scène, elle, a été tournée en plein été… Trois plages, trois Trenet. On aurait pu donner à ce petit concert le titre d’une autre chanson de Charles, <em class="song-title"><a href="/chansons/la-famille-musicienne">La famille musicienne</a></em>.</p>
<h2>Deux disques qui manquaient à Henri Chenut</h2>
<p>Il fallait tout de même le faire ! Trouver deux disques de Charles Trenet que notre ami Henri Chenut n’avait pas dans sa collection. Pour les dénicher, nul besoin d’aller au Japon. Il suffisait de savoir qu’ils se trouvaient à Paris, à la Médiathèque musicale, dans la collection d’un autre passionné, Hisashi Yabuuchi.</p>
<figure class="article-figure"><img class="article-photo" src="/media/dominic-daussaint-henri-chenut.jpg" width="480" height="264" alt="Dominic Daussaint et Henri Chenut devant les vitrines de l’exposition consacrée à Trenet" loading="lazy" decoding="async"><figcaption>Avec Henri Chenut, à l’exposition <em>Trenet, le fou chantant</em>, à Paris en 2013. Collection D. Daussaint.</figcaption></figure>
<p>Le 6 mars 1959, pour son premier récital à Tokyo, Charles avait dû réviser les paroles de <em class="song-title"><a href="/chansons/berceuse">Berceuse</a></em>. Qui, chez nous, aurait songé à lui réclamer cette chanson de préférence à tant d’autres ? Au Japon, elle était sur toutes les lèvres.</p>
<p>Seize jours plus tard, Columbia enregistre son récital à la salle Hibiya. Des onze chansons qui nous en parviennent, neuf sont chantées en français et deux en japonais. Le 33 tours de 25 cm comporte dix titres et le 45 tours en comporte deux. Dix et deux font douze, me direz-vous…</p>
<p>C’est que <em class="song-title"><a href="/chansons/l-ame-des-poetes">L’âme des poètes</a></em> figure sur les deux disques. Pour le coffret, Pascal Halbeher et Vincent Lisita ont choisi le 33 tours. On y entend Charles présenter en français la chanson qu’il va chanter en japonais. Sur le petit disque, on avait coupé la présentation ! Reste à emprunter au 45 tours <em class="song-title"><a href="/chansons/la-mer">La mer</a></em> pour compléter le programme.</p>
<h2>Et la Madelon, dans tout cela ?</h2>
<p>Elle a bien failli nous échapper. C’est à l’avant-dernière plage du second CD, entre <em class="song-title">Les soldats</em> et <em class="song-title"><a href="/chansons/barcelone">Barcelone</a></em>, que nous retrouvons <em class="song-title">Qu’est devenue la Madelon ?</em> Charles l’a enregistrée le 31 mai 1960 avec l’orchestre de Guy Luypaerts. Dix jours plus tôt, il chantait <em class="song-title">La mer</em> avec les Petits Chanteurs à la Croix de Bois. À écouter, plage 26, en revenant de Tokyo…</p>
<p>Ce treizième volume est dédié à Daniel Nevers, disparu en mars 2022. Depuis 1996, il nous avait donné douze coffrets et une bien mauvaise habitude, celle de commencer par éplucher le livret à la recherche du titre ou de l’interprète qu’on ne s’attendait pas à y trouver. Avec le notaire au violon, Pascal Halbeher et Vincent Lisita, qui prennent sa succession, nous ont joliment gâtés.</p>
<p><small><em>Intégrale Charles Trenet, vol. 13, Qu’est devenue la Madelon ? (1956-1960). Direction artistique de Pascal Halbeher et Vincent Lisita. Frémeaux &amp; Associés, FA 093, deux CD et un livret de 24 pages.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/7039-integrale-charles-trenet-vol-13-3448960209328-fa093.html">Lire le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "2023-09-29T00:00:00+02:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-13.jpg", cover_width: 1630, cover_height: 1394,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
