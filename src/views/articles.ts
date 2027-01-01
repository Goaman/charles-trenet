import { articleUrl, queries, type Article, type ArticleSummary } from "../db.ts";
import { formatDate, formatNumber, plural, seeded, summary, year } from "../format.ts";
import { html, raw, type SafeHtml } from "../html.ts";
import { articleCard, articleRow, clipAttr, breadcrumbs, pageHeader, readerComments, seriesSlug, themesById } from "./components.ts";
import { layout, SITE_URL } from "./layout.ts";
import { linkDiscographyLyrics } from "./discography.ts";

export function authorSlug(name: string): string {
  return name.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type Sort = "recents" | "anciens" | "populaires";

export function renderArticleIndex(sort: Sort): string {
  const all = queries.allArticleSummaries.all();
  const themes = queries.themes.all();
  const authors = queries.authors.all().filter((a) => a.n >= 2);
  let list: SafeHtml;
  if (sort === "populaires") {
    const ranked = [...all].sort((a, b) => b.legacy_views - a.legacy_views);
    list = html`<ol class="rows rows-ranked">${ranked.map((a) => html`<li class="row"><span class="row-date">${formatNumber(a.legacy_views)} lectures</span><div class="row-main"><a class="row-title" href="${articleUrl(a)}">${a.title}</a><span class="row-meta">${a.author ?? ""}</span></div></li>`)}</ol>`;
  } else {
    // No years: the articles are shown without their publication date
    const ordered = sort === "anciens" ? [...all].reverse() : all;
    list = html`<ul class="rows">${ordered.map(articleRow)}</ul>`;
  }
  const sortLink = (s: Sort, label: string) =>
    html`<a href="${s === "recents" ? "/articles" : `/articles/${s}`}"${s === sort ? raw(' aria-current="true"') : ""}>${label}</a>`;

  const body = html`
${pageHeader({
  kicker: "Le magazine",
  title: "Tous les articles",
  lede: html`${all.length} articles écrits par les amis de Charles Trenet : témoignages, enquêtes, souvenirs de récitals, coups de chapeau et coups de venin.`,
})}
<div class="with-sidebar">
  <div>
    <div class="toolbar">
      <nav class="segmented" aria-label="Trier">${sortLink("recents", "Les derniers")}${sortLink("anciens", "Depuis le début")}${sortLink("populaires", "Les plus lus")}</nav>
    </div>
    ${list}
  </div>
  <aside class="sidebar">
    <section>
      <h2>Thèmes</h2>
      <ul class="chips">${themes.map((t) => html`<li><a class="chip" href="/themes/${t.slug}">${t.name} <span>${t.count}</span></a></li>`)}</ul>
    </section>
    <section>
      <h2>Séries</h2>
      <ul class="plain"><li><a href="/series/les-grands-moments">Les grands moments</a></li><li><a href="/series/sa-route-enchantee">Sa route enchantée</a></li></ul>
    </section>
    <section>
      <h2>Les plumes</h2>
      <ul class="plain authors">${authors.map((a) => html`<li><a href="/auteurs/${authorSlug(a.author)}">${a.author}</a> <span class="muted">${a.n}</span></li>`)}</ul>
    </section>
  </aside>
</div>`;
  return layout({
    title: { recents: "Tous les articles", anciens: "Tous les articles, depuis le début", populaires: "Les articles les plus lus" }[sort],
    description: `Les ${all.length} articles du portail des amis de Charles Trenet : témoignages, enquêtes, souvenirs de récitals, disques, livres et films.`,
    path: sort === "recents" ? "/articles" : `/articles/${sort}`,
    canonical: "/articles", // same list, another order
    section: "articles",
    body,
  });
}

export function renderTheme(slug: string): string | null {
  const theme = queries.themes.all().find((t) => t.slug === slug);
  if (!theme) return null;
  const items = queries.articlesByTheme.all(theme.id);
  const body = html`
${pageHeader({ crumbs: breadcrumbs([["Articles", "/articles"], [theme.name]]), kicker: "Thème", title: theme.name, lede: theme.description })}
<p class="count">${plural(items.length, "article", "articles")}</p>
<div class="grid">${items.map((a) => articleCard(a, { showTheme: false }))}</div>`;
  return layout({ title: theme.name, description: theme.description, path: `/themes/${slug}`, section: "articles", body });
}

const SERIES: Record<string, { name: string; lede: string }> = {
  "les-grands-moments": {
    name: "Les grands moments",
    lede: "Seize épisodes, de l’ABC en 1938 au Palais des Congrès en 1989 : la carrière scénique de Charles Trenet racontée récital après récital, avec les coupures de presse de l’époque.",
  },
  "sa-route-enchantee": {
    name: "Sa route enchantée",
    lede: "L’enfance et la jeunesse de Charles Trenet, de Narbonne à Perpignan, en épisodes.",
  },
};

export function renderSeries(slug: string): string | null {
  const s = SERIES[slug];
  if (!s) return null;
  const items = queries.articlesBySeries.all(s.name);
  const body = html`
${pageHeader({ crumbs: breadcrumbs([["Articles", "/articles"], [s.name]]), kicker: "Série", title: s.name, lede: s.lede })}
<ol class="episodes">
  ${items.map((a) => html`<li><a href="${articleUrl(a)}">
    <span class="episode-num">${a.series_part ?? "◆"}</span>
    <span class="episode-body"><span class="episode-title">${a.title}</span><span class="episode-excerpt">${a.excerpt}</span>${a.author ? html`<span class="byline">${a.author}</span>` : ""}</span>
    ${a.cover_url ? html`<img src="${a.cover_url}"${clipAttr(a.cover_url, "crop")} alt="" width="${a.cover_width}" height="${a.cover_height}" loading="lazy">` : ""}
  </a></li>`)}
</ol>`;
  return layout({ title: s.name, description: s.lede, path: `/series/${slug}`, section: "articles", body });
}

export function renderAuthor(slug: string): string | null {
  const author = queries.authors.all().find((a) => authorSlug(a.author) === slug);
  if (!author) return null;
  const items = queries.articlesByAuthor.all(author.author);
  const body = html`
${pageHeader({ crumbs: breadcrumbs([["Articles", "/articles"], [author.author]]), kicker: "Auteur", title: author.author, lede: `${plural(items.length, "article", "articles")} publiés sur le portail.` })}
<ul class="rows">${items.map(articleRow)}</ul>`;
  return layout({
    title: `Les articles de ${author.author}`,
    description: summary(`${plural(items.length, "article", "articles")} de ${author.author} sur Charles Trenet, publiés sur le portail des amis de Charles Trenet : ${items.slice(0, 3).map((a) => `« ${a.title} »`).join(", ")}${items.length > 3 ? "…" : "."}`, 200),
    path: `/auteurs/${slug}`,
    section: "articles",
    body,
  });
}

function articleContent(a: Article): SafeHtml {
  // Certains anciens attributs alt contiennent les liens et italiques des légendes.
  const bodyHtml = a.body_html.replace(/ alt="(?:[^"<]|<\/?(?:em|a)\b[^>]*>)*"/gi,
    (attr) => attr.replace(/<\/?(?:em|a)\b[^>]*>/gi, ""));
  if (a.id === 34) return raw(linkDiscographyLyrics(bodyHtml));
  if (a.id !== 137) return raw(bodyHtml);

  const reel = "https://www.facebook.com/reel/1491046972494862/";
  const video = html`<figure class="bourges-video">
    <strong>Le Printemps de Bourges 1987 en vidéo</strong>
    <button type="button" class="button button-small" data-reel="${reel}" hidden>Afficher la vidéo Facebook</button>
    <figcaption><a href="${reel}" target="_blank" rel="noopener noreferrer">Voir directement sur Facebook</a></figcaption>
  </figure>`;
  const anchor = "Printemps de Bourges 1987</a>.</p>";
  const pos = bodyHtml.indexOf(anchor);
  const end = pos < 0 ? bodyHtml.length : pos + anchor.length;
  return html`${raw(bodyHtml.slice(0, end))}${video}${raw(bodyHtml.slice(end))}`;
}

export function renderArticle(a: Article): string {
  const theme = a.theme_id ? themesById().get(a.theme_id) : undefined;
  const comments = queries.comments.all(a.id);
  const mentioned = queries.mentionedTexts.all(a.id);
  const [prev, next] = (() => {
    const n = queries.articleNeighbours.all(a.published_at, a.published_at);
    return [n.find((x) => x.published_at < a.published_at), n.find((x) => x.published_at > a.published_at)];
  })();
  const series = a.series ? queries.articlesBySeries.all(a.series) : [];
  const following = a.series === "Les grands moments" ? series.find(item => item.series_part === (a.series_part ?? 0) + 1) : null;
  const sameTheme = theme ? queries.articlesByTheme.all(theme.id).filter((x) => x.id !== a.id && !series.some((s) => s.id === x.id)) : [];
  const related: ArticleSummary[] = [];
  for (let i = 0; related.length < 3 && i < sameTheme.length * 2 && sameTheme.length; i++) {
    const pick = sameTheme[seeded(`${a.id}-${i}`, sameTheme.length)]!;
    if (!related.includes(pick)) related.push(pick);
  }

  const crumbs: [string, string?][] = [["Articles", "/articles"]];
  if (a.series) crumbs.push([a.series, `/series/${seriesSlug(a.series)}`]);
  else if (theme) crumbs.push([theme.name, `/themes/${theme.slug}`]);

  const headingWithSong = a.id === 93 ? /^(.* )(Douce France)$/.exec(a.title) : null;
  const body = html`
<article class="article" data-article="${a.id}">
  <header class="article-head">
    ${breadcrumbs(crumbs)}
    <p class="kicker">${a.series ? html`<a href="/series/${seriesSlug(a.series)}">${a.series}${a.series_part ? ` · épisode ${a.series_part}` : ""}</a>` : theme ? html`<a href="/themes/${theme.slug}">${theme.name}</a>` : a.category ?? "Article"}</p>
    <h1>${headingWithSong ? html`${headingWithSong[1]}<em class="song-title">${headingWithSong[2]}</em>` : a.title}</h1>
    <p class="byline">
      ${a.author ? html`<span class="by">par <a href="/auteurs/${authorSlug(a.author)}">${a.author}</a>${a.id === 116 ? ", avec la collaboration de Jean Séraphin" : ""}</span>` : ""}
      ${a.legacy_views ? html`<span>${formatNumber(a.legacy_views)} lectures</span>` : ""}
    </p>
  </header>
  <div class="article-body prose" data-lightbox>
    ${a.intro_html ? html`<div class="chapo">${raw(a.intro_html)}</div>` : ""}
    ${articleContent(a)}
    ${following ? html`<p class="series-next"><strong>À suivre</strong> · <a href="${articleUrl(following)}">${following.title}</a></p>` : ""}
    <footer class="article-rights">
      © - ${year(a.published_at)} - ALVOS FILMS<br>
      Le site internet www.charles-trenet.net est la propriété d'Alvos Films représenté par Dominic Daussaint.<br>
      Cet article et tous ceux qui y figurent appartiennent à leurs auteurs respectifs.<br>
      Conformément au Code de la Propriété Intellectuelle, toute exploitation (représentation ou reproduction) de tout ou partie du site internet est strictement interdite sauf autorisation expresse et préalable d'Alvos Films - Dominic Daussaint
    </footer>
  </div>
  <aside class="article-aside">
    ${mentioned.length
      ? html`<section class="box"><h2>Les textes cités</h2><ul class="plain">${mentioned.map((m) => html`<li><a href="${m.url}">${m.title}</a>${m.kind !== "chanson" ? html` <span class="muted">(${m.kind === "poeme" ? "poème" : m.kind})</span>` : ""}</li>`)}</ul></section>`
      : ""}
    ${series.length > 1
      ? html`<section class="box"><h2>${a.series}</h2><ol class="series-nav">${series.map((s) => html`<li${s.id === a.id ? raw(' aria-current="true"') : ""}><a href="${articleUrl(s)}">${s.series_part ? html`<span>${s.series_part}</span>` : ""}${s.title}</a></li>`)}</ol></section>`
      : ""}
  </aside>
</article>

${readerComments(comments)}

<nav class="prevnext" aria-label="Articles voisins">
  ${prev ? html`<a class="prev" href="${articleUrl(prev)}"><span>← Article précédent</span>${prev.title}</a>` : html`<span></span>`}
  ${next ? html`<a class="next" href="${articleUrl(next)}"><span>Article suivant →</span>${next.title}</a>` : html`<span></span>`}
</nav>

${related.length ? html`<section class="section"><header class="section-head"><h2>Sur le même thème</h2>${theme ? html`<a href="/themes/${theme.slug}">${theme.name} →</a>` : ""}</header><div class="grid">${related.map((r) => articleCard(r, { size: "sm" }))}</div></section>` : ""}`;

  // Résumés éditoriaux pour les moteurs de recherche et les partages.
  const descriptions: Record<number, string> = {
    176: "Charles et Johnny, volume 1 de l’Intégrale Charles Trenet. Du premier 78 tours avec Johnny Hess en 1933 aux deux versions de L’hôtel borgne.",
    175: "Y’a d’la joie ! Comment Maurice Chevalier a lancé la chanson de Charles Trenet. Trois versions à retrouver dans le volume 2 de l’Intégrale.",
    174: "Boum ! Le volume 3 de l’Intégrale Charles Trenet réunit quatre versions de la chanson, du 78 tours de 1938 à la publicité pour la margarine Addi.",
    173: "Que reste-t-il de nos amours ? Le volume 4 de l’Intégrale Charles Trenet fait entendre les essais de studio, les chansons de films et Roland Gerbeau.",
    172: "La mer, Douce France et Marie Marie. Le volume 5 de l’Intégrale Charles Trenet rapproche les enregistrements de Roland Gerbeau et du Fou chantant.",
    57: "L’âme des poètes, volume 6 de l’Intégrale Charles Trenet. Retrouvez les titres des deux CD du coffret Frémeaux & Associés consacré aux années 1939 à 1951.",
    171: "Formidable, volume 7 de l’Intégrale Charles Trenet. Comment Henri Chenut et Claude Seris ont permis de retrouver le récital de 1947 au Théâtre de l’Étoile.",
    170: "La folle complainte, volume 8 de l’Intégrale Charles Trenet. Un couplet retrouvé et des chansons absentes des microsillons du récital de l’Étoile en 1952.",
    92: "En avril à Paris, volume 9 de l’Intégrale Charles Trenet. Les enregistrements de 1952 et 1953, la liste des pistes et des extraits du livret de Daniel Nevers.",
    169: "Moi, j’aime le music-hall, volume 10 de l’Intégrale Charles Trenet. Le programme de l’Olympia en 1955 et trois interprétations de Coin de rue.",
    168: "Le jardin extraordinaire, volume 11 de l’Intégrale Charles Trenet. Quand Tino Rossi chante La mer et que Trenet lui répond avec Marinella à la radio.",
    167: "Le piano de la plage, volume 12 de l’Intégrale Charles Trenet. Retour sur la première à l’Olympia en novembre 1956 et les enregistrements du coffret.",
    166: "Qu’est devenue la Madelon ? Dans le volume 13 de l’Intégrale Charles Trenet, le père du chanteur reprend son violon. Retour sur les raretés du coffret.",
    165: "Narbonne mon amie, volume 14 de l’Intégrale Charles Trenet. Comment une chanson en face B d’un 45 tours de 1961 a donné son titre au coffret.",
    164: "Kangourou, volume 15 de l’Intégrale Charles Trenet. À la recherche du couplet manquant, des séances de studio aux enregistrements du Théâtre de l’Étoile.",
    163: "Poésie, volume 16 de l’Intégrale Charles Trenet. Les enregistrements retrouvés pour ce coffret de trois CD et un hommage au collectionneur Henri Chenut.",
    73: "En 1930, Charles Trenet rêve de cinéma et quitte Perpignan pour Paris. Pascal Halbeher retrace les premiers pas du jeune artiste dans la capitale.",
    52: "Bruno Jamin examine les accusations portées contre Charles Trenet et revient sur deux épisodes controversés de sa vie, de la Libération au procès en appel.",
    130: "Léo Chauliac raconte son métier de pianiste aux côtés de Charles Trenet dans un témoignage publié dans l’almanach de Radio Luxembourg en 1955.",
    140: "Le 13 juin 1959, Charles Trenet revient à la télévision dans L’École des vedettes. Retour sur cette soirée à travers les archives de la presse télévisée.",
    55: "Bernard Revel évoque la jeunesse de Charles Trenet à Perpignan et l’univers du Coq catalan, le journal d’Albert Bausil. Premier des deux extraits.",
  };
  const description = descriptions[a.id] ?? a.excerpt;
  return layout({
    title: a.title,
    description,
    path: articleUrl(a),
    section: "articles",
    type: "article",
    image: a.cover_url,
    body,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description,
      url: SITE_URL + articleUrl(a),
      author: a.author ? { "@type": "Person", name: a.author, url: SITE_URL + "/auteurs/" + authorSlug(a.author) } : undefined,
      image: a.cover_url ? SITE_URL + a.cover_url : undefined,
      inLanguage: "fr",
      about: { "@type": "Person", name: "Charles Trenet" },
      commentCount: comments.length || undefined,
    },
  });
}
