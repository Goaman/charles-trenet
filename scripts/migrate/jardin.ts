import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 168;
const slug = "l-integrale-volume-11-le-jardin-extraordinaire";
export const JARDIN_URL = `/articles/${id}-${slug}`;

export function jardinArticle() {
  const title = "L’Intégrale, vol. 11 Le jardin extraordinaire";
  const intro = "Tino Rossi chante La mer. Jusqu’ici, me direz-vous, rien de bien extraordinaire. Mais que Charles Trenet chante Marinella à Tino Rossi, voilà qui mérite tout de même qu’on s’attarde un peu devant le poste de radio…";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-11.jpg" width="460" height="393" alt="Pochette du onzième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>Le jardin extraordinaire</em>, volume 11 de l’Intégrale Charles Trenet, paru le 1<sup>er</sup> mai 2013.</figcaption></figure>
<h2>Dimanche 22 avril 1956, 18 h 10</h2>
<p>Réglez votre poste sur Paris Inter. Ou, si vous avez déjà fait l’acquisition de ce onzième volume, passez directement à la plage 9 du premier CD. Vous avez vingt minutes devant vous ? C’est le temps que nous accorde Dominique Nohain pour une partie de <em>Ping-Pong en chansons</em>.</p>
<p>Le premier à servir est Tino Rossi. On fait entendre aux auditeurs un extrait du disque de Charles, histoire de leur rafraîchir la mémoire, puis c’est au tour de Tino de se lancer. À charge pour Charles de lui rendre la politesse en empruntant une chanson à son répertoire. Et l’on change de camp une seconde fois.</p>
<p>À <em class="song-title"><a href="/chansons/la-mer">La mer</a></em>, Charles répond d’abord par <em class="song-title">Sérénade portugaise</em>. Il vous faudra donc attendre que Tino ait chanté <em class="song-title"><a href="/chansons/le-soleil-et-la-lune">Le soleil et la lune</a></em> pour entendre enfin notre Narbonnais chanter <em class="song-title">Marinella</em>. Ne vous avisez surtout pas de sauter la présentation. Daniel Nevers a eu l’heureuse idée de nous offrir, pour cette première rencontre, l’émission tout entière.</p>
<div class="article-book-covers olympia-photos">
<figure class="article-figure"><img class="article-photo" style="clip-path:inset(0% 2.67% 8% 0%)" src="/media/avec-tino-rossi.jpg" width="300" height="250" alt="Charles Trenet et Tino Rossi en conversation" loading="lazy" decoding="async"><figcaption>Charles Trenet et Tino Rossi.</figcaption></figure>
<figure class="article-figure"><img class="article-photo" style="clip-path:inset(0% 3.04% 8% 0%)" src="/media/avec-becaud.jpg" width="263" height="250" alt="Charles Trenet et Gilbert Bécaud en tenue de soirée" loading="lazy" decoding="async"><figcaption>Charles Trenet et Gilbert Bécaud.</figcaption></figure>
</div>
<h2>Juliette Gréco a-t-elle triché ?</h2>
<p>Le 15 juillet, Juliette choisit <em class="song-title"><a href="/chansons/coin-de-rue">Coin de rue</a></em>. On pourrait lui faire remarquer qu’elle chante déjà cette chanson et qu’elle ne s’est donc pas donné beaucoup de peine pour apprendre les paroles. Mais que dire alors de Charles qui, pour lui renvoyer <em class="song-title">La fourmi</em>, se dispense carrément de chanter ? Il récite le poème de Robert Desnos. Vingt-six secondes, montre en main !</p>
<p>Au tour suivant, plus de contestation possible. Juliette Gréco chante <em class="song-title"><a href="/chansons/y-a-d-la-joie">Y’a d’la joie !</a></em> et Charles Trenet, <em class="song-title">Si tu t’imagines</em>. Voilà quatre titres qui, à eux seuls, justifieraient qu’on retourne le coffret pour en lire le programme.</p>
<p>Et encore, vous n’avez pas entendu Gilbert Bécaud s’emparer de <em class="song-title"><a href="/chansons/boum">Boum !</a></em>, ni Charles lui répliquer avec <em class="song-title">Mé-qué, mé-qué</em>. Pour ceux qui tiennent à noter les dates sur leurs pochettes, la rencontre a été enregistrée le 9 juillet et diffusée le 12 août. On pouvait donc partir en vacances sans que le jeu s’arrête…</p>
<p>Pour quelques-uns de ces dimanches, il a fallu compter sur les auditeurs. Henri Chenut et Claude Séris, notamment, avaient mis leur magnétophone en marche. Les présentations ont parfois disparu, les chansons sont restées. Combien d’entre nous, soucieux de ménager la bande, n’ont-ils pas eu le doigt sur la touche d’arrêt dès que le présentateur reprenait la parole ?</p>
<h2>Une maison avant le jardin</h2>
<p>À la plage 11 du deuxième CD, Charles nous fait visiter <em class="song-title"><a href="/chansons/la-maison-du-poete">La maison du poète</a></em>. Trois plages plus loin, Guylaine Guy nous en ouvre à son tour la porte. Ceux qui voudraient suivre la visite, la partition à la main, en trouveront la première page dans <a href="/articles/104-la-maison-du-poete">l’article que nous avons consacré à cette chanson</a>.</p>
<p>Pour passer au jardin, il faut attendre le 31 mai 1957. Ce jour-là, au studio Magellan A, à Paris, Charles enregistre avec l’orchestre de Wal-Berg les quatre chansons du super 45 tours Columbia ESRF 1113. Sur la première face, <em class="song-title"><a href="/chansons/a-ciel-ouvert">À ciel ouvert</a></em> et <em class="song-title"><a href="/chansons/gangsters-et-documentaires">Gangsters et documentaires</a></em>. Sur la seconde, <em class="song-title"><a href="/chansons/le-jardin-extraordinaire">Le jardin extraordinaire</a></em> et <em class="song-title">Les filles de chez nous</em>.</p>
<p>Un petit regret tout de même. <em>Ping-Pong en chansons</em> avait cessé ses émissions en septembre 1956. À huit mois près, nous aurions peut-être eu la chance de savoir comment Tino Rossi se serait tiré d’affaire avec les canards qui parlent anglais et les deux grenouilles…</p>
<p><small><em>Intégrale Charles Trenet, vol. 11, Le jardin extraordinaire (1955-1957). Direction artistique et livret de Daniel Nevers. Frémeaux &amp; Associés, FA 091, deux CD.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/3923-charles-trenet-integrale-vol-11-1955-1957-3448960209120-fa091.html">Lire le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  const introHtml = intro.replace("La mer", '<em class="song-title">La mer</em>').replace("Marinella", '<em class="song-title">Marinella</em>');
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "2013-05-01T00:00:00+02:00",
    intro_html: nbsp(`<p>${introHtml}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-11.jpg", cover_width: 815, cover_height: 697,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
