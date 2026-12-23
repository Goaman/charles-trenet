import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 174;
const slug = "l-integrale-volume-3-boum";
export const BOUM_URL = `/articles/${id}-${slug}`;

export function boumArticle() {
  const title = "L’Intégrale, vol. 3 Boum !";
  const intro = "Une question pour les collectionneurs. Que trouve-t-on au dos du 78 tours de Boum ! que voici ? Si vous me répondez La route enchantée, je vous accorde bien volontiers des circonstances atténuantes. C’est écrit dessus…";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-3.jpg" width="460" height="394" alt="Pochette du troisième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>Boum !</em>, troisième volume de l’Intégrale Charles Trenet, paru en 1997.</figcaption></figure>
<h2>Défense de retourner le disque</h2>
<p>Regardez bien l’étiquette. Sous le titre, en petits caractères, on a pris soin de préciser de quel film la chanson était extraite. Et, pour peu que vous ayez acheté également la partition, vous y retrouverez, au bas de la couverture, le titre du film. Avouez qu’il y avait de quoi se tromper !</p>
<div class="article-book-covers article-archive-photos">
<figure class="article-figure"><img class="article-photo" src="/media/distinctions-chanson-boum.jpg" width="211" height="327" alt="Charles Trenet sur la couverture de la partition de Boum !" loading="lazy" decoding="async"><figcaption>Le petit format des éditions Raoul Breton.</figcaption></figure>
<figure class="article-figure"><img class="article-photo" src="/media/distinctions-78t-boum.jpg" width="300" height="327" alt="Étiquette noire et or du 78 tours Columbia DF 2471" loading="lazy" decoding="async"><figcaption>Le 78 tours de <em class="song-title">Boum !</em> À droite, sous le nom de Charles, le numéro du disque.</figcaption></figure>
</div>
<p>Pour avoir le fin mot de l’histoire, il suffit de rapprocher deux petits numéros du livret de Daniel Nevers. Le Columbia DF 2471 réunit <em class="song-title"><a href="/chansons/boum">Boum !</a></em> et <em class="song-title"><a href="/chansons/vous-etes-jolie">Vous êtes jolie</a></em>. Si vous voulez emporter aussi <em class="song-title"><a href="/chansons/la-route-enchantee">La route enchantée</a></em>, il vous en coûtera un second disque, le DF 2472. En prime, vous aurez <em class="song-title"><a href="/chansons/il-pleut-dans-ma-chambre">Il pleut dans ma chambre</a></em>.</p>
<p>Les quatre chansons ont été enregistrées le 30 septembre 1938, au studio Albert, à Paris, avec l’orchestre de Wal Berg. Sur le premier CD, elles occupent les plages 3 à 6. Et que nous propose-t-on à la septième ? Les quatre mêmes, dans un autre ordre !</p>
<h2>La pluie au cinéma</h2>
<p>Cette fois, nous sommes dans la salle où l’on projette <a href="/articles/13-toute-sa-filmographie"><em>La Route enchantée</em></a>. Pour ceux qui ont quelque peine à s’empêcher de chanter en même temps que Charles, un petit avertissement. Méfiez-vous au moment où il commence à pleuvoir dans sa chambre. Si vous avez appris la chanson sur le disque, vous risquez fort de vous retrouver, en plein cinéma, à chanter tout seul. Les paroles du film diffèrent par endroits de celles du 78 tours.</p>
<h2>Cinquante-six secondes de publicité</h2>
<p>Passons au second CD. Le 16 février 1940, Charles est de retour au studio Albert. Pour les besoins du public anglais, il ajoute un « o » et se débarrasse du « u ». Voilà <em class="song-title">Boom !</em> Sur l’autre face du Columbia DC 334, <em class="song-title"><a href="/chansons/j-ai-ta-main">J’ai ta main</a></em> devient <em class="song-title">Your Hand in My Hand</em>.</p>
<p>Il reste une quatrième mouture à découvrir. Elle dure à peine cinquante-six secondes. Vous aurez beau chercher dans votre collection de Columbia, vous aurez du mal à mettre la main sur ce disque-là. Le livret signale un acétate sans numéro sur lequel le Fou chantant met son cœur et son orchestre au service de la margarine Addi.</p>
<p>Je crois que, cette fois, je renoncerai à vous demander ce qu’il y a sur l’autre face…</p>
<p><small><em>Intégrale Charles Trenet, vol. 3, Boum ! (1937-1941). Direction artistique et livret de Daniel Nevers. Frémeaux &amp; Associés, FA 083, deux CD.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/557-charles-trenet-integrale-vol-3-1937-1941-3700368474884-fa083.html">Lire le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  const introHtml = intro.replace("Boum !", '<em class="song-title">Boum !</em>').replace("La route enchantée", '<em class="song-title">La route enchantée</em>');
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "1997-01-23T00:00:00+01:00",
    intro_html: nbsp(`<p>${introHtml}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-3.jpg", cover_width: 812, cover_height: 696,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
