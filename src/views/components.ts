import { articleUrl, mediaClip, queries, type ArticleSummary, type Comment, type Song, type Theme } from "../db.ts";
import { formatNumber, hue, plural } from "../format.ts";
import { html, raw, type SafeHtml } from "../html.ts";
import { SITE_URL } from "./layout.ts";

let themeCache: Map<number, Theme> | null = null;
export function themesById(): Map<number, Theme> {
  themeCache ??= new Map(queries.themes.all().map((t) => [t.id, t]));
  return themeCache;
}

export function seriesSlug(series: string): string {
  return series.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function articleCard(a: ArticleSummary, opts: { size?: "lg" | "md" | "sm"; showTheme?: boolean } = {}): SafeHtml {
  const theme = a.theme_id ? themesById().get(a.theme_id) : undefined;
  const size = opts.size ?? "md";
  const smallCover = a.cover_width && a.cover_height && Math.min(a.cover_width, a.cover_height) < 140;
  const containedCoverWidth = a.id === 22 || a.id === 161 ? a.cover_width : smallCover ? a.cover_width! * 2 : null;
  return html`<article class="card card-${size}${a.cover_url ? "" : " no-cover"}">
  ${a.cover_url
    ? html`<a class="card-media${containedCoverWidth ? " card-media-contained" : ""}"${containedCoverWidth ? html` style="--cover-width:${containedCoverWidth}px"` : ""} href="${articleUrl(a)}" tabindex="-1" aria-hidden="true"><img src="${a.cover_url}"${clipAttr(a.cover_url, "crop")} alt="" width="${a.cover_width}" height="${a.cover_height}" loading="lazy" decoding="async"></a>`
    : ""}
  <div class="card-body">
    <p class="kicker">${a.series ? html`<a href="/series/${seriesSlug(a.series)}">${a.series}${a.series_part ? html` · ${a.series_part}` : ""}</a>` : opts.showTheme !== false && theme ? html`<a href="/themes/${theme.slug}">${theme.name}</a>` : html`<span>Article</span>`}</p>
    <h3 class="card-title"><a href="${articleUrl(a)}">${a.title}</a></h3>
    ${size !== "sm" ? html`<p class="card-excerpt">${a.excerpt}</p>` : ""}
    <p class="byline">${a.author ? html`<span>${a.author}</span> · ` : ""}${a.reading_minutes}&nbsp;min de lecture</p>
  </div>
</article>`;
}

/**
 * style attribute hiding the frame baked into an old image, if it has one.
 * "clip" for an image shown whole; "crop" for one fitted with object-fit:
 * cover (thumbnails), where the frame is cropped out of the source instead.
 */
export function clipAttr(url: string | null | undefined, how: "clip" | "crop" = "clip"): SafeHtml {
  const clip = mediaClip(url);
  if (!clip) return html``;
  return how === "clip" ? html` style="clip-path:${clip}"` : html` style="object-view-box:${clip}"`;
}

export function articleRow(a: ArticleSummary): SafeHtml {
  const theme = a.theme_id ? themesById().get(a.theme_id) : undefined;
  return html`<li class="row">
  <span class="row-date">${theme ? theme.name : a.series ?? a.category ?? "Article"}</span>
  <div class="row-main">
    <a class="row-title" href="${articleUrl(a)}">${a.series && a.series_part ? html`<span class="part">${a.series_part}.</span> ` : ""}${a.title}</a>
    <span class="row-meta">${a.author ?? ""}${a.comment_count ? html`${a.author ? " · " : ""}${plural(a.comment_count, "commentaire", "commentaires")}` : ""}</span>
  </div>
  <span class="row-aside">${a.reading_minutes}&nbsp;min</span>
</li>`;
}

export function pagination(page: number, pages: number, href: (p: number) => string): SafeHtml {
  if (pages <= 1) return html``;
  const items: (number | "…")[] = [];
  for (let p = 1; p <= pages; p++) {
    if (p === 1 || p === pages || Math.abs(p - page) <= 1) items.push(p);
    else if (items.at(-1) !== "…") items.push("…");
  }
  return html`<nav class="pagination" aria-label="Pagination">
  ${page > 1 ? html`<a rel="prev" href="${href(page - 1)}">← Précédent</a>` : html`<span class="disabled">← Précédent</span>`}
  <ol>${items.map((p) => (p === "…" ? html`<li class="gap">…</li>` : p === page ? html`<li><span aria-current="page">${p}</span></li>` : html`<li><a href="${href(p)}">${p}</a></li>`))}</ol>
  ${page < pages ? html`<a rel="next" href="${href(page + 1)}">Suivant →</a>` : html`<span class="disabled">Suivant →</span>`}
</nav>`;
}

export function breadcrumbs(items: [string, string?][]): SafeHtml {
  // schema.org BreadcrumbList (the last item, the current page, has no URL)
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Accueil", "/"] as [string, string?], ...items].map(([name, href], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      ...(href ? { item: SITE_URL + href } : {}),
    })),
  };
  return html`<nav class="crumbs" aria-label="Fil d’Ariane"><ol>${items.map(([label, href]) => (href ? html`<li><a href="${href}">${label}</a></li>` : html`<li aria-current="page">${label}</li>`))}</ol></nav>
${jsonLd(ld)}`;
}

/** A schema.org block. JSON-LD is data, not script: allowed by the CSP. */
export function jsonLd(data: unknown): SafeHtml {
  return raw(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`);
}

export function monogram(name: string): SafeHtml {
  const initials = name.replace(/[^\p{L}\s-]/gu, "").split(/[\s-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "?";
  return html`<span class="monogram" style="--h:${hue(name)}" aria-hidden="true">${initials}</span>`;
}

export function songBadges(s: Song & { has_text?: number }): SafeHtml {
  return html`${s.text_id ? html`<span class="badge badge-lyrics" title="Paroles disponibles">paroles</span>` : ""}${s.unpublished ? html`<span class="badge" title="Chanson non éditée">inédite</span>` : ""}${s.performed_only ? html`<span class="badge badge-blue" title="Chantée par Trenet, mais écrite et composée par d’autres">interprète</span>` : ""}`;
}

export function pageHeader(o: { kicker?: SafeHtml | string; title: string | SafeHtml; lede?: SafeHtml | string; crumbs?: SafeHtml }): SafeHtml {
  return html`<header class="page-head">
  ${o.crumbs ?? ""}
  ${o.kicker ? html`<p class="kicker">${o.kicker}</p>` : ""}
  <h1>${o.title}</h1>
  ${o.lede ? html`<p class="lede">${o.lede}</p>` : ""}
</header>`;
}

export const views = (n: number) => (n ? html`<span>${formatNumber(n)}&nbsp;lectures</span>` : "");
export const ornament = raw(`<div class="ornament" aria-hidden="true"><span>✦</span></div>`);

function commentThread(comments: Comment[]): SafeHtml {
  return html`<ol class="comments">${comments.map((c) => html`<li class="comment" id="commentaire-${c.id}">
    <header>${monogram(c.author)}<span class="comment-author">${c.author}</span></header>
    ${c.subject ? html`<p class="comment-subject">${c.subject}</p>` : ""}
    <div class="prose prose-sm">${raw(c.body_html)}</div>
  </li>`)}</ol>`;
}

export function readerComments(comments: Comment[]): SafeHtml | "" {
  if (!comments.length) return "";
  return html`<section class="comments-section" id="commentaires">
  <details>
    <summary><h2>${plural(comments.length, "commentaire", "commentaires")} de lecteurs</h2></summary>
    ${commentThread(comments)}
  </details>
</section>`;
}
