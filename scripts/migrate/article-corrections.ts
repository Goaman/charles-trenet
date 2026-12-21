export const ARTICLE_AUTHOR_OVERRIDES: Readonly<Partial<Record<number, string>>> = {
  98: "Gérard Foussier, dit Gérard Brumières",
  107: "Henri Fluchère",
  111: "Elisabeth Duncker",
  114: "Elisabeth Duncker",
  116: "Elisabeth Duncker",
  123: "Elisabeth Duncker",
  126: "Elisabeth Duncker",
  129: "Elisabeth Duncker",
  133: "Elisabeth Duncker",
  139: "Elisabeth Duncker",
  141: "Elisabeth Duncker",
  150: "Elisabeth Duncker",
  152: "Elisabeth Duncker",
  154: "Elisabeth Duncker",
  157: "Jean Séraphin",
  162: "Elisabeth Duncker",
};

const museumUrl = "https://www.audetourisme.com/fr/fiche/narbonne/maison-natale-de-charles-trenet_TFOPCULAR0110000076/";

function enlargeIllustrations(html: string): string {
  return html.replace(/<img\b[^>]*\bwidth="(\d+)" height="(\d+)"[^>]*>/g, (image, width, height) => {
    const displayWidth = Math.min(640, Math.round(Number(width) * 1.5));
    const displayHeight = Math.round(Number(height) * displayWidth / Number(width));
    return image.replace(`width="${width}" height="${height}"`, `width="${displayWidth}" height="${displayHeight}"`);
  });
}

function formatChebelInterview(html: string): string {
  const trenetReplies = [
    "Oh, il y en a même deux", "Oh, c’est un petit mot", "C’est-à-dire qu’il y a des chansons",
    "Où je suis resté", "Elle a chanté aussi", "C’est un collaborateur", "Oh, pas plus",
    "Oui, le duo", "Non. « Y’a d’la joie »", "J’ai rencontré Raoul Breton", "Oui, c’était Johnny",
    "Oui, sincèrement", "Cécile Aubry, oui", "Oui, cette année-là", "Cette chanson a été créée",
    "C’est un livre que j’avais écrit", "J’aurais pu dire", "« Quand les beaux jours seront là »",
    "Mais on n’a pas tellement", "Non, pas à l’ABC", "Oui, j’ai commencé les récitals",
    "Si. Mais j’ai peur", "Oui, j’ai pas mal de tableaux", "Oui, beaucoup", "Jamais. On a retrouvé",
    "C’est un souvenir d’une plage", "Je crois que Philippe Parès", "Non, beaucoup moins",
    "Oui, je l’ai perdu", "Non, non, non", "Oh, je ne me rappelle plus", "Tout naturellement",
    "Oh beaucoup", "Il faut dire que c’était", "Oui, c’est un enregistrement",
    "Non, cela m’est arrivé", "Oui, certainement",
  ];

  return html.replace(/<p>Claude CHEBEL[\s\S]*?(?=<p><img src="\/media\/preface-chansons-sans-epoque\.jpg")/, (interview) =>
    interview.replace(/<p>([\s\S]*?)<\/p>/g, (paragraph, line: string) => {
      if (line.startsWith("Charles Trenet : <br>")) {
        return paragraph.replace(/(<br>)(.*)<\/p>/, "$1<em>$2</em></p>");
      }
      if (line.startsWith("- Oui, de temps en temps")) {
        return paragraph.replace(/^<p>(.*?)<br>/, "<p><em>$1</em><br>");
      }
      if (line.startsWith("<em>(Charles rit)</em>")) {
        return paragraph.replace("</em>", "").replace("</p>", "</em></p>");
      }
      return trenetReplies.some((start) => line.startsWith(`- ${start}`)) ? `<p><em>${line}</em></p>` : paragraph;
    }),
  );
}

export function correctArticle(id: number, intro: string, body: string): [string, string] {
  switch (id) {
    case 45:
      body = body.replace(/Mes Jeunes Année\b/g, "Mes Jeunes Années")
        .replace(/<a href="\/textes\/sa-maison-natale-a-narbonne"><em>Des images, de la maison natale de Charles \?<\/em><\/a>/,
          `<a href="${museumUrl}" rel="noopener nofollow">Visiter la maison natale de Charles Trenet à Narbonne</a>`);
      break;
    case 46:
      // Reuse the portrait from the archive’s account of the 1963 Nuit du jouet.
      intro = intro.replace(/<img\b[^>]*src="\/media\/bruno1\.jpg"[^>]*>/,
        '<img src="/media/nuit-du-jouet-1963.jpg" width="288" height="510" alt="Charles Trenet sur scène" loading="lazy" decoding="async" class="float-right" style="clip-path:inset(1.18% 1.39% 0.59% 2.08%)">');
      break;
    case 48:
      body = body.replace(/\s*<p><a href="http:\/\/www\.cybertheque\.fr\/perso\/anita\/vian\/"[^>]*>[^<]*<\/a><\/p>/, "");
      break;
    case 62:
      intro = intro.replace(/(<a href="\/chansons\/l-ame-des-poetes"><em>[^<]+<\/em>)(,[\s\S]*?voir notre )<\/a>/, "$1</a>$2");
      break;
    case 63:
      body = body.replace(/Le temps nous a manqué,[\s\S]*?(?=<p>Caroline et moi)/, "Le temps nous a manqué.</p>\n");
      break;
    case 66:
    case 69:
      intro = enlargeIllustrations(intro);
      body = enlargeIllustrations(body);
      break;
    case 73:
      body = body.replace(/J['’]aimerai voir la chambre/, "J’aimerais voir la chambre");
      break;
    case 81:
      body = body.replace("« accueil formidable.", "« accueil formidable ».")
        .replace(/<p>Charles grogne[\s\S]*?parvenir dès le lendemain\.<\/p>/, (quote) =>
          quote.replace(/<p>([\s\S]*?)<\/p>/g, "<p><em>$1</em></p>"));
      break;
    case 86:
      body = body.replace("Et les piles ?", "Et les poules ?");
      break;
    case 91:
      body = body.replace(/\batendent\b/, "attendent").replace(/\bprove que\b/, "prouve que")
        .replace(/Le fou chantant possède même sa page sur le réseau social Facebook <a href="http:\/\/www\.facebook\.com\/home\.php[^"]+"[^>]*>[^<]*<\/a>!/,
          'Le Fou chantant a aujourd’hui une <a href="https://www.facebook.com/charlestrenet" rel="noopener nofollow">page officielle sur Facebook</a>.');
      break;
    case 94:
      body = body.replace(/\s*<p>Pour ceux qui ne me croient pas\s*:<br>http:\/\/www\.leblogtvnews\.com\/article-matthieu-noel-[^<]+<\/p>/, "");
      break;
    case 98:
    case 107:
      intro = intro.replace(/^<p>(?:<(?:strong|em)>)+Par (?:Gérard FOUSSIER, dit Gérard Brumières\.|Henri Fluchère)(?:<\/(?:strong|em)>)+<\/p>\s*/i, "");
      break;
    case 100:
      intro = intro.replace("<p>- Bonjour Charles Trenet, en forme ?</p>", "<p><em>- Bonjour Charles Trenet, en forme ?</em></p>");
      body = body.replace(/<p><em>(- (?:J’ai toujours l’intention de faire une rentrée|Il a très bien marché, mais c’est quand même un théâtre de quartier)[^<]*?)\s*<\/em><\/p>/g, "<p>$1</p>");
      break;
    case 103:
      body = formatChebelInterview(body);
      break;
    case 111:
      body = body.replace(/<p>Préface\s*<\/p>\s*<p>« Demandez le programme »[\s\S]*?<\/p>/,
        '<div class="cirque-preface">$&</div>');
      break;
  }
  return [intro, body];
}

// Apply after the legacy illustrations and song links have been formatted.
export function finishArticle(id: number, intro: string, body: string, series: string | null) {
  if (ARTICLE_AUTHOR_OVERRIDES[id]) {
    intro = intro.replace(/(<p>|<br>)(?:<strong>|<small>)?<em>(?:Par|Recueilli par) (?:Elisabeth Duncker|Jean Séraphin)\.?<\/em>(?:<\/strong>|<\/small>)?<\/p>/,
      (_, start) => start === "<p>" ? "" : "</p>").trim();
  }
  if (series === "Les grands moments") {
    // The article template links to the next published episode.
    body = body.replace(/<p><a href="\/articles\/[^"]+">Lire [^<]*<\/a>\.<\/p>\s*/g, "")
      .replace(/<p><strong>(?:\*\* |<br>A )?LIRE PROCHAINEMENT[^]*?(?=<hr\s*\/?>)/, "").trimEnd();
  }
  if (id === 14) {
    body = body
      .replace('" la petite sour des riches"', "« la petite sœur des riches »")
      .replace("Soixante-six ans après !</p>",
        'Soixante-six ans après !</p>\n<p><small>La chanson évoquée ici est <em class="song-title">La tramontane</em>.</small></p>');
  }
  if (id === 17) {
    body = body.replace("Cette liste n'est pas exhaustive mais vous trouverez",
      "Cette liste ne recense pas tous les recueils de textes et de chansons de Charles Trenet. Vous trouverez");
  }
  if (id === 30) body = body.replace("ses adieux à la scène en 1965", "ses adieux à la scène en 1975");
  if (id === 91) body = body.replace("Internert", "internet");
  if (id === 114) {
    body = body.replace("<em>« Le piano à bretelles »</em>", "« Le Piano à bretelles »")
      .replace(/<a href="https:\/\/www\.fremeaux\.com\/fr\/7039-[^"]+">([^<]+)<\/a>/, "$1");
  }
  if (id === 115) intro = intro.replace(/^<p>À l’occasion du Centenaire[^<]+<\/p>\s*/, "");
  if (id === 119) intro = intro.replace(/ <a href="#(?:coquatrix|pierre|besnard)">\(voir plus bas\)<\/a>/g, "");
  if (id === 122) intro = intro.replace("<em>Carnet d’une liberté</em>", "« Carnet d’une liberté »");
  if (id === 127) {
    body = body.replace(/<p>(?!Propos recueillis par)/g, '<p class="interview-answer">');
  }
  if (id === 129) {
    // Les légendes de ces deux photos sont déjà reprises sous les portraits.
    body = body
      .replace(/clip-path:inset\([^)]+\)(?=" src="\/media\/roger-couderc\.jpg")/, "clip-path:inset(0 5.44% 14% 0)")
      .replace(/clip-path:inset\([^)]+\)(?=" src="\/media\/jours-de-france-3\.jpg")/, "clip-path:inset(0 3.23% 12.5% 0)");
  }
  if (id === 131) {
    body = body.replace(/clip-path:inset\(0% ([\d.]+%) [\d.]+% 0%\)(?=" src="\/media\/avec-(?:becaud|tino-rossi)\.jpg")/g,
      "clip-path:inset(0% $1 8% 0%)");
  }
  if (id === 132) {
    body = body
      .replace(/clip-path:inset\([^)]+\)(?=" src="\/media\/mireille-mathieu\.jpg")/, "clip-path:inset(0 3.63% 11% 0)")
      .replace('class="article-photo" src="/media/ruban-1967-robert-rocca.jpg"', 'class="article-photo" style="clip-path:inset(0 0 13% 0)" src="/media/ruban-1967-robert-rocca.jpg"')
      .replace("Robert Rocca croqué par Pol Ferjac.</figcaption>", "Robert Rocca croqué par Pol Ferjac. Phot. Lauros.</figcaption>");
  }
  if (id === 136) {
    // Masquer le titre déjà repris en légende sans couper le bouton de lecture.
    const top: Record<string, number> = { debit: 11.5, duteil: 17.5, vaucaire: 20, debout: 16 };
    body = body.replace(/clip-path:inset\(0% (?=[^)]*\)" src="\/media\/video-(debit|duteil|vaucaire|debout)\.jpg")/g,
      (_, name: string) => "clip-path:inset(" + top[name] + "% ");
  }
  if (id === 148) body = body.replace(/<p>contact@docteur-amoroso\.fr[^<]*<br>www\.docteur-amoroso\.fr\/videos.html\s*<\/p>\s*/, "");
  if (id === 152) body = body.replace("Ses chanson n’ont pas une ride", "Ses chansons n’ont pas une ride");
  return { intro_html: intro, body_html: removeLegacyNotice(body) };
}

export function removeLegacyNotice(body: string): string {
  // Some imported articles include the old notice before a separate image credit.
  return body.replace(
    /<hr\s*\/?>\s*<p>(?:<em>)+© - \d{4} - ALVOS FILMS[\s\S]*?Dominic Daussaint(?:<\/em>)?<\/p>/i,
    "",
  );
}
