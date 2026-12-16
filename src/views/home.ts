import { articleUrl, queries, songUrl, stats, threadUrl, type Ephemeris } from "../db.ts";
import { formatDate, formatDayMonth, formatNumber, parisToday, seeded } from "../format.ts";
import { BIBLIOGRAPHY_ARTICLE } from "../legacy.ts";
import { html, raw, type SafeHtml } from "../html.ts";
import { articleCard, clipAttr, seriesSlug } from "./components.ts";
import { layout, SITE_NAME, SITE_URL, TRENET } from "./layout.ts";
import { weeklyHomePhotos } from "./home-photos.ts";

/**
 * The title of the home page. Change it from time to time, to show that the
 * portal is alive (a line of a song suits it well).
 */
/** Links to the four reference pages. */
export const REFERENCES: [href: string, label: string, sub: string][] = [
  ["/articles/34-sa-discographie-disponible", "Discographie", "L’Intégrale et les disques disponibles"],
  ["/articles/13-toute-sa-filmographie", "Filmographie", "De «\u00a0La Route enchantée\u00a0» à «\u00a0Printemps à Paris\u00a0»"],
  [BIBLIOGRAPHY_ARTICLE.target, "Bibliographie", "Les livres consacrés à Charles Trenet"],
  ["/articles/17-bibliographie-de-ses-oeuvres", "Ses œuvres littéraires", "Romans, poèmes, recueils de chansons"],
];

export const HERO_TITLE = { title: "Longtemps après les poètes…", sub: "… leurs chansons courent encore dans les rues." };

/** Added to the welcome text of the old site. */
const WELCOME = "Ici, pour tout savoir (ou presque), nous explorons les multiples facettes de Charles Trenet, un Roi Soleil de la chanson française qu’on croit connaître mais qui nous réservera encore bien des surprises.";

function peleMele(dayKey: string): SafeHtml {
  const byId = new Map(queries.allArticleSummaries.all().map((a) => [a.id, a]));
  const photos = weeklyHomePhotos(dayKey);
  return html`<figure class="pele-mele" aria-label="Charles Trenet à différentes époques">
  ${photos.map(({ photo: [file, width, height, caption, article], x, y, size, ratio, tilt }, i) => {
    const a = byId.get(article);
    const src = "/media/" + file;
    const img = html`<img src="${src}"${clipAttr(src, "crop")} alt="Charles Trenet — ${caption}" width="${width}" height="${height}"${i < 3 ? raw(' fetchpriority="high"') : raw(' loading="lazy"')} decoding="async"><span class="print-caption${caption.includes("Palais des Congrès") ? " print-caption-wrap" : ""}">${caption}</span>`;
    const style = `--x:${x}%;--y:${y}%;--size:${size}%;--photo-ratio:${ratio};--tilt:${tilt}deg;--z:${photos.length - i}`;
    return a ? html`<a class="print" href="${articleUrl(a)}" style="${style}" title="${a.title}">${img}</a>` : html`<span class="print" style="${style}">${img}</span>`;
  })}
</figure>`;
}

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/** The ephemeris for today, or the next one in the calendar. */
export function ephemerisFor(day: number, month: number): { e: Ephemeris; today: boolean } | null {
  const all = queries.ephemerides.all();
  if (!all.length) return null;
  const todays = all.filter((e) => e.day === day && e.month === month);
  if (todays.length) return { e: todays[seeded(`${month}-${day}`, todays.length)]!, today: true };
  const key = month * 100 + day;
  const next = all.find((e) => e.month * 100 + e.day > key) ?? all[0]!;
  return { e: next, today: false };
}

/** First stanza of a text, for teasers. */
export function firstStanza(bodyHtml: string, maxLines = 6): string {
  const p = /<p>([\s\S]*?)<\/p>/.exec(bodyHtml)?.[1] ?? "";
  const lines = p.split("<br>").map((l) => l.replace(/<[^>]+>/g, "").trim()).filter(Boolean);
  return lines.slice(0, maxLines).join("\n") + (lines.length > maxLines ? "\n…" : "");
}

// Gregorian Easter (Meeus/Jones/Butcher). Dates here are Paris calendar
// dates encoded as UTC days, so daylight saving never shifts a slot.
function easterDay(year: number): number {
  const century = Math.floor(year / 100);
  const golden = year % 19;
  const correction = Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3);
  const epact = (19 * golden + century - Math.floor(century / 4) - correction + 15) % 30;
  const y = year % 100;
  const offset = (32 + 2 * (century % 4) + 2 * Math.floor(y / 4) - epact - y % 4) % 7;
  const adjustment = Math.floor((golden + 11 * epact + 22 * offset) / 451);
  return Date.UTC(year, 2, 22 + epact + offset - 7 * adjustment) / 86_400_000;
}

// Swap within the same cycle so every article still appears exactly once.
function scheduleHolidays(rotation: { id: number }[], start: number) {
  const year = new Date(start * 86_400_000).getUTCFullYear();
  for (const y of [year, year + 1]) {
    const dates = [
      [Date.UTC(y, 0, 1) / 86_400_000, 112],
      [easterDay(y), 117],
      [Date.UTC(y, 11, 24) / 86_400_000, 113],
      [Date.UTC(y, 11, 25) / 86_400_000, 35],
    ] as const;
    for (const [day, id] of dates) {
      const slot = day - start;
      if (slot < 0 || slot >= rotation.length) continue;
      const from = rotation.findIndex(article => article.id === id);
      if (from >= 0) [rotation[slot], rotation[from]] = [rotation[from]!, rotation[slot]!];
    }
  }
}

export function renderHome(now = new Date()): string {
  const { day, month, key: dayKey } = parisToday(now);
  const intro = queries.page.get("accueil");
  const eph = ephemerisFor(day, month);

  const withText = queries.songsWithText.all();
  const song = withText[seeded(`song-${dayKey}`, withText.length)]!;
  const songText = queries.textById.get(song.text_id!)!;

  const all = queries.allArticleSummaries.all();
  const latest = all.slice(0, 3);
  // Shuffle the complete catalogue in a fixed order, then advance once per Paris calendar day.
  const rotation = [...all].sort((a, b) => a.id - b.id);
  for (let i = rotation.length - 1; i > 0; i--) {
    const j = seeded(`article-rotation-${i}`, i + 1);
    [rotation[i], rotation[j]] = [rotation[j]!, rotation[i]!];
  }
  const calendarDay = Date.parse(dayKey) / 86_400_000;
  const slot = calendarDay % rotation.length;
  scheduleHolidays(rotation, calendarDay - slot);
  const featured = rotation.at(slot);
  const popular = queries.articlesPopular.all(6, 0).filter((a) => a.id !== featured?.id).slice(0, 5);
  const moments = queries.articlesBySeries.all("Les grands moments");
  const themes = queries.themes.all();
  const threads = queries.allThreads.all().sort((a, b) => b.legacy_views - a.legacy_views).slice(0, 4);

  const body = html`
<section class="hero">
  <div class="hero-text">
    <p class="kicker">Narbonne 1913 — Créteil 2001</p>
    <h1 class="hero-title">${HERO_TITLE.title}<span class="hero-title-sub">${HERO_TITLE.sub}</span></h1>
    <div class="hero-intro prose">${raw(intro?.body_html)}<p class="hero-welcome">${WELCOME}</p></div>
    <p class="hero-actions">
      <a class="button" href="/chansons">Toutes ses chansons</a>
      <a class="button button-ghost" href="/chronologie">Sa vie, de 1913 à 2001</a>
    </p>
  </div>
  ${peleMele(dayKey)}
</section>

<nav class="references" aria-labelledby="references-title">
  <h2 class="visually-hidden" id="references-title">Les références</h2>
  <ul>${REFERENCES.map(([href, label, sub]) => html`<li><a href="${href}"><strong>${label}</strong><span>${sub}</span></a></li>`)}</ul>
</nav>

<section class="stats" aria-label="Le portail en chiffres">
  <ul>
    <li><a href="/articles"><strong>${formatNumber(stats.articles)}</strong> articles</a></li>
    <li><a href="/chansons"><strong>${formatNumber(stats.songs)}</strong> chansons au catalogue</a></li>
    <li><a href="/chansons?paroles=1"><strong>${formatNumber(stats.lyrics)}</strong> textes de chansons</a></li>
    <li><a href="/forum"><strong>${formatNumber(stats.posts)}</strong> messages de forum</a></li>
  </ul>
</section>

<section class="duo">
  ${eph
    ? html`<article class="panel panel-day">
    <div class="ephemeris-heading">
      <h2 class="panel-title"><span class="kicker">${eph.today ? "Ce jour-là" : "Bientôt"}</span> ${eph.e.day === 1 ? "1er" : eph.e.day} ${MONTHS[eph.e.month - 1]}${eph.e.year ? html` <span class="muted">${eph.e.year}</span>` : ""}</h2>
      <div class="tear-off-calendar" data-calendar-day="${dayKey}" aria-hidden="true">
        <div class="calendar-date">
          <span class="calendar-day">${eph.e.day}</span>
          <span class="calendar-month">${MONTHS[eph.e.month - 1]}</span>
        </div>
        <div class="calendar-sheet"></div>
        <div class="calendar-binding"></div>
      </div>
    </div>
    <div class="prose quote">${raw(eph.e.body_html)}</div>
    <p class="panel-foot">${eph.today ? `Une éphéméride pour le ${formatDayMonth(now)}.` : `Rien pour le ${formatDayMonth(now)} : voici la prochaine date.`}</p>
  </article>`
    : ""}
  <article class="panel panel-song">
    <h2 class="panel-title"><span class="kicker">La chanson du jour</span> <a href="${songUrl(song)}">${song.title}</a>${song.year ? html` <span class="muted">${song.year}</span>` : ""}</h2>
    <blockquote class="stanza">${firstStanza(songText.body_html)}</blockquote>
    <p class="panel-foot"><a href="${songUrl(song)}">Lire toute la chanson →</a> <a class="muted" href="/hasard" rel="nofollow">Une autre, au hasard</a></p>
  </article>
</section>

<section class="section">
  <header class="section-head">
    <h2>L’article du jour</h2>
    <a href="/articles">Tous les articles →</a>
  </header>
  <div class="feature">
    ${featured ? articleCard(featured, { size: "lg" }) : ""}
    <aside class="popular">
      <h3>Les plus lus</h3>
      <ol>${popular.map((a) => html`<li><a href="${articleUrl(a)}">${a.title}</a><span>${a.author ? html`par ${a.author} · ` : ""}${formatNumber(a.legacy_views)} lectures</span></li>`)}</ol>
    </aside>
  </div>
</section>

<section class="section section-moments">
  <header class="section-head">
    <h2>Les grands moments</h2>
    <a href="/series/${seriesSlug("Les grands moments")}">Les ${moments.length} épisodes →</a>
  </header>
  <p class="section-lede">De l’ABC en 1938 au Palais des Congrès en 1989, Elisabeth Duncker raconte, récital après récital, la carrière scénique de Charles Trenet.</p>
  <ol class="rail" tabindex="0" aria-label="Épisodes des grands moments">
    ${moments.map((a) => html`<li class="rail-item"><a href="${articleUrl(a)}"><span class="rail-num">${a.series_part}</span><span class="rail-title">${a.title}</span></a></li>`)}
  </ol>
</section>

<section class="section">
  <header class="section-head"><h2>Les thèmes</h2></header>
  <ul class="themes">
    ${themes.map((t) => html`<li><a href="/themes/${t.slug}"><span class="theme-name">${t.name}</span><span class="theme-desc">${t.description}</span><span class="theme-count">${t.count} articles</span></a></li>`)}
  </ul>
</section>

<section class="section">
  <header class="section-head"><h2>Les derniers articles</h2><a href="/articles">Tous les articles →</a></header>
  <div class="grid">${latest.map((a) => articleCard(a))}</div>
</section>

<section class="section section-forum">
  <header class="section-head"><h2>Dans les archives du forum</h2><a href="/forum">${formatNumber(stats.threads)} discussions →</a></header>
  <ul class="threads-mini">
    ${threads.map((t) => html`<li><a href="${threadUrl(t)}">${t.subject}</a><span>${t.author} · ${formatDate(t.created_at)} · ${t.post_count} messages</span></li>`)}
  </ul>
</section>`;

  return layout({
    title: SITE_NAME,
    path: "/",
    section: "accueil",
    body,
    bodyClass: "home",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "fr",
      potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/recherche?q={q}`, "query-input": "required name=q" },
      about: TRENET,
    },
  });
}
