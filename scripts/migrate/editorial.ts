/** Editorial changes to articles inherited from the old site. */
export function reviseArticle(id: number, intro: string, body: string): [string, string] {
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
