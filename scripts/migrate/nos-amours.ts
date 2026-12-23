import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 173;
const slug = "l-integrale-volume-4-que-reste-t-il-de-nos-amours";
export const NOS_AMOURS_URL = `/articles/${id}-${slug}`;

export function nosAmoursArticle() {
  const title = "L’Intégrale, vol. 4 Que reste-t-il de nos amours ?";
  const intro = "Cette fois, Charles vous dit deux fois bonsoir. À trois minutes et vingt-deux secondes d’intervalle. Si vous avez déjà la main sur le bouton de votre lecteur de CD, n’en faites rien. Il y a fort à parier que, de ces deux bonsoirs, vous ne connaissiez que le second.";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-4.jpg" width="460" height="394" alt="Pochette du quatrième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>Que reste-t-il de nos amours ?</em>, quatrième volume de l’Intégrale Charles Trenet, paru en 1997.</figcaption></figure>
<h2>Lequel auriez-vous choisi ?</h2>
<p>Voilà un petit jeu que nous propose, bien involontairement peut-être, Daniel Nevers. Il suffit de refermer le livret, de s’installer dans le fauteuil du directeur artistique de chez Columbia et de laisser chanter Charles.</p>
<p>Des deux prises de <em class="song-title"><a href="/chansons/bonsoir-jolie-madame">Bonsoir, jolie madame</a></em>, laquelle allez-vous retenir pour le disque ? Vous hésitez ? Passez donc aux plages 4 et 5. Cette fois, c’est <em class="song-title"><a href="/chansons/un-rien-me-fait-chanter">Un rien me fait chanter</a></em>. Une seconde de différence entre les deux exécutions. Avec <em class="song-title"><a href="/chansons/swing-troubadour">Swing troubadour</a></em>, inutile de consulter votre montre. Trois minutes dix-neuf de part et d’autre.</p>
<p>Vous pouvez rouvrir le livret. Dans les trois cas, c’est la seconde prise qui a eu les honneurs du 78 tours. Et si, d’aventure, vous avez préféré le premier bonsoir et le premier troubadour, vous venez tout simplement de composer, recto et verso, un autre Columbia DF 2838 !</p>
<h2>On tourne !</h2>
<p>Après les deux bonsoirs et avant les deux petits riens, une chanson n’a droit qu’à un seul passage. C’est <em class="song-title"><a href="/chansons/la-romance-de-paris">La romance de Paris</a></em>. Un seul ? Attendez la dixième plage. Vous voici au cinéma. Dans les extraits de la bande sonore du film, la chanson revient. Et l’on se prend à regretter que le livret, si bien fait soit-il, ne contienne pas un petit écran.</p>
<figure class="article-figure"><img class="article-photo" src="/media/film-romance-de-paris-3.jpg" width="604" height="400" alt="Charles Trenet, souriant, un bras autour de chacune de ses deux partenaires" loading="lazy" decoding="async"><figcaption>Charles Trenet dans <em>Romance de Paris</em> (1941).</figcaption></figure>
<p>Gardez votre place. Au cours de la seconde séance, sur le deuxième CD, vous aurez droit à des extraits de <em>Frédérica</em> puis de <em>La Cavalcade des heures</em>. Voilà bien deux chansons que je ne me serais jamais avisé de mettre bout à bout. Essayez donc de passer, sans reprendre haleine, de <em class="song-title"><a href="/chansons/debit-de-l-eau-debit-de-lait">Débit de l’eau, débit de lait</a></em> à <em class="song-title"><a href="/chansons/que-reste-t-il-de-nos-amours">Que reste-t-il de nos amours ?</a></em>…</p>
<figure class="article-figure"><img class="article-photo" src="/media/cavalcade-2.jpg" width="484" height="350" alt="Charles Trenet debout auprès d’une jeune femme attablée" loading="lazy" decoding="async"><figcaption>Une scène de <em>La Cavalcade des heures</em> (1943).</figcaption></figure>
<h2>Le dernier mot à Roland</h2>
<p>À peine Charles a-t-il posé la question qu’un autre chanteur la pose à son tour. Et, pour qui aurait acheté le coffret sur la foi du titre et du portrait de Charles, la surprise est jolie. Le disque Polydor qui clôt ce quatrième volume est signé Roland Gerbeau.</p>
<p>Le livret nous donne jusqu’à l’adresse. Le 15 février 1943, Roland est au 72-74, boulevard de la Gare, à Paris, avec l’orchestre de Guy Luypaerts. Cette fois, nous n’avons qu’une prise à nous mettre sous la dent. Mais le numéro de matrice, 6230-2, me laisse tout de même un petit regret.</p>
<p>J’aurais bien aimé entendre la première…</p>
<p><small><em>Intégrale Charles Trenet, vol. 4, Que reste-t-il de nos amours ? (1941-1943). Direction artistique et livret de Daniel Nevers. Frémeaux &amp; Associés, FA 084, deux CD.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/539-charles-trenet-integrale-vol-4-1941-1943-3700368474143-fa084.html">Lire le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "1997-09-29T00:00:00+02:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-4.jpg", cover_width: 813, cover_height: 696,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
