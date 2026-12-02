import { cover } from "./additions.ts";

/** Editorial changes to articles inherited from the old site. */
export function reviseArticle(id: number, intro: string, body: string): [string, string] {
  if (id === 1) {
    body = body.replace(/<p>Antoine Mondor - <a href="http:\/\/www\.zoomrang\.com\/?"[^>]*>[^<]*<\/a><\/p>/i, "");
  }
  if (id === 2) {
    body = body.replaceAll(/http:\/\/www\.empereurs-romains\.net\/?/g, "https://www.empereurs-romains.com/");
  }
  if (id === 8) {
    intro = largerImage(intro, "coqcat.jpg", "coq-catalan.jpg", 500, 255);
    body = largerImage(body, "coqcat.jpg", "coq-catalan.jpg", 500, 255);
  }
  if (id === 18) {
    intro = largerImage(intro, "pochette.jpg", "poetes-rues.jpg", 265, 265);
    body = largerImage(body, "faistavie.gif", "fais-ta-vie.jpg", 265, 265);
  }
  if (id === 22) {
    const photo = cover("swing-troubadour-cover.jpg", "article-photo")
      .replace('alt=""', 'alt="Couverture de la partition Swing Troubadour, avec le portrait de Charles Trenet"');
    const text = intro.replace(/<img\b[^>]*\ssrc="\/media\/peppino\.jpg"[^>]*>/i, "");
    intro = `<figure class="article-figure">${photo}</figure>\n${text}`;
  }
  if (id === 42) {
    body = body.replace(/<p>\s*<a\b[^>]*\bhref="https?:\/\/spazioweb\.inwind\.it\/zenoni\/home\.htm"[^>]*>[^<]*<\/a>\s*<\/p>\s*$/i, "");
  }
  if (id === 44) {
    body = body.replace(/<p>\s*<a\b[^>]*\bhref="https?:\/\/www3\.sympatico\.ca\/gaston\.careau\/pourl\.html"[^>]*>[^\n]*?<\/a>\s*<\/p>\s*$/i, "");
  }
  if (id === 47) {
    const photo = cover("le-dernier-troubadour-partition.jpg", "article-photo")
      .replace('<img ', '<img style="clip-path:polygon(8.7% 6.7%, 89.2% 9.5%, 100% 58%, 100% 96.8%, 2% 98.8%, 2% 95.7%, 3.2% 95.7%);rotate:-2deg" ')
      .replace('alt=""', 'alt="Portrait de Charles Trenet sur la couverture orange de la partition Le dernier troubadour"');
    const figure = `<figure class="article-figure">${photo}<figcaption>La partition du <em>Dernier Troubadour</em>, publiée aux éditions Raoul Breton.</figcaption></figure>`;
    body = body.replace("qu’il enregistrera en 1947.</p>", `qu’il enregistrera en 1947.</p>\n${figure}`);
  }
  if (id === 52) {
    body = body.replace(/<p>Les citations reprises dans cet article sont puisées dans [^\n]*?<\/p>/, "");
  }
  if (id === 135) {
    intro = intro.replace(/<p>ENTENDRE la voix de l'auteur réciter [^\n]*?<\/p>/, "");
  }
  if (id === 13) {
    if (intro.includes("<p>FILMOGRAPHIE</p>")) {
      const [lead, films] = filmography(intro);
      [intro, body] = [lead, `${films}\n${body}`];
    } else {
      const [lead, films] = filmography(body);
      [intro, body] = [intro.replace(/<\/?u>/g, ""), `${lead}\n${films}`];
    }
  }
  return [intro.trim(), body.trim()];
}

/** Swap a legacy thumbnail for an existing, larger copy of the same illustration. */
function largerImage(html: string, from: string, to: string, width: number, height: number): string {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = `src="/media/${from}"`;
    if (!tag.includes(src)) return tag;
    return tag.replace(src, `src="/media/${to}"`)
      .replace(/\sstyle="[^"]*"/, "")
      .replace(' class="inline-img"', "")
      .replace(/width="\d+"/, `width="${width}"`)
      .replace(/height="\d+"/, `height="${height}"`);
  });
}

function filmography(html: string): [string, string] {
  const marker = "<p>FILMOGRAPHIE</p>";
  const [intro, listing] = html.replace(/<\/?u>/g, "").split(marker);
  if (listing === undefined) throw new Error("Filmography: heading not found");

  const entries = listing.trim().split(/<hr\s*\/?>/).map((film) => film.trim()).filter(Boolean);
  return [intro!.trim(), `<div class="filmography">
<h2>Filmographie</h2>
${entries.map(filmEntry).join("\n")}
</div>`];
}

function filmEntry(film: string): string {
  const heading = /^<p>([^<]+?)\s*<br\s*\/?>/.exec(film);
  if (!heading) throw new Error("Filmography: film title not found");

  const content = film.slice(heading[0].length);
  const creditsStart = content.indexOf("<strong>FICHE TECHNIQUE</strong>");
  const synopsisStart = content.search(/<p>\s*<em>Résumé de l'intrigue\s*:/);
  if (creditsStart < 0 || synopsisStart < creditsStart) throw new Error(`Filmography: incomplete entry for ${heading[1]}`);

  const images = /<img\b[^>]*>/g;
  const gallery = (fragment: string) => {
    const tags = fragment.match(images)?.map((tag) => tag.replace(/\sclass="[^"]*"/, ""));
    return tags ? `<div class="film-gallery">${tags.join("")}</div>` : "";
  };
  const credits = `<p>${content.slice(creditsStart, synopsisStart).replace(images, "")}`;
  const synopsis = content.slice(synopsisStart).replace(images, "").replace(/<p>(?:\s|<br\s*\/?>)*<\/p>/g, "");
  return `<section class="film">
<h3>${heading[1]}</h3>
${gallery(content.slice(0, creditsStart))}
<div class="film-credits">${credits.trim()}</div>
${synopsis.trim()}
${gallery(content.slice(creditsStart))}
</section>`;
}
