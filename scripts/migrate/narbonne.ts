import { nbsp } from "./additions.ts";
import { readingMinutes, stripTags } from "./text.ts";

const id = 165;
const slug = "l-integrale-volume-14-narbonne-mon-amie";
export const NARBONNE_URL = `/articles/${id}-${slug}`;

export function narbonneArticle() {
  const title = "L’Intégrale, vol. 14 Narbonne mon amie, de la face B à la une";
  const intro = "En 1961, pour entendre Charles Trenet chanter sa ville natale, il fallait retourner le disque. Et encore, à moins de viser juste avec le bras du tourne-disque, on avait droit à une chanson de Noël !";
  const body = `
<figure class="article-figure"><img class="article-photo" src="/media/discographie-integrale-14.jpg" width="510" height="436" alt="Pochette du quatorzième volume de l’Intégrale Charles Trenet" loading="lazy" decoding="async"><figcaption><em>Narbonne mon amie</em>, volume 14 de l’Intégrale Charles Trenet, paru le 30 août 2024.</figcaption></figure>
<p>Ressortez de vos collections le super 45 tours Columbia ESRF 1308. Sur la première face, <em class="song-title"><a href="/chansons/les-voix-du-ciel">Les voix du ciel</a></em> et <em class="song-title"><a href="/chansons/orphee">Orphée</a></em>. Au verso, <em class="song-title"><a href="/chansons/la-plus-belle-nuit">La plus belle nuit</a></em> et, en quatrième et dernière position, <em class="song-title"><a href="/chansons/narbonne-mon-amie">Narbonne mon amie</a></em>. La voilà aujourd’hui en couverture du quatorzième volume de l’Intégrale, par les bons soins de Pascal Halbeher et Vincent Lisita.</p>
<p>Et, pour faire bonne mesure, ils nous l’offrent deux fois !</p>
<h2>Avant de retourner le disque, on avait pu allumer le téléviseur</h2>
<p>La version que connaissent les possesseurs de ce petit Columbia, vous la retrouverez à la plage 27 du second CD. Charles l’a enregistrée le 21 février 1961 avec l’orchestre de Guy Luypaerts. Mais arrêtons-nous d’abord à la plage 19.</p>
<p>Au début de cette même année, Jean-Christophe Averty consacre à Charles une série de dix émissions intitulée <em>Chansons et confidences</em>. Entre <em class="song-title"><a href="/chansons/quand-un-facteur-s-envole">Quand un facteur s’envole</a></em> et <em class="song-title"><a href="/chansons/vous-oubliez-votre-cheval">Vous oubliez votre cheval</a></em>, voici une chanson que le téléspectateur aurait eu bien du mal à se procurer chez son disquaire. Accompagné par Pierre Spiers et ses musiciens, Trenet chante déjà <em class="song-title">Narbonne mon amie</em>.</p>
<p>Quelqu’un, heureusement, avait eu la bonne idée d’allumer aussi son magnétophone…</p>
<figure class="article-figure"><img class="article-photo" src="/media/paul-guth.jpg" width="250" height="369" alt="Jean Séraphin et Elisabeth Duncker photographiés ensemble" loading="lazy" decoding="async"><figcaption>Jean Séraphin et Elisabeth Duncker lors d’une séance de dédicaces.</figcaption></figure>
<h2>Une dédicace qui nous touche de près</h2>
<p>Ce quelqu’un, les habitués de notre portail l’auront deviné, c’est Jean Séraphin. Et la bande a été conservée par Elisabeth Duncker, à qui ce volume est dédié. Pour faire connaissance avec Jean, laissons la parole à Elisabeth dans <a href="/articles/112-mon-ami-jean-seraphin"><em>Mon ami Jean Séraphin</em></a>.</p>
<p>Voici d’ailleurs une petite expérience à faire, le premier CD à portée de la main. Ouvrez <a href="/articles/97-sports-dimanche-1960">le compte rendu de l’émission sportive du 13 mars 1960</a>. Jean avait pris soin de relever les propos échangés entre Raymond Marcillac et Charles pour les lecteurs du journal du Club. Grâce à lui, nous pouvons aujourd’hui intercaler dans notre lecture, plages 10 à 12, <em class="song-title"><a href="/chansons/cloches-sonnez">Cloches, sonnez !</a></em>, <em class="song-title"><a href="/chansons/menilmontant">Ménilmontant</a></em> et <em class="song-title"><a href="/chansons/rome">Rome</a></em>. Le journal pour les paroles de l’entretien, le disque pour la musique. Il ne nous manque que l’image !</p>
<p>En remontant de trois plages, changement de programme. Toots Thielemans joue à l’harmonica <em class="song-title"><a href="/chansons/les-enfants-s-ennuient-le-dimanche">Les enfants s’ennuient le dimanche</a></em>, en compagnie du trio de Ray Bryant. Quant à Charles, il nous retrouve dès la plage suivante à la télévision bavaroise. Il y partage <em class="song-title"><a href="/chansons/vous-qui-passez-sans-me-voir">Vous qui passez sans me voir</a></em> entre l’allemand et le français.</p>
<h2>Et à Narbonne ?</h2>
<p>Revenons à notre 45 tours. Une fois le stock épuisé, comment répondre au client qui, de passage à Narbonne, souhaitait en rapporter la chanson ? Lui vendre les treize 33 tours du coffret <em>Toutes mes chansons</em> ?</p>
<p>Deux disquaires narbonnais, Annie et Claude Guy, trouvèrent une solution qui leur coûta tout de même le prix de mille disques. Ils ont eu la gentillesse de <a href="/articles/79-narbonne-mon-amie">nous raconter cette aventure</a>.</p>
<figure class="article-figure"><img class="article-photo" src="/media/narbonne-mon-amie-45t-1983.jpg" width="410" height="408" alt="Charles Trenet sur le toit de sa maison natale à Narbonne" loading="lazy" decoding="async"><figcaption>Le 45 tours de 1983. Photographie de Jean Fagedet.</figcaption></figure>
<p>En 1983, sur la pochette du nouveau disque, Charles est monté sur le toit de sa maison natale. Et <em class="song-title">Narbonne mon amie</em> a gagné la face A. Cette fois, pour entendre <em class="song-title"><a href="/chansons/douce-france">Douce France</a></em>, il faut retourner le disque !</p>
<p><small><em>Intégrale Charles Trenet, vol. 14, Narbonne mon amie (1957-1961). Collection Daniel Nevers, direction artistique de Pascal Halbeher et Vincent Lisita. Frémeaux &amp; Associés, FA 094, deux CD et un livret de 28 pages.</em></small></p>
<p><a href="https://www.fremeaux.com/fr/7305-charles-trenet-integrale-vol-14-3448960209427-fa094.html">Lire le livret et écouter les extraits chez Frémeaux &amp; Associés</a> · <a href="/articles/34-sa-discographie-disponible">Retrouver les titres dans la discographie</a></p>`.trim();
  return {
    id, slug, title: nbsp(title), legacy_title: title, theme_id: 32, category: null, series: null, series_part: null,
    author: "Dominic Daussaint", published_at: "2024-08-30T00:00:00+02:00",
    intro_html: nbsp(`<p>${intro}</p>`), body_html: nbsp(body), excerpt: nbsp(intro),
    cover_url: "/media/discographie-integrale-14.jpg", cover_width: 1630, cover_height: 1394,
    reading_minutes: readingMinutes(stripTags(intro + " " + body)), legacy_views: 0, comment_count: 0,
  };
}
