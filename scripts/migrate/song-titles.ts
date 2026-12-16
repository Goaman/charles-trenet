import corrections from "../../content/article-song-titles.json";

type Field = "intro" | "body";
type Correction = [before: string, after: string];
type ArticleCorrections = [id: number, field: Field, edits: Correction[]];
const byArticle = new Map(
  (corrections as ArticleCorrections[]).map(([id, field, edits]) => [`${id}:${field}`, edits]),
);

/** Apply the title edits in their editorial context, without matching prose globally. */
export function applyArticleSongTitles(id: number, field: Field, source: string): string {
  if (id === 133 && field === "body") return album1981SongTitles(source);
  if (id === 136 && field === "body") return rondPointSongTitles(source);
  if (id === 137 && field === "body") return jubilee1987SongTitles(source);
  if (id === 138 && field === "body") return hommage2001SongTitles(source);
  if (id === 141) return chatelet1988SongTitles(field, source);
  if (id === 143) return sevranSongTitles(field, source);
  if (id === 144 && field === "intro") return emphasizeSongLinks(source
    .replace("PRINTEMPS A PARIS (1957)", "<cite>Printemps à Paris</cite> (1957)")
    .replace("le titre éponyme", 'la chanson <a href="/chansons/printemps-a-paris">Printemps à Paris</a>'));
  if (id === 145) return legrandSongTitles(field, source);
  if (id === 146) return palaisCongresSongTitles(field, source);
  if ((id === 122 || id === 124) && field === "body") return emphasizeSongLinks(source);
  if (id === 123) return emphasizeSongLinks(source);
  if (id === 150 && field === "body") return adieuPoeteSongTitles(source);
  if (id === 152 && field === "body") return narbonneMonAmieSongTitles(source);
  if (id === 153) return revuePresse1964SongTitles(field, source);
  if (id === 154) return bastille1993SongTitles(field, source);
  if (id === 156 && field === "body") return palais1993SongTitles(source);
  if (id === 157 && field === "body") return nuitDuJouetSongTitles(source);
  if (id === 158 && field === "body") return distinctionsSongTitles(source);
  if (id === 159 && field === "body") return pleyelSongTitles(source);
  if (id === 160 && field === "body") return emphasizeSongLinks(source
    .replace(/(<\/a><\/em>) ([.,])/g, "$1$2")
    .replace(/(<figcaption>Premier feuillet du manuscrit )« Écoutez Radio Vocation », qui reprend le refrain de Y’a d’la joie\./,
      '$1<em class="song-title">Écoutez Radio Vocation</em>, qui reprend le refrain de <a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a>.'));
  const edits = byArticle.get(`${id}:${field}`);
  if (!edits) {
    if (id === 120) return alhambraSongTitles(field, source);
    if (id === 162) return liveInParisSongTitles(source);
    return source;
  }

  const located = edits.flatMap(([before, after]) => {
    const start = source.indexOf(before);
    if (start < 0 || source.indexOf(before, start + 1) >= 0) return [];
    return [{ start, end: start + before.length, after }];
  }).sort((a, b) => a.start - b.start);

  const segments: string[] = [];
  let end = 0;
  for (const edit of located) {
    if (edit.start < end) continue;
    segments.push(source.slice(end, edit.start), edit.after);
    end = edit.end;
  }
  const result = segments.join("") + source.slice(end);
  if (id === 142 && field === "body") return dvdSongTitles(result);
  if (id === 162) return liveInParisSongTitles(result);
  if (id === 57 && field === "body") return integrale6SongTitles(result);
  if (id === 58 && field === "body") return lesMotsDeTrenetSongTitles(result);
  if (id === 92 && field === "body") return integrale9SongTitles(result);
  if (id === 139 && field === "body") return retablirUneVeriteSongTitles(result);
  if (id === 112 && field === "body") return seraphinSongTitles(result);
  if (id === 111 && field === "body") return cirqueRoyalSongTitles(result);
  if (id === 103 && field === "body") return chansonsSansEpoque(result);
  if (id === 119 && field === "body") return olympiaEarlySongTitles(result);
  if (id === 120) return alhambraSongTitles(field, result);
  if (id === 121) return etoile1961SongTitles(field, result);
  if (id === 125 && field === "body") return bobinoSongTitles(result);
  if (id === 126) return theatreDeLaVilleSongTitles(field, result);
  if (id === 129 && field === "body") return olympia1971SongTitles(result);
  if (id === 131 && field === "body") return olympia1975SongTitles(result);
  return result;
}

export function dvdSongTitles(html: string): string {
  const song = (title: string, slug?: string) =>
    `<em class="song-title">${slug ? `<a href="/chansons/${slug}">${title}</a>` : title}</em>`;

  function track(line: string): string {
    const parts = /^(.+?) (?:-|:) (.+)$/.exec(line);
    if (!parts) return line;
    const [, artist, title] = parts;
    const label = title === "Revoir Paris" ? song(title, "revoir-paris")
      : title!.startsWith("<em") ? title : song(title!);
    return `${artist} – ${label}`;
  }

  function program(text: string): string {
    const items = text.replace(/<\/?strong>/g, "").replace(/"$/, "")
      .split(/\d{1,2}(?:- |\. | - )/).slice(1)
      .map(line => track(line.trim().replace(/,$/, "")));
    return `<details><summary>Programme</summary><ol><li>${items.join("</li><li>")}</li></ol></details>`;
  }

  return html
    .replace("Revoir Pars /", song("Revoir Paris", "revoir-paris") + " /")
    .replace("C'est un jardin extraordinaire /", song("Le jardin extraordinaire", "le-jardin-extraordinaire") + " /")
    .replace("Le Jardinier qui boite /", song("Le jardinier qui boite") + " /")
    .replace("nom</a></em> ? / Dors petit frère /", "nom ?</a></em> / " + song("Dors petit frère") + " /")
    .replace(/«\s*Fanfan\s*»/, song("Fanfan"))
    .replace("</em>-, ensuite", "</em>, ensuite")
    .replace(/(Télé-chansons, volume 5<\/h3>[\s\S]*?<h4>Présentation<\/h4>\s*)<p>[^]*?<\/p>/,
      `$1<p>Charles Trenet interprète ${song("Route nationale 7", "route-nationale-7")} en seizième position.</p>
<p><a href="https://www.fnac.com/a3583725/Tele-chansons-Volume-5-DVD-Zone-2">Les 25 titres du volume 5 sur le site de la Fnac</a></p>`)
    .replace("l'époque.Tous", "l'époque. Tous")
    .replace(/<br>(<strong>1- Charles Trenet[^]*?25- Les Trois MENESTRELS)<\/p>/,
      (_, list) => "</p>" + program(list + " - Tango de l’assassin"))
    .replace(/ (1\. Line RENAUD[^]*?25\. Claude LUTER[^<]*)<\/p>/, (_, list) => "</p>" + program(list))
    .replace(/<p>(01 - [^]*?25 - Generique de Fin\.)<\/p>/, (_, list: string) => program(list
      .replace("La Sardane", song("La jolie sardane", "la-jolie-sardane"))
      .replace("Y'a de la Joie !", song("Y’a d’la joie !", "y-a-d-la-joie"))
      .replace("Generique de Fin.", "Générique de fin")))
    .replace("Jean Sablon Le petit chemin", "Jean Sablon - Le petit chemin")
    .replace("Barbara La rue Quincampois", "Barbara - La rue Quincampois")
    .replace(/<p><strong>((?:Bonus volume|Volume) [12][^<]*)<\/strong><br>(.*?)<\/p>/g,
      (_, heading, lines: string) => {
        const items = lines.split("<br>").map(line => line === "C’est vous" ? song(line) : track(line));
        return `<details><summary>${heading}</summary><ul><li>${items.join("</li><li>")}</li></ul></details>`;
      });
}

function cirqueRoyalSongTitles(html: string): string {
  const song = (slug: string, label: string) => '<a href="/chansons/' + slug + '">' + label + '</a>';
  const terms: [RegExp, string, string][] = [
    [/<em>Boum<\/em>|<a href="\/chansons\/boum">Boum(?:\s*!| !)?<\/a>/g, "boum", "Boum !"],
    [/<em>La mer<\/em>|La mer(?=…<\/em> On pourrait)/g, "la-mer", "La mer"],
    [/<em>L’âme des poètes<\/em>|L’âme des poètes(?=, pour ne citer)/g, "l-ame-des-poetes", "L’âme des poètes"],
    [/<em>Route enchantée<\/em>/, "la-route-enchantee", "Route enchantée"],
    [/« Un coin de rue »/, "coin-de-rue", "Un coin de rue"],
    [/<em>Les enfants s’ennuient le dimanche<\/em>/, "les-enfants-s-ennuient-le-dimanche", "Les enfants s’ennuient le dimanche"],
    [/<em>Vous oubliez votre cheval<\/em>/, "vous-oubliez-votre-cheval", "Vous oubliez votre cheval"],
    [/<em>Temperamentale\s*<\/em>/, "temperamentale", "Tempéramentale"],
    [/<em>Mes jeunes année<\/em>s/, "mes-jeunes-annees", "Mes jeunes années"],
  ];
  let formatted = html
    .replace(/<em>Boum ! (?=« Inexpliquée)/, song("boum", "Boum !") + " <em>")
    .replace(/<em>Y a d’la joie\.(?= \(N\.D\.L)/, song("y-a-d-la-joie", "Y’a d’la joie") + ". <em>")
    .replace(/<em>(<a href="\/chansons\/j-ai-ta-main">[\s\S]*?La mer…)<\/em>(?= On pourrait)/, "$1")
    .replace(/La mer…(?= On pourrait)/, song("la-mer", "La mer") + "…")
    .replace("<figcaption>Partition de Que reste-t-il de nos amours ?", "<figcaption>Partition de "
      + song("que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"))
    .replace("<figcaption>Partition de Mes jeunes années", "<figcaption>Partition de " + song("mes-jeunes-annees", "Mes jeunes années"))
    .replace(/<em class="song-title">Juste pour rire<\/em>/, "<cite>Juste pour rire</cite>")
    .replace(/<em>Sous le lit de Lily, Le bonheur ne passe qu’une fois, Ma pauvre chanson, Une noix\.\.\.<\/em>/,
      '<em class="song-title">Sous le lit de Lily</em>, ' + song("le-bonheur-ne-passe-qu-une-fois", "Le bonheur ne passe qu’une fois")
      + ", " + song("ma-pauvre-chanson", "Ma pauvre chanson") + ", " + song("une-noix", "Une noix") + "…");
  for (const [pattern, slug, label] of terms) {
    formatted = formatted.replace(pattern, song(slug, label));
  }
  return emphasizeSongLinks(formatted);
}

function seraphinSongTitles(html: string): string {
  const song = (slug: string, label: string) => '<a href="/chansons/' + slug + '">' + label + '</a>';
  let linked = html;
  for (const [slug, title] of [
    ["les-oiseaux-de-paris", "Les oiseaux de Paris"],
    ["un-rien-me-fait-chanter", "Un rien me fait chanter"],
  ] as const) {
    if (!linked.includes('href="/chansons/' + slug + '"')) linked = linked.replace(title, song(slug, title));
  }
  linked = linked
    .replace(/<a href="\/chansons\/la-mer">La Mer<\/a>|La mer(?=<em> et celui du|\.\.\.<em> et aussi)|La Mer(?=<em> reste un moment)/g, song("la-mer", "La mer"))
    .replace(/Piano de la plage(?=<em>\. J’étais)/, song("le-piano-de-la-plage", "Piano de la plage"))
    .replace(/Ce disque des Oiseaux de Paris(?=<em> dont)/, "Ce disque des " + song("les-oiseaux-de-paris", "Oiseaux de Paris"))
    .replace(/Je chante(?=\. <em><br>Le final)/, song("je-chante", "Je chante"))
    .replace(/<em class="song-title">Qu’est devenue la Madelon<\/em>/, song("qu-est-devenue-la-madelon", "Qu’est devenue la Madelon ?"))
    .replace(/<a href="\/chansons\/boum">Boum<\/a>/, song("boum", "Boum !"))
    .replace(/«\s*Le grand monsieur blond\s*»/i, '<em class="song-title">Le grand monsieur blond</em>')
    .replace(/<em class="song-title"><a href="\/chansons\/france-dimanche">France dimanche<\/a><\/em>|France-Dimanche/, "<cite>France Dimanche</cite>")
    .replace(/La romance de Paris(?=<em>\s*; un grand théâtre)/, "<cite>La Romance de Paris</cite>");
  return emphasizeSongLinks(linked);
}

function retablirUneVeriteSongTitles(html: string): string {
  const song = (title: string, slug?: string) =>
    '<em class="song-title">' + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + '</em>';
  const catalogue: Record<string, string> = {
    "Sacré farceur": "sacre-farceur",
    "La bonne planète": "la-bonne-planete",
    "Qu’est devenue la Madelon ?": "qu-est-devenue-la-madelon",
    "Les soldats": "les-soldats",
    "Si loin de ton amour": "si-loin-de-ton-amour",
    "Ma pauvre chanson": "ma-pauvre-chanson",
    "Merci Paris": "merci-paris",
  };
  const tracks = (list: string) => '<ul class="archive-song-list">' + list.split(/,\s*/).map((item) => {
    const linked = /<a href="\/chansons\/([^"]+)">([^<]+)<\/a>/.exec(item);
    const title = (linked?.[2] ?? item).trim().replace(/^["«]\s*|\s*["»]$/g, "").replace("L’epicière", "L’épicière");
    return "<li>" + song(title, linked?.[1] ?? catalogue[title]) + "</li>";
  }).join("") + "</ul>";
  return html
    .replace(/["«]?\s*(?:<a href="\/chansons\/la-mer">)?(?:<em class="song-title">)?La [Mm]er(?:<\/em>)?(?:<\/a>)?\s*(?:''|["»])?\s+(?=obtint)/,
      " " + song("La mer", "la-mer") + " ")
    .replace(/["«]\s*(Les feuilles mortes|Milord)\s*["»]/g, (_, title: string) => song(title))
    .replace(/<p>En plus, il enregistrerait pas mal de chansons, pour Pathé Marconi\s*:\s*<em>([\s\S]*?)\.{3}\s*et les chansons du feuilleton télévisé[^<]*<\/em><\/p>/i,
      (_, list: string) => "<h2>Les enregistrements des années 1960</h2>\n<h3>Pathé Marconi</h3>\n" + tracks(list)
        + "\n<p>S’y ajoutent les chansons du feuilleton télévisé <cite>Les vacances de Poly</cite>.</p>")
    .replace(/<p>Pour Barclay\s*:\s*<em>\s*([\s\S]*?)\s*\.{3}\s*<\/em>j'en passe et des meilleurs\.<\/p>/i,
      (_, list: string) => "<h3>Barclay</h3>\n" + tracks(list) + "\n<p>J’en passe et des meilleurs.</p>");
}

function chansonsSansEpoque(html: string): string {
  const song = (title: string, slug?: string) =>
    '<em class="song-title">' + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + '</em>';
  const entries: [string, string, string?][] = [
    ["Ma pauvre chanson", "Ma pauvre chanson", "ma-pauvre-chanson"],
    ["Ah quand l’amour", "Ah ! quand l’amour", "ah-quand-l-amour"],
    ["L’epicière", "L’épicière", "l-epiciere"],
    ["Vous qui me quittez", "Vous qui me quittez", "vous-qui-me-quittez"],
    ["Cow-boy mon ami", "Cowboy mon ami", "cowboy-mon-ami"],
    ["Lettre à Poly", "Lettre à Poly", "lettre-a-poly"],
    ["Mourir au printemps", "Mourir au printemps", "mourir-au-printemps"],
    ["Quand nous irons en vacances", "Quand nous irons en vacances", "quand-nous-irons-en-vacances"],
    ["La situation de Tartempion", "La situation de Tartempion"],
    ["Sous le lit de Lily", "Sous le lit de Lily"],
    ["Le violon du diable", "Le violon du diable", "le-violon-du-diable"],
    ["La minou, la Cançon, la Baya", "La minou, la Cançon, la Baya", "la-minou-la-cancon-la-baya"],
    ["Si le bon vent", "Si le bon vent", "si-le-bon-vent"],
    ["Sérénade portugaise", "Sérénade portugaise", "serenade-portugaise"],
    ["Les feux de la Saint Jean", "Les feux de la Saint-Jean", "les-feux-de-la-saint-jean"],
    ["Le diable au village", "Le diable au village", "le-diable-au-village"],
    ["Quartier latin", "Quartier latin", "quartier-latin"],
    ["La terre est une grosse boule", "La terre est une grosse boule", "la-terre-est-une-grosse-boule"],
    ["Espoir", "Espoir", "espoir"],
    ["Arc en ciel", "Arc-en-ciel"],
    ["Rachel", "Rachel", "rachel-dans-ta-maison"],
    ["Fils de la femme poisson", "Le fils de la femme poisson", "le-fils-de-la-femme-poisson"],
    ["Chanson du joli feu de bois", "La chanson du joli feu de bois", "la-chanson-du-joli-feu-de-bois"],
    ["Valse des amours passés", "Valse des amours passées", "la-valse-des-amours-passees"],
    ["En tournée", "En tournée", "en-tournee"],
    ["Les soldats", "Les soldats", "les-soldats"],
    ["La petite Didi", "La petite Didi", "la-p-tite-didi"],
  ];
  const byTitle = new Map(entries.map(([source, title, slug]) => [source, song(title, slug)]));
  const formatted = html
    .replace(/(?:<em class="song-title">)?<a href="\/chansons\/([^"]+)">([^<]+)<\/a>(<\/em>)?/g,
      (original, slug: string, title: string, closing: string | undefined) => {
        const wording = slug === "la-mer" ? "La mer" : title;
        const formattedTitle = byTitle.get(wording) ?? song(wording, slug);
        return closing && !original.startsWith("<em") ? formattedTitle + closing : formattedTitle;
      })
    .replace(/<em class="song-title">([^<]+)<\/em>|[«"]\s*([^«»"<]+?)\s*[»"]|<li>([^<]+)<\/li>/g,
      (original, italic: string | undefined, quoted: string | undefined, listed: string | undefined) => {
        const title = byTitle.get((italic ?? quoted ?? listed ?? "").trim());
        return title ? (listed ? "<li>" + title + "</li>" : title) : original;
      })
    .replace(/(réunissant |en son temps |s’appelle )(Ma pauvre chanson|Sérénade portugaise|Lettre à Poly)(?=[ ,.<])/g,
      (original, prefix: string, title: string) => prefix + (byTitle.get(title) ?? original))
    .replace(/de <em class="song-title"><a href="\/chansons\/ah-quand-l-amour">([^<]+)<\/a><\/em>… »/g,
      (_, title: string) => "de " + song(title, "ah-quand-l-amour") + "…")
    .replace(/du (<em class="song-title"><a href="\/chansons\/le-fils-de-la-femme-poisson">Le fils)/, "de $1");
  return formatted;
}

function integrale9SongTitles(html: string): string {
  const song = (title: string, slug?: string) =>
    '<em class="song-title">' + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + '</em>';
  const list: [RegExp, string, string?][] = [
    [/^Printemps à Rio$/i, "Printemps à Rio", "printemps-a-rio"],
    [/^La mer$/i, "La mer", "la-mer"],
    [/^O Mar$/i, "O mar"],
    [/^[ÔO] tropeiro$/i, "O tropeiro", "o-tropeiro"],
    [/^Le bout du monde$/i, "Le bout du monde", "le-bout-du-monde"],
    [/^Quand on est jeune$/i, "Quand on est jeune", "quand-on-est-jeune"],
    [/^(?:La )?Chanson des amoureux$/i, "La chanson des amoureux", "la-chanson-des-amoureux"],
    [/^Amour, amour$/i, "Amour, amour", "amour-amour"],
    [/^De la fenêtre d['’]en haut$/i, "De la fenêtre d’en haut", "de-la-fenetre-d-en-haut"],
    [/^La jolie sardane$/i, "La jolie sardane", "la-jolie-sardane"],
    [/^Y[’']?a d['’]la joie\s*!?$/i, "Y’a d’la joie", "y-a-d-la-joie"],
    [/^J['’]ai ta main$/i, "J’ai ta main", "j-ai-ta-main"],
    [/^En ce temps-là$/i, "En ce temps-là", "en-ce-temps-la"],
    [/^Bouquet de joie$/i, "Bouquet de joie", "bouquet-de-joie"],
    [/^Quand un bateau blanc$/i, "Quand un bateau blanc", "quand-un-bateau-blanc"],
    [/^En avril à Paris$/i, "En avril à Paris", "en-avril-a-paris"],
    [/^Valse de[s]? amours passées$/i, "Valse des amours passées", "la-valse-des-amours-passees"],
    [/^Font[ -]Romeu$/i, "Font-Romeu", "font-romeu"],
    [/^En Seine et [O0]ise$/i, "En Seine-et-Oise", "en-seine-et-oise"],
    [/^Le cœur de Paris$/i, "Le cœur de Paris", "le-coeur-de-paris"],
    [/^La romance de Paris$/i, "La romance de Paris", "la-romance-de-paris"],
    [/^Simple et tendre$/i, "Simple et tendre", "simple-et-tendre"],
    [/^Je marche au bord de l['’]eau$/i, "Je marche au bord de l’eau", "je-marche-au-bord-de-l-eau"],
    [/^Où vas-tu chaque nuit\s*\?$/i, "Où vas-tu chaque nuit ?", "ou-vas-tu-chaque-nuit"],
    [/^Madame la pluie$/i, "Madame la pluie", "madame-la-pluie"],
    [/^Chanson pour Noël$/i, "Chanson pour Noël", "chanson-pour-noel"],
    [/^Les olivettes$/i, "Les olivettes", "les-olivettes"],
    [/^Si le bon vent$/i, "Si le bon vent", "si-le-bon-vent"],
    [/^Adieu mes beaux rivages$/i, "Adieu mes beaux rivages", "adieu-mes-beaux-rivages"],
    [/^Pavane des patronages$/i, "Pavane des patronages"],
    [/^(?:La )?Folle complainte$/i, "La folle complainte", "la-folle-complainte"],
    [/^Mes jeunes années$/i, "Mes jeunes années", "mes-jeunes-annees"],
  ];
  const formatTitle = (wording: string) => {
    const match = list.find(([pattern]) => pattern.test(wording.trim()));
    return match ? song(match[1], match[2]) : null;
  };
  const formattedQuotes = html.replace(/<blockquote class="livret-quote">[\s\S]*?<\/blockquote>/g, (quote) =>
    quote
      .replace(/<em>([^<]+)<\/em>/g, (original, wording: string) => {
        if (wording === "en ce temps-là") return original;
        if (wording === "O Mar-là") return song("O mar") + "-là";
        const single = formatTitle(wording);
        if (single) return single;
        const titles = wording.split(/,\s*/);
        if (titles.length === 1) return original;
        const formatted = titles.map((title) => {
          const editorialOmission = title.match(/\s+\(\.\.\.\)$/)?.[0] ?? "";
          const titleHtml = formatTitle(title.slice(0, title.length - editorialOmission.length));
          return titleHtml && titleHtml + editorialOmission;
        });
        return formatted.every(Boolean) ? formatted.join(", ") : original;
      })
      .replace("cette Joie de vivre", "cette émission <cite>Joie de vivre</cite>"));

  return formattedQuotes.replace(/<p>1\s*[-–]\s*O mar[\s\S]*?<\/p>\s*<p>1\s*[-–][\s\S]*?<\/p>/i, (tracks) => {
    const discs = (tracks.match(/<p>[\s\S]*?<\/p>/g) ?? []).map((disc, index) => {
      const entries = disc.slice(3, -4).split(/<br\s*\/?>/).map((line) => {
        const track = line.replace(/^\d+\s*[-–]\s*/, "").trim()
          .replace(/^O mar,\s*la mer\s*Carioca et son orchestre\s*[–-]\s*Safira$/i,
            song("O mar") + " (" + song("La mer", "la-mer") + ") – Carioca et son orchestre, chant de Safira")
          .replace(/Charles Trenet Charles\b/, "Charles Trenet")
          .replace(/Charles trénet imite/i, "Charles Trenet imite")
          .replace(/La joie de vivre de Charles Trenet - partie (\d+)/i, "<cite>La joie de vivre de Charles Trenet</cite>, partie $1");
        // Keep the original grouping of the medleys and their performer credits.
        const titleEdits = track
          .replace(/<em class="song-title">([^<]+)<\/em>/g, (original, title: string) => formatTitle(title) ?? original)
          .replace(/^([^<]+?)(?= [-–] |$)/, (title) => formatTitle(title) ?? title)
          .replace(/\/ (Mes jeunes années|La mer)(?= \/| [-–] )/g, (original, title: string) => "/ " + (formatTitle(title) ?? title))
          .replace(/Jack Hélian/g, "Jacques Hélian");
        return "<li>" + titleEdits + "</li>";
      });
      return "<section><h3>CD " + (index + 1) + "</h3><ol>" + entries.join("\n") + "</ol></section>";
    });
    return '<h2>Les pistes du coffret</h2>\n<div class="fiche-tracks"><div class="fiche-tracklists">' + discs.join("\n") + "</div></div>";
  });
}

function integrale6SongTitles(html: string): string {
  const song = (title: string, slug?: string) =>
    `<em class="song-title">${slug ? `<a href="/chansons/${slug}">${title}</a>` : title}</em>`;
  return html
    .replace(/<em>(?:"|&quot;)L'âme des poètes(?:"|&quot;)<\/em>/, "<em>L’âme des poètes</em>")
    .replace(/<p>• Carillon[\s\S]*?<\/p>/, (paragraph) => {
      const tracks = paragraph
        .replace("Carillon d'Avranche", "Carillon d’Avranches")
        .replace("Grapelli", "Grappelli")
        .replace("Aglaé", "Aglaë")
        .replace("BEYOND THE SEA (LA MER)", `${song("Beyond the Sea")} (${song("La mer", "la-mer")})`)
        .replace(": LA MER", `: ${song("La mer", "la-mer")}`)
        .replace("JARDINS DU MOIS DE MAI", song("Jardin du mois de mai", "jardin-du-mois-de-mai"))
        .replace("FORMIDABLE", song("Formidable", "formidable"))
        .replace("COQUELICOT", song("Coquelicot", "coquelicot"))
        .replace(">Eve</a>", ">Ève</a>")
        .replace("DERNIER TROUBADOUR", song("Le dernier troubadour", "le-dernier-troubadour"))
        .replace("L’HÉRITAGE INFERNAL", song("L’héritage infernal"))
        .replace("MES JEUNES ANNÉES", song("Mes jeunes années", "mes-jeunes-annees"))
        .replace("MÉNILMONTANT", song("Ménilmontant", "menilmontant"))
        .replace("(Dada-Gogo-Bébert)", `(${song("Dada-gogo-bébert", "le-roi-dagobert")})`)
        .replace(">Ohé Paris</a>", ">Ohé ! Paris</a>")
        .replace("HELLO PARIS (REVOIR PARIS) - in English",
          `${song("Hello Paris")} (${song("Revoir Paris", "revoir-paris")}, en anglais)<br>• ${song("The Royal Polka")} (${song("La polka du roi", "la-polka-du-roi")}, en anglais)`)
        .replace("GRAND’MAMA, IT’S NEW YORK - in English",
          `${song("Grand’mama, It’s New York")} (${song("Grand-maman, c’est New York", "grand-maman-c-est-new-york")}, en anglais)`)
        .replace("HOLDING HANDS (J’AI TA MAIN) - in English", `${song("Holding Hands")} (${song("J’ai ta main", "j-ai-ta-main")}, en anglais)`)
        .replace("DOUCE FRANCE", song("Douce France", "douce-france"))
        .replace("POT-POURRI D’ANCIENS SUCCÈS", "Pot-pourri d’anciens succès")
        .replace("Ah ! Dis, Ah ! Bonjour", song("Ah, dis, ah, dis, ah, bonjour !", "ah-dis-ah-dis-ah-bonjour"))
        .replace("Chanson du joli Feu de Bois", song("La chanson du joli feu de bois", "la-chanson-du-joli-feu-de-bois"))
        .replace("/<em", "/ <em")
        .replace("Y’a d’la joie</a></em> !", "Y’a d’la joie !</a></em>")
        .replace("Où irons-nous dimanche prochain</a></em> ?", "Où irons-nous dimanche prochain ?</a></em>")
        .replace("MA MAISON", song("Ma maison", "ma-maison"))
        .slice(3, -4).split(/(?:<br\s*\/?>\s*)?•\s*/).filter(Boolean);
      const discs = [tracks.slice(0, 24), tracks.slice(24)];
      const lists = discs.map((disc, index) => {
        const items = disc.map((track) => `<li>${track.trim()}</li>`).join("");
        return `<section><h3>CD ${index + 1}</h3><ol>${items}</ol></section>`;
      });
      return `<div class="fiche-tracks"><div class="fiche-tracklists">${lists.join("")}</div></div>`;
    });
}

function lesMotsDeTrenetSongTitles(html: string): string {
  const songList = (fragment: string) => {
    const entries = fragment
      .replace(/<\/?em\b[^>]*>/g, "")
      .replace(/<br\s*\/?>\s*<\/a>/g, "</a><br>")
      .replace(/\s+<\/a>/g, "</a>")
      .replace(/<\/a>\s*(?=\()/g, "</a> ")
      .split(/<br\s*\/?>/);
    const items = entries.map((entry) => {
      const titles = emphasizeSongLinks(entry.trim())
        .replace(/<a href="\/textes\/[^"]+">[^<]+<\/a>/g, "<em>$&</em>");
      return `<li>${titles}</li>`;
    });
    return `<ul>${items.join("")}</ul>`;
  };
  return html
    .replace(/<em>Les oiseaux me donnent envie de chanter<\/em>/i,
      '<em class="song-title"><a href="/chansons/les-oiseaux-me-donnent-envie-de-chanter">Les oiseaux me donnent envie de chanter</a></em>')
    .replace(/<em>\s*je n'ai pas aimé la mort\s*<\/em>\s*<a href="\/chansons\/la-folle-complainte">\s*<em>\s*\(La folle complainte\)\s*<\/em>\s*<\/a>/i,
      '« je n’ai pas aimé la mort » (<em class="song-title"><a href="/chansons/la-folle-complainte">La folle complainte</a></em>)')
    .replace(/<p>(<em>Mourir au printemps[\s\S]*?)<\/p>/i,
      (_paragraph, titles: string) => songList(titles.replace("Mourir au printemps", '<a href="/chansons/mourir-au-printemps">Mourir au printemps</a>')))
    .replace(/<p>(<a href="\/chansons\/je-chante">[\s\S]*?)<br>\s*\.{3}\s*<br>([^<]+)<\/p>/i,
      (_paragraph, titles: string, closing: string) => songList(titles
        .replace("Histoire d'un monsieur", "L’histoire d’un monsieur")
        .replace(/(<a href="\/chansons\/sans-famille">)<em>Scène de famille<\/em>\s*<\/a>/i, "$1Sans famille (Scène de famille)</a>")
        .replace(/\(un japonais tué\)/, "(un Japonais tué)")) + `<p>${closing}</p>`)
    .replace(/<a href="\/chansons\/si-tu-vas-a-paris">\s*<em>Si tu vas à Paris<\/em>\s*<\/a>/i,
      (link) => emphasizeSongLinks(link.replace(/<\/?em>/g, "").replace(/\s+<\/a>/, "</a>")));
}

function olympiaEarlySongTitles(html: string): string {
  const song = (slug: string, title: string) => '<a href="/chansons/' + slug + '">' + title + '</a>';
  const unlinked = (title: string) => '<em class="song-title">' + title + '</em>';
  return emphasizeSongLinks(html
    .replace(/<em>«\s*Un Parisien à New York\s*»<\/em>/i, unlinked("Un Parisien à New York"))
    .replace(/<em>(<a href="\/chansons\/ou-sont-ils-donc">[\s\S]*?Rien qu’une chanson),<\/em>/,
      (_, titles: string) => titles.replace(">Où sont-ils donc<", ">Où sont-ils donc ?<")
        .replace("Rien qu’une chanson", song("rien-qu-une-chanson", "Rien qu’une chanson")) + ",")
    .replace(/<em>Le ciel\.<\/em>/i, unlinked("Le ciel") + ".")
    .replace(/<em class="song-title">Les coupeurs de bois<\/em>/, song("les-coupeurs-de-bois", "Les coupeurs de bois"))
    .replace(">L’ane et le gendarme<", ">L’âne et le gendarme<")
    .replace(">Le noël des enfants noirs<", ">Le Noël des enfants noirs<")
    .replace(">Route Nationale 7<", ">Route nationale 7<")
    .replace(/>Moi j’aime le music-hall</g, ">Moi, j’aime le music-hall<")
    .replace(/la java du diable(?=<em>… Mais)/i, song("la-java-du-diable", "La java du diable"))
    .replace(/La mer(?=<em>\s*qu’il terminera)/i, song("la-mer", "La mer") + " ")
    .replace(/<em>La Mer<\/em>|La mer(?=<em> a recueilli)/gi, song("la-mer", "La mer"))
    .replace(/la petite musique(?= qui n’a jamais eu de paroles)/i, song("la-petite-musique", "la petite musique"))
    .replace(/(?<=une )Lorelei(?= au rythme)/, song("lorelei", "Lorelei"))
    .replace(/<p><strong>CHARLES TRENET FAIT «\s*BOUM\s*» À L’OLYMPIA<\/strong><\/p>|<h3>Charles Trenet fait «\s*Boum\s*» à l’Olympia<\/h3>/i,
      "<h3>Charles Trenet fait " + song("boum", "Boum") + " à l’Olympia</h3>")
    .replace(/<em>«\s*Clopin-clopant\s*»<\/em>/i, unlinked("Clopin-clopant"))
    .replace(/Sainte-Catherine(?=,\s*<em class="song-title"><a href="\/chansons\/boum")/, song("sainte-catherine", "Sainte-Catherine"))
    .replace(/L’âme des poètes(?=<em> et <\/em>Mes jeunes années)/, song("l-ame-des-poetes", "L’âme des poètes"))
    .replace(/Mes jeunes années(?=…<\/p>)/, song("mes-jeunes-annees", "Mes jeunes années"))
    .replace(/(<figcaption>Partition de )Liberté de Paris/, "$1" + song("liberte-de-paris", "Liberté de Paris"))
    .replace(/<figcaption>Partition des Coupeurs de bois/, "<figcaption>Partition de " + song("les-coupeurs-de-bois", "Les coupeurs de bois"))
    .replace(/(<figcaption>Manuscrit de )Moi, j’aime le music-hall/, "$1" + song("moi-j-aime-le-music-hall", "Moi, j’aime le music-hall")));
}

function palais1993SongTitles(html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  const programmeSlugs = [
    "le-visage-de-l-amour", "tiens-il-pleut", "revoir-paris", "temperamentale", "kangourou", "le-revenant",
    "au-bal-de-la-nuit", "j-ai-ta-main", "la-famille-musicienne", "douce-france", "il-y-avait-des-arbres",
    "que-reste-t-il-de-nos-amours", "mam-zelle-clio", "debit-de-l-eau-debit-de-lait", "le-cor", "la-vie-qui-va",
    "nagib", "les-intellectuels", "de-la-fenetre-d-en-haut", "la-java-du-diable", "ou-sont-ils-donc",
    "la-folle-complainte", "le-jardin-extraordinaire", "le-serpent-python", "vous-oubliez-votre-cheval",
    "le-soleil-et-la-lune", "l-ame-des-poetes", "mes-jeunes-annees", "la-romance-de-paris", "la-polka-du-roi",
    "la-mer", "a-la-porte-du-garage", "y-a-d-la-joie",
  ];
  const quotedTitles = new Map([
    ["revoir paris", song("revoir-paris", "Revoir Paris")],
    ["la mer", song("la-mer", "La mer")],
    ["l’âme des poètes", song("l-ame-des-poetes", "L’âme des poètes")],
    ["que reste-t-il de nos amours ?", song("que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?")],
    ["douce france", song("douce-france", "Douce France")],
    ["mlle clio", song("mam-zelle-clio", "Mlle Clio")],
    ["j’aime le son du cor", song("le-cor", "J’aime le son du cor")],
    ["c’est la vie qui va", song("la-vie-qui-va", "C’est la vie qui va")],
    ["la romance de paris", song("la-romance-de-paris", "La romance de Paris")],
    ["tiens, il pleut", song("tiens-il-pleut", "Tiens, il pleut")],
    ["le visage de l’amour", song("le-visage-de-l-amour", "Le visage de l’amour")],
    ["le cor", song("le-cor", "Le cor")],
    ["au bal de la nuit", song("au-bal-de-la-nuit", "Au bal de la nuit")],
    ["j’ai ta main", song("j-ai-ta-main", "J’ai ta main")],
    ["mes jeunes années", song("mes-jeunes-annees", "Mes jeunes années")],
    ["boum !", song("boum", "Boum !")],
    ["y a d’la joie", song("y-a-d-la-joie", "Y’a d’la joie")],
    ["le serpent python", song("le-serpent-python", "Le serpent python")],
    ["kangourou", song("kangourou", "Kangourou")],
    ["la polka du roi", song("la-polka-du-roi", "La polka du roi")],
    ["débit de l’eau, débit de lait", song("debit-de-l-eau-debit-de-lait", "Débit de l’eau, débit de lait")],
  ]);
  return emphasizeSongLinks(html
    .replace(/<p>Son répertoire de scène comportait 33 chansons\s*:<br><em>([^]*?)<\/em><\/p>/i,
      (original, listing: string) => {
        const parts = listing.replace(/<br>\s*\(entracte\)\s*<br>/i, " – ").split(/(?:^|\s*–\s*)(\d+)\.\s*/);
        if (parts.length !== 67) return original;
        const items = programmeSlugs.map((slug, index) => {
          const label = parts[index * 2 + 2]!.replace(/<[^>]+>/g, "").trim().replace(/\.$/, "");
          return "<li>" + song(slug, label) + "</li>";
        });
        return '<h2>Les 33 chansons du récital</h2>\n<div class="recital-programme">'
          + '<div><h3>Première partie</h3><ol>' + items.slice(0, 16).join("\n") + '</ol></div>'
          + '<div><h3>Deuxième partie</h3><ol start="17">' + items.slice(16).join("\n") + '</ol></div></div>';
      })
    .replace(/«\s*([^<>»]+?)\s*»/g, (original, title: string) => quotedTitles.get(title.toLowerCase()) ?? original)
    .replace(/<em class="song-title">Tiens, il pleut<\/em>/g, song("tiens-il-pleut", "Tiens, il pleut"))
    .replace(/<em>L’âme des poètes, /, " " + song("l-ame-des-poetes", "L’âme des poètes") + ", <em>")
    .replace(/<em>A la porte du garage\s*<\/em>/i, song("a-la-porte-du-garage", "À la porte du garage") + " ")
    .replace(/<em>Que reste-t-il de nos amours\s*\?<\/em>/, song("que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"))
    .replace(/<em>Je ne suis pas bien portant\.\s*<\/em>/, '<em class="song-title">Je ne suis pas bien portant</em>.')
    .replace(/chef-d’œuvre, « La chambre »/, 'chef-d’œuvre, <em class="song-title">La chambre</em>')
    .replace(/<em>Drôles d’idées, Nous on rêvait, /, song("droles-d-idees", "Drôles d’idées")
      + ", " + song("nous-on-revait", "Nous on rêvait") + ", <em>")
    .replace(/<em>Le visage de l’amour<\/em>/, song("le-visage-de-l-amour", "Le visage de l’amour"))
    .replace(/« Mon cœur s’envole »|<em>Mon cœur s’envole\s*<\/em>/g, "<cite>Mon cœur s’envole</cite>")
    .replace(/« <em>Trenet le Récital »,<\/em>/, "<cite>Trenet le Récital</cite>,")
    .replace(/<em>Je n’irai pas à Notre[- ]Dame\s*<\/em>/, "<cite>Je n’irai pas à Notre-Dame</cite>"));
}

function bastille1993SongTitles(field: Field, html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  if (field === "intro") return emphasizeSongLinks(html
    .replace(/<p>(?:<em class="song-title">)?Vous qui me quittez(?:<\/em>)?<\/p>/i,
      "<p>" + song("vous-qui-me-quittez", "Vous qui me quittez") + "</p>"));

  const quotedTitles = new Map([
    ["je chante", song("je-chante", "Je chante")],
    ["la biguine à bango", song("biguine-a-bango", "Biguine à Bango")],
    ["j’ai ta main", song("j-ai-ta-main", "J’ai ta main")],
    ["la polka du roi", song("la-polka-du-roi", "La polka du roi")],
    ["pigeon vole", song("pigeon-vole", "Pigeon vole")],
    ["fleur bleue", song("fleur-bleue", "Fleur bleue")],
    ["swing troubadour", song("swing-troubadour", "Swing troubadour")],
    ["mes jeunes années", song("mes-jeunes-annees", "Mes jeunes années")],
    ["la mer", song("la-mer", "La mer")],
    ["ménilmontant", song("menilmontant", "Ménilmontant")],
    ["mamzelle clio", song("mam-zelle-clio", "Mam’zelle Clio")],
    ["revoir paris", song("revoir-paris", "Revoir Paris")],
    ["douce france", song("douce-france", "Douce France")],
    ["la route enchantée", song("la-route-enchantee", "La route enchantée")],
    ["que reste-t-il de nos amours", song("que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?")],
    ["happy birthday", '<em class="song-title">Happy Birthday</em>'],
  ]);
  return emphasizeSongLinks(html
    .replace(/et bien sûr "<\/em>(<em class="song-title"><a href="\/chansons\/y-a-d-la-joie">[^<]+<\/a><\/em>)"/,
      "et bien sûr </em>$1")
    .replace(/"(Y a d’la joie|Y’a d’la joie)"(?=<em> pour se donner|<em> en pleine|<em>, ultime)/gi, song("y-a-d-la-joie", "Y’a d’la joie"))
    .replace(/"([^"<>]+)"/g, (original, title: string) => quotedTitles.get(title.toLowerCase()) ?? original)
    .replace(/(?:<em class="song-title"><a href="\/chansons\/quand-j-etais-petit">)?Quand j’étais petit(?:<\/a><\/em>)?(?=, rétorque Charles)/,
      "Quand j’étais petit")
    .replace(/<em class="song-title"><a href="\/chansons\/je-ne-sais-pas-pourquoi">Je ne sais pas pourquoi<\/a><\/em>(?=, je n’ai aucun compte)/,
      "Je ne sais pas pourquoi")
    .replace(/<a href="\/chansons\/la-mer">La Mer<\/a>/g, song("la-mer", "La mer"))
    .replace(/<a href="\/chansons\/que-reste-t-il-de-nos-amours">Que reste-t-il de nos amours<\/a>/g,
      song("que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"))
    .replace(/(?<=frénétique pot-pourri\. )C’est un serpent python/, song("le-serpent-python", "C’est un serpent python"))
    .replace(/(?<=serpent python, )Jardin du mois de mai/, song("jardin-du-mois-de-mai", "Jardin du mois de mai"))
    .replace(/<em>"La Chance aux Chansons"<\/em>/, "<cite>La Chance aux chansons</cite>")
    .replace(/"Mon cœur s’envole"<em>\(WEA\)\.<\/em>/, "<cite>Mon cœur s’envole</cite> (WEA)."));
}

function revuePresse1964SongTitles(field: Field, html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  const withLaMer = html.replace(/«\s*La mer\s*»/gi, song("la-mer", "La mer"));
  if (field === "intro") return emphasizeSongLinks(withLaMer
    .replace(/"Y A D'LA JOIE"(?= n° 81)/i, "<cite>Y a d’la joie</cite>")
    .replace(/«\s*Fleur bleue\s*»/, song("fleur-bleue", "Fleur bleue"))
    .replace(/«\s*Y a d’la joie\s*»(?=,)/, song("y-a-d-la-joie", "Y’a d’la joie")));
  return emphasizeSongLinks(withLaMer
    .replace(/«\s*Je chante\s*»|Je chante(?=\. <br>Quel merveilleux)/g, song("je-chante", "Je chante"))
    .replace(/(?<=et c’est )Boum(?=,)/, song("boum", "Boum !"))
    .replace(/(?<=Boum, )Y a d’la joie/, song("y-a-d-la-joie", "Y’a d’la joie"))
    .replace(/dans «\s*France-Dimanche\s*»|dans <em>France Dimanche<\/em>/i, "dans <cite>France Dimanche</cite>")
    .replace(/du Numéro 81 de « Y a d’la joie »/i, "du numéro 81 de <cite>Y a d’la joie</cite>")
    .replace(/«\s*Une noix\s*»(?= et je lui avais)/, song("une-noix", "Une noix"))
    .replace(/«\s*En ce temps-là\s*»/, song("en-ce-temps-la", "En ce temps-là"))
    .replace(/«\s*Piano de la plage\s*»/, song("le-piano-de-la-plage", "Piano de la plage"))
    .replace(/«\s*Moi, j’aime le music-hall\s*»|<a href="\/chansons\/moi-j-aime-le-music-hall">Moi j’aime le music-hall<\/a>/i,
      song("moi-j-aime-le-music-hall", "Moi, j’aime le music-hall"))
    .replace(/«\s*L’âme des poètes\s*»/i, song("l-ame-des-poetes", "L’âme des poètes"))
    .replace(/<em>Les vacances de Poly, (?:<a href="\/chansons\/la-polka-du-roi">)?La polka du roi(?:<\/a>)?, Les bœufs,<\/em>/,
      song("les-vacances-de-poly", "Les vacances de Poly") + ", " + song("la-polka-du-roi", "La polka du roi") + ", "
      + song("les-boeufs", "Les bœufs") + ","));
}

function narbonneMonAmieSongTitles(html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  return emphasizeSongLinks(html
    .replace(/«\s*Le visage de l’amour\s*»/g, song("le-visage-de-l-amour", "Le visage de l’amour"))
    .replace(/«\s*Mam’zelle Clio\s*»/g, song("mam-zelle-clio", "Mam’zelle Clio"))
    .replace(/«\s*Boum\s*»\.?|<a href="\/chansons\/boum">Boum<\/a>(?:<\/em>\.(?=<\/p>))?/g, (original) =>
      song("boum", "Boum !") + (original.endsWith("</em>.") ? "</em>" : ""))
    .replace(/«\s*Fidèle\s*»(?= chante-t-il)/, song("fidele", "Fidèle"))
    .replace(/«\s*le bal de la nuit\s*»/i, song("au-bal-de-la-nuit", "le bal de la nuit"))
    .replace(/»\s*Il y avait\s*»/, song("il-y-avait-des-arbres", "Il y avait"))
    .replace(/(?<=flots enchantés d’une )Mer/, song("la-mer", "Mer"))
    .replace(/«\s*La mer\s*»/gi, song("la-mer", "La mer"))
    .replace(/«\s*Y a d’la joie\s*»(?= Pour la)/, song("y-a-d-la-joie", "Y’a d’la joie"))
    .replace(/«\s*Un grillon dans la maison\s*»/i, song("y-a-un-grillon-dans-la-maison", "Un grillon dans la maison"))
    .replace(/«\s*Ma sœur n’oubliez pas\s*»|<a href="\/chansons\/ma-soeur-n-oubliez-pas">Ma soeur, n’oubliez pas<\/a>/gi,
      song("ma-soeur-n-oubliez-pas", "Ma sœur, n’oubliez pas"))
    .replace(/«\s*L’oiseau des vacances\s*»/gi, song("l-oiseau-des-vacances", "L’oiseau des vacances"))
    .replace(/(?<=<figcaption>Une fresque narbonnaise rend hommage à Charles Trenet et à la chanson )Narbonne mon amie/,
      song("narbonne-mon-amie", "Narbonne mon amie")));
}

function adieuPoeteSongTitles(html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  return emphasizeSongLinks(html
    .replace(/du peuple de la <em>Douce France<\/em>/, "du peuple de la " + song("douce-france", "Douce France"))
    .replace(/(?<=version de )<em>La Mer<\/em>/i, song("la-mer", "La mer"))
    .replace(/<em>Le manège du temps<\/em>/i, song("le-manege-du-temps", "Le manège du temps"))
    .replace(/<em>Mes jeunes années\s*<\/em>/i, song("mes-jeunes-annees", "Mes jeunes années") + " ")
    .replace(/<em>Soleil d['’]octobre<\/em>/i, song("soleil-d-octobre", "Soleil d’octobre"))
    .replace(/<em>Le visage de l['’]amour<\/em>/i, song("le-visage-de-l-amour", "Le visage de l’amour"))
    .replace(/<em>Fais ta vie<\/em>/i, song("fais-ta-vie", "Fais ta vie"))
    .replace(/<em>Requiem<\/em> de Gabriel Fauré/, "<cite>Requiem</cite> de Gabriel Fauré")
    .replace(/(<br>)(?:<em>)?Au revoir,? mes amis(?:<\/em>)?(?=, ces lignes)/i,
      "$1" + song("au-revoir-mes-amis", "Au revoir mes amis"))
    .replace(/<a href="\/chansons\/que-veux-tu-que-je-te-dise-maman">[^<]+<\/a>|Que veux-tu que je te dise, maman(?=\))/i,
      song("que-veux-tu-que-je-te-dise-maman", "Que veux-tu que je te dise, Maman ?"))
    .replace(/de La Mer à L['’]âme des poètes, en passant par Y a d['’]la joie/i,
      "de " + song("la-mer", "La mer") + " à " + song("l-ame-des-poetes", "L’âme des poètes")
      + ", en passant par " + song("y-a-d-la-joie", "Y’a d’la joie")));
}

const palaisCongresTracks: Record<string, [string, string]> = {
  "Revoir Paris": ["revoir-paris", "Revoir Paris"],
  "L’Ami des lendemains": ["l-ami-des-lendemains", "L’ami des lendemains"],
  "Au bal de la nuit": ["au-bal-de-la-nuit", "Au bal de la nuit"],
  "Les Chiens loups": ["les-chiens-loups", "Les chiens-loups"],
  "Le Revenant": ["le-revenant", "Le revenant"],
  "Kangourou": ["kangourou", "Kangourou"],
  "J’ai ta main": ["j-ai-ta-main", "J’ai ta main"],
  "La Famille musicienne": ["la-famille-musicienne", "La famille musicienne"],
  "Douce France": ["douce-france", "Douce France"],
  "Il y avait des arbres": ["il-y-avait-des-arbres", "Il y avait des arbres"],
  "Que reste-t-il de nos amours ?": ["que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"],
  "Mam’zelle Clio": ["mam-zelle-clio", "Mam’zelle Clio"],
  "Il pleut dans ma chambre": ["il-pleut-dans-ma-chambre", "Il pleut dans ma chambre"],
  "Fidèle": ["fidele", "Fidèle"],
  "Boum !": ["boum", "Boum !"],
  "Ne cherchez pas dans les pianos": ["ne-cherchez-pas-dans-les-pianos", "Ne cherchez pas dans les pianos"],
  "Cinq ans de marine": ["cinq-ans-de-marine", "Cinq ans de marine"],
  "De la fenêtre d’en haut": ["de-la-fenetre-d-en-haut", "De la fenêtre d’en haut"],
  "La Java du diable": ["la-java-du-diable", "La java du diable"],
  "Où sont-ils donc ?": ["ou-sont-ils-donc", "Où sont-ils donc ?"],
  "La Folle Complainte": ["la-folle-complainte", "La folle complainte"],
  "Le Jardin extraordinaire": ["le-jardin-extraordinaire", "Le jardin extraordinaire"],
  "Le Serpent python": ["le-serpent-python", "Le serpent python"],
  "Vous oubliez votre cheval": ["vous-oubliez-votre-cheval", "Vous oubliez votre cheval"],
  "Le Soleil et la Lune": ["le-soleil-et-la-lune", "Le soleil et la lune"],
  "L’Âme des poètes": ["l-ame-des-poetes", "L’âme des poètes"],
  "La Mer": ["la-mer", "La mer"],
  "La Polka du roi": ["la-polka-du-roi", "La polka du roi"],
  "Je chante": ["je-chante", "Je chante"],
  "À la porte du garage": ["a-la-porte-du-garage", "À la porte du garage"],
  "Y’a d’la joie !": ["y-a-d-la-joie", "Y’a d’la joie"],
};

function palaisCongresSongTitles(field: Field, html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  const friend = song("l-ami-des-lendemains", "L’ami des lendemains");
  if (field === "intro") return emphasizeSongLinks(html.replace(/<em>L['’]ami des lendemains<\/em>/i, friend));

  const quotedTitles = new Map(
    Object.values(palaisCongresTracks).map(([slug, title]) => [title.toLowerCase(), song(slug, title)]),
  );
  for (const [label, slug, title] of [
    ["nationale 7", "route-nationale-7", "Nationale 7"],
    ["boum", "boum", "Boum !"],
    ["y a d’la joie !", "y-a-d-la-joie", "Y’a d’la joie"],
    ["mes jeunes années", "mes-jeunes-annees", "Mes jeunes années"],
  ] as const) quotedTitles.set(label, song(slug, title));

  return emphasizeSongLinks(html
    .replace(/(document d'Antoine de Caunes )<em>"Y a d'la joie !",/i, "$1<cite>Y a d’la joie !</cite><em>,")
    .replace(/<div class="recital-programme">[^]*?<\/details>/, (programme) =>
      programme.replace(/<li>([^<]+)<\/li>/g, (original, title: string) => {
        const track = palaisCongresTracks[title];
        return track ? "<li>" + song(...track) + "</li>" : original;
      }))
    .replace(/(premier festival )(?:"Juste pour rire"|<em class="song-title">Juste pour rire<\/em>)/i, "$1<cite>Juste pour rire</cite>")
    .replace(/"(L['’]ami des lendemains)"|<em(?: class="song-title")?>L['’]ami des lendemains([.,]?)<\/em>|(?<=chanson nouvelle : |s'appelle )L['’]ami des lendemains/gi,
      (_match, _quoted, punctuation) => friend + (punctuation ?? ""))
    .replace(/"([^"<>]+)"/g, (original, title: string) =>
      quotedTitles.get(title.replace(/'/g, "’").toLowerCase()) ?? original)
    .replace(/<em>Mes jeunes années<\/em>/g, song("mes-jeunes-annees", "Mes jeunes années"))
    .replace(/<em>Fidèle<\/em>/g, song("fidele", "Fidèle"))
    .replace(/<em>Rachel\s*<\/em>/, '<em class="song-title">Rachel</em> ')
    .replace(/<em>Y a d'la joie<\/em>/, song("y-a-d-la-joie", "Y’a d’la joie"))
    .replace(/<em>L'oiseau des vacances<\/em>/, song("l-oiseau-des-vacances", "L’oiseau des vacances"))
    .replace(/<em>Débit de l'eau, débit de lait\s*<\/em>/, song("debit-de-l-eau-debit-de-lait", "Débit de l’eau, débit de lait") + " ")
    .replace(/<em>Il pleut dans ma chambre<\/em>/, song("il-pleut-dans-ma-chambre", "Il pleut dans ma chambre"))
    .replace(/>Les chiens loups<\/a>/g, ">Les chiens-loups</a>")
    .replace(/>Boum<\/a>/g, ">Boum !</a>"));
}

function legrandSongTitles(field: Field, html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  if (field === "intro") {
    return emphasizeSongLinks(html
      .replace(/Un Coin de rue(?=,)/, song("coin-de-rue", "Un coin de rue"))
      .replace(/Paule, tu veux sauter sur mon épaule(?=<a href="#_ftn1")/,
        song("paule-sur-mes-epaules", "Paule, tu veux sauter sur mon épaule")));
  }
  return emphasizeSongLinks(html
    .replace(/<em>Verlaine<\/em>/, song("verlaine", "Verlaine"))
    .replace(/<em>Coin de rue<\/em>|Coin de rue(?=<em> à l'orche)/g, song("coin-de-rue", "Coin de rue"))
    .replace(/<em>\s*Paule sur mes épaules\s*<\/em>/g, song("paule-sur-mes-epaules", "Paule sur mes épaules"))
    .replace(/de l['’]<em>Âme des poètes<\/em>/, "de " + song("l-ame-des-poetes", "L’âme des poètes")));
}

function sevranSongTitles(field: Field, html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  if (field === "intro") {
    return html
      .replace(/présentateur de notamment <em>"La Chance aux <\/em>chansons"/i, "présentateur de <cite>La Chance aux chansons</cite>")
      .replace("comme dans la chanson qu'il a écrite pour Dalida", 'comme dans <em class="song-title">Il venait d’avoir 18 ans</em>, qu’il a écrite pour Dalida');
  }
  return emphasizeSongLinks(html
    .replace(/"Revoir Paris"|<a href="\/chansons\/revoir-paris">Revoir Paris<\/a>/i, song("revoir-paris", "Revoir Paris"))
    .replace(/"La Mer"|<a href="\/chansons\/la-mer">La Mer<\/a>/i, song("la-mer", "La mer"))
    .replace(/(?:<a href="\/chansons\/que-reste-t-il-de-nos-amours">)?Que reste-t-il de nos amours(?:\s*\?)?(?:<\/a>)?(?=<\/em> de Trenet)/i,
      song("que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"))
    .replace(/"Y'a d'la joie"/i, song("y-a-d-la-joie", "Y’a d’la joie"))
    .replace(/"Boum !"/i, song("boum", "Boum !"))
    .replace(/"Il y avait des arbres"/i, song("il-y-avait-des-arbres", "Il y avait des arbres"))
    .replace(/"Fidèle"(?=<em> à l’Olympia|<em> à l'Olympia)/i, song("fidele", "Fidèle"))
    .replace(/du "Temps des cerises"/, "de la chanson " + song("le-temps-des-cerises", "Le temps des cerises"))
    .replace(/<em>"J'ai dix ans"<\/em>/, '<em class="song-title">J’ai dix ans</em>')
    .replace(/dont Vous étiez belle, madame,/, 'dont <em class="song-title">Vous étiez belle, madame</em>,')
    .replace(/<em>La Chance aux chansons<\/em>(?= devant les caméras)/i, song("la-chance-aux-chansons", "La Chance aux chansons"))
    .replace(/<em>"La Chance aux chansons"<\/em>|"La Chance aux chansons"/gi, "<cite>La Chance aux chansons</cite>")
    .replace(/"(La Route enchantée|Je chante|Frédérica|Adieu Léonard)"(?=<em>)/g, "<cite>$1</cite>"));
}

function chatelet1988SongTitles(field: Field, html: string): string {
  const song = (slug: string, title: string) => '<a href="/chansons/' + slug + '">' + title + '</a>';
  const labels: Record<string, string> = {
    "j-ai-ta-main": "J’ai ta main",
    "les-chiens-loups": "Les chiens-loups",
    "que-reste-t-il-de-nos-amours": "Que reste-t-il de nos amours ?",
    "a-la-porte-du-garage": "À la porte du garage",
    boum: "Boum !",
    "de-la-fenetre-d-en-haut": "De la fenêtre d’en haut",
    "ou-sont-ils-donc": "Où sont-ils donc ?",
    "la-mer": "La mer",
    "la-polka-du-roi": "La polka du roi",
    "y-a-d-la-joie": "Y’a d’la joie",
    "la-cite-de-carcassonne": "La cité de Carcassonne",
    "moi-j-aime-le-music-hall": "Moi, j’aime le music-hall",
  };

  let formatted = html;
  if (field === "body") {
    formatted = formatted
      .replace(/<p>(?:<strong>)?(?:(?!<br>|<\/p>)[^])*?Que reste-t-il de nos amours(?:(?!<br>|<\/p>)[^])*?<br>\s*(?:<strong>)?(Michel Boué dans "L’Humanité"\s*:)(?:<\/strong>)?<\/p>/i,
        '<p><strong>QUE RESTE-T-IL DE NOS AMOURS ?</strong><br>$1</p>')
      .replace(/<br>\s*(1\.[\s\S]*?)<br>(?=\s*Plus tard, il terminerait)/i, (original, run: string) => {
        const parts = run.split(/(?:^|[\s–-]+)(\d{1,2})\.\s*/);
        if (parts.length !== 61) return original;
        const unlinked: Record<number, string> = { 8: "la-famille-musicienne", 23: "le-serpent-python", 25: "le-soleil-et-la-lune" };
        const items: string[] = [];
        for (let i = 1; i < parts.length; i += 2) {
          const number = Number(parts[i]);
          const text = parts[i + 1]!;
          const slug = /href="\/chansons\/([^"]+)"/.exec(text)?.[1] ?? unlinked[number];
          if (number !== items.length + 1 || !slug) return original;
          const label = labels[slug] ?? text.replace(/<[^>]+>/g, "").trim().replace(/\.$/, "");
          items.push("<li>" + song(slug, label) + "</li>");
        }
        return '</p>\n<h2>Les trente chansons du récital</h2>\n<ol class="chatelet-repertoire">'
          + items.join("\n") + '</ol>\n<p>';
      })
      .replace(/(?:<em class="song-title">)?La romance de Paris\s*<\/em>(?=, accompagnée)/i,
        song("la-romance-de-paris", "La romance de Paris"))
      .replace(/<em(?: class="song-title")?>Cadaquès<\/em>|(?<=, )Cadaquès(?=,)/i, song("cadaques", "Cadaquès"))
      .replace(/<em(?: class="song-title")?>Les feux de la Saint[ -]Jean<\/em>|(?<=, )Les feux de la Saint[ -]Jean(?=,)/i,
        song("les-feux-de-la-saint-jean", "Les feux de la Saint-Jean"))
      .replace(/<em(?: class="song-title")?>Gruissan mes amours<\/em>|(?<=, )Gruissan mes amours(?=,)/i,
        song("gruissan-mes-amours", "Gruissan mes amours"))
      .replace(/«\s*Boum\s*»|"Boum"(?= en 1938)/g, song("boum", "Boum !"))
      .replace(/LA SALLE AUSSI A FAIT ["«]BOUM\s*!["»]\s*<\/strong><\/p>/i,
        "La salle aussi a fait " + song("boum", "Boum !") + "</strong></p>")
      .replace(/"La vie qui va"(?= comme elle va)/i, song("la-vie-qui-va", "La vie qui va"))
      .replace(/Jeunes années(?=<em> nous rendent)/i, song("mes-jeunes-annees", "Jeunes années"))
      .replace(/<em>Mes jeunes années<\/em>/gi, song("mes-jeunes-annees", "Mes jeunes années"))
      .replace(/(?:‘’|["«])\s*(?:<em class="song-title">)?(À|A) la porte du garage(?:<\/em>)?\s*(?:’’|["»])/gi,
        song("a-la-porte-du-garage", "À la porte du garage"))
      .replace(/‘’(<em class="song-title"><a href="\/chansons\/a-la-porte-du-garage">[^<]+<\/a><\/em>)’’/g, "$1")
      .replace(/chanté (?:<em class="song-title">)?Verlaine(?:<\/em>)?(?=\s+\?)/i,
        "chanté " + song("verlaine", "Verlaine"))
      .replace(/"route enchantée"(?=, dans un)/i, song("la-route-enchantee", "route enchantée"))
      .replace(/"jardin extraordinaire"(?=\.<\/p>)/i, song("le-jardin-extraordinaire", "jardin extraordinaire"))
      .replace(/Normalement Y[’']a d[’']la joie(?= est la dernière chanson)/i, "Normalement " + song("y-a-d-la-joie", "Y’a d’la joie"));
  } else {
    formatted = formatted.replace(/du film "Goldfinger"/i, "du film <cite>Goldfinger</cite>");
  }
  formatted = formatted.replace(/<a href="\/chansons\/([^"]+)">([\s\S]*?)<\/a>/g, (_anchor, slug: string, inner: string) =>
    song(slug, labels[slug] ?? inner.replace(/<\/?em\b[^>]*>/g, "").trim()));
  return emphasizeSongLinks(formatted);
}

function hommage2001SongTitles(html: string): string {
  const song = (slug: string, title: string) => '<a href="/chansons/' + slug + '">' + title + '</a>';
  const citedSong = (title: string) => '<em class="song-title">' + title + '</em>';
  return emphasizeSongLinks(html
    .replace(/<em>Jardin extraordinaire<\/em>(?=, le plus tendre de mes)/, "<cite>Jardin extraordinaire</cite>")
    .replace(/["«]\s*<em>L['’]âme du poète["»]\s*<\/em>/i, "<cite>L’âme du poète</cite>")
    .replace(/<figcaption>Visuel de L’âme du poète,/, "<figcaption>Visuel de <cite>L’âme du poète</cite>,")
    .replace(/["«]\s*Deux enfants au soleil\s*["»]/i, citedSong("Deux enfants au soleil"))
    .replace(/La [«"]\s*Douce France\s*["»](?= est triste)/i, "La " + song("douce-france", "Douce France"))
    .replace(/quand son cœur faisait boum(?=\.)/i, "quand son cœur faisait " + song("boum", "boum"))
    .replace(/La Mer(?=<em>\s*[,.;])/gi, song("la-mer", "La mer"))
    .replace(/<a href="\/chansons\/la-mer">La Mer<\/a>/gi, song("la-mer", "La mer"))
    .replace(/Revoir Paris(?=<em>, puis|\.<\/p>)/g, song("revoir-paris", "Revoir Paris"))
    .replace(/Charles avait composé d'ailleurs le générique de son émission <em>["«]\s*La chance aux chansons\s*["»]\s*<\/em>/i,
      "le générique de son émission <cite>La Chance aux chansons</cite> reprenait la chanson homonyme de Charles Trenet, "
        + song("la-chance-aux-chansons", "La Chance aux chansons"))
    .replace(/Douce France(?=(?:<em>)?\s+avait élu domicile)/i, song("douce-france", "Douce France"))
    .replace(/nous n['’]irons plus au bois(?=, les lauriers)/i, citedSong("nous n’irons plus au bois")));
}

function jubilee1987SongTitles(html: string): string {
  const song = (slug: string, title: string) => '<a href="/chansons/' + slug + '">' + title + '</a>';
  const slugs = [
    "revoir-paris", "au-bal-de-la-nuit", "l-oiseau-des-vacances", "les-chiens-loups", "le-revenant",
    "kangourou", "j-ai-ta-main", "la-famille-musicienne", "douce-france", "il-y-avait-des-arbres",
    "rachel-dans-ta-maison", "que-reste-t-il-de-nos-amours", "mam-zelle-clio", "fidele", "boum",
    "ne-cherchez-pas-dans-les-pianos", "cinq-ans-de-marine", "de-la-fenetre-d-en-haut", "la-java-du-diable", "ou-sont-ils-donc",
    "la-folle-complainte", "le-jardin-extraordinaire", "le-serpent-python", "vous-oubliez-votre-cheval", "le-soleil-et-la-lune",
    "l-ame-des-poetes", "la-mer", "la-polka-du-roi", "je-chante", "y-a-d-la-joie",
  ];
  const canonical: Record<number, string> = {
    4: "Les chiens-loups", 12: "Que reste-t-il de nos amours ?", 15: "Boum !",
    18: "De la fenêtre d’en haut", 20: "Où sont-ils donc ?", 27: "La mer", 30: "Y’a d’la joie",
  };
  const formatted = html
    .replace(/<br>Voici dans l['’]ordre exact, les titres des chansons interprétées\s*:\s*<br>([\s\S]*?)<\/p>/i,
      (original, run: string) => {
        const plain = run.replace(/<[^>]+>/g, "").trim();
        const tracks = [...plain.matchAll(/(\d+)\.\s*([\s\S]*?)(?=\s+(?:[–-]\s*)?(?:\(\s*entracte\s*\)\s*[–-]\s*)?\d+\.\s|$)/gi)];
        if (tracks.length !== slugs.length || !tracks.every((entry, i) => Number(entry[1]) === i + 1)) return original;
        const entries = tracks.map((entry, i) => {
          const label = canonical[i + 1] ?? entry[2]!.trim().replace(/\.$/, "").replace(/'/g, "’");
          return "<li>" + song(slugs[i]!, label) + "</li>";
        });
        return '</p>\n<h3>Les trente chansons du jubilé</h3>\n<div class="recital-programme">'
          + "<div><h4>Première partie</h4><ol>" + entries.slice(0, 15).join("") + "</ol></div>"
          + '<div><h4>Seconde partie</h4><ol start="16">' + entries.slice(15).join("") + "</ol></div></div>";
      })
    .replace(/(<em>)Le visage de l[’']amour(?=[.<])/i, "$1" + song("le-visage-de-l-amour", "Le visage de l’amour"))
    .replace(/(<em>)Douce France(?=, <\/em>)/i, "$1" + song("douce-france", "Douce France"))
    .replace(/(<em>)Allons idées(?=, <\/em>)/i, "$1" + song("allons-idees", "Allons idées"))
    .replace(/(<em>)Coin de rue(?=\. <\/em>)/i, "$1" + song("coin-de-rue", "Coin de rue"))
    .replace(/(<em>)Y[’']?\s*a d[’']la joie(?=\. <\/em>)/i, "$1" + song("y-a-d-la-joie", "Y’a d’la joie"))
    .replace(/<a href="(\/chansons\/[^"]+)"><em class="song-title">([^<]+)<\/em><\/a>/g, '<a href="$1">$2</a>')
    .replace(/<a href="\/chansons\/la-mer">La Mer<\/a>/gi, song("la-mer", "La mer"))
    .replace(/«\s*La mer\s*»\s*,/gi, song("la-mer", "La mer") + ",")
    .replace(/<em>La mer, Je chante\s*<\/em>/i, song("la-mer", "La mer") + ", " + song("je-chante", "Je chante"))
    .replace(/<em>La mer<\/em>/gi, song("la-mer", "La mer"))
    .replace(/Revoir Paris, Douce France(?=\.\s*\.\s*\.)/, song("revoir-paris", "Revoir Paris") + ", " + song("douce-france", "Douce France"))
    .replace(/<em>La polka du roi, e<\/em>t/, song("la-polka-du-roi", "La polka du roi") + ", et")
    .replace(/son Jardin extraordinaire(?= peuplé)/, "son " + song("le-jardin-extraordinaire", "Jardin extraordinaire"))
    .replace(/les Oiseaux de Paris, sa Fleur bleue, ou ses enfants qui s'ennuient le dimanche/,
      "les " + song("les-oiseaux-de-paris", "Oiseaux de Paris") + ", sa " + song("fleur-bleue", "Fleur bleue")
        + ", ou ses " + song("les-enfants-s-ennuient-le-dimanche", "enfants qui s’ennuient le dimanche"))
    .replace(/Y['’]a d['’]la joie(?=<\/h2>| et Je chante\.)/gi, song("y-a-d-la-joie", "Y’a d’la joie"))
    .replace(/Je chante(?=\.<\/p>)/, song("je-chante", "Je chante"))
    .replace(/(?:["«]\s*)?At last, at last(?:\s*["»])?/gi, song("l-ame-des-poetes", "At Last, at Last"))
    .replace(/(?:["«]|<em class="song-title">)Beyond the sea(?:["»]|<\/em>)/gi, song("la-mer", "Beyond the Sea"))
    .replace(/(?:["«]|<em class="song-title">)I wish you love(?:["»]|<\/em>)/gi, song("que-reste-t-il-de-nos-amours", "I Wish You Love"))
    .replace(/>Les chiens loups<\/a>/gi, ">Les chiens-loups</a>")
    .replace(/(humour mélancolique\s*:\s*)Ne cherchez pas dans les pianos(?=;)/i, "$1" + song("ne-cherchez-pas-dans-les-pianos", "Ne cherchez pas dans les pianos"))
    .replace(/(humour tendre\s*:\s*)Les Chiens-loups(?=;)/i, "$1" + song("les-chiens-loups", "Les chiens-loups"))
    .replace(/(surréaliste\s*:\s*)Vous oubliez votre cheval(?=[.,;])/i, "$1" + song("vous-oubliez-votre-cheval", "Vous oubliez votre cheval"))
    .replace(/(<figcaption>45-tours )(Le Fantôme de la tour Eiffel|Moi, je vends du blues|Les Accordéons)(?=, CBS)/gi,
      (_, prefix: string, title: string) => {
        const credits: Record<string, [string, string]> = {
          "le fantôme de la tour eiffel": ["le-fantome-de-la-tour-eiffel", "Le fantôme de la tour Eiffel"],
          "moi, je vends du blues": ["moi-je-vends-du-blues", "Moi, je vends du blues"],
          "les accordéons": ["les-accordeons", "Les accordéons"],
        };
        return prefix + song(...credits[title.toLowerCase()]!);
      });
  return emphasizeSongLinks(formatted);
}

function rondPointSongTitles(html: string): string {
  const song = (slug: string, title: string) => '<a href="/chansons/' + slug + '">' + title + '</a>';
  const quoted = (title: string) => '["«“]\\s*:?\\s*' + title + '\\s*:?\\s*["»”]';
  const insert = (label: string) => (_match: string, index: number, text: string) =>
    (index && /[\p{L}\p{N}]/u.test(text[index - 1] ?? "") ? " " : "") + label;
  const titles: [RegExp, string, string][] = [
    [/La romance de Paris/gi, "la-romance-de-paris", "La romance de Paris"],
    [/Revoir Paris/gi, "revoir-paris", "Revoir Paris"],
    [/En avril à Paris/gi, "en-avril-a-paris", "En avril à Paris"],
    [/La tarentelle de Caruso/gi, "la-tarentelle-de-caruso", "La tarentelle de Caruso"],
    [/Le serpent python/gi, "le-serpent-python", "Le serpent python"],
    [/Une noix/gi, "une-noix", "Une noix"],
    [/La vieille(?=\s*$|,)/gi, "la-vieille", "La vieille"],
    [/Coin de rue/gi, "coin-de-rue", "Coin de rue"],
    [/Vous oubliez votre cheval/gi, "vous-oubliez-votre-cheval", "Vous oubliez votre cheval"],
    [/(?:Le )?Voyage au Canada/gi, "voyage-au-canada", "Voyage au Canada"],
    [/La java du diable/gi, "la-java-du-diable", "La java du diable"],
    [/Miss Emily/gi, "miss-emily", "Miss Emily"],
    [/Que reste-t-il de nos amours(?:[ \u202f\u00a0]*\?)?/gi, "que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"],
    [/Papa pique et maman coud/gi, "papa-pique-et-maman-coud", "Papa pique et maman coud"],
    [/Débit de l[’']eau,? débit de lait/gi, "debit-de-l-eau-debit-de-lait", "Débit de l’eau, débit de lait"],
    [/Le soleil et la lune/gi, "le-soleil-et-la-lune", "Le soleil et la lune"],
    [/Mam['’]?zelle Clio/gi, "mam-zelle-clio", "Mam’zelle Clio"],
    [/La polka du roi/gi, "la-polka-du-roi", "La polka du roi"],
    [/Y[’']?\s*a d[’']la joie/gi, "y-a-d-la-joie", "Y’a d’la joie"],
    [/Douce France/gi, "douce-france", "Douce France"],
    [/L[’']âme des poètes/gi, "l-ame-des-poetes", "L’âme des poètes"],
    [/Moi,? j[’']aime le music-hall/gi, "moi-j-aime-le-music-hall", "Moi, j’aime le music-hall"],
    [/Boum/gi, "boum", "Boum"],
    [/À la porte du garage/gi, "a-la-porte-du-garage", "À la porte du garage"],
    [/La famille musicienne/gi, "la-famille-musicienne", "La famille musicienne"],
  ];
  const prepared = html
    .replace(/<a href="\/chansons\/[^"]+">([^<]+)<\/a>/g, "$1")
    .replace(/<em class="song-title">([^<]+)<\/em>/g, "$1")
    .replace(/["«]\s*<\/em>(La polka du roi)<em>\s*["»]/gi, "$1")
    .replace(/Avec\s*<em>\s*La mer,\s*<\/em>/gi, "Avec " + song("la-mer", "La mer") + ", ")
    .replace(/(connaît )La mer(?=,)/gi, "$1" + song("la-mer", "La mer"))
    .replace(/<em>\s*(La mer)\s*<\/em>/gi, song("la-mer", "La mer"));
  const linked = prepared.replace(/<(p|blockquote|figcaption)\b[^>]*>[\s\S]*?<\/\1>/g, (paragraph) =>
    paragraph.split(/(<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>)/g).map((part, index) => {
      if (index % 2 !== 0) return part;
      part = part
        .replace(new RegExp(quoted("La mer"), "gi"), insert(song("la-mer", "La mer")))
        .replace(new RegExp(quoted("Verlaine"), "gi"), insert(song("verlaine", "Verlaine")))
        .replace(new RegExp(quoted("Débit de l[’']eau"), "gi"), insert(song("debit-de-l-eau-debit-de-lait", "Débit de l’eau")));
      for (const [pattern, slug, title] of titles) {
        const match = new RegExp(quoted(pattern.source) + "|" + pattern.source, pattern.flags);
        part = part.split(/(<a\b[^>]*>[\s\S]*?<\/a>)/g)
          .map((segment, position) => position % 2 === 0 ? segment.replace(match, insert(song(slug, title))) : segment).join("");
      }
      return part;
    }).join(""));
  return emphasizeSongLinks(linked).replace(/(<\/em>)[ \t]+([,.])/g, "$1$2");
}

function album1981SongTitles(html: string): string {
  const song = (slug: string, title: string) => '<a href="/chansons/' + slug + '">' + title + '</a>';
  const titles: [RegExp, string, string][] = [
    [/«\s*Je chante\s*»/g, "je-chante", "Je chante"],
    [/(?:«\s*)?soufflez,\s*soufflez les bougies(?:\s*»)?/gi, "soufflez-soufflez-les-bougies", "Soufflez, soufflez les bougies"],
    [/(?:«\s*)?gilles, je t[’'`]achète une automobile(?:\s*»)?/gi, "gilles-je-t-achete-une-automobile", "Gilles, je t’achète une automobile"],
    [/(?:«\s*)?vrai\s*[!,]\s*vrai\s*[!,]\s*vrai(?:\s*!)?(?:\s*»)?/gi, "vrai-vrai-vrai", "Vrai ! Vrai ! Vrai !"],
    [/(?:«\s*)?marie,? tu dors(?:\s*»)?/gi, "marie-tu-dors", "Marie tu dors"],
    [/(?:«\s*)?la mort du chiffonnier(?:\s*»)?/gi, "la-mort-du-chiffonnier", "La mort du chiffonnier"],
    [/(?:«\s*)?y[’']?\s*a ma kamabah(?:\s*»)?/gi, "y-a-ma-kamabah", "Y’a ma Kamabah"],
    [/Cœur absent/gi, "coeur-absent", "Cœur absent"],
    [/Gruissan,? mes amours/gi, "gruissan-mes-amours", "Gruissan mes amours"],
    [/(?:«\s*)?la flûte du maire(?:\s*»)?/gi, "la-flute-du-maire", "La flûte du maire"],
    [/(?:«\s*)?que veux-tu que je te dise, maman(?:\s*\?)?(?:\s*»)?/gi, "que-veux-tu-que-je-te-dise-maman", "Que veux-tu que je te dise, maman"],
    [/dîner avec un ami/gi, "diner-avec-un-ami", "Dîner avec un ami"],
    [/Le temps qui passe nous a volés/gi, "le-temps-qui-passe-nous-a-voles", "Le temps qui passe nous a volés"],
    [/«\s*Le temps qui passe\s*»/gi, "le-temps-qui-passe-nous-a-voles", "Le temps qui passe"],
    [/Ding,? dong/gi, "ding-dong", "Ding, dong"],
  ];
  const mainText = html
    .replace(/<a href="\/chansons\/[^"]+">([^<]+)<\/a>/g, "$1")
    .replace(/<em class="song-title">([^<]+)<\/em>/g, "$1")
    .replace(/«\s*(Lettre d’un père à son fils|Dans mon garage|L’Automobile)\s*»/gi,
      '<em class="song-title">$1</em>')
    .replace("<figcaption>45-tours du générique de Sans famille, interprété", "<figcaption>45-tours du générique de " + song("sans-famille", "Sans famille") + ", interprété")
    .replace("cette Ballade à Narbonne", 'cette <em class="song-title">Ballade à Narbonne</em>')
    .replace(/(avec )le temps qui passe(?= où le génie)/i, "$1" + song("le-temps-qui-passe-nous-a-voles", "Le temps qui passe"))
    .replace(/«\s*(Sans famille|Je vends des téléviseurs aux paysans)\s*»/g, "<cite>$1</cite>");
  const linked = mainText.replace(/<(p|h2|figcaption)\b[^>]*>[\s\S]*?<\/\1>/g, (paragraph) => {
    return paragraph.split(/(<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>)/g).map((part, index) => {
      if (index % 2 !== 0) return part;
      for (const [pattern, slug, title] of titles) part = part.replace(pattern, song(slug, title));
      return part.replace(/(?:«\s*)?(?:L[’'][éÉeE]|l[’'][ÉE])cologiste(?:\s*»)?/g, song("l-ecologiste", "L’Écologiste"));
    }).join("");
  });
  return emphasizeSongLinks(linked);
}

function etoile1961SongTitles(field: Field, html: string): string {
  const song = (slug: string, title: string) => '<a href="/chansons/' + slug + '">' + title + '</a>';
  if (field === "intro") {
    return emphasizeSongLinks(html.replace(/au lieu de (?:<em>)?Dis-moi quel est ton nom(?:<\/em>)?,/i,
      "au lieu de " + song("dis-moi-quel-est-ton-nom", "Dis-moi quel est ton nom") + ","));
  }

  const madelon = song("qu-est-devenue-la-madelon", "Madelon");
  return emphasizeSongLinks(html
    .replace(/<p>Charles faisait deux fois soixante minutes de scène[\s\S]*?<\/p>/, (repertoire) =>
      repertoire.replace(/<\/?em>/g, "")
        .replace("Sacré farceur", song("sacre-farceur", "Sacré farceur"))
        .replace("Les bœufs", song("les-boeufs", "Les bœufs"))
        .replace(/, La légende de Sainte-Catherine(?=,)/, ", " + song("sainte-catherine", "La légende de Sainte-Catherine"))
        .replace("La cigale et la fourmi", song("la-cigale-et-la-fourmi", "La cigale et la fourmi")))
    .replace(/<em>[“«]\s*Qu’est devenue la Madelon\s*\?\s*[“”»]\s*<br>/i,
      song("qu-est-devenue-la-madelon", "Qu’est devenue la Madelon ?") + "<br><em>")
    .replace(/«\s*La Madelon\s*»(?= interprété en ouverture)/i, '<em class="song-title">La Madelon</em>')
    .replace(/«\s*Madelon\s*»/gi, madelon)
    .replace(/«\s*Orphée\s*»/g, song("orphee", "Orphée"))
    .replace(/«\s*Route enchantée\s*»\s*,/, song("la-route-enchantee", "Route enchantée") + ",")
    .replace(/«\s*Verlaine\s*»/, song("verlaine", "Verlaine"))
    .replace(/«\s*Java du diable\s*»\s*,/, song("la-java-du-diable", "Java du diable") + ",")
    .replace(/«\s*Voix du ciel\s*»|Voix du ciel(?=\)<br>)/g, song("les-voix-du-ciel", "Voix du ciel"))
    .replace(/«\s*Nar+rbonne mon amie\s*»/i, song("narbonne-mon-amie", "Narbonne mon amie"))
    .replace(/La Route enchantée(?=, <em>de)/, song("la-route-enchantee", "La Route enchantée"))
    .replace(/Voix du ciel(?=, <em>de)/, song("les-voix-du-ciel", "Voix du ciel"))
    .replace(/Relations mondaines(?=, <em>de)/, song("les-relations-mondaines", "Relations mondaines"))
    .replace(/Ma philosophie(?=<em> et)/, song("ma-philosophie", "Ma philosophie"))
    .replace(/Obéis au bey(?=\. <em>)/, song("obeis-au-bey", "Obéis au bey"))
    .replace(/J’aime le music-hall(?=, <em>ne seraient)/, song("moi-j-aime-le-music-hall", "J’aime le music-hall"))
    .replace(/«\s*Chanson d’automne\s*»/, '<em>Chanson d’automne</em>')
    .replace(/>La Mer<\/a>/g, ">La mer</a>"));
}

function alhambraSongTitles(field: Field, html: string): string {
  if (field === "intro") return html.replace(/<em>Ma pomme<\/em>|[“«]\s*Ma pomme\s*[”»]/, '<em class="song-title">Ma pomme</em>');

  const mer = '<a href="/chansons/la-mer">La mer</a>';
  const clio = '<a href="/chansons/mam-zelle-clio">Mam’zelle Clio</a>';
  const formatted = emphasizeSongLinks(html
    .replace("<em>La mer</em>", `<em>${mer}</em>`)
    .replace(/<em>(Les coupeurs de bois, .*?), et une nouveauté:\s*(<a href="\/chansons\/tu-n-as-plus-de-coeur">.*?<\/a>),<\/em>/,
      (_list, songs: string, last: string) => {
        const titles = songs.replace("Les coupeurs de bois", '<a href="/chansons/les-coupeurs-de-bois">Les coupeurs de bois</a>')
          .replace("Mamzelle Clio", clio)
          .split(", ")
          .map((song) => `<em>${song}</em>`).join(", ");
        return `${titles}, et une nouveauté : <em>${last}</em>,`;
      })
    .replace(/«\s*Ménilmontant\s*»/, '<a href="/chansons/menilmontant">Ménilmontant</a>')
    .replace("Mamzelle Clio, La mer, le bon roi Dagobert", `${clio}, ${mer}, Le bon roi Dagobert`)
    .replace(/«\s*Boum\s*»/, '<a href="/chansons/boum">Boum !</a>')
    .replace(/(<a href="\/chansons\/boum">)Boum(<\/a>)/g, "$1Boum !$2")
    .replace(/«\s*La mer\s*»/g, `<em>${mer}</em>`)
    .replace(/(<a href="\/chansons\/boum">)Boum !(<\/a>)/g, "$1Boum !$2")
    .replace(/(?<!>)Le bon roi Dagobert(?=,)/, '<a href="/chansons/le-roi-dagobert">Le bon roi Dagobert</a>')
    .replace(/(?:«\s*)?La Mère Michel(?:\s*»)? ou (?:«\s*)?À la claire fontaine(?:\s*»)?/,
      '<em class="song-title">La Mère Michel</em> ou <em class="song-title">À la claire fontaine</em>'));
  return formatted.replace(
    /<p>Au programme, une quinzaine de chansons, parmi lesquelles (.*?)\.<\/p>/,
    (original, paragraph: string) => {
      const songs = paragraph.match(/<em class="song-title">[^]*?<\/em>/g);
      if (!songs || songs.length !== 12) return original;
      const items = songs.map((title, index) => {
        if (index === 0) return `<li>${title} (chanson d’entrée)</li>`;
        if (index === songs.length - 1) return `<li>${title} (nouveauté)</li>`;
        return `<li>${title}</li>`;
      });
      const closing = paragraph.slice(paragraph.lastIndexOf("</em>") + "</em>".length);
      return "<h2>Les chansons du récital</h2>\n<p>Au programme, une quinzaine de chansons.</p>\n" +
        '<ul class="live-paris-tracks">\n' + items.join("\n") + "</ul>\n<p>" +
        songs[songs.length - 1] + closing + ".</p>";
    });
}

function bobinoSongTitles(html: string): string {
  const withLinks = html
    .replace(/<em>(<a href="\/chansons\/la-dame-de-beziers"[\s\S]*?moi-j-aime-le-music-hall">[^<]+<\/a>)<\/em>/,
      (_list, titles: string) => titles
        .replace("A mi-chemin", '<a href="/chansons/a-mi-chemin">À mi-chemin</a>')
        .replace("La cigale et la fourmi", '<a href="/chansons/la-cigale-et-la-fourmi">La cigale et la fourmi</a>')
        .replace("Qu’est devenue la Madelon", '<a href="/chansons/qu-est-devenue-la-madelon">Qu’est devenue la Madelon</a>')
        .replace("La mer", '<a href="/chansons/la-mer">La mer</a>')
        .replace("Je chante", '<a href="/chansons/je-chante">Je chante</a>'))
    .replace("<em>Ma pauvre chanson</em>", '<a href="/chansons/ma-pauvre-chanson">Ma pauvre chanson</a>')
    .replace("« Toi, ma pauvre chanson »", '<a href="/chansons/ma-pauvre-chanson">Toi, ma pauvre chanson</a>')
    .replace(/« La [Mm]er »/g, '<a href="/chansons/la-mer">La mer</a>')
    .replace("« L’âme des poètes »", '<a href="/chansons/l-ame-des-poetes">L’âme des poètes</a>')
    .replace("« Y a d’la joie ».", '<a href="/chansons/y-a-d-la-joie">Y a d’la joie</a> ».')
    .replace("« Je chante »", '<a href="/chansons/je-chante">Je chante</a>')
    .replace("« Mamzelle Clio »", '<a href="/chansons/mam-zelle-clio">Mamzelle Clio</a>')
    .replace("« Tarentelle de Caruso »", '<a href="/chansons/la-tarentelle-de-caruso">Tarentelle de Caruso</a>')
    .replace('« <a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a> ! »', '<a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a> !')
    .replace('« <a href="/chansons/une-noix">Une noix</a> – qu’y', '<a href="/chansons/une-noix">Une noix</a> – « qu’y')
    .replace(">La Mer</a>", ">La mer</a>")
    .replace(">L’epicière</a>", ">L’épicière</a>")
    .replace('<em class="song-title">On attendait d’avoir vingt ans</em>',
      '<a href="/chansons/on-attendait-d-avoir-vingt-ans">On attendait d’avoir vingt ans</a>')
    .replace("Ce que c’est triste, Venise, avec Aznavour", 'Ce <em class="song-title">que c’est triste, Venise</em>, avec Aznavour');
  return emphasizeSongLinks(withLinks);
}

function theatreDeLaVilleSongTitles(field: Field, html: string): string {
  const mer = '<a href="/chansons/la-mer">La mer</a>';
  const clio = '<a href="/chansons/mam-zelle-clio">Mam’zelle Clio</a>';
  const joie = '<a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a>';
  if (field === "intro") {
    const withLinks = html.replace(/<em>(<a href="\/chansons\/rachel-dans-ta-maison"[\s\S]*?je-chante">Je chante<\/a>)\.<\/em>/,
      (_list, titles: string) => titles.replace("Mamzelle Clio", clio).replace("La mer", mer) + ".");
    return emphasizeSongLinks(withLinks);
  }

  const withLinks = html
    .replace(/1939,\s*<\/em>[«»\s]*Mam[’']zelle Clio[«»\s]*<em>/, "1939, </em>" + clio + "<em>")
    .replace("ce sont La Mer<em> et </em>Y’a d’la joie", "ce sont " + mer + "<em> et </em>" + joie)
    .replace("son hymne </em>La mer».", "son hymne </em>" + mer + ".")
    .replace("réclamant </em>La mer<em>", "réclamant </em>" + mer + "<em>")
    .replace("créateur de </em>La Mer<em>", "créateur de </em>" + mer + "<em>");
  return emphasizeSongLinks(withLinks);
}

function nuitDuJouetSongTitles(html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  return emphasizeSongLinks(html
    .replace("« Jupon vole »", '<em class="song-title">Jupon vole</em>')
    .replace("Elle chante le Jardin Extraordinaire !", "Elle chante " + song("le-jardin-extraordinaire", "Le jardin extraordinaire") + " !")
    .replace("ils jouent maintenant Kangourou !", "ils jouent maintenant " + song("kangourou", "Kangourou") + " !")
    .replace("<em>La Madelon.</em>", '<em class="song-title">La Madelon</em>.')
    .replace(/<em>(<a href="\/chansons\/fleur-bleue">Fleur bleue<\/a>), <\/em>/, "$1, ")
    .replace(/<em>La Mer ?<\/em>/g, (original) =>
      song("la-mer", "La mer") + (original.includes("Mer ") ? " " : ""))
    .replace("« débit de lait »", song("debit-de-l-eau-debit-de-lait", "débit de lait"))
    .replace("<em>L’âme des poètes</em>", song("l-ame-des-poetes", "L’âme des poètes"))
    .replace("« Une étoile m’a dit »</em>(sic)<em>", '</em><em class="song-title">Une étoile m’a dit</em> (sic)<em>')
    .replace(/(Voici la composition de son tour de chant :)<br><em>\s*(.*?)\.<\/em><\/p>/,
      (original, lead: string, repertoire: string) => {
        const titles = repertoire.trim().split(/\s+–\s*/);
        if (titles.length !== 10) return original;
        const items = titles.map((title) => {
          if (title === "Les coupeurs de bois") return song("les-coupeurs-de-bois", title);
          if (title === "La cigale et la fourmi") return song("la-cigale-et-la-fourmi", title);
          return title.replace(">Boum</a>", ">Boum !</a>");
        });
        return lead + "</p>\n<ol>\n" + items.map((title) => `<li>${title}</li>`).join("\n") + "\n</ol>";
      }));
}

function distinctionsSongTitles(html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  return emphasizeSongLinks(html
    .replace("<em>Boum !</em>", song("boum", "Boum !"))
    .replace("<em>Voyage au Canada</em>", song("voyage-au-canada", "Voyage au Canada"))
    .replace(/<em>(Rien qu’une chanson, <a href="\/chansons\/ou-sont-ils-donc">[^<]+<\/a>, <a href="\/chansons\/du-soir-au-lendemain">[^<]+<\/a>)<\/em> et <em>Rome<\/em>/,
      (_list, titles: string) => titles.replace("Rien qu’une chanson", song("rien-qu-une-chanson", "Rien qu’une chanson")) + " et " + song("rome", "Rome"))
    .replaceAll("<em>La mer</em>", song("la-mer", "La mer"))
    .replace('href="/chansons/la-mer">La Mer</a>', 'href="/chansons/la-mer">La mer</a>')
    .replace(/<em><a href="\/chansons\/dis-moi-quel-est-ton-nom">Dis-moi quel est ton nom<\/a>\s*\?<\/em>/,
      song("dis-moi-quel-est-ton-nom", "Dis-moi quel est ton nom ?"))
    .replace("l'album<em>Mon coeur s'envole</em>", "l’album <cite>Mon cœur s’envole</cite>")
    .replace(/<figcaption>[^<]+/g, (caption) => caption.replace(
      /Vous qui passez sans me voir|Boum !|Voyage au Canada|L’âme des poètes|Où sont-ils donc \?|\bRome\b|Printemps à Rio|Kangourou|L’horrible tango|La Mer|Mon cœur s’envole/g,
      (title) => title === "Mon cœur s’envole" ? `<cite>${title}</cite>` :
        `<em class="song-title">${title.replace("La Mer", "La mer").replace(/ ([!?])$/, " $1")}</em>`)));
}

function pleyelSongTitles(html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  const italic = (title: string) => `<em class="song-title">${title}</em>`;
  const unlinked = new Map([
    ["Ma maison", song("ma-maison", "Ma maison")],
    ["Place au théâtre", italic("Place au théâtre")],
    ["Chanson de l'ours", song("la-chanson-de-l-ours", "La chanson de l’ours")],
    ["J'ai ta main dans ma main", song("j-ai-ta-main", "J’ai ta main dans ma main")],
    ["Les bœufs", song("les-boeufs", "Les bœufs")],
  ]);
  return emphasizeSongLinks(html
    .replace(/<p>Voici son répertoire d'alors, en 1951\s*:<br>([^]*?)<\/p>/,
      (original, program: string) => {
        const tracks = program.replace(/<\/?em(?: class="song-title")?>/g, "")
          .replace(/<br>\s*\(entracte\)\s*–\s*/i, "")
          .split(/(?:^|<br>)\d+\.\s+/).slice(1)
          .map((track) => track.trim().replace(/\s*\($|\s*–$/, "").trim().replace("(1ère audition)", "(première audition)"));
        if (tracks.length !== 24) return original;
        const list = (start: number, items: string[]) => `<ol class="live-paris-tracks" start="${start}">${items.map((title) =>
          `<li>${unlinked.get(title) ?? title}</li>`).join("\n")}</ol>`;
        return "<h2>Le programme du récital de 1951</h2>\n<h3>Première partie</h3>\n" +
          list(1, tracks.slice(0, 12)) + "\n<h3>Seconde partie</h3>\n" + list(13, tracks.slice(12));
      })
    .replace('du « Chêne et le roseau ». des « Bœufs »', 'du ' + italic("Chêne et le roseau") + ', des ' + song("les-boeufs", "Bœufs"))
    .replace("<em>la Madelon.</em>", italic("La Madelon") + ".")
    .replace(/«\s*L['’][ÂAâa]me des [Pp]oètes\s*»/g, song("l-ame-des-poetes", "L’âme des poètes"))
    .replace(/«\s*Jardin extraordinaire\s*»/, song("le-jardin-extraordinaire", "Jardin extraordinaire"))
    .replace(/«\s*Je t'attendrai à la porte du garage\s*»/, song("a-la-porte-du-garage", "Je t’attendrai à la porte du garage"))
    .replace(/«\s*<em class="song-title"><a href="\/chansons\/j-ai-ta-main">J’ai ta main<\/a><\/em> dans la mienne\s*»/, song("j-ai-ta-main", "J’ai ta main dans la mienne"))
    .replace(/"Y a d'la joie"/, song("y-a-d-la-joie", "Y’a d’la joie"))
    .replace(/<a href="\/chansons\/les-poetes-descendent-dans-la-rue">Les poètes descendent dans la rue<\/a>/, "<cite>Les poètes descendent dans la rue</cite>")
    .replaceAll('href="/chansons/la-mer">La Mer</a>', 'href="/chansons/la-mer">La mer</a>')
    .replaceAll('href="/chansons/que-reste-t-il-de-nos-amours">Que reste-t-il de nos amours</a>', 'href="/chansons/que-reste-t-il-de-nos-amours">Que reste-t-il de nos amours ?</a>'));
}

function liveInParisSongTitles(html: string): string {
  const song = (slug: string, title: string) => `<a href="/chansons/${slug}">${title}</a>`;
  const extraSongs: Record<string, string> = {
    "En attendant ma belle": "en-attendant-ma-belle",
    "La cigale et la fourmi": "la-cigale-et-la-fourmi",
    "Les coupeurs de bois": "les-coupeurs-de-bois",
    "Le pauvre Antoine": "le-pauvre-antoine",
    "Sacré farceur": "sacre-farceur",
    "Les bœufs": "les-boeufs",
    "Qu’est devenue la Madelon": "qu-est-devenue-la-madelon",
    "L’âme des poètes": "l-ame-des-poetes",
    "Y d’la joie": "y-a-d-la-joie",
  };
  const formatted = emphasizeSongLinks(html
    .replace(/<a href="[^"]+">[^<]*<\/a>|En attendant ma belle|La cigale et la fourmi|Les coupeurs de bois|Le pauvre Antoine|Sacré farceur|Les bœufs|Qu’est devenue la Madelon(?:[  ]*\?)?|L’[Ââ]me des poètes|Y d’la joie/g,
      (match) => {
        if (match.startsWith("<a ")) return match;
        const title = match.replace(/\s*\?$/, "").replace("L’Âme", "L’âme");
        const slug = extraSongs[title];
        if (!slug) return match;
        if (slug === "qu-est-devenue-la-madelon") return song(slug, "Qu’est devenue la Madelon ?");
        return song(slug, title === "Y d’la joie" ? "Y’a d’la joie" : title);
      })
    .replace(/(<a href="\/chansons\/la-mer">)La Mer(<\/a>)/g, "$1La mer$2")
    .replace(/(<a href="\/chansons\/(?:dis-moi-quel-est-ton-nom|que-reste-t-il-de-nos-amours|ou-sont-ils-donc)">[^<]*?)(?:[  ]*\?)?(<\/a>)/g, "$1 ?$2")
    .replace(/(<a href="\/chansons\/boum">)Boum(<\/a>)/g, "$1Boum !$2")
    .replace("<em>Orphée</em>", song("orphee", "Orphée"))
    .replace("<strong>Orphée surprend</strong>", "<strong>" + song("orphee", "Orphée") + " surprend</strong>")
    .replace(/<em(?: class="song-title")?>(<a href="\/chansons\/[^"]+">[^<]+<\/a>)([.])\s*<\/em>/g, "$1$2")
    .replace(/<em>« Anthologie - Y a d’la joie- »<\/em>/, "<cite>Anthologie – Y’a d’la joie</cite>")
    .replace(/<em>« Charles Trenet sur scène – Récital Etoile 1961 »(,[^<]*)/, "<cite>Charles Trenet sur scène – Récital à l’Étoile 1961</cite>$1")
    .replace(/(<a href="\/chansons\/y-a-d-la-joie">[^<]+<\/a>)\.w<\/em>/, "$1.")
    .replace(/<em> « Live in Paris »<\/em>/, " <cite>Live in Paris</cite>")
    .replace(/<em>« (<a href="\/chansons\/la-mer">[^<]+<\/a>)<\/em> et<em> ([^]*?abordées lors des concerts\.) <\/em>»/, "« $1 et $2 »"));
  return formatted
    .replace(/<br>Ce CD comporte les titres suivants\s*:/, "")
    .replace(/<ol class="live-paris-tracks">([\s\S]*?)<\/ol>/,
      (original, items: string) => {
        const tracks = items.match(/<li>[^]*?<\/li>/g);
        if (!tracks || tracks.length !== 23) return original;
        tracks[3] = tracks[3]!.replace("<li>", "<li>Présentation de ");
        const parts = [
          [0, 12, "Musicorama du 27 décembre 1961"],
          [12, 17, "Olympia, décembre 1956"],
          [17, 23, "Théâtre de l’Étoile, 3 mars 1961"],
        ] as const;
        return '<h2>Les 23 pistes du CD</h2>\n' + parts.map(([start, end, title]) =>
          `<h3>${title}</h3>\n<ol class="live-paris-tracks" start="${start + 1}">${tracks.slice(start, end).join("\n")}</ol>`).join("\n");
      })
    .replace(/<p>Voici les titres des chansons interprétées au Théâtre de l’[EÉ]toile en 1961\s*:<br>-?\s*1ère série de récitals du 3 mars au 9 avril<\/p>/i,
      "<h3>Du 3 mars au 9 avril 1961</h3>")
    .replace(/<p>2ème série de récitals du 4 octobre au 10 décembre<\/p>/i,
      "<h3>Du 4 octobre au 10 décembre 1961</h3>")
    .replace(/<p>(?:<em>)?(Première|Deuxième) partie : (.*?)\.(?:<\/em>)?<\/p>/g,
      (_paragraph, part: string, titles: string) => {
        const tracks = titles.split(/\s+[–-]\s+/);
        const items = tracks.map((title) => `<li>${title}</li>`).join("\n");
        return `<h4>${part} partie</h4>\n<ol class="live-paris-tracks">${items}</ol>`;
      });
}

function emphasizeSongLinks(html: string): string {
  return html
    .replace(/<em(?: class="song-title")?>(\s*)(<a href="\/chansons\/[^"]+">[^<]+<\/a>)([.]?)<\/em>/g, "$1$2$3")
    .replace(/<a href="\/chansons\/[^"]+">[^<]+<\/a>/g, '<em class="song-title">$&</em>');
}

export function olympia1975SongTitles(html: string): string {
  const clio = '<a href="/chansons/mam-zelle-clio">Mam’zelle Clio</a>';
  const dame = '<a href="/chansons/la-dame-au-piano">La dame au piano</a>';
  const unlinkedTitle = (title: string) => '<em class="song-title">' + title + '</em>';
  const completeTitles = (titles: string) => titles
    .replace("Samedi soir usagé", unlinkedTitle("Samedi soir usagé"))
    .replace("Le mécène", unlinkedTitle("Le mécène"))
    .replace("Le gros Bill", unlinkedTitle("Le gros Bill"))
    .replace("Mamzelle Clio", clio)
    .replace("La dame au piano", dame)
    .replace("Qu’est devenue la Madelon", unlinkedTitle("Qu’est devenue la Madelon"));
  const withLinks = html
    .replace(/(<p>Extrêmement bien dosé[\s\S]*?mesures\s*:)\s*<em>(Samedi soir usagé[\s\S]*?),\s*<\/em>\s*-\s*Entracte\s*-\s*<em>([\s\S]*?)\s*\.{3}<\/em><\/p>/,
      (original, lead: string, first: string, second: string) => {
        const parts = [first, second].map((titles) => completeTitles(titles).split(/,\s+/));
        if (parts[0]?.length !== 17 || parts[1]?.length !== 23) return original;
        const list = (titles: string[], start: number) => '<ol class="olympia-repertoire" start="' + start + '">\n' +
          titles.map((title) => "<li>" + title + "</li>").join("\n") + "\n</ol>";
        return lead + '</p>\n<p><strong>Première partie</strong></p>\n' + list(parts[0], 1) +
          '\n<p><strong>Seconde partie</strong></p>\n' + list(parts[1], 18);
      })
    .replace(/(avec tous les titres de la marque\s*:\s*)<em>(Samedi soir usagé[\s\S]*?)<\/em>/,
      (_list, lead: string, titles: string) => lead + completeTitles(titles))
    .replace('TRENET–DALI : EN TOUTE FOLIE <em class="song-title">Sur le fil</em>',
      'TRENET–DALI : EN TOUTE FOLIE <em>Sur le fil</em>')
    .replace("« Y a d’la joie ? Bon", '« <a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a> ? Bon')
    .replace("« Les pelouses vertes »", '<a href="/chansons/les-pelouses-sportives">Les pelouses vertes</a>')
    .replace("le tout nouveau </em>Gros Bill.", "le tout nouveau </em>" + unlinkedTitle("Gros Bill") + ".")
    .replace("et Mam’zelle Clio qui pourrait", "et " + clio + " qui pourrait")
    .replace("et <em>La vie qui va</em> ayant", 'et <a href="/chansons/la-vie-qui-va">La vie qui va</a> ayant')
    .replace("quelquefois<em> La romance de Paris.</em>", 'quelquefois <a href="/chansons/la-romance-de-paris">La romance de Paris</a>.')
    .replace("avec Le Mécène et", "avec " + unlinkedTitle("Le mécène") + " et")
    .replace("deuxième avec La dame au piano et", "deuxième avec " + dame + " et")
    .replaceAll(">La Mer</", ">La mer</")
    .replace(">À l’Ile Maurice</a>", ">À l’île Maurice</a>")
    .replace('«Chansons en liberté» de 1973, <em class="song-title"><a href="/chansons/fidele">Fidèle</a></em> de 1971',
      "<em>Chansons en liberté</em> de 1973, <em>Fidèle</em> de 1971")
    .replace('intitulé «OLYMPIA»', "intitulé <em>Olympia</em>")
    .replace("titre de «La Mer – nouvelle version 1975»", "titre de <em>La Mer – nouvelle version 1975</em>")
    .replace("Voir la vidéo de La Mer à l’Olympia", "Voir la vidéo de <em>La mer</em> à l’Olympia")
    .replace("45-tours La Dame au piano. Photo", "45-tours " + dame + ". Photo");
  return emphasizeSongLinks(withLinks);
}

const olympia1971Programme = [
  "fidele", "chante-le-vent", "les-chiens-loups", null, "rachel-dans-ta-maison",
  "l-oiseau-des-vacances", "au-bal-de-la-nuit", "l-abbe-a-l-harmonium", "le-revenant",
  "il-y-avait-des-arbres", "kangourou", "ou-sont-ils-donc", null,
  "la-famille-musicienne", "que-reste-t-il-de-nos-amours", "mam-zelle-clio",
  "la-tarentelle-de-caruso", "boum", "la-folle-complainte", "le-jardin-extraordinaire",
  "l-heritage-infernal", "le-soleil-et-la-lune", "la-romance-de-paris", "la-mer",
  "y-a-d-la-joie", "je-chante", "l-ame-des-poetes", "moi-j-aime-le-music-hall", "douce-france",
];

export function olympia1971SongTitles(html: string): string {
  const song = (slug: string, title: string) => '<a href="/chansons/' + slug + '">' + title + "</a>";
  const withLinks = html
    .replace(/<blockquote>\s*<em>1\) Fidèle,[\s\S]*?29\) Douce France\.\s*<\/em>\s*<\/blockquote>/,
      (programme) => {
        const entries = [...programme.matchAll(/(\d+)\)\s*(.*?)(?:[,;]\s*(?=\d+\))|\.(?=\s*<\/em>))/gs)];
        if (entries.length !== olympia1971Programme.length || entries.some((entry, index) => Number(entry[1]) !== index + 1)) return programme;
        const titles = entries.map((entry, index) => {
          const entryText = entry[2]!.trim();
          const title = entryText.replace(/\s*\(.+?\)$/, "")
            .replace("Mamzelle Clio", "Mam’zelle Clio")
            .replace("Y a d’la joie", "Y’a d’la joie")
            .replace("Implorante la Plante", "Implorante la plante")
            .replace("Moi, j’aime le music-hall", "Moi j’aime le music-hall");
          const note = entryText.match(/\s*\(.+?\)$/)?.[0]
            ?.replace("Revoir Paris", song("revoir-paris", "Revoir Paris")) ?? "";
          const slug = olympia1971Programme[index];
          const label = slug ? song(slug, title) : '<em class="song-title">' + title + "</em>";
          return "<li>" + label + note + "</li>";
        });
        return '<ol class="olympia-repertoire">\n' + titles.join("\n") + "\n</ol>";
      })
    .replace("<em> Le revenant</em>", song("le-revenant", "Le revenant"))
    .replace("<em>Le revenant</em>", song("le-revenant", "Le revenant"))
    .replace("avant-première <em>Fidèle</em>", "avant-première " + song("fidele", "Fidèle"))
    .replace(/«\s*(<a href="\/chansons\/il-y-avait-des-arbres">Il y avait des arbres<\/a>)…\s*»/, "$1…")
    .replace("« Il y avait des arbres… »", song("il-y-avait-des-arbres", "Il y avait des arbres") + "…")
    .replaceAll("« La romance de Paris »", song("la-romance-de-paris", "La romance de Paris"))
    .replaceAll("« L’âme des poètes »", song("l-ame-des-poetes", "L’âme des poètes"))
    .replaceAll("« Rachel »", song("rachel-dans-ta-maison", "Rachel"))
    .replaceAll(">La Mer</a>", ">La mer</a>")
    .replace("Y a d’la joie à l’Olympia", song("y-a-d-la-joie", "Y’a d’la joie") + " à l’Olympia")
    .replace("« Douce France, cher pays de mon enfance… »",
      song("douce-france", "Douce France") + ", « cher pays de mon enfance… »")
    .replace("avait chanté :</em> « J’aime la terre", "avait chanté dans </em>" + song("un-rien-me-fait-chanter", "Un rien me fait chanter") + " : « J’aime la terre")
    .replace("comme la fleur bleue qu’il cultive dans son jardin extraordinaire", "comme la " +
      song("fleur-bleue", "fleur bleue") + " qu’il cultive dans son " + song("le-jardin-extraordinaire", "jardin extraordinaire"))
    .replace("n’auront pour jardin extraordinaire que", "n’auront pour " + song("le-jardin-extraordinaire", "jardin extraordinaire") + " que")
    .replace("<em>Où êtes-vous allées mes belles amourettes</em>", '<em class="song-title">Où êtes-vous allées mes belles amourettes</em>')
    .replace("45-tours Au bal de la nuit / Le Revenant,", "45-tours " +
      song("au-bal-de-la-nuit", "Au bal de la nuit") + " / " + song("le-revenant", "Le revenant") + ",")
    .replace("45-tours L’Oiseau des vacances,", "45-tours " + song("l-oiseau-des-vacances", "L’oiseau des vacances") + ",")
    .replace("Pochette de l’album Fidèle,", "Pochette de l’album <em>Fidèle</em>,");
  return emphasizeSongLinks(withLinks);
}
