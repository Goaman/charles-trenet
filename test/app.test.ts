import { describe, expect, test } from "bun:test";
import { handle } from "../src/app.ts";
import { articleUrl, db, queries } from "../src/db.ts";
import { renderHome } from "../src/views/home.ts";
import { resolveLegacyUrl, type LegacyLookup } from "../src/legacy.ts";

const get = (path: string, headers: Record<string, string> = {}) => handle(new Request(`http://localhost${path}`, { headers }));

describe("pages", () => {
  const article = db.query<{ id: number; slug: string }, []>("SELECT id, slug FROM articles ORDER BY id LIMIT 1").get()!;
  const song = db.query<{ slug: string }, []>("SELECT slug FROM songs WHERE text_id IS NOT NULL LIMIT 1").get()!;
  const thread = db.query<{ id: number; slug: string }, []>("SELECT id, slug FROM threads ORDER BY post_count DESC LIMIT 1").get()!;
  const pages = [
    "/", "/articles", "/articles/populaires", "/articles/anciens", `/articles/${article.id}-${article.slug}`,
    "/themes/chanson", "/series/les-grands-moments", "/chansons", "/chansons?annee=1938&paroles=1", `/chansons/${song.slug}`,
    "/textes", "/chronologie", "/forum", "/forum/general", `/forum/sujet/${thread.id}-${thread.slug}`, `/forum/sujet/${thread.id}-${thread.slug}/page/2`, "/forum/general/page/2", "/agenda", "/liens",
    "/a-propos", "/recherche?q=theatre", "/recherche", "/flux.xml", "/sitemap.xml", "/robots.txt",
  ];
  for (const p of pages) {
    test(`GET ${p}`, async () => {
      const res = await get(p);
      expect(res.status).toBe(200);
      const body = await res.text();
      expect(body.length).toBeGreaterThan(100);
      if (res.headers.get("content-type")?.startsWith("text/html")) {
        expect(body).toContain("<main");
        expect(res.headers.get("content-security-policy")).toContain("default-src 'self'");
      }
    });
  }
  test("the home photos change on Tuesday in Paris and stay fixed during the week", () => {
    function photosAt(iso: string): string[] {
      const photos: string[] = [];
      new HTMLRewriter().on(".pele-mele img", { element(el) {
        photos.push(el.getAttribute("src")!);
      } }).transform(renderHome(new Date(iso)));
      return photos;
    }
    // Monday 21:59 UTC is Monday 23:59 in Paris in May.
    const monday = photosAt("2026-05-04T21:59:00Z");
    const tuesday = photosAt("2026-05-04T22:00:00Z");
    expect(monday).toHaveLength(7);
    expect(tuesday).toHaveLength(7);
    expect(tuesday.every((photo, index) => photo !== monday[index])).toBe(true);
    expect(photosAt("2026-05-11T21:59:00Z")).toEqual(tuesday);
  });
  test("the former song article redirects to the catalogue", async () => {
    for (const path of ["/articles/5-toutes-ses-chansons", "/articles/5", "/article.php?sid=5"]) {
      const response = await get(path);
      expect(response.status).toBe(301);
      expect(response.headers.get("location")).toBe("/chansons");
    }
    expect(queries.articleById.get(5)).toBeNull();
  });
  test("the former timeline article redirects and its comments remain available", async () => {
    for (const path of ["/articles/31-1913-2001-le-siecle-trenet", "/articles/31"]) {
      const response = await get(path);
      expect(response.status).toBe(301);
      expect(response.headers.get("location")).toBe("/chronologie");
    }
    expect(queries.articleById.get(31)).toBeNull();
    const timeline = await (await get("/chronologie")).text();
    expect(timeline).toContain('id="commentaire-217"');
    expect(timeline).toContain('id="commentaire-218"');
  });
  test("the bibliography is a reference page with working redirects", async () => {
    for (const path of ["/articles/40-bibliographie-autour-de-charles-trenet", "/articles/40", "/article.php?sid=40"]) {
      const response = await get(path);
      expect(response.status).toBe(301);
      expect(response.headers.get("location")).toBe("/bibliographie");
    }
    expect(queries.articleById.get(40)).toBeNull();
    const bibliography = await (await get("/bibliographie")).text();
    expect(bibliography).toContain('id="commentaires"');
    expect(bibliography.match(/class="comment" id="commentaire-/g)).toHaveLength(4);
  });
  test("the daily feature rotates through all articles with a cover before repeating", () => {
    const articles = queries.allArticleSummaries.all();
    const covers = new Map(articles.map((article) => [articleUrl(article), article.cover_url]));
    function featuredOn(date: Date) {
      const card: { url?: string | null; cover?: string | null } = {};
      new HTMLRewriter()
        .on("article.card-lg .card-media", { element(el) { card.url = el.getAttribute("href"); } })
        .on("article.card-lg .card-media img", { element(el) { card.cover = el.getAttribute("src"); } })
        .transform(renderHome(date));
      if (!card.url || !card.cover) throw new Error("The daily article or its cover is missing");
      expect(covers.get(card.url)).toBe(card.cover);
      return card.url;
    }
    for (const [date, id] of Object.entries({ "2026-12-24": 113, "2026-12-25": 35, "2027-01-01": 112, "2027-03-28": 117, "2028-04-16": 117 })) {
      expect(featuredOn(new Date(date + "T12:00:00Z"))).toStartWith(`/articles/${id}-`);
    }
    // Holiday swaps stay within a cycle. A window spanning two cycles can
    // include both the usual date for a featured article and its holiday.
    const dayMs = 86_400_000;
    const mayDay = Date.UTC(2026, 4, 1) / dayMs;
    const start = mayDay - (mayDay % articles.length);
    const atNoon = (day: number) => featuredOn(new Date((day + 0.5) * dayMs));
    for (const first of [start, start + articles.length]) {
      const featured = articles.map((_, i) => atNoon(first + i));
      expect(new Set(featured)).toEqual(new Set(covers.keys()));
    }
    // Midnight in Paris is 22:00 UTC in May.
    expect(featuredOn(new Date("2026-05-01T21:59:59Z"))).toBe(atNoon(mayDay));
    expect(featuredOn(new Date("2026-05-01T22:00:00Z"))).toBe(atNoon(mayDay + 1));
  });
  test("every published article renders", async () => {
    for (const a of queries.allArticleSummaries.all()) {
      const response = await get(articleUrl(a));
      expect(response.status).toBe(200);
      const page = await response.text();
      expect(page.match(/© - \d{4} - ALVOS FILMS/g)).toEqual([`© - ${a.published_at.slice(0, 4)} - ALVOS FILMS`]);
      if (a.id === 160) expect(page).toContain('class="cover-credit"');
    }
  });
  test("every song renders", async () => {
    for (const s of db.query<{ slug: string }, []>("SELECT slug FROM songs WHERE see_also_id IS NULL").all()) {
      expect((await get(`/chansons/${s.slug}`)).status).toBe(200);
    }
  });
  test("unknown pages are 404", async () => {
    expect((await get("/n-existe-pas")).status).toBe(404);
    expect((await get("/articles/99999-x")).status).toBe(404);
  });
  test("paginated URLs: one canonical form", async () => {
    const base = `/forum/sujet/${thread.id}-${thread.slug}`;
    const cases: [string, number, string?][] = [
      ["/articles?tri=populaires", 301, "/articles/populaires"],
      [`${base}?page=2`, 301, `${base}/page/2`],
      [`/forum/sujet/${thread.id}-mauvais-titre/page/2`, 301, `${base}/page/2`],
      ["/forum/general?page=2", 301, "/forum/general/page/2"],
      ["/forum/general?page=1", 200],
      ["/forum/general/page/1", 404],
      ["/forum/general/page/02", 404],
      ["/forum/general/page/9999", 404],
    ];
    for (const [from, status, to] of cases) {
      const res = await get(from);
      expect([from, res.status]).toEqual([from, status]);
      if (to) expect(res.headers.get("location")).toBe(to);
    }
  });
  test("writes are refused", async () => {
    expect((await handle(new Request("http://localhost/forum", { method: "POST" }))).status).toBe(405);
  });
  test("search escapes FTS syntax", async () => {
    expect((await get('/recherche?q=%22%29%20OR%20*')).status).toBe(200);
    const res = await get("/recherche?q=%3Cscript%3E");
    expect(await res.text()).not.toContain("<script>alert");
  });
  test("ETag and compression", async () => {
    const res = await get("/chronologie", { "accept-encoding": "br, gzip" });
    expect(res.headers.get("content-encoding")).toBe("br");
    const again = await get("/chronologie", { "if-none-match": res.headers.get("etag")! });
    expect(again.status).toBe(304);
  });
});

describe("legacy URLs", () => {
  test.each([
    ["/modules.php?op=modload&name=News&file=article&sid=48&mode=thread&order=0&thold=0", /^\/articles\/48-/],
    ["/article.php?sid=31&mode=nested", /^\/chronologie$/],
    ["/chansons/mer.html", /^\/chansons\/la-mer$/],
    ["/chansons/index3.html", /^\/chansons$/],
    ["/modules.php?op=modload&name=XForum&file=viewthread&tid=3", /^\/forum\/sujet\/3-/],
    ["/modules.php?op=modload&name=News&file=index&catid=&topic=30", /^\/themes\/peinture$/],
    ["/chansons/ligne1.html", /^\/chronologie$/],
    ["/dominic/vian.gif", /^\/media\/vian\.gif$/],
    ["/backend.php", /^\/flux\.xml$/],
  ])("%s", async (from, to) => {
    const res = await get(from);
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toMatch(to);
  });

  const lookup: LegacyLookup = { article: (n) => `/a/${n}`, text: (f) => `/t/${f}`, thread: (n) => `/f/${n}`, forum: (n) => `/ff/${n}`, topic: (n) => `/th/${n}`, media: (p) => `/m/${p}` };
  test("external links are kept, mailto removed", () => {
    expect(resolveLegacyUrl("https://fr.wikipedia.org/wiki/Charles_Trenet", lookup)).toBe("https://fr.wikipedia.org/wiki/Charles_Trenet");
    expect(resolveLegacyUrl("mailto:webmaster@charles-trenet.net", lookup)).toBeNull();
    expect(resolveLegacyUrl("http://charles-trenet.org/modules.php?name=News&file=article&sid=6", lookup)).toBe("/a/6");
    expect(resolveLegacyUrl("http://charles-trenet.org/modules.php?name=News&file=article&sid=5", lookup)).toBe("/chansons");
  });
});

describe("SEO", () => {
  test("image descriptions from file names, accents restored", async () => {
    const { describeFile, describeImages } = await import("../src/alt.ts");
    expect(describeFile("/media/album-etoile-1961.jpg")).toBe("Album étoile 1961");
    expect(describeFile("/media/quand-j-etais-petit.jpg")).toBe("Quand j’étais petit");
    expect(describeFile("/media/palais-congres-1989-3.jpg")).toBe("Palais Congrès 1989");
    expect(describeFile("/media/0m4zjjo5.jpeg")).toBeNull();
    expect(describeFile("/media/cocteaublanc.jpg")).toBeNull();
    expect(describeImages('<img src="/media/0m4zjjo5.jpeg" alt="">', "Un <titre>")).toBe('<img src="/media/0m4zjjo5.jpeg" alt="Illustration : Un &lt;titre&gt;">');
    expect(describeImages('<img src="/media/x.jpg" alt="Déjà">', "T")).toBe('<img src="/media/x.jpg" alt="Déjà">');
  });
  test("no content image without a description", async () => {
    const a = db.query<{ id: number; slug: string }, []>("SELECT id, slug FROM articles WHERE body_html LIKE '%<img%src=\"/media/%' LIMIT 1").get()!;
    const body = await (await get(`/articles/${a.id}-${a.slug}`)).text();
    expect(body).toContain("<img");
    expect(body.slice(body.indexOf("<main"))).not.toMatch(/<img\b[^>]*src="\/media\/[^>]*alt=""/);
  });
  test("sort orders point to one canonical list", async () => {
    const body = await (await get("/articles/populaires")).text();
    expect(body).toContain('<link rel="canonical" href="https://www.charles-trenet.net/articles">');
    expect(body).toContain("<title>Les articles les plus lus · Le portail des amis de Charles Trenet</title>");
  });
  test("articles show no publication date", async () => {
    const a = db.query<{ id: number; slug: string; published_at: string }, []>("SELECT id, slug, published_at FROM articles ORDER BY id LIMIT 1").get()!;
    for (const path of [`/articles/${a.id}-${a.slug}`, "/articles", "/", "/series/les-grands-moments"]) {
      const body = await (await get(path)).text();
      const main = body.slice(body.indexOf("<main"), body.indexOf("</main>"));
      expect(path === "/" ? main.slice(0, main.indexOf("section-forum")) : main).not.toMatch(/<time\b|class="year"/);
      expect(body).not.toContain(`"datePublished":"${a.published_at}"`);
    }
  });
  test("new entries: Intégrale 13–16, three books, Les Rois fainéants", async () => {
    const disco = await (await get("/articles/34-sa-discographie-disponible")).text();
    for (const v of [13, 14, 15, 16]) expect(disco).toContain(`Intégrale vol. ${v} –`);
    expect(disco.indexOf("Intégrale vol. 16")).toBeLessThan(disco.indexOf("Anthologie I"));
    const autour = await (await get("/bibliographie")).text();
    for (const t of ["La vie qui va", "La révolution Trenet", "que reste-t-il du fou chantant"]) expect(autour).toContain(t);
    const oeuvres = await (await get("/articles/17-bibliographie-de-ses-oeuvres")).text();
    expect(oeuvres.indexOf("Les Rois fainéants</h3>")).toBeGreaterThan(0);
    expect(oeuvres.indexOf("Les Rois fainéants</h3>")).toBeLessThan(oeuvres.indexOf("Quelques recueils"));
    expect(oeuvres).toContain("Vincent Lisita</strong>");
    for (const img of ["integrale-vol-16.jpg", "rois-faineants.jpg"]) expect((await get(`/media/${img}`)).status).toBe(200);
  });
  test("discography and bibliographies: one card per entry, no underlined passages", async () => {
    const pages = { "/articles/34-sa-discographie-disponible": 34, "/bibliographie": 39, "/articles/17-bibliographie-de-ses-oeuvres": 12 };
    for (const [path, n] of Object.entries(pages)) {
      const body = await (await get(path)).text();
      expect(body.match(/<section(?: id="[^"]+")? class="fiche(?: fiche-book)?">/g)?.length).toBe(n);
      expect(body.match(/<h3 class="fiche-title">/g)?.length).toBe(n);
      if (path === "/bibliographie") {
        expect(body.match(/<div class="fiche-book-cover"><img\b/g)?.length).toBe(n);
        expect(body.match(/<p class="fiche-summary">[^<\s]/g)?.length).toBe(n);
      }
      if (!path.includes("17-")) expect(body).not.toMatch(/<u>|4ème de couverture/);
    }
  });
  test("discography: every entry has a collapsed track list, split by CD for box sets", async () => {
    const disco = await (await get("/articles/34-sa-discographie-disponible")).text();
    const panels = [...disco.matchAll(/<details class="fiche-tracks">([\s\S]*?)<\/details>/g)];
    expect(panels).toHaveLength(34);
    for (const [, panel] of panels) expect(panel).toMatch(/<ol>\s*<li>(?:<a\b[^>]*>)?[^<]+/);
    expect(panels[15]?.[1]?.match(/<h4>CD \d+<\/h4>/g)).toHaveLength(3);
    expect(panels[16]?.[1]?.match(/<h4>CD \d+<\/h4>/g)).toHaveLength(8);
    expect(panels[22]?.[1]?.match(/<li>/g)).toHaveLength(23);
  });
  test("discography links track titles to lyrics, including alternate names and medleys", async () => {
    const disco = await (await get("/articles/34-sa-discographie-disponible")).text();
    expect(disco).toMatch(/<li><a href="\/chansons\/revoir-paris">Retour à Paris<\/a>/);
    expect(disco).toContain('<li><a href="/textes/sur-le-yang-tse-kiang">Sur le yang tse kiang');
    expect(disco).toMatch(/<li><a href="\/chansons\/boum">Boum\s*!<\/a>\/<a href="\/chansons\/vous-etes-jolie">Vous êtes jolie<\/a>/);
    expect(disco).toMatch(/<li>Les Bœufs(?: <small|<\/li>)/);
    expect(disco).toContain("<li>Le diable au village</li>");
    for (const path of ["/chansons/revoir-paris", "/textes/sur-le-yang-tse-kiang"]) {
      const response = await get(path);
      expect(response.status).toBe(200);
      expect(await response.text()).toContain('class="lyrics" data-lyrics');
    }
  });
  test("discography shows recording years beside titles where documented", async () => {
    const disco = await (await get("/articles/34-sa-discographie-disponible")).text();
    const panels = [...disco.matchAll(/<details class="fiche-tracks">([\s\S]*?)<\/details>/g)];
    expect(panels[15]?.[1]).toContain('<a href="/chansons/helene">Hélène</a> <small class="fiche-recording-year">(1932)</small>');
    expect(panels[15]?.[1]).toContain('(v. 1935–1936)</small>');
    expect(panels[15]?.[1]).not.toContain('(2026)</small>');
    expect(panels[20]?.[1]).toContain('>Retour à Paris</a> <small class="fiche-recording-year">(1954)</small>');
    expect(panels[33]?.[1]).not.toContain('fiche-recording-year');
  });
  test("Intégrale: Vincent Lisita and Pascal Halbeher took over from Daniel Nevers", async () => {
    const disco = await (await get("/articles/34-sa-discographie-disponible")).text();
    expect(disco).toContain("puis par Vincent Lisita et Pascal Halbeher qui ont pris la relève");
    expect(disco).not.toContain("compte goutte");
  });
  test("home: the four references, authors of the most read; footer: contact and copyright", async () => {
    const home = await (await get("/")).text();
    for (const href of ["/articles/34-", "/articles/13-", "/bibliographie", "/articles/17-"]) expect(home).toMatch(new RegExp(`<nav class="references"[\\s\\S]*href="${href}`));
    const popular = home.slice(home.indexOf('class="popular"'), home.indexOf("</aside>", home.indexOf('class="popular"')));
    expect(popular).toContain("par ");
    expect(home).toContain('href="mailto:dominic@alvos.com"');
    expect(home).toContain("Code de la propriété intellectuelle");
    expect(home).not.toContain("brand-logo");
    expect(home).toContain("colophon-logo");
  });
  test("article previews use the dimensions of the current cover", () => {
    const mismatches = db.query(`
      SELECT a.id, a.cover_url FROM articles a JOIN media m ON m.url = a.cover_url
      WHERE m.width IS NOT NULL AND m.height IS NOT NULL
        AND (a.cover_width IS NOT m.width OR a.cover_height IS NOT m.height)
    `).all();
    expect(mismatches).toEqual([]);
  });
  test("frames baked into old images are clipped, clean covers are left alone", async () => {
    const disco = await (await get("/articles/34-sa-discographie-disponible")).text();
    expect(disco).toMatch(/<img style="clip-path:inset\([\d.]+% [\d.]+% [\d.]+% [\d.]+%\)" src="\/media\/rarete-inedits\.jpg"/);
    expect(disco).toMatch(/<img src="\/media\/discographie-integrale-1\.jpg"/);
  });
  test("article previews and introductions use the higher-resolution covers", async () => {
    const article = queries.articleById.get(161)!;
    expect(article.cover_url).toBe("/media/biblio-la-vie-qui-va-hd.jpg");
    expect(article.cover_width).toBe(1451);
    const body = await (await get(articleUrl(article))).text();
    expect(body).toMatch(/class="chapo">\s*<figure\b[^>]*>\s*<img\b[^>]*\ssrc="\/media\/biblio-la-vie-qui-va-hd\.jpg"/);
    expect(body).not.toContain('src="/media/vignette-cabu-trenet-livre.jpg"');
    const collection = queries.articleById.get(142)!;
    expect(collection.cover_width).toBe(800);
    const catalogue = await (await get(articleUrl(collection))).text();
    expect(catalogue.match(/class="fiche dvd-edition"/g)).toHaveLength(12);
    expect(catalogue).toContain('src="/media/dvd-la-vie-qui-va-hd.jpg"');
    expect(catalogue).toContain('src="/media/dvd-je-chante-gaumont.jpg"');
  });
  test("song names in articles are italicized and link to lyrics without changing quotations or film titles", async () => {
    const mer = await (await get("/articles/12-la-mer-danse-comme-un-pied")).text();
    expect(mer).toContain('<em class="song-title"><a href="/chansons/la-mer">La mer</a></em>');
    expect(mer).toContain('<em class="song-title"><a href="https://musee.sacem.fr/index.php/Detail/objects/23761">Terre !</a></em>');
    const sports = await (await get("/articles/97-sports-dimanche-1960")).text();
    expect(sports).toContain('<em class="song-title"><a href="/chansons/rome">Rome</a></em>');
    expect(sports).toMatch(/film intitulé[^<]*«\s*Je chante\s*»/);
    const recital = await (await get("/articles/109-je-chante")).text();
    expect(recital).toContain("« Je chante, je vais de ferme en château");
  });
  test("agenda: Nelson Monfort in Brussels, 29 November 2026", async () => {
    const body = await (await get("/agenda")).text();
    expect(body).toContain("Nelson Monfort raconte et chante Charles Trenet");
    expect(body).toContain("ya-d-la-joie-nelson-monfort.jpg");
    expect((await get("/media/ya-d-la-joie-nelson-monfort.jpg")).status).toBe(200);
  });
  test("no 'archive' outside the forum", async () => {
    const withoutEditorialContent = (html: string) => new HTMLRewriter()
      .on(".card-excerpt, .panel-day .quote, .panel-song .stanza, details", { element: (el) => void el.remove() })
      .transform(html).replace(/archives du forum/gi, "");
    for (const path of ["/", "/articles", "/a-propos", "/liens", "/agenda", "/textes"]) {
      expect(withoutEditorialContent(await (await get(path)).text())).not.toMatch(/archiv/i);
    }
    // The feature on this day quotes the Archives Nationales.
    const home = renderHome(new Date("2026-12-01T12:00:00Z"));
    expect(withoutEditorialContent(home)).not.toMatch(/archiv/i);
  });
  test("forum threads: distinct titles and DiscussionForumPosting", async () => {
    const titles = await Promise.all([2, 3].map(async (id) => {
      const t = db.query<{ slug: string }, [number]>("SELECT slug FROM threads WHERE id = ?").get(id)!;
      const body = await (await get(`/forum/sujet/${id}-${t.slug}`)).text();
      const ld = [...body.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]!));
      expect(ld.map((x) => x["@type"])).toEqual(expect.arrayContaining(["DiscussionForumPosting", "BreadcrumbList"]));
      const post = ld.find((x) => x["@type"] === "DiscussionForumPosting");
      expect(post.author.name).toBeTruthy();
      expect(post.text.length).toBeGreaterThan(10);
      return /<title>([^<]*)<\/title>/.exec(body)![1];
    }));
    expect(titles[0]).not.toBe(titles[1]);
  });
});

test("archived lyrics display on the main songs and are discoverable by alternate title", async () => {
  for (const slug of ["la-dame-au-piano", "les-filles-de-chez-nous"]) {
    const html = await (await get("/chansons/" + slug)).text();
    expect(html).toContain("data-lyrics>");
    expect(html).not.toContain("Pour répondre à Jeannette");
    expect(html).not.toContain("no-lyrics");
  }
  for (const [alias, target] of [
    ["une-dame-qui-joue-la-haut", "la-dame-au-piano"],
    ["lundi-au-lit", "bruits-de-paris-les-lundi-au-lit"],
    ["o-tropeiro", "dansa-copoeira-o-tropeiro"],
  ]) {
    expect(queries.songs.all().find(s => s.slug === alias)?.has_text).toBe(1);
    expect((await get("/chansons/" + alias)).headers.get("location")).toBe("/chansons/" + target);
  }
});

test("the Bourges video follows the festival report and waits for a click", async () => {
  const page = await (await get("/articles/137-1987-un-jubile-en-chansons-gentleman-trenet")).text();
  const reel = "https://www.facebook.com/reel/1491046972494862/";
  expect(page).toContain(`href="${reel}"`);
  expect(page).toContain(`data-reel="${reel}" hidden`);
  expect(page).not.toContain("<iframe");
  expect(page).toMatch(/Printemps de Bourges 1987<\/a>\.<\/p><figure class="bourges-video">/);
});

test("dated archive entries appear once on the correct day in Paris", async () => {
  const { default: archives } = await import("../content/ephemerides-archives.json");
  const calendar = queries.ephemerides.all();
  for (const [date, text] of Object.entries(archives)) {
    const instant = new Date(date + "T12:00:00Z");
    const rows = calendar.filter(e => e.day === instant.getUTCDate() && e.month === instant.getUTCMonth() + 1);
    expect(rows).toHaveLength(1);
    expect(rows[0]?.year).toBe(instant.getUTCFullYear());
    expect(rows[0]?.body_html).toBe(text);
    expect(renderHome(instant)).toContain(text);
  }
});
