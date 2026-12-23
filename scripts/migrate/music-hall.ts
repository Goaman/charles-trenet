import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 169;
const slug = "l-integrale-volume-10-moi-j-aime-le-music-hall";
export const MUSIC_HALL_URL = `/articles/${id}-${slug}`;

export function musicHallArticle() {
  const title = "L’Intégrale, vol. 10 Moi, j’aime le music-hall";
  const intro = "Il y a, dans la salle, un monsieur qui a pris son billet pour le troisième rang. Il aime les jongleurs, les danseuses et les petits chiens savants. J’aimerais bien savoir ce qu’il va faire, ce monsieur, à la fin de l’entracte. Car c’est lui qu’on attend sur scène…";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-10.jpg" width="460" height="393" alt="Pochette du dixième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>Moi, j’aime le music-hall</em>, volume 10 de l’Intégrale Charles Trenet, paru le 19 janvier 2011.</figcaption></figure>
<h2>Un fauteuil au troisième rang</h2>
<p>Voilà bien une des trouvailles de <em class="song-title"><a href="/chansons/moi-j-aime-le-music-hall">Moi, j’aime le music-hall</a></em>. Le temps d’une chanson, Charles a passé la rampe dans l’autre sens. Il s’est assis parmi nous et, tout en applaudissant les camarades, il nous confie ses préférences. En tête de son petit palmarès, une certaine Juliette Gréco. Retenons ce nom.</p>
<p>J’ai sous les yeux le programme de <a href="/articles/119-charles-trenet-un-cru-de-grande-qualite-a-l-olympia">l’Olympia d’avril 1955</a>. Au beau milieu, entre les quarante-cinq musiciens de Guy Luypaerts et le nom de Charles Trenet, une petite annonce invite les spectateurs à acheter et à faire dédicacer les disques des vedettes dès l’entracte. Tout en bas, on apprend qui fournit à Charles ses chapeaux. J’aime beaucoup ces programmes où l’on songe à tout, sauf, bien souvent, à nous donner les titres des chansons !</p>
<figure class="article-figure"><img class="article-photo" src="/media/programme-olympia-1955.jpg" width="250" height="405" alt="Programme de l’Olympia annonçant Guy Luypaerts en première partie et Charles Trenet en seconde partie" loading="lazy" decoding="async"><figcaption>À l’Olympia, en avril 1955. Avis aux collectionneurs, entre les deux parties du spectacle.</figcaption></figure>
<h2>Quel disque faire dédicacer ?</h2>
<p>En feuilletant le livret de Daniel Nevers qui accompagne ce dixième volume de l’Intégrale, je crois bien que j’aurais choisi le Columbia BF 716. Une face pour partir en vacances avec <em class="song-title"><a href="/chansons/route-nationale-7">Route nationale 7</a></em>. Et, en retournant le disque, où se retrouve-t-on ? <em class="song-title"><a href="/chansons/a-la-porte-du-garage">À la porte du garage</a></em> ! J’ignore qui, chez Columbia, eut l’idée de réunir ces deux chansons sur un même 78 tours. Il méritait bien, lui aussi, un petit coup de chapeau.</p>
<p>Les deux faces ont été enregistrées le 2 mars 1955, à Paris, au studio Magellan, sous la direction de ce même Guy Luypaerts. La journée fut bonne. Charles y mit également en boîte la chanson qui donne son titre au coffret et, pour l’autre face du disque suivant, <em class="song-title"><a href="/chansons/la-java-du-diable">La java du diable</a></em>.</p>
<h2>Trois fois au même coin de rue</h2>
<p>Revenons à Juliette. Sur le premier CD, aux plages 13, 14 et 15, vous lirez trois fois de suite <em class="song-title"><a href="/chansons/coin-de-rue">Coin de rue</a></em>. De quoi inquiéter le distrait qui aurait appuyé par mégarde sur la touche de répétition de son lecteur…</p>
<p>Le 5 mai 1954, Charles enregistre la chanson avec Jacques Hélian, le même jour que <em class="song-title"><a href="/chansons/paule-sur-mes-epaules">Paule sur mes épaules</a></em>. Le 22 juillet, c’est au tour de Juliette Gréco, accompagnée par Michel Legrand. À la seconde près, les deux interprétations ont la même durée. Trois minutes vingt pour chacun. Essayez donc, après avoir écouté Charles, de deviner à quel moment Juliette va reprendre son souffle…</p>
<p>Et la troisième ? Plus de paroles. À l’orgue électrique, Virginie Morgan, derrière qui se cache le pianiste Michel Ramos. Curieuse impression, après avoir entendu deux fois le récit de cette enfance, de voir revenir, au seul son de l’orgue, la palissade et les glissades des copains.</p>
<p>Il faudra tout de même que je me décide pour la dédicace. Tant pis pour le garage. Je prendrai les deux disques de <em class="song-title">Coin de rue</em>. Et pour faire signer celui de Juliette, je connais un admirateur qui m’accompagnerait volontiers. Il est assis au troisième rang…</p>
<p><small><em>Intégrale Charles Trenet, vol. 10, Moi, j’aime le music-hall (1949-1955). Direction artistique et livret de Daniel Nevers. Frémeaux &amp; Associés, FA 090, deux CD.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/3858-charles-trenet-integrale-vol-10-1949-1955-3448960209021-fa090.html">Lire le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "2011-01-19T00:00:00+01:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-10.jpg", cover_width: 815, cover_height: 697,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
