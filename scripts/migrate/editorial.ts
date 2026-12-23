import { cover } from "./additions.ts";

/** Editorial changes to articles inherited from the old site. */
export function reviseArticle(id: number, intro: string, body: string): [string, string] {
  if (id === 1) {
    body = body
      .replace(/<p>Antoine Mondor - <a href="http:\/\/www\.zoomrang\.com\/?"[^>]*>[^<]*<\/a><\/p>/i, "")
      .replace("La terre, le ciel. La mer. La Douce France", 'La terre, le ciel. <em class="song-title"><a href="/chansons/la-mer">La mer</a></em>. La <em class="song-title"><a href="/chansons/douce-france">Douce France</a></em>')
      .replace(/<a\s+href="\/chansons\/le-soleil-et-la-lune"[^>]*>Les paroles de\s*[\s\S]*?<\/a>/i,
        'Les paroles de <em class="song-title"><a href="/chansons/le-soleil-et-la-lune">Le soleil et la lune</a></em>');
    body = presentArticlePhotos(body, {
      "cocteaublanc.jpg": "Charles Trenet dessiné par Jean Cocteau.",
    });
  }
  if (id === 2) {
    const captions = {
      "dagobert-partition-compagnons.jpg": "Couverture de la partition du Roi Dagobert, avec les Compagnons de la chanson, aux éditions Raoul Breton.",
      "dagobert-trenet-cocteau.jpg": "Jean Cocteau et Charles Trenet.",
    };
    intro = intro
      .replace(/<a\s+href="\/chansons\/le-roi-dagobert"[^>]*><em>"Dada-gogo-bébert"<\/em><\/a>/i,
        '<em class="song-title"><a href="/chansons/le-roi-dagobert">Dada-gogo-bébert</a></em>')
      .replace('chanson traditionnelle française du "Bon roi Dagobert"',
        'chanson traditionnelle française <em class="song-title">Le bon roi Dagobert</em>');
    const dagobertTitle = '<em class="song-title"><a href="/chansons/le-roi-dagobert">Le roi Dagobert</a></em>';
    body = largerImage(body, "cocteautrenet.jpg", "dagobert-trenet-cocteau.jpg", 325, 391)
      .replaceAll(/http:\/\/www\.empereurs-romains\.net\/?/g, "https://www.empereurs-romains.com/")
      .replace(/<p>(?:<em class="song-title"><a href="\/chansons\/le-roi-dagobert">Le roi Dagobert<\/a><\/em>|Le "Roi Dagobert)"/i,
        "<p>" + dagobertTitle)
      .replace(/(<p>Écoutez cette chanson[\s\S]*?Que voilà un bien étrange Dagobert !<\/p>)/,
        '$1\n<p><img src="/media/dagobert-partition-compagnons.jpg" width="370" height="480" alt="" loading="lazy" decoding="async"></p>')
      .replace(/(?:<br\s*\/?>\s*)?<a\s+href="\/chansons\/ne-cherchez-pas-dans-les-pianos"[^>]*>"(?:<em class="song-title">)?Ne cherchez pas dans les pianos(?:<\/em>)?\s+ce qu'il n'y a pas"<\/a>/i,
        ' <em class="song-title"><a href="/chansons/ne-cherchez-pas-dans-les-pianos">Ne cherchez pas dans les pianos</a></em> « ce qu’il n’y a pas »');
    body = presentArticlePhotos(body, captions);
  }
  if (id === 3) {
    body = body
      .replace(/<a\s+href="\/chansons\/papa-peint-dans-les-bois"[^>]*><em(?: class="song-title")?>["«]?\s*Papa peint dans les bois\s*["»]?<\/em><\/a>/i,
        '<em class="song-title"><a href="/chansons/papa-peint-dans-les-bois">Papa peint dans les bois</a></em>')
      .replace(/(À l'école des Beaux-Arts,)\s*\x60(?=<br>)/, "$1")
      .replace(/<a\s+href="\/chansons\/le-jardin-extraordinaire"[^>]*><em>["«]Le jardin extraordinaire["»]<\/em><\/a>/i,
        '<em class="song-title"><a href="/chansons/le-jardin-extraordinaire">Le jardin extraordinaire</a></em>')
      .replace(/<a\s+href="#[^"]*"[^>]*><em(?: class="song-title")?>["«]?Coin de rue["»]?<\/em><\/a>/i,
        '<em class="song-title"><a href="/chansons/coin-de-rue">Coin de rue</a></em>')
      .replace(/,\s*<a\s+href="\/chansons\/fons-godail"[^>]*><em(?: class="song-title")?>["«]?Fons-Godail["»]?<\/em><\/a>/i,
        ', <em class="song-title"><a href="/chansons/fons-godail">Fons-Godail</a></em>')
      .replace(/,\s*<a\s+href="\/chansons\/le-peintre-perdu"[^>]*><em(?: class="song-title")?>["«]?Le peintre perdu["»]?<\/em><\/a>/i,
        ', <em class="song-title"><a href="/chansons/le-peintre-perdu">Le peintre perdu</a></em>')
      .replace(/(<p>Dans ses propriétés[\s\S]*?<\/p>)/,
        '$1\n<p><img src="/media/toile-2-photo.jpg" width="584" height="410" alt="" loading="lazy" decoding="async"></p>');
    body = presentArticlePhotos(body, {
      "paysage.jpg": "Un paysage peint par Charles Trenet.",
      "toile-2-photo.jpg": "Charles Trenet en train de peindre.",
    });
  }
  if (id === 6) {
    intro = intro.replace("</em>Pirouette", "</em> Pirouette");
    body = body
      .replace('"Morocco"', "<em>Morocco</em>")
      .replaceAll(/<em>"(Bariole|La Route enchantée|Je chante|Romance de Paris|Frédérica|Adieu Léonard)"<\/em>/g, "<em>$1</em>")
      .replace("En 1942, avec le réalisateur Jean Boyer", "En 1941, avec le réalisateur Jean Boyer")
      .replace("où il interprète la chanson du même nom.",
        'où il interprète la chanson <em class="song-title"><a href="/chansons/la-romance-de-paris">La romance de Paris</a></em>.')
      .replace(/<p><img\b[^>]*\ssrc="\/media\/fred\.jpg"[^>]*><\/p>\s*/, "")
      .replace("<p>L'année suivante, toujours sous la direction", "<p>Puis, toujours sous la direction")
      .replace("un véritable phénomène de société !</p>",
        '$&\n<p><img src="/media/film-je-chante-2.jpg" width="640" height="423" alt="" loading="lazy" decoding="async"></p>')
      .replace("qui lui colle à la peau, lui ressemble.</p>",
        '$&\n<p><img src="/media/film-frederica-5.jpg" width="418" height="300" alt="" loading="lazy" decoding="async"></p>')
      .replace(/<a\s+href="\/chansons\/(le-serpent-python|gangsters-et-documentaires)"[^>]*>[\s\S]*?<\/a>/gi,
        (_link, slug: string) => {
          const title = slug === "le-serpent-python" ? "Le serpent python" : "Gangsters et documentaires";
          return `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
        });
    body = presentArticlePhotos(body, {
      "film-je-chante-2.jpg": "Charles Trenet dans le film Je chante (1938).",
      "film-frederica-5.jpg": "Une scène du film Frédérica, de Jean Boyer.",
    });
  }
  if (id === 7) {
    intro = intro
      .replace(/<p>(?:(?!<\/p>)[\s\S])*?Eddy Przybylski[\s\S]*?<\/p>/i,
        "<p><em>D’après un article d’Eddy Przybylski paru dans La Dernière Heure le 20 août 2001.</em></p>")
      .replace("Julot Verbeeck, prend sa retraite aujourd'hui.", "Julot Verbeeck prend sa retraite en 2001.")
      .replace("Trenet, injustement soupçonné de collaboration avec l'occupant allemand, avait, bien au contraire, aidé la résistance belge !",
        "selon Julot, Trenet, qu’il estime injustement soupçonné de collaboration avec l’occupant allemand, avait aidé la résistance belge.");
    body = body
      .replace("Julot Verbeck", "Julot Verbeeck")
      .replace(/<br>\s*<em>\s*"J'avais/, "</p>\n<blockquote><p>J'avais")
      .replace("le rencontrais.</em></p>", "le rencontrais.</p>")
      .replace('"Tu restes avec nous"', "« Tu restes avec nous »")
      .replace(/pour l'Amérique en 1947\."\s*<\/p>/,
        'pour l’Amérique en 1947.</p></blockquote>\n<p><img src="/media/cirque-royal-1943.jpg" width="231" height="219" alt="" loading="lazy" decoding="async"></p>');
    body = presentArticlePhotos(body, {
      "julot.jpg": "Charles Trenet et Julot Verbeeck.",
      "cirque-royal-1943.jpg": "Charles Trenet en 1943.",
    }, {
      "cirque-royal-1943.jpg": ["Le dossier sur les récitals de Trenet au Cirque royal", "/articles/111-charles-trenet-a-bruxelles-au-cirque-royal"],
    });
  }
  if (id === 8) {
    intro = "<p>Charles Trenet n’a que quatorze ans quand l’une de ses premières toiles est exposée à Perpignan. Dans le numéro du 3 mars 1928 du <em>Coq catalan</em>, Cyprien Lloansi livre un regard prémonitoire sur ce paysage de Collioure.</p>";
    const photo = '<p><img src="/media/collioure-plage-gausachs.jpg" width="1024" height="431" alt="" loading="lazy" decoding="async"></p>';
    body = largerImage(body, "coqcat.jpg", "coq-catalan.jpg", 500, 255)
      .replace(/(<p>\s*<img\b[^>]*\ssrc="\/media\/coq-catalan\.jpg"[^>]*>\s*<\/p>)\s*([\s\S]+)/,
        (_article, masthead: string, quotation: string) => {
          const text = quotation
            .replace(/<p>\s*<em>(Une toile de Charles Trenet[\s\S]*?)<\/em>\s*<\/p>/, "<p>$1</p>")
            .replace('"J\'accepte la Révolution avec les massacres de septembre", disait Clémenceau',
              "« J’accepte la Révolution avec les massacres de septembre », disait Clemenceau");
          const source = 'Cyprien Lloansi, « Une toile de Ch. Trénet », <a href="https://perpinianum.fr/doc/SYRACUSE/3460304"><em>Le Coq catalan</em>, nº 9 du 3 mars 1928, p. 2 (Médiathèque de la Ville de Perpignan)</a>.';
          return `${masthead}\n<blockquote>${text.trim()}\n<cite>${source}</cite></blockquote>\n${photo}`;
        });
    body = presentArticlePhotos(body, {
      "coq-catalan.jpg": "En-tête de l’hebdomadaire Le Coq catalan, fondé par Albert Bausil.",
      "collioure-plage-gausachs.jpg": "Barques de pêche sur la plage de Collioure, entre 1915 et 1930.",
    }, {
      "collioure-plage-gausachs.jpg": ["Vue stéréoscopique de Marcel·lí Gausachs i Gausachs, Centre Excursionista de Catalunya (domaine public)", "https://commons.wikimedia.org/wiki/File:Cotlliure,_vista_des_de_la_platja.jpeg"],
    });
  }
  if (id === 9) {
    const poetryLink = '<em><a href="/textes/jeunesse">Jeunesse</a></em>';
    body = body
      .replace('"Coq Catalan"', "<em>Coq catalan</em>")
      .replace(/<br>\s*<em>(Il s'est assis comme un monarque[\s\S]*?)<br>Charles Trenet - 1928<\/em><\/p>/,
        '</p>\n<blockquote><p>$1</p><cite>Charles Trenet, 1928</cite></blockquote>\n<p><img src="/media/trenet-bausil.jpg" width="745" height="520" alt="" loading="lazy" decoding="async"></p>')
      .replace("en province, En 1929", "en province. En 1929")
      .replace('"Les Rois Fainéants"', "<em>Les Rois Fainéants</em>")
      .replace(/<br>\s*<img\b[^>]*\ssrc="\/media\/autographe\.jpg"[^>]*>\s*<\/p>/,
        '</p>\n<p><img src="/media/dedidace-max-jacob.jpg" width="335" height="388" alt="" loading="lazy" decoding="async"></p>')
      .replace(/le poème\s*<a\s+href="\/textes\/jeunesse"[^>]*>\s*"Jeunesse"\s*<\/a>/i, `le poème ${poetryLink}`)
      .replace('le prestigieux "Mercure de France".',
        'le prestigieux <em>Mercure de France</em> du 1er février 1933 (<a href="https://archive.org/details/mercure-de-france-1890_1933-02-01_241_831/page/n61/mode/1up">nº 831, p. 564</a>).')
      .replace('<em>"Dodo Manières" (1939), "La Bonne Planète" (1949), "Un Noir éblouissant" (1965)</em> et <em>"Pierre, Juliette et l\'Automate" (1983)</em>',
        '<em>Dodo Manières</em> (1939), <em>La Bonne Planète</em> (1949), <em>Un Noir éblouissant</em> (1965) et <em>Pierre, Juliette et l’Automate</em> (1983)')
      .replace('<em>"Mes jeunes années" (1978)</em>', "<em>Mes jeunes années</em> (1978)")
      .replace(/<a\s+href="\/textes\/jeunesse"[^>]*>\s*Lire le poème "Jeunesse"\s*<\/a>/i, `Lire le poème ${poetryLink}`);
    body = presentArticlePhotos(body, {
      "trenet-bausil.jpg": "Albert Bausil et le jeune Charles Trenet.",
      "dedidace-max-jacob.jpg": "Dédicace manuscrite de Max Jacob à Charles Trenet.",
    });
  }
  if (id === 10) {
    const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
    const piano = '<p><img src="/media/charles-piano-1936.jpg" width="503" height="312" alt="" loading="lazy" decoding="async"></p>';
    const score = '<p><img src="/media/distictions-ame-poetes.jpg" width="300" height="393" alt="Couverture illustrée de la partition L’âme des poètes, éditions Raoul Breton" loading="lazy" decoding="async"></p>';
    body = body
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/bourges\.jpg"[^>]*>\s*[EÉ]coutez/i, `${piano}\n<p>Écoutez`)
      .replace(/<a\s+href="\/chansons\/(l-ame-des-poetes|la-jolie-sardane)"[^>]*>([\s\S]*?)<\/a>/gi,
        (_link, slug: string, label: string) => {
          const title = slug === "l-ame-des-poetes" ? "L’âme des poètes" : "La jolie sardane";
          const prefix = label.trimStart().startsWith("Les paroles de") ? "Les paroles de " : "";
          return prefix + song(slug, title) + (/\.\s*$/.test(label) ? "." : "");
        })
      .replace("</a></em> Le début", "</a></em>. Le début")
      .replace("un champ de fleurs.</p>", `un champ de fleurs.</p>\n${score}`)
      .replace("comme les canards du Jardin extraordinaire", `comme les canards dans ${song("le-jardin-extraordinaire", "Le jardin extraordinaire")}`);
    body = presentArticlePhotos(body, {
      "charles-piano-1936.jpg": "Charles Trenet au piano.",
      "distictions-ame-poetes.jpg": `Couverture de la partition de ${song("l-ame-des-poetes", "L’âme des poètes")} aux éditions Raoul Breton.`,
    }, {
      "distictions-ame-poetes.jpg": ["Voir la partition au Musée Sacem", "https://musee.sacem.fr/index.php/Detail/objects/62091"],
    });
  }
  if (id === 11) {
    const titles = [
      "<em class=\"song-title\">Je n’irai pas à Notre-Dame</em>",
      '<em class="song-title"><a href="/chansons/soleil-d-octobre">Soleil d’octobre</a></em>',
      '<em class="song-title">Le millefeuille de Satan</em>',
      '<em class="song-title">La tramontane</em>',
      '<em class="song-title">Le manège du temps</em>',
    ];
    const book = '<p><img src="/media/oeuvres-tombe-du-ciel.jpg" width="280" height="398" alt="Couverture du livre Tombé du ciel de Charles Trenet" loading="lazy" decoding="async"></p>';
    const album = '<p><img src="/media/notre-dame-album-posthume.png" width="712" height="642" alt="Pochette de l’album Je n’irai pas à Notre-Dame de Charles Trenet" loading="lazy" decoding="async"></p>';
    body = body
      .replace(/<em>\s*Je n['’]irai pas à Notre-Dame,[\s\S]*?Les indiens\.<\/em>/i,
        `${titles.join(", ")} et <em class="song-title">Les indiens</em>.`)
      .replace(/<img\b[^>]*\ssrc="\/media\/(?:tombeciel|oeuvres-tombe-du-ciel)\.jpg"[^>]*>\s*/, "")
      .replace('"Tombé du ciel", Editions Plon', "<em>Tombé du ciel</em>, éditions Plon")
      .replace("Charles Trenet les interpréter.</p>", `Charles Trenet les interpréter.</p>\n${book}`)
      .trim();
    body += `\n<p>L’album est finalement paru en février 2006. <a href="/articles/84-je-n-irai-pas-a-notre-dame-l-album-posthume">Lire l’article consacré à sa sortie</a>.</p>\n${album}`;
    body = presentArticlePhotos(body, {
      "oeuvres-tombe-du-ciel.jpg": "<em>Tombé du ciel. L’intégrale</em>, Plon, 1993.",
      "notre-dame-album-posthume.png": "Pochette de l’album <em>Je n’irai pas à Notre-Dame</em>, paru en 2006.",
    });
  }
  if (id === 12) {
    const song = (title: string, href: string) => `<em class="song-title"><a href="${href}">${title}</a></em>`;
    const normalizeLinks = (html: string) => html.replace(
      /<a\s+href="(\/chansons\/[^"]+)"[^>]*>\s*<em(?: class="song-title")?>\s*["«]?\s*([^<"]+?)\s*["»]?\s*<\/em>\s*<\/a>/gi,
      (_link, href: string, title: string) => song(title, href),
    );
    const seaScore = '<p><img src="/media/la-mer-gerbeau.jpg" width="400" height="551" alt="Couverture illustrée de la partition La mer, éditions Raoul Breton" loading="lazy" decoding="async"></p>';
    const franceScore = '<p><img src="/media/douce-france-gerbeau.jpg" width="679" height="1051" alt="Couverture de la partition Douce France avec Charles Trenet et Roland Gerbeau" loading="lazy" decoding="async"></p>';
    intro = normalizeLinks(intro).replace(/(Sur le fil<\/em>)\s+,/, "$1,");
    body = normalizeLinks(body)
      .replace(/<a\s+href="\/chansons\/le-temps-qui-passe-nous-a-voles"[^>]*>\s*["«]?\s*Terre\s*!\s*["»]?\s*<\/a>/i,
        song("Terre !", "https://musee.sacem.fr/index.php/Detail/objects/23761"))
      .replaceAll('>La Mer</a>', '>La mer</a>')
      .replace(/(<p>)\s*<img\b[^>]*\ssrc="\/media\/trenet46\.jpg"[^>]*>\s*/, "$1")
      .replace("à racheter cette scie ?</p>", `à racheter cette scie ?</p>\n${seaScore}`)
      .replace("serait sourd ou obtus ?</p>", `serait sourd ou obtus ?</p>\n${franceScore}`)
      .replace('cette "Danse des canards"', '<em class="song-title">La danse des canards</em>')
      .replace(/"Histoire d['’]un monsieur"/, song("L’histoire d’un monsieur", "/chansons/l-histoire-d-un-monsieur"))
      .replace(/>Ding, dong\s*!?<\/a>/, ">Ding, dong !</a>");
    body = presentArticlePhotos(body, {
      "la-mer-gerbeau.jpg": `Couverture de la partition de ${song("La mer", "/chansons/la-mer")}, éditions Raoul Breton.`,
      "douce-france-gerbeau.jpg": `Couverture de la partition de ${song("Douce France", "/chansons/douce-france")}, éditions Salabert.`,
    });
  }
  if (id === 14) {
    const portraits = {
      "pleyel-scene2-1999.jpg": "Charles Trenet au micro, à la salle Pleyel en novembre 1999.",
      "dagobert-trenet-cocteau.jpg": "Jean Cocteau et Charles Trenet.",
      "derniere.jpg": "Charles Trenet au volant en 2000.",
    };
    const pleyel = '<p><img src="/media/pleyel-scene2-1999.jpg" width="386" height="260" alt="" loading="lazy" decoding="async"></p>';
    const cocteau = '<p><img src="/media/dagobert-trenet-cocteau.jpg" width="325" height="391" alt="" loading="lazy" decoding="async"></p>';
    intro = presentArticlePhotos(intro.replace(/<img\b[^>]*\ssrc="\/media\/dernier\.jpg"[^>]*>\s*<br\s*\/?>/i, "").trim() + "\n" + pleyel, portraits);
    body = body
      .replace(/<p><strong><em>"J'AI REVE DE CHAUMIERES ET J'AI CONSTRUIT DES PALAIS"<\/em><\/strong><\/p>/,
        "<h2>« J’ai rêvé de chaumières et j’ai construit des palais »</h2>")
      .replace(/<br>\s*(<img\b[^>]*\ssrc="\/media\/derniere\.jpg"[^>]*>)\s*<\/em>\s*<br>(?=<img\b)/,
        "</em></p>\n<p>$1</p>\n<p>")
      .replace(/(Connaissez-vous également le nombre de chansons que vous avez écrites \?)\s*(?=<em>)/, "$1<br>")
      .replace(/<p>\(\.\.\.\)<br>(?=<img\b)/, "<p>(…)</p>\n<p>")
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/image1\.gif"[^>]*>\s*([\s\S]*?)<br>([\s\S]*?)<\/p>/gi,
        (_paragraph, question: string, answer: string) => {
          const text = answer.replace(/<img\b[^>]*\ssrc="\/media\/pose\.jpg"[^>]*>\s*/i, "")
            .replace(/<\/?em(?: class="song-title")?>/g, "")
            .replace(/^\s*-\s*/, "").trim();
          return `<p><strong>${question.trim()}</strong></p>\n<p>${text}</p>`;
        })
      .replace(/<a\s+href="\/chansons\/y-a-d-la-joie"[^>]*>[\s\S]*?<\/a>\s+n'a pas apprécié que vous repreniez ce titre \?\s*"/i,
        '<a href="/chansons/y-a-d-la-joie">Y’a d’la joie !</a>, n’a pas apprécié que vous repreniez ce titre ?')
      .replace(/"(<a\s+href="\/chansons\/y-a-d-la-joie"[^>]*>)Y’a d’la joie<\/a>\s*!",/i, "$1Y’a d’la joie !</a>,")
      .replace(/<a\s+href="(\/chansons\/[^"]+)"[^>]*>\s*(?:<em(?: class="song-title")?>)?\s*([^<>]+?)\s*(?:<\/em>)?\s*<\/a>/gi,
        (_link, href: string, rawTitle: string) => {
          const label = rawTitle.trim();
          const title = label.replace(/,$/, "").replace(/ !$/, " !");
          return `<em class="song-title"><a href="${href}">${title}</a></em>${label.endsWith(",") ? "," : ""}`;
        })
      .replace('"Jean, tu nous manques"', '<em class="song-title">Jean, tu nous manques</em>')
      .replace('de sa poésie. "</p>', `de sa poésie. "</p>\n${cocteau}`)
      .replace('"Monsieur Verdoux"', "<em>Monsieur Verdoux</em>");
    body = presentArticlePhotos(body, portraits);
  }
  if (id === 15) {
    intro = intro
      .replace(/<img\b[^>]*\ssrc="\/media\/charlie\.gif"[^>]*>\s*/i, "")
      .replace('<em>"Charlie-Hebdo"</em>', "<em>Charlie Hebdo</em>")
      .replace("au lendemain de son décès", "après son décès")
      .replace('<em>("Monsieur Trenet", Lieu Commun, edima, Paris, 1993).</em>',
        '(<em><a href="https://catalogue.bnf.fr/ark:/12148/cb35592872b">Monsieur Trenet</a></em>, Lieu commun, Paris, 1993).');
    const image = '<p><img src="/media/charlie-hebdo-453-cabu-trenet.jpg" width="835" height="1131" alt="Dessin de Cabu avec Charles Trenet souriant, sous le titre La légèreté est morte, la lourdeur triomphe" loading="lazy" decoding="async"></p>';
    body = presentArticlePhotos(`${image}\n${body}`, {
      "charlie-hebdo-453-cabu-trenet.jpg": 'Dessin de Cabu en une de <em>Charlie Hebdo</em>, nº 453 du 21 février 2001. La couronne fait allusion à <em class="song-title"><a href="/chansons/a-la-porte-du-garage">À la porte du garage</a></em>.',
    }, {
      "charlie-hebdo-453-cabu-trenet.jpg": ["Photographie de l’exemplaire par gaudaine (Delcampe)", "https://www.delcampe.net/fr/collections/livres-bd-revues/journaux-quotidiens/1950-a-nos-jours/charlie-hebdo-2001-n-453-charles-trenet-cabu-2690834549.html"],
    });
  }
  if (id === 16) {
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/clementine\.gif"[^>]*>\s*/i, "");
    const album = '<p><img src="/media/chansons-en-liberte-pochette-1973.jpg" width="395" height="395" alt="Charles Trenet salue de la main sur la pochette de Chansons en liberté" loading="lazy" decoding="async"></p>';
    body = body
      .replace(/<a\s+href="\/chansons\/ma-soeur-n-oubliez-pas"[^>]*>\s*"\s*(?:<em(?: class="song-title")?>)?Ma s(?:œ|oe)ur, n['’]oubliez pas(?:<\/em>)?\s*!\s*"\s*<\/a>\s*<\/p>/i,
        `<em class="song-title"><a href="/chansons/ma-soeur-n-oubliez-pas">Ma sœur, n’oubliez pas</a></em>.</p>\n${album}`)
      .replace(/<em>"<a\s+href="\/chansons\/ma-soeur-n-oubliez-pas"[^>]*>([^<]+)<\/a>/i, '<em>"$1')
      .replace(/formation(<img\b[^>]*\ssrc="\/media\/charlesgirls\.gif"[^>]*>)([\s\S]*?l'entreprise sombre, implacablement\.<\/p>)/i,
        "formation$2\n<p>$1</p>");
    body = presentArticlePhotos(body, {
      "chansons-en-liberte-pochette-1973.jpg": "Pochette du 33 tours <em>Chansons en liberté</em> (CBS, 1973).",
      "charlesgirls.gif": "Charles Trenet entouré de danseuses.",
    }, {
      "chansons-en-liberte-pochette-1973.jpg": ["Reproduction de la collection Vinylmaniaque", "https://www.vinylmaniaque.com/repertoire3/lps-chanson-seventies.html"],
    });
  }
  if (id === 18) {
    const lastAlbum = '<p><img src="/media/discographie-les-poetes-descendent-dans-la-rue.jpg" width="1200" height="1182" alt="Pochette de l’album Les poètes descendent dans la rue" loading="lazy" decoding="async"></p>';
    const previousAlbum = '<p><img src="/media/discographie-fais-ta-vie.jpg" width="800" height="800" alt="Pochette de l’album Fais ta vie" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/(?:pochette\.jpg|poetes-rues\.jpg|discographie-les-poetes-descendent-dans-la-rue\.jpg)"[^>]*>\s*/i, "");
    body = body
      .replace(/<a\s+href="\/chansons\/les-poetes-descendent-dans-la-rue"[^>]*>[\s\S]*?<\/a>\s*\./i,
        "<em>Les poètes descendent dans la rue</em>.")
      .replace(/<a\s+href="\/chansons\/l-enfance"[^>]*>[\s\S]*?<\/a>\s*\./i,
        '<em class="song-title"><a href="/chansons/l-enfance">L’enfance</a></em>.')
      .replace("qui s’appelle Un noir éblouissant,", "qui s’appelle <cite>Un noir éblouissant</cite>,")
      .replace(/<img\b[^>]*\ssrc="\/media\/(?:faistavie\.gif|fais-ta-vie\.jpg)"[^>]*>/i, "")
      .replace(/<a\s+href="\/chansons\/fais-ta-vie"[^>]*>[\s\S]*?<\/a>\s*(?:&gt;|>)?\s*,/i,
        "<em>Fais ta vie</em>,")
      .replace(/(il vous reste»\.<\/em><\/p>|vous voulez qu’il reste»\.<\/em><\/p>)/, `$1\n${previousAlbum}`);
    body = presentArticlePhotos(`${lastAlbum}\n${body}`, {
      "discographie-les-poetes-descendent-dans-la-rue.jpg": "Pochette de l’album <em>Les poètes descendent dans la rue</em> (1999).",
      "discographie-fais-ta-vie.jpg": "Pochette de l’album <em>Fais ta vie</em> (1995).",
    }, {
      "discographie-les-poetes-descendent-dans-la-rue.jpg": ["Voir l’enregistrement de la chanson-titre le 5 mars 1999 (INA)", "https://www.youtube.com/watch?v=XHcsUNLKYd4"],
    });
  }
  if (id === 19) {
    const drawing = /<img\b[^>]*\ssrc="\/media\/dessincamp\.jpg"[^>]*>/i.exec(intro)?.[0];
    const portrait = /<img\b[^>]*\ssrc="\/media\/campion1992\.jpg"[^>]*>/i.exec(body)?.[0];
    if (drawing && portrait) {
      intro = intro.replace(drawing, "").replace("Léo Campion</a> .", "Léo Campion</a>.");
      body = body.replace(portrait, "").replace(/(<p>Campion, grand résistant[^<]*<\/p>)/, "$1\n<p>" + portrait + drawing + "</p>");
    }
    const archive = '<p><img src="/media/leo-chauliac-charles-trenet.png" width="598" height="602" alt="Charles Trenet et Léo Chauliac dans une coupure de presse" loading="lazy" decoding="async"></p>';
    body = body
      .replace(/<em>\s*"J'ai réussi ma vie"<\/em>/i, "<em>J’ai réussi ma vie</em>")
      .replace(/<p>\s*<em>\s*"Pendant la drôle de guerre/i, "<blockquote><p>Pendant la drôle de guerre")
      .replace(/j'ai beaucoup travaillé avec Charles Trenet\.<\/em><\/p>\s*<p><em>(Nous faisions[\s\S]*?)<\/em><\/p>/i,
        "j'ai beaucoup travaillé avec Charles Trenet.</p>\n<p>$1</p>")
      .replace(/la célèbre vedette italienne\."\s*<\/p>\s*<p>\(extrait de[\s\S]*?1985\)<\/p>/i,
        "la célèbre vedette italienne.</p>\n<cite>Léo Campion, <em>J’ai réussi ma vie</em>, Éditions du Borrego, 1985.</cite></blockquote>\n" + archive)
      .replace(/\.\.\. et pour en savoir plus sur Léo Campion, savourez cet autoportait !\s*/i, "Lire l’autoportrait de Léo Campion")
      + '\n<p><a href="https://tresorsdelacademie.be/fr/archives/autographes/dedicace-de-leon-campion-adressee-a-georges-brassens-circa-1955">Voir la dédicace de Léo Campion à Georges Brassens (Académie royale de Belgique)</a>.</p>';
    body = presentArticlePhotos(body, {
      "campion1992.jpg": "Léo Campion en 1992.",
      "dessincamp.jpg": "Dessin paru avec le texte d’origine.",
      "leo-chauliac-charles-trenet.png": "Charles Trenet et son pianiste Léo Chauliac, cités dans le témoignage de Léo Campion.",
    });
  }
  if (id === 20) {
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/(?:faubert\.gif|flaubert-nadar\.jpg)"[^>]*>\s*/i, "");
    const portraits = presentArticlePhotos(
      '<p><img src="/media/flaubert-nadar.jpg" width="984" height="1084" alt="Gustave Flaubert photographié par Nadar" loading="lazy" decoding="async">' +
      '<img src="/media/trenet-comet-1951-portrait.jpg" width="899" height="1200" alt="Portrait de Charles Trenet en 1951" loading="lazy" decoding="async"></p>',
      {
        "flaubert-nadar.jpg": "Gustave Flaubert, vers 1865–1869.",
        "trenet-comet-1951-portrait.jpg": "Charles Trenet en 1951.",
      },
      {
        "flaubert-nadar.jpg": ["Nadar · Bibliothèque nationale de France, Gallica", "https://gallica.bnf.fr/ark:/12148/btv1b100502719/f1"],
        "trenet-comet-1951-portrait.jpg": ["Comet Photo AG · ETH-Bibliothek Zürich, Com_X-T011-001 · portrait recadré et redimensionné", "https://commons.wikimedia.org/wiki/File:Charles_Trenet_-_1951_-_1_(cropped).jpg"],
      },
    ).replace("portrait recadré et redimensionné</a>", 'portrait recadré et redimensionné</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>');
    const songs: [RegExp, string, string][] = [
      [/L['’]héritage infernal/i, "l-heritage-infernal", "L’héritage infernal"],
      [/Que reste-t-il de nos amours\s*\?/i, "que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"],
      [/Je chante/i, "je-chante", "Je chante"],
      [/Le soleil a des rayons de pluie/i, "le-soleil-a-des-rayons-de-pluie", "Le soleil a des rayons de pluie"],
      [/La folle complainte/i, "la-folle-complainte", "La folle complainte"],
    ];
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/faubert2\.gif"[^>]*>\s*/i, "")
      .replace(/<p class="cover-credit">[\s\S]*?<\/p>\s*$/i, "")
      .replace(/<p>\s*["«]\s*En France et dans le monde/i, "<blockquote><p>En France et dans le monde")
      .replace(/plus réjouissant\s*!["»]?\s*<\/p>\s*$/i, "plus réjouissant !</p>\n<cite>Jean-Claude Hemmerlin, plaquette des Éditions Salabert pour les 80 ans de Charles Trenet.</cite></blockquote>")
      .replace(/"Mémoires d['’]un fou"/i, "<em>Mémoires d’un fou</em>")
      .replace(/"L['’]éducation sentimentale"/i, "<em>L’Éducation sentimentale</em>");
    for (const [label, slug, title] of songs) {
      const wrappers = '(?:<\\/?em\\b[^>]*>|<a\\b[^>]*>|<\\/a>|["«»]\\s*)';
      const formatted = new RegExp(wrappers + "*" + label.source + wrappers + "*", "i");
      body = body.replace(formatted, '<em class="song-title"><a href="/chansons/' + slug + '">' + title + "</a></em>");
    }
    body = body.replace(/(amours \?<\/a><\/em>)\s*!/, "$1");
    body = portraits + "\n" + body;
  }
  if (id === 21) {
    const portrait = '<p><img src="/media/trenet-bourges-1977.jpg" width="431" height="468" alt="Charles Trenet souriant, vu de profil" loading="lazy" decoding="async"></p>';
    const brasserie = '<p><img src="/media/brasserie-lipp-paris-2014.jpg" width="910" height="1200" alt="Façade et enseigne de la brasserie Lipp à Paris" loading="lazy" decoding="async"></p>';
    const license = ' · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/color\.jpg"[^>]*>\s*/i, "");
    body = body
      .replace(/<em>\s*"boire la nuit"\s*<\/em>/i, "« boire la nuit »")
      .replace('<em>"Brasserie Lipp"</em>', "brasserie Lipp")
      .replace('<em>"Fouquet\'s"</em>', "Fouquet’s")
      .replace(/(<p>C'est à la brasserie Lipp[\s\S]*?<\/p>)/i, "$1\n" + brasserie)
      .replace(/<br>\s*(<img\b[^>]*\ssrc="\/media\/table\.jpg"[^>]*>)\s*(Spectacle réjouissant,[\s\S]*?<\/p>)/i,
        "</p>\n<p>$2\n<p>$1</p>");
    body = presentArticlePhotos(portrait + "\n" + body, {
      "trenet-bourges-1977.jpg": "Charles Trenet au premier Printemps de Bourges, en avril 1977.",
      "brasserie-lipp-paris-2014.jpg": "La brasserie Lipp, boulevard Saint-Germain à Paris, en 2014.",
      "table.jpg": "Charles Trenet à table.",
    }, {
      "trenet-bourges-1977.jpg": ["Paul kiujcom, recadrage par Gilbertus", "https://commons.wikimedia.org/wiki/File:Charles_Trenet-1977.jpg"],
      "brasserie-lipp-paris-2014.jpg": ["Mbzt, photo redimensionnée", "https://commons.wikimedia.org/wiki/File:P1240306_Paris_VI_bd_Saint-Germain_brasserie_Lipp_rwk.jpg"],
    })
      .replace("recadrage par Gilbertus</a>", "recadrage par Gilbertus</a>" + license)
      .replace("Mbzt, photo redimensionnée</a>", "Mbzt, photo redimensionnée</a>" + license);
  }
  if (id === 22) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + "</a></em>";
    const swing = song("swing-troubadour", "Swing troubadour");
    const familiarSongs = [
      song("la-mer", "La mer"),
      song("y-a-d-la-joie", "Y’a d’la joie"),
      song("boum", "Boum !"),
      song("le-soleil-et-la-lune", "Le soleil et la lune"),
    ].join(", ") + " ou de " + song("je-chante", "Je chante");
    const score = '<p><img src="/media/swing-troubadour-cover.jpg" width="876" height="1376" alt="Partition illustrée de Swing Troubadour, avec le portrait de Charles Trenet" loading="lazy" decoding="async"></p>';
    const stage = '<p><img src="/media/trenet-sur-scene-etoile-1961.jpg" width="751" height="960" alt="Charles Trenet debout devant son micro, avec son orchestre à l’arrière-plan" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<figure\b[^>]*>\s*<img\b[^>]*\ssrc="\/media\/swing-troubadour-cover\.jpg"[^>]*>\s*<\/figure>\s*|<img\b[^>]*\ssrc="\/media\/peppino\.jpg"[^>]*>/gi, "");
    body = body
      .replace(/<em>\s*"Portrait de Charles Trenet"\s*<\/em>/i, "<em>Portrait de Charles Trenet</em>")
      .replace(/(en compact disk\s*:\s*)[^]*?<\/p>/i, "$1" + swing + ".</p>")
      .replace(/(<p>)\s*<em>\s*"(?=Tu viens chanter)([\s\S]*?)"\s*<\/em>\s*<\/p>/i, "<blockquote>$1$2</p></blockquote>")
      .replace(/ne jouit pas de la notoriété de[\s\S]*?Cependant,/i, "ne jouit pas de la notoriété de " + familiarSongs + ". Cependant,")
      .replace(/(?:<em class="song-title">)?<a href="\/chansons\/swing-troubadour">(?:<em>)?Swing troubadour(?:<\/em>)?<\/a>(?:<\/em>)?(?=\s+nous aide)|"Swing Troubadour"(?=\s+nous aide)/ig, swing)
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/swingtroub\.jpg"[^>]*>\s*/i, stage + "\n<p>")
      .replace(/dit\s*:\s*swing troubadour, en fait/i, "dit : " + swing + ", en fait")
      .replace(/<p>\s*<em>\s*Swing\s*!\s*Troubadour\s*<\/em>\s*<\/p>\s*$/i, "<p>" + song("swing-troubadour", "Swing ! Troubadour") + "</p>");
    body = presentArticlePhotos(score + "\n" + body, {
      "swing-troubadour-cover.jpg": "Couverture de la partition, éditions Raoul Breton.",
      "trenet-sur-scene-etoile-1961.jpg": "Charles Trenet sur la scène du Théâtre de l’Étoile, à Paris, en 1961.",
    }, {
      "swing-troubadour-cover.jpg": ["Consulter la notice de la partition à la BnF", "https://catalogue.bnf.fr/ark:/12148/cb39601832q"],
      "trenet-sur-scene-etoile-1961.jpg": ["Retrouver le récit du récital de 1961", "/articles/121-1961-recital-a-l-etoile-le-secret-de-trenet-il-est-fou-sans-etre"],
    });
  }
  if (id === 23) {
    const pair = '<p><img src="/media/trenet-et-brassens-1961.jpg" width="1921" height="1898" alt="Charles Trenet et Georges Brassens côte à côte" loading="lazy" decoding="async"></p>';
    const brassens = '<p><img src="/media/brassens-tnp-1966.jpg" width="789" height="1200" alt="Georges Brassens sur scène avec sa guitare" loading="lazy" decoding="async"></p>';
    const song = (path: string, title: string) => '<em class="song-title"><a href="' + path + '">' + title + "</a></em>";
    const answers: Record<string, [string, string, number][]> = {
      "Charles Trenet": [
        ["les-relations-mondaines", "Les relations mondaines", 1959],
        ["swing-troubadour", "Swing troubadour", 1941],
        ["les-coupeurs-de-bois", "Les coupeurs de bois", 1955],
        ["je-chante", "Je chante", 1937],
        ["les-gendarmes-s-endorment-sous-la-pluie", "Les gendarmes s’endorment sous la pluie", 1947],
        ["la-mort-du-chiffonnier", "La mort du chiffonnier", 1973],
        ["marie-tu-dors", "Marie tu dors", 1981],
      ],
      "Georges Brassens": [
        ["trompettes-de-la-renommee", "Les trompettes de la renommée", 1962],
        ["la-tondue", "La tondue", 1964],
        ["supplique-pour-etre-enterre-sur-la-plage-de-sete", "Supplique pour être enterré sur la plage de Sète", 1966],
        ["la-mauvaise-reputation", "La mauvaise réputation", 1952],
        ["celui-qui-a-mal-tourne", "Celui qui a mal tourné", 1957],
        ["le-gorille", "Le gorille", 1952],
      ],
    };
    const songLists = Object.entries(answers).map(([artist, tracks]) => {
      const section = artist === "Charles Trenet" ? "chansons" : "textes";
      const items = tracks.map(([slug, title, year]) => "<li>" + song("/" + section + "/" + slug, title) + " (" + year + ")</li>");
      return "<h2>Chez " + artist + "</h2>\n<ul>\n" + items.join("\n") + "\n</ul>";
    }).join("\n");
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/(?:brassens3|brassens-tnp-1966)\.jpg"[^>]*>\s*/i, "");
    body = body
      .replace(/<em>\s*["«]\s*Swing Troubadour\s*["»]\s*<\/em>/i, song("/chansons/swing-troubadour", "Swing troubadour"))
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/brassens1\.jpg"[^>]*>\s*/i, brassens + "\n<p>")
      .replace(/<p>\s*<strong>\s*Chez Charles Trenet\b[\s\S]*$/i, () => songLists);
    body = presentArticlePhotos(pair + "\n" + body, {
      "trenet-et-brassens-1961.jpg": "Charles Trenet et Georges Brassens en 1961.",
      "brassens-tnp-1966.jpg": "Georges Brassens au Théâtre national populaire en 1966.",
    }, {
      "trenet-et-brassens-1961.jpg": ["Voir l’article sur le récital de Trenet à l’Étoile", "/articles/121-1961-recital-a-l-etoile-le-secret-de-trenet-il-est-fou-sans-etre"],
      "brassens-tnp-1966.jpg": ["Roger Pic, Bibliothèque nationale de France (Gallica)", "https://commons.wikimedia.org/wiki/File:Brassens_TNP_1966.jpg"],
    });
  }
  if (id === 28) {
    const canal = '<p><img src="/media/narbonne-canal-robine-trutat.jpg" width="900" height="756" alt="Un bateau-lavoir sur le canal de la Robine, vu depuis le pont Voltaire" loading="lazy" decoding="async"></p>';
    const house = '<p><img src="/media/maison-natale-charles-trenet-narbonne.jpg" width="1080" height="1440" alt="Façade de la maison natale de Charles Trenet à Narbonne" loading="lazy" decoding="async"></p>';
    // The existing print has a caption in its lower border. The same crop is used in the zoom view.
    const child = '<p><img style="clip-path:inset(3.75% 3.98% 11% 5.11%)" src="/media/8mois.jpg" width="176" height="160" alt="Portrait de Charles Trenet bébé" loading="lazy" decoding="async"></p>';
    const sunday = '<em class="song-title"><a href="/chansons/les-enfants-s-ennuient-le-dimanche">les enfants s’ennuient le dimanche</a></em>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/carte\.jpg"[^>]*>\s*/i, "").replace("innondent", "inondent");
    body = body
      .replace("le long des avenue bordées", "le long des avenues bordées")
      .replace(/les enfants s['’]ennuient le dimanche/i, sunday)
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/cours1910\.jpg"[^>]*>\s*(?:<br>\s*)?/i, canal + "\n<p>")
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/8mois\.jpg"[^>]*>\s*([\s\S]*?<\/p>)/i, house + "\n<p>$1\n" + child)
      .replace(/<em>A la Recheche du Temps Perdu<\/em>/i, "<em>À la recherche du temps perdu</em>")
      .replace(/<p><em>A suivre\s*\.{3}\s*<\/em><\/p>\s*<p>\.?\s*<a href="\/chronologie">\s*<img\b[^>]*\ssrc="\/media\/route\.gif"[^>]*>\s*<\/a>\s*<\/p>/i,
        '<p><a href="/chronologie">Poursuivre la lecture avec la chronologie de Charles Trenet</a>.</p>');
    body = presentArticlePhotos(body, {
      "narbonne-canal-robine-trutat.jpg": "Le canal de la Robine à Narbonne, à la fin du XIXe siècle.",
      "maison-natale-charles-trenet-narbonne.jpg": "La maison natale de Charles Trenet, à Narbonne, photographiée en 2014.",
      "8mois.jpg": "Charles Trenet à huit mois.",
    }, {
      "narbonne-canal-robine-trutat.jpg": ["Eugène Trutat, Archives municipales de Toulouse (51Fi464)", "https://commons.wikimedia.org/wiki/File:(Narbonne_(Aude)._Canal_de_la_Robine)_-_Fonds_Trutat_-_51Fi464.jpg"],
      "maison-natale-charles-trenet-narbonne.jpg": ["Jean-Hugues Roy, photo redimensionnée", "https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Charles-Trenet.jpg"],
    }).replace("Jean-Hugues Roy, photo redimensionnée</a>",
      'Jean-Hugues Roy, photo redimensionnée</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>');
  }
  if (id === 29) {
    const village = '<p><img src="/media/saint-chinian-vue-2006.jpg" width="1320" height="880" alt="Les toits de Saint-Chinian vus depuis les hauteurs" loading="lazy" decoding="async"></p>';
    const archive = '<p><img style="clip-path:inset(3.64% 3.21% 9% 4.49%)" src="/media/charlesmaison.jpg" width="156" height="220" alt="Charles Trenet dans l’encadrement de la porte de sa maison natale" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/bebe\.jpg"[^>]*>\s*/i, "").replace(/^<p>\s*A Narbonne/, "<p>À Narbonne");
    body = body
      .replace(/Saint Chinian, la petite bourgade toute proche où le père de Charles, a son étude/, "Saint-Chinian, la petite bourgade toute proche où le père de Charles a son étude")
      .replace("du nourisson", "du nourrisson")
      .replace("s’installe faites", "s’installe, faite")
      .replace("s'installe faites", "s’installe, faite")
      .replace(/(<p>Il est temps de regagner Saint-Chinian[\s\S]*?<\/p>)/i, "$1\n" + village)
      .replace(/<img\b[^>]*\ssrc="\/media\/charlesmaison\.jpg"[^>]*>\s*/i, "")
      .replace(/Et pourtant\.\.\.\s*<em>\s*"J'étais très mûr,\s*<\/em>racontait Charles\s*<em>\s*,\s*([\s\S]*?)"\.<\/em>\s*\(1966\s*-\s*"La nuit écoute"\)\s*<\/p>/i,
        'Et pourtant…</p>\n<blockquote><p>J’étais très mûr, $1.</p><cite>Charles Trenet, <em>La nuit écoute</em> (1966).</cite></blockquote>\n' + archive)
      .replace("lui inspirerant", "lui inspirant")
      .replace(/(l'accompagneront sa vie durant)\s*:\s*<em>\s*"([\s\S]*?)"\s*<\/em>\s*\(1953\s*\)\s*<\/p>/i,
        '$1.</p>\n<blockquote><p>$2</p><cite>Charles Trenet, 1953.</cite></blockquote>')
      .replace(/<p>\s*<em>A suivre\s*\.{3}\s*<\/em>\s*<\/p>[\s\S]*?\/media\/route\.gif[\s\S]*$/i,
        '<p>Les citations sont tirées de <em>Monsieur Trenet</em>, la biographie de Richard Cannavo (Lieu commun, 1993). <a href="https://catalogue.bnf.fr/ark:/12148/cb35592872b">Consulter la notice de la BnF</a>.</p>\n<p><a href="https://www.narbonne.fr/maison-natale-charles-trenet">Découvrir la maison natale sur le site de la Ville de Narbonne</a>.</p>\n<p><a href="/chronologie">Poursuivre la lecture avec la chronologie de Charles Trenet</a>.</p>');
    body = presentArticlePhotos(body, {
      "saint-chinian-vue-2006.jpg": 'Saint-Chinian en 2006. Au 1, avenue Charles-Trenet, l’ancienne étude de Maître Lucien Trenet abrite aujourd’hui la Maison des vins.<br><a href="https://www.tourismecanaldumidi.fr/degustation/la-maison-des-vins-de-saint-chinian/">Voir les photos du bâtiment sur le site de l’office de tourisme</a>',
      "charlesmaison.jpg": "Charles Trenet devant sa maison natale, à Narbonne.",
    }, {
      "saint-chinian-vue-2006.jpg": ["Guillaume Calas, photo redimensionnée", "https://commons.wikimedia.org/wiki/File:Saint-Chinian-Vue_ensemble-01.jpg"],
    }).replace("Guillaume Calas, photo redimensionnée</a>",
      'Guillaume Calas, photo redimensionnée</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>');
  }
  if (id === 30) {
    const titles: Record<string, string> = {
      "/textes/sur-le-yang-tse-kiang": "Sur le Yang-Tsé-Kiang",
      "/chansons/revoir-paris": "Revoir Paris",
      "/chansons/la-folle-complainte": "La folle complainte",
      "/chansons/le-jardin-extraordinaire": "Le jardin extraordinaire",
      "/chansons/il-y-avait-des-arbres": "Il y avait des arbres",
      "/chansons/mam-zelle-clio": "Mam’zelle Clio",
      "/chansons/douce-france": "Douce France",
      "/chansons/debit-de-l-eau-debit-de-lait": "Débit de l’eau, débit de lait",
      "/chansons/mes-jeunes-annees": "Mes jeunes années",
      "/chansons/la-mer": "La mer",
      "/chansons/a-la-porte-du-garage": "À la porte du garage",
      "/chansons/boum": "Boum !",
      "/chansons/la-dame-de-beziers": "La dame de Béziers",
      "/chansons/je-chante": "Je chante",
      "/chansons/dans-les-pharmacies": "Dans les pharmacies",
      "/chansons/y-a-d-la-joie": "Y’a d’la joie",
    };
    const song = (path: string, title: string) => '<em class="song-title"><a href="' + path + '">' + title + "</a></em>";
    const stage = '<p><img src="/media/pleyel-plateau-1999.jpg" width="560" height="358" alt="Charles Trenet de dos, face au public de la salle Pleyel" loading="lazy" decoding="async"></p>';
    const ticket = '<p><img src="/media/pleyel-billet-1999.jpg" width="510" height="327" alt="Billet de la salle Pleyel daté du 6 novembre 1999 pour le récital de Charles Trenet" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/fleur\.gif"[^>]*>\s*/i, "")
      .replace(/à "L'HEBDO" suisse/i, "à L’Hebdo, en Suisse")
      .replace(/Salle pleyel/i, "salle Pleyel").replace("<br>A 86 ans", "<br>À 86 ans");
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/adieux\.gif"[^>]*>/i, "")
      .replace(/<a\s+href="(\/(?:chansons|textes)\/[^"]+)"[^>]*>[\s\S]*?<\/a>/gi,
        (link, path: string) => titles[path] ? song(path, titles[path]!) : link)
      .replace("Comme si la route enchantée du", "Comme si " + song("/chansons/la-route-enchantee", "la route enchantée") + " du")
      .replace(/(il chantait) le (?=<em class="song-title"><a href="\/textes\/sur-le-yang-tse-kiang")/, "$1 ")
      .replace("était devenu, l'espace de huit chansons, , enflammant une génération.", "avait, l’espace de huit chansons, enflammé une génération.")
      .replace(/pesanteur du sort\s*:\s*<em>«\s*Les choses méchantes/i,
        'pesanteur du sort, avec un extrait de ' + song("/chansons/le-visage-de-l-amour", "Le visage de l’amour") + ' : <em>« Les choses méchantes')
      .replace(/Que la (?=<em class="song-title"><a href="\/chansons\/la-folle-complainte")/, "Que ")
      .replace(/comme dans le (?=<em class="song-title"><a href="\/chansons\/le-jardin-extraordinaire")/, "comme dans ")
      .replace("mimer java (celle du Diable) et polka (celle du Roi)", "mimer " + song("/chansons/la-java-du-diable", "La java du diable") + " et " + song("/chansons/la-polka-du-roi", "La polka du roi"))
      .replace(/(<\/a><\/em>)\s+([,)])/g, "$1$2")
      .replace(/(<\/a><\/em>,)(?=<em class="song-title")/g, "$1 ")
      .replace(/, et un (<em class="song-title"><a href="\/chansons\/a-la-porte-du-garage">[^<]+<\/a><\/em>)\s*/, ", et $1 ")
      .replace(/(<p>Brel, en peignoir)/, ticket + "\n$1");
    body = presentArticlePhotos(stage + "\n" + body, {
      "pleyel-plateau-1999.jpg": "Charles Trenet face au public de la salle Pleyel, en novembre 1999.",
      "pleyel-billet-1999.jpg": "Billet du dernier soir de la série de récitals.",
    }, {
      "pleyel-billet-1999.jpg": ["Voir le programme et les autres archives des récitals", "/articles/159-l-enthousiasme-juvenile-de-charles-trenet"],
    });
  }
  if (id === 32) {
    const violin = '<p><img src="/media/papa1.jpg" width="68" height="81" alt="Petit portrait de Lucien Trenet jouant du violon" loading="lazy" decoding="async"></p>';
    const house = '<p><img src="/media/perpignan-maison-villaseca.jpg" width="1440" height="1080" alt="Façade de la maison des Trenet, rue Galcéran de Villaseca à Perpignan" loading="lazy" decoding="async"></p>';
    const shop = '<p><img style="clip-path:inset(4.08% 3.75% 12% 4.38%)" src="/media/papa2.jpg" width="160" height="147" alt="Charles Trenet et son père à l’intérieur du magasin" loading="lazy" decoding="async"></p>';
    const song = '<em class="song-title"><a href="/chansons/la-famille-musicienne">La famille musicienne</a></em>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/papa1\.jpg"[^>]*>\s*/i, "").replace("Guynemeer", "Guynemer");
    body = body
      .replace(/au personnage du "Sous-Préfet aux champs" croqué par Alphonse Daudet/i,
        "au personnage croqué par Alphonse Daudet dans <em>Le sous-préfet aux champs</em>")
      .replace(/(<p>Excellent violoniste[\s\S]*?<\/p>)/i, "$1\n" + violin)
      .replace(/<a\s+href="\/chansons\/la-famille-musicienne"[^>]*>[\s\S]*?<\/a>\s*,|"La famille musicienne"\s*,/i, song + ",")
      .replace("volait beaucoup haut", "volait beaucoup plus haut")
      .replace("s'y cotoyaient", "s’y côtoyaient")
      .replace(/(<p>)\s*<img\b[^>]*\ssrc="\/media\/papa2\.jpg"[^>]*>\s*/i, "$1")
      .replace(/\s*(<p>Bien plus tard[\s\S]*?<\/p>)/i, "\n" + house + "\n$1\n" + shop)
      .replace("rue Saint Sulpice", "rue Saint-Sulpice")
      .replace(/<p>\s*<em>A suivre\s*\.{3}\s*<\/em>\s*<\/p>\s*<p>\.?\s*<a href="\/chronologie">\s*<img\b[^>]*\ssrc="\/media\/route\.gif"[^>]*>\s*<\/a>\s*<\/p>/i,
        '<p><a href="/chronologie">Poursuivre la lecture avec la chronologie de Charles Trenet</a>.</p>');
    body = presentArticlePhotos(body, {
      "papa1.jpg": "Lucien Trenet au violon.",
      "perpignan-maison-villaseca.jpg": "La maison des Trenet à Perpignan, côté rue Galcéran de Villaseca. Photo D. Daussaint, 2026.",
      "papa2.jpg": "Charles Trenet et son père dans le magasin de la rue Saint-Sulpice, à Paris.",
    }, {
      "perpignan-maison-villaseca.jpg": ["L’Itinéraire enchanté des Trenet, Ville de Perpignan", "https://www.mairie-perpignan.fr/sites/default/files/documents/qr-code-2-rue-villaseca.pdf#page=1"],
      "papa2.jpg": ["Voir aussi Lucien Trenet et ses enfants dans le magasin en 1947 (Frémeaux & Associés)", "https://www.fremeaux.com/img/cms/Livret%2024P%20Trenet%20V13%20FA093.pdf#page=18"],
    });
    const documents = '<div class="article-book-covers notaire-documents">' +
      '<figure class="article-figure"><img class="article-photo" src="/media/lucien-trenet-portrait.jpg" width="192" height="230" alt="Portrait de Lucien Trenet" loading="lazy" decoding="async"><figcaption>Lucien Trenet, père de Charles.</figcaption></figure>' +
      '<figure class="article-figure"><img class="article-photo" src="/media/plaque-etude-lucien-trenet-perpignan.jpg" width="764" height="400" alt="Plaque dorée de Maître Lucien Trenet, notaire à Perpignan" loading="lazy" decoding="async"><figcaption>Plaque de l’étude de Maître Lucien Trenet, 14, rue de la Cloche-d’Or, à Perpignan.<br>Source : <em>L’Itinéraire enchanté des Trenet</em>, Ville de Perpignan.</figcaption></figure></div>';
    body = body.replace("<p>Excellent violoniste", documents + "\n<p>Excellent violoniste");
  }
  if (id === 33) {
    const portrait = '<p><img src="/media/ecolier.jpg" width="152" height="256" alt="Charles Trenet enfant, debout en tenue de marin" loading="lazy" decoding="async"><img src="/media/narbonne-robine-vers-1920.jpg" width="1669" height="1057" alt="La passerelle et les quais arborés du canal de la Robine à Narbonne" loading="lazy" decoding="async"></p>';
    const beach = '<p><img src="/media/port-la-nouvelle-plage-raynal.jpg" width="1600" height="768" alt="Les vagues et le phare de Port-la-Nouvelle, en noir et blanc" loading="lazy" decoding="async"></p>';
    const song = '<em class="song-title"><a href="/chansons/la-mer">La mer</a></em>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/enf\.jpg"[^>]*>\s*/i, "");
    body = body
      .replace(/<p>\s*<em>\s*(?:&quot;|")(?=Mon frère)([\s\S]*?tout seul\.\.\.)(?:&quot;|")\s*<\/em>\s*<\/p>/i,
        "<blockquote><p>$1</p><cite>Charles Trenet</cite></blockquote>")
      .replace("pour dernier-né", "pour le dernier-né")
      .replace(/<img\b[^>]*\ssrc="\/media\/ecolier\.jpg"[^>]*>/i, "")
      .replace("une vrai figure locale", "une vraie figure locale")
      .replace(/<em>(?:&quot;|")reflets d['’]argents<\/em>(?:&quot;|")\./i, "« reflets d’argent ».")
      .replace(/Mais ça, c'est une autre histoire\.\.\.<\/p>/i,
        "Ces « reflets d’argent » font écho à " + song + ". Mais ça, c’est une autre histoire…</p>\n" + beach)
      .replace(/<p>\s*<em>A suivre\s*\.{3}\s*<\/em>\s*<\/p>\s*<p>\.?\s*<a href="\/chronologie">\s*<img\b[^>]*\ssrc="\/media\/route\.gif"[^>]*>\s*<\/a>\s*<\/p>/i,
        '<p><a href="/chronologie">Poursuivre la lecture avec la chronologie de Charles Trenet</a>.</p>');
    body = presentArticlePhotos(portrait + "\n" + body, {
      "narbonne-robine-vers-1920.jpg": "Le canal de la Robine à Narbonne, vers 1920. Carte postale de l’Éden Bazar.",
      "ecolier.jpg": "Charles Trenet enfant, en costume de marin.",
      "port-la-nouvelle-plage-raynal.jpg": "La plage de Port-la-Nouvelle en 2020.",
    }, {
      "narbonne-robine-vers-1920.jpg": ["Carte publiée par Maryanick Gaultier sur Communes.com", "https://www.communes.com/photo-narbonne,218969"],
      "port-la-nouvelle-plage-raynal.jpg": ["Maxime Raynal, Effet mer, photo redimensionnée", "https://commons.wikimedia.org/wiki/File:Effet_mer_-_Flickr_-_Amanclos.jpg"],
    }).replace("Maxime Raynal, Effet mer, photo redimensionnée</a>",
      'Maxime Raynal, <em>Effet mer</em>, photo redimensionnée</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>');
  }
  if (id === 35) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + "</a></em>";
    const belleNuit = song("la-plus-belle-nuit", "La plus belle nuit");
    const noel = '<p><img src="/media/noel-des-enfants-noirs.jpg" width="264" height="350" alt="Partition illustrée du Noël des enfants noirs avec Charles Trenet et Jacqueline François" loading="lazy" decoding="async"></p>';
    const album = '<p><img src="/media/notre-dame-album-posthume.png" width="712" height="642" alt="Pochette de l’album posthume Je n’irai pas à Notre-Dame" loading="lazy" decoding="async"></p>';
    intro = intro
      .replace(/<img\b[^>]*\ssrc="\/media\/fleur\.gif"[^>]*>\s*/i, "")
      .replace(/<em>"Fou Chantant"<\/em>/i, "Fou chantant")
      .replace(/(l'attente de Noël pour)\s*<br>\s*<em>"\s*\.{3}\s*([\s\S]*?)"\s*<br>\s*\(\s*(?:<a\b[^>]*>)?"?La folle complainte"?\)?(?:<\/a>)?\)?\s*<\/em>\s*<\/p>/i,
        "$1…</p>\n<blockquote><p>$2</p><cite>" + song("la-folle-complainte", "La folle complainte") + "</cite></blockquote>")
      .replace("La vie,la mort", "La vie, la mort");
    body = body
      .replace(/<em>"Jingle-Bêleries<\/em>"/i, "« Jingle-Bêleries »")
      .replace(/<a\s+href="\/chansons\/je-chante"[^>]*>[\s\S]*?<\/a>\s+et\s+<a\s+href="\/chansons\/miss-emily"[^>]*>[\s\S]*?<\/a>/i,
        "(" + song("je-chante", "Je chante") + " et " + song("miss-emily", "Miss Emily") + ")")
      .replace(/<a\s+href="\/chansons\/le-noel-des-enfants-noirs"[^>]*>[\s\S]*?<\/a>/i, song("le-noel-des-enfants-noirs", "Le Noël des enfants noirs"))
      .replace("sous le feux", "sous le feu")
      .replace("ce discours n'étaient", "ce discours n’était")
      .replace(/(<p>Dans un opus[\s\S]*?<\/p>)/i, "$1\n" + noel)
      .replace(/<img\b[^>]*\ssrc="\/media\/trenetnoel\.gif"[^>]*>\s*/i, "")
      .replace(/Autre surprise, cette <a\s+href="\/chansons\/la-plus-belle-nuit"[^>]*>[\s\S]*?<\/a>/i, "Autre surprise, " + belleNuit)
      .replace(/Dans la lignée d'un <em>"Minuit Chrétien"<\/em>/i, 'Dans la lignée du cantique <em class="song-title">Minuit, chrétiens</em>')
      .replace(/Une chanson que nous découvrirons sans doute sur l'album à venir\.<\/p>/i,
        "La chanson, " + song("je-n-irai-pas-a-notre-dame", "Je n’irai pas à Notre-Dame") + ", paraîtra sur l’album posthume du même nom en 2006.</p>\n" + album)
      .replace(/pourquoi cette <em>"Plus belle nuit",<\/em>/i, "pourquoi " + belleNuit + ",")
      .replace(/digne du <em>"Divin Enfant"<\/em>/i, 'digne du cantique <em class="song-title">Il est né le divin enfant</em>')
      .replace(/<em>\s*<a\s+href="\/chansons\/maman-bouquet"[^>]*>[\s\S]*?<\/a>\s*<\/em>/i, song("maman-bouquet", "Maman bouquet"))
      .replace(/le répertoire de grand Charles propose une troisième œuvre\s*:\s*/i, "le répertoire du grand Charles propose aussi ")
      .replace(/<a\s+href="\/chansons\/chanson-pour-noel"[^>]*>[\s\S]*?<\/a>\s*,/i, song("chanson-pour-noel", "Chanson pour Noël") + ",");
    body = presentArticlePhotos(body, {
      "noel-des-enfants-noirs.jpg": "Couverture de la partition, éditions Vianelly.",
      "notre-dame-album-posthume.png": "Pochette de l’album posthume paru en 2006.",
    }, {
      "notre-dame-album-posthume.png": ["Lire l’article consacré à l’album", "/articles/84-je-n-irai-pas-a-notre-dame-l-album-posthume"],
    });
  }
  if (id === 36) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + "</a></em>";
    const nestTitle = song("le-nid-de-pies", "Le nid de pies");
    const nest = '<p><img src="/media/pies-nid-mouscron.jpg" width="1320" height="952" alt="Une pie bavarde perchée près d’un nid de branches" loading="lazy" decoding="async"></p>';
    const archive = '<figure class="article-figure"><a href="https://www.youtube.com/watch?v=r2IExwTNc3g"><img class="article-photo" src="/media/trenet-jack-lang-blois-ina-1989.jpg" width="1280" height="720" alt="Charles Trenet et Jack Lang à Blois" loading="lazy" decoding="async"></a><figcaption><a href="https://www.youtube.com/watch?v=r2IExwTNc3g">Voir le reportage de l’INA du 4 mars 1989</a></figcaption></figure>';
    intro = intro
      .replace(/<img\b[^>]*\ssrc="\/media\/grimace\.jpg"[^>]*>\s*/i, "")
      .replace(/d'une chanson\s*(?:<a\s+href="\/chansons\/le-nid-de-pies"[^>]*>[\s\S]*?<\/a>|<em>\s*"?Le nid de pies"?\s*<\/em>)/i,
        "d’une chanson, " + nestTitle + ",");
    body = body
      .replace(/ext<img\b[^>]*\ssrc="\/media\/lang\.jpg"[^>]*>raordinaire/i, "extraordinaire")
      .replace(/réfugiés dans un certain jardin extraordinaire/i, "réfugiés dans " + song("le-jardin-extraordinaire", "Le jardin extraordinaire"))
      .replace("les pies continueront à chanter?", "les pies continueront à chanter ?")
      .replace(/l'amusant Nid de pies/i, "l’amusante chanson " + nestTitle)
      .replace("pourquoi Charles s'est abstenu de toute implication politique",
        "pourquoi, dans cette lecture, Charles se tient à distance des discours politiques")
      .replace("ce qui les entourent", "ce qui les entoure");
    const context = '<h2>Trenet et Jack Lang à Blois</h2>\n<p>Le 4 mars 1989, Charles Trenet soutient publiquement Jack Lang, candidat à la mairie de Blois. Il détourne ' +
      song("la-mer", "La mer") + ' pour l’occasion.</p>';
    body = presentArticlePhotos(nest + "\n" + body + "\n" + context + "\n" + archive, {
      "pies-nid-mouscron.jpg": "Un nid de pies bavardes à Mouscron, en Belgique.",
    }, {
      "pies-nid-mouscron.jpg": ["Jamain, photo redimensionnée", "https://commons.wikimedia.org/wiki/File:Magpies_near_their_nest_J1.jpg"],
    }).replace("Jamain, photo redimensionnée</a>",
      'Jamain, photo redimensionnée</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>');
  }
  if (id === 37) {
    const runabout = '<p><img src="/media/ford-torpedo-runabout-catalogue-1912.png" width="912" height="445" alt="Ford Model T Torpedo Runabout vue de profil dans un catalogue de 1912" loading="lazy" decoding="async"></p>';
    const archive = '<p><img src="/media/trenet-delahaye-narval.jpg" width="1254" height="1000" alt="Charles Trenet souriant au volant du cabriolet, photographié de face" loading="lazy" decoding="async">' +
      '<img src="/media/charlesauto.jpg" width="220" height="220" alt="Charles Trenet au volant d’une voiture décapotable" loading="lazy" decoding="async"></p>\n' +
      '<p><img src="/media/trenet-rolls-royce.jpg" width="640" height="421" alt="Charles Trenet salue de la main devant une Rolls-Royce de couleur crème" loading="lazy" decoding="async">' +
      '<img src="/media/trenet-rolls-portiere.jpg" width="1080" height="1692" alt="Charles Trenet sourit, le bras posé sur la portière ouverte" loading="lazy" decoding="async"></p>';
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + "</a></em>";
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/autovignette\.jpg"[^>]*>\s*/i, "");
    body = body
      .replace("automibile", "automobile")
      .replace("une Runabout", "une runabout")
      .replace(/et, dans <em>\s*L['’]âme d['’]un poète\s*<\/em>\s*\(de Jacques Pessis\), Charles se rappelle de sa première rencontre avec cette Caroline ronronnante\s*:\s*<em>\s*"([\s\S]*?)"\s*<\/em>\s*<\/p>/i,
        'et Charles se rappelle sa première rencontre avec cette Caroline ronronnante.</p>\n<blockquote><p>$1</p><cite>Charles Trenet, cité par Jacques Pessis dans <em>Trenet, l’âme d’un poète</em> (1993).</cite></blockquote>\n' + runabout)
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/charlesauto\.jpg"[^>]*>\s*(?:<br>\s*)?/i, "<p>")
      .replace(/n'a oublié\s*<a\s+href="\/chansons\/a-la-porte-du-garage"[^>]*>[\s\S]*?<\/a>\s*mais/i,
        "n’a oublié " + song("a-la-porte-du-garage", "À la porte du garage") + ", mais")
      .replace(/<a\s+href="\/chansons\/gilles-je-t-achete-une-automobile"[^>]*>[\s\S]*?<\/a>\s*\.{3}/i,
        song("gilles-je-t-achete-une-automobile", "Gilles, je t’achète une automobile") + "…")
      .replace(/<a\s+href="\/chansons\/le-tulbetuque-de-papa"[^>]*>[\s\S]*?<\/a>\s*\?/i,
        song("le-tulbetuque-de-papa", "Le tulbétulque de papa") + " ?")
      .replace(/(<p>Mais, comme dans les chansons du poète)/, archive + "\n$1")
      .replace(/<p>\s*<em>A suivre\s*\.{3}\s*<\/em>\s*<\/p>\s*<p>\.?\s*<a href="\/chronologie">\s*<img\b[^>]*\ssrc="\/media\/route\.gif"[^>]*>\s*<\/a>\s*<\/p>/i,
        '<p><a href="/chronologie">Poursuivre la lecture avec la chronologie de Charles Trenet</a>.</p>');
    body = presentArticlePhotos(body, {
      "ford-torpedo-runabout-catalogue-1912.png": "Un exemple de runabout d’époque, la Ford Model T Torpedo de 1912.",
      "trenet-rolls-royce.jpg": "Charles Trenet devant une Rolls-Royce.",
      "trenet-rolls-portiere.jpg": "À la portière de la Rolls-Royce.",
      "trenet-delahaye-narval.jpg": "Charles Trenet au volant de sa Delahaye 135 MS Narval.",
      "charlesauto.jpg": "Charles Trenet au volant d’une décapotable.",
    }, {
      "ford-torpedo-runabout-catalogue-1912.png": ["Catalogue Ford d’avril 1912, p. 4", "https://commons.wikimedia.org/wiki/File:1912_April_Ford_Catalog_-_Model_T_Torpedo_Runabout.png"],
    });
  }
  if (id === 38) {
    const stage = '<p><img src="/media/trenet-comet-1951.jpg" width="1200" height="851" alt="Charles Trenet au micro sur une scène, à côté d’un piano" loading="lazy" decoding="async"></p>';
    intro = intro
      .replace(/<img\b[^>]*\ssrc="\/media\/desfact\.jpg"[^>]*>\s*/i, "")
      .replace(/Ce lundi 18 février, il y aura tout juste un an que le poète ailé s'est envolé\. L'hebdommadaire belge\s*(?:&quot;|")Ciné-Télé-Revue(?:&quot;|") s'en souvient et, du même coup, nous fait l'honneur/i,
        "En ce lundi 18 février 2002, à la veille du premier anniversaire de la disparition du poète ailé, l’hebdomadaire belge Ciné-Télé-Revue nous fait l’honneur");
    const finalPhoto = /<p>\s*<img\b[^>]*\ssrc="\/media\/finale\.jpg"[^>]*>\s*<\/p>/i.exec(body)?.[0] ?? "";
    body = body
      .replace(finalPhoto, "")
      .replace(/<p class="cover-credit">[\s\S]*?<\/p>\s*$/i, "")
      .replace("Chantant,il", "Chantant, il")
      .replace("Dansant,il", "Dansant, il")
      .replace("Il aura vu la mer et ce jardin si extraordinaire.",
        'Il aura vu <em class="song-title"><a href="/chansons/la-mer">la mer</a></em> et ce <em class="song-title"><a href="/chansons/le-jardin-extraordinaire">jardin si extraordinaire</a></em>.')
      .replace("trainant langoureusement", "traînant langoureusement")
      .replace("une déstinée", "une destinée")
      .replace("traverse l'avenir:<br>", "traverse l’avenir :<br>");
    body = presentArticlePhotos(stage + "\n" + body.trim() + "\n" + finalPhoto, {
      "trenet-comet-1951.jpg": "Charles Trenet sur scène en 1951.",
      "finale.jpg": "Charles Trenet saluant le public, chapeau à la main.",
    }, {
      "trenet-comet-1951.jpg": ["Comet Photo AG, ETH-Bibliothek Zürich, Bildarchiv (Com_X-T011-002), image redimensionnée", "https://commons.wikimedia.org/wiki/File:Charles_Trenet_-_1951_-_2.jpg"],
    }).replace("image redimensionnée</a>",
      'image redimensionnée</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>');
  }
  if (id === 41) {
    const portrait = '<p><img src="/media/cabu-salon-livre-2008.jpg" width="1320" height="878" alt="Cabu à sa table de dédicaces au Salon du livre de Paris" loading="lazy" decoding="async"></p>';
    const strip = '<p><img src="/media/paris-trenet-cabu.jpg" width="601" height="286" alt="Trois vignettes dans lesquelles apparaît le visage de Charles Trenet" loading="lazy" decoding="async"></p>';
    intro = intro
      .replace(/<img\b[^>]*\ssrc="\/media\/cabu\.jpg"[^>]*>\s*/i, "")
      .replace(/<em>(?:&quot;|")?Ma 5e République(?:&quot;|")?<\/em>/i, "<em>Ma Vᵉ République</em>")
      .replace(/<em>Charlie-Hebdo<\/em>\s*,\s*<em>Hara-Kiri\s*<\/em>et du <em>Canard Enchaîné<\/em>\s*\./i,
        "<em>Charlie Hebdo</em>, <em>Hara-Kiri</em> et du <em>Canard enchaîné</em>.");
    body = body
      .replace(/<p>(<img\b[^>]*\ssrc="\/media\/showbizz\.gif"[^>]*>)\s*([\s\S]*?)<\/p>/i, '<p>$2</p>\n<p><img src="/media/showbiz-cabu-1986.jpg" width="339" height="475" alt="Couverture de Showbiz de Cabu" loading="lazy" decoding="async"></p>')
      .replace(/<img\b[^>]*\ssrc="\/media\/cabu2\.jpg"[^>]*>/i, '<img style="clip-path:inset(0% 1.8% 1.94% 0%)" src="/media/dessin-cabu.jpg" width="500" height="413" alt="Charles Trenet sur scène au Châtelet en décembre 1988, dessiné par Cabu." loading="lazy" decoding="async">')
      .replace(/<em>\s*Show Bizz \(Editions Albin Michel, 1986\)<\/em>/i, "<em>Showbiz</em> (Albin Michel, 1986)")
      .replace(/<em>Monsieur Trenet\s*<\/em>\s*-\s*Editions Lieu Commun\s*\)\s*\?/i,
        "<em>Monsieur Trenet</em>, éditions Lieu Commun).")
      .replace(/<p><em>(Charles Trenet, je t'ai vu[\s\S]*?)<\/em><\/p>\s*<p>(Charles Trenet, je suis allé[\s\S]*?)<\/p>/i,
        '<blockquote><p>$1</p>\n<p>$2</p></blockquote>\n<p><cite>Cabu, préface de <em>Monsieur Trenet</em>, 1993.</cite></p>')
      .replace(/<p>Plus récemment, Cabu confirme/, strip + "\n<p>Plus récemment, Cabu confirme")
      .replace(/<a\s+href="\/chansons\/le-piano-de-la-plage"[^>]*>\s*(?:<em(?: class="song-title")?>)?\s*["«]?\s*Le piano de la plage\s*["»]?\s*(?:<\/em>)?\s*<\/a>/i,
        '<em class="song-title"><a href="/chansons/le-piano-de-la-plage">Le piano de la plage</a></em>');
    body = presentArticlePhotos(portrait + "\n" + body, {
      "cabu-salon-livre-2008.jpg": "Cabu en dédicace au Salon du livre de Paris, en 2008.",
      "showbiz-cabu-1986.jpg": "Couverture de <em>Showbiz</em> (1986).",
      "paris-trenet-cabu.jpg": "Charles Trenet en trois vignettes, sous le crayon de Cabu.",
    }, {
      "showbiz-cabu-1986.jpg": ["© Cabu / Albin Michel", "https://www.bandedessinee.info/Showbiz-bd"],
      "cabu-salon-livre-2008.jpg": ["Georges Seguin (Okki), correction colorimétrique de Gilles Mairet, image redimensionnée", "https://commons.wikimedia.org/wiki/File:Cabu_20080318_Salon_du_livre_3.jpg"],
    }).replace("image redimensionnée</a>",
      'image redimensionnée</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>');
  }
  if (id === 42) {
    body = body.replace(/<p>\s*<a\b[^>]*\bhref="https?:\/\/spazioweb\.inwind\.it\/zenoni\/home\.htm"[^>]*>[^<]*<\/a>\s*<\/p>\s*$/i, "");
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const portrait = '<p><img src="/media/trenet-comet-1951-portrait.jpg" width="899" height="1200" alt="Charles Trenet souriant, coiffé d’un chapeau" loading="lazy" decoding="async"></p>';
    const dupondt = '<p><img src="/media/tintin1.jpg" width="515" height="170" alt="Trois cases montrant les Dupondt en voiture et l’explosion qui suit" loading="lazy" decoding="async"></p>';
    const tintinImage = /<img\b[^>]*\ssrc="\/media\/hergelune\.jpg"[^>]*>\s*/i;
    const tintin = tintinImage.exec(body)?.[0].trim();
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/allumechapeau\.jpg"[^>]*>\s*/i, "");
    if (tintin) {
      body = body.replace(tintinImage, "").replace(/<\/p>(?=\s*<p>\s*Par après, j'ai appris)/i, '</p>\n<p>' + tintin + '</p>');
    }
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/image1\.gif"[^>]*>\s*/gi, "")
      .replace(/<em(?: class="song-title")?>\s*La mer,\s*<a\s+href="\/chansons\/que-reste-t-il-de-nos-amours"[^>]*>[^<]+<\/a>\s*<\/em>/i,
        song("la-mer", "La mer") + ", " + song("que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"))
      .replace(/<em(?: class="song-title")?>\s*<a\s+href="\/chansons\/le-soleil-et-la-lune"[^>]*>Le soleil a rendez-vous avec la lune<\/a>\s*\.\s*<\/em>/i,
        '« Le soleil a rendez-vous avec la lune ».')
      .replace(/du <em>Soleil et la lune \(Sur le toit de l'hôtel où je vis avec toi\.\.\.<\/em>\)/i,
        "de " + song("le-soleil-et-la-lune", "Le soleil et la lune") + " (« Sur le toit de l'hôtel où je vis avec toi… »)")
      .replace(/<em>Je chante<\/em>(?= est l)/g, song("je-chante", "Je chante"))
      .replace(/<em>Les bœufs<\/em>/g, song("les-boeufs", "Les bœufs"))
      .replace(/<em>\s*(?:Y['’])?a d['’]la joie\s*<\/em>(?=\s+où la joie)/i, song("y-a-d-la-joie", "Y’a d’la joie"))
      .replace(/(<\/a>(?:<\/em>)?) avec\s*,\s*elle s'affirme/i, "$1, elle s’affirme")
      .replace(/<\/em>Malheureusement/, "</em> Malheureusement")
      .replace(/<em(?: class="song-title")?>\s*<a\s+href="(\/chansons\/[^"]+)"[^>]*>\s*([^<>]+?)\s*<\/a>\s*<\/em>|<a\s+href="(\/chansons\/[^"]+)"[^>]*>\s*(?:<em(?: class="song-title")?>)?\s*([^<>]+?)\s*(?:<\/em>)?\s*<\/a>/gi,
        (_match, outerHref, outerTitle, href, title) => {
          const slug = (outerHref ?? href).slice("/chansons/".length);
          const label = (outerTitle ?? title).trim();
          return song(slug, slug === "la-mer" ? "La mer" : label);
        })
      .replace(/(<\/em>)\s+([,.])/g, "$1$2")
      .replace(/(<\/em>)\s*<em>\.<\/em>/g, "$1.")
      .replace(/(\/chansons\/la-chance-aux-chansons">La chance aux chansons<\/a><\/em>), que regardait/i,
        "$1, qui donnait son titre à l’émission que regardait")
      .replace(/qu'\s+Hergé/, "qu’Hergé")
      .replace(/se trouvent dans leur voiture alors que la radio diffuse\s*:/,
        "reprennent dans leur voiture " + song("boum", "Boum !") + " avec des paroles adaptées :");
    body = presentArticlePhotos(portrait + "\n" + body + "\n" + dupondt, {
      "trenet-comet-1951-portrait.jpg": "Charles Trenet en 1951.",
      "hergelune.jpg": "Le capitaine Haddock reprend Le soleil et la lune dans Le Temple du Soleil, d’Hergé.",
      "tintin1.jpg": "Les Dupondt reprennent Boum ! dans Tintin au pays de l’or noir, d’Hergé.",
    }, {
      "trenet-comet-1951-portrait.jpg": ["Comet Photo AG, ETH-Bibliothek Zürich (Com_X-T011-001), portrait recadré et redimensionné", "https://commons.wikimedia.org/wiki/File:Charles_Trenet_-_1951_-_1_(cropped).jpg"],
    }).replace("portrait recadré et redimensionné</a>",
      'portrait recadré et redimensionné</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>')
      .replace("Le capitaine Haddock reprend Le soleil et la lune dans Le Temple du Soleil, d’Hergé.</figcaption>",
        'Le capitaine Haddock reprend ' + song("le-soleil-et-la-lune", "Le soleil et la lune") + ' dans <em>Le Temple du Soleil</em>, d’Hergé. <a href="https://www.tintin.com/fr/news/6109/enchanter-en-chantant">Voir la vignette sur Tintin.com</a>.</figcaption>')
      .replace("Les Dupondt reprennent Boum ! dans Tintin au pays de l’or noir, d’Hergé.</figcaption>",
        "Les Dupondt reprennent " + song("boum", "Boum !") + " dans <em>Tintin au pays de l’or noir</em>, d’Hergé.</figcaption>");
  }
  if (id === 43) {
    const venue = '<p><img src="/media/place-des-arts-montreal-archives.jpg" width="1320" height="815" alt="La façade de la Place des Arts de Montréal vue depuis la rue" loading="lazy" decoding="async"></p>';
    const archives = '<p><img src="/media/maranda5.jpg" width="176" height="192" alt="François Maranda à côté de l’affiche du spectacle" loading="lazy" decoding="async"><img src="/media/maranda6.jpg" width="176" height="168" alt="François Maranda au micro, chapeau et œillet rouge" loading="lazy" decoding="async"></p>';
    intro = intro
      .replace(/<img\b[^>]*\ssrc="\/media\/maranda4\.jpg"[^>]*>\s*/i, "")
      .replace(/<em>(?:&quot;|")?Le Fou Chantait(?:&quot;|")?<\/em>/i, "<em>Le Fou chantait</em>")
      .replace("A Montréal", "À Montréal")
      .replace("correspondant Québéquois", "correspondant québécois")
      .replace("dévouvrir", "découvrir")
      .replace("peut être ? Avis aux producteurs!", "peut-être ? Avis aux producteurs !");
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/maranda5\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/i, "")
      .replace(/(?:<br\s*\/?>\s*)?<img\b[^>]*\ssrc="\/media\/maranda6\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/i, "</p>\n<p>")
      .replace(/<p>(?=Maranda a une voix)/, archives + "\n<p>")
      .replace(/<em(?: class="song-title")?>\s*<a\s+href="(\/chansons\/[^"]+)"[^>]*>\s*([^<>]+?)\s*<\/a>\s*<\/em>|<a\s+href="(\/chansons\/[^"]+)"[^>]*>\s*(?:<em(?: class="song-title")?>)?\s*([^<>]+?)\s*(?:<\/em>)?\s*<\/a>/gi,
        (_match, outerHref, outerTitle, href, title) =>
          '<em class="song-title"><a href="' + (outerHref ?? href) + '">' + (outerTitle ?? title).trim() + '</a></em>')
      .replace(/(<\/em>)\s*(?=ou\b)/g, "$1 ")
      .replace(/(<\/em>)\s+([,.])/g, "$1$2")
      .replace(/(<\/a><\/em>)(?=<\/p>\s*<p>A quel point)/, "$1.")
      .replace(/(<\/em>)\s*<br\s*\/?>\s*\.\s*<br\s*\/?>\s*A ma connaissance/i, "$1.</p>\n<p>À ma connaissance")
      .replace("A quel point", "À quel point")
      .replace("A l'heure", "À l’heure")
      .replace("1937 à1960", "1937 à 1960")
      .replace("période converte", "période couverte")
      .replace("interprètées", "interprétées");
    body = presentArticlePhotos(venue + "\n" + body, {
      "place-des-arts-montreal-archives.jpg": "La Place des Arts de Montréal à la fin des années 1960.",
      "maranda5.jpg": "François Maranda devant l’affiche de son spectacle.",
      "maranda6.jpg": "François Maranda en scène dans son hommage à Charles Trenet.",
    }, {
      "place-des-arts-montreal-archives.jpg": ["Guerinf, image redimensionnée", "https://commons.wikimedia.org/wiki/File:Place_des_arts,_salle_Wilfrid-Pelletier.jpg"],
    }).replace("Guerinf, image redimensionnée</a>",
      'Guerinf, image redimensionnée</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>');
  }
  if (id === 44) {
    body = body.replace(/<p>\s*<a\b[^>]*\bhref="https?:\/\/www3\.sympatico\.ca\/gaston\.careau\/pourl\.html"[^>]*>[^\n]*?<\/a>\s*<\/p>\s*$/i, "");
    const dolbeau = '<p><img src="/media/dolbeau-boulevard-wallberg.jpg" width="1320" height="990" alt="Le boulevard Wallberg et ses commerces à Dolbeau-Mistassini" loading="lazy" decoding="async"></p>';
    const portrait = '<p><img src="/media/mrgaston.jpg" width="151" height="188" alt="Portrait de Gaston Careau" loading="lazy" decoding="async"></p>';
    intro = intro
      .replace(/<img\b[^>]*\ssrc="\/media\/gaston2\.jpg"[^>]*>\s*/i, "")
      .replace(/<a\b[^>]*\bhref="https?:\/\/www\.archim\.com\/v\.htm"[^>]*>coups de gueule<\/a>/i, "coups de gueule")
      .replace(/<a\b[^>]*\bhref="https?:\/\/www\.archim\.com\/v\.htm"[^>]*>[^<]*Souvenirs et divagations de Monsieur Gaston[^<]*<\/a>/i,
        '<a href="https://www.archim.com/v.htm"><em>Souvenirs et divagations</em></a>')
      .replace("A la retraite", "À la retraite")
      .replace("du pain-maison..", "du pain maison.")
      .replace("des années '50", "des années 1950")
      .replace("au bord du Lac Saint-Jean", "dans la région du lac Saint-Jean");
    body = body
      .replace(/(?:<br\s*\/?>\s*)?<img\b[^>]*\ssrc="\/media\/mrgaston\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>\s*<strong>\s*(?:&quot;|")?Dolbeau, Lac St-Jean\.\s*(?:&quot;|")?<\/strong>\s*<br\s*\/?>/i,
        '<h2>Dolbeau, au Lac-Saint-Jean</h2>\n' + dolbeau + '\n<p>')
      .replace(/accent méditerranéen\s*:\s*:/, "accent méditerranéen : ")
      .replace(/<em>«Mais qu'est ce que c'est ça \?/i, "<em>« Mais qu’est-ce que c’est, ça ?")
      .replace(/verre !»<\/em>/, "verre ! »</em>")
      .replace(/<em>«On va te montrer/i, "<em>« On va te montrer")
      .replace(/vivre chez nous\.»<\/em>/, "vivre chez nous. »</em>");
    body = presentArticlePhotos(portrait + "\n" + body, {
      "mrgaston.jpg": "Gaston Careau, auteur du récit.",
      "dolbeau-boulevard-wallberg.jpg": "Le boulevard Wallberg à Dolbeau-Mistassini, vue contemporaine.",
    }, {
      "dolbeau-boulevard-wallberg.jpg": ["Latuque88, image redimensionnée", "https://commons.wikimedia.org/wiki/File:Boulevard_Wallberg_CV_Dolbeau.jpg"],
    }).replace("Latuque88, image redimensionnée</a>",
      'Latuque88, image redimensionnée</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>');
  }
  if (id === 45) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async">';
    const house = photo("maison-natale-charles-trenet-narbonne.jpg", 1080, 1440, "La façade de la maison natale de Charles Trenet à Narbonne");
    const coast = photo("port-la-nouvelle-plage-raynal.jpg", 1600, 768, "Les vagues et le phare de Port-la-Nouvelle");
    const station = photo("gare-perpignan-2002.jpg", 1024, 768, "Façade de la gare de Perpignan surmontée d’une sculpture représentant Dalí");
    const avenue = photo("avenuegare.jpg", 208, 136, "Carte postale de l’ancienne avenue de la Gare à Perpignan");
    const linkTitle = (slug: string) => new RegExp(
      '<(?:em(?: class="song-title")?|a\\s+href="/chansons/' + slug + '"[^>]*)>\\s*' +
      '(?:<a\\s+href="/chansons/' + slug + '"[^>]*>|<em(?: class="song-title")?>)\\s*[^<]+\\s*</(?:a|em)>\\s*</(?:em|a)>', "i");
    intro = intro.replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/medaillon\.jpg"[^>]*>\s*<\/p>\s*/i, "");
    body = body
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/fresque\.jpg"[^>]*>\s*(?=Narbonne,)/i,
        '<h2>Narbonne</h2>\n<p>' + photo("fresque-trenet-narbonne.jpg", 1400, 800, "Fresque de Narbonne avec le portrait de Charles Trenet entre sa dédicace et une locomotive à vapeur") + '</p>\n<p>')
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/ann\.jpg"[^>]*>\s*/i,
        '<p>' + house + '</p>\n<p>')
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/narbmaison\.jpg"[^>]*>\s*/i,
        '<p>' + photo("ann.jpg", 128, 184, "Ann Allnatt devant la porte verte de la maison natale") + '</p>\n<p>')
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/phare\.jpg"[^>]*>\s*(De Narbonne aussi,[\s\S]*?)<\/p>/i,
        (_match, paragraph) => '<p>' + paragraph + '</p>\n<p>' + coast + '</p>')
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/avenuegare\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/i,
        '<p>' + station + avenue + '</p>\n<p>')
      .replace(/<p>(?=De Narbonne, j'ai pris le train pour Béziers)/, "<h2>Béziers et Port-la-Nouvelle</h2>\n<p>")
      .replace(/<p>(?=En quittant Narbonne pour Perpignan)/, "<h2>De Perpignan à la côte</h2>\n<p>")
      .replace(linkTitle("autour-du-monde"), song("autour-du-monde", "Autour du monde") + " (1947)")
      .replace(/<\/em>\s*(?=<em>\s*<a href="\/chansons\/narbonne-mon-amie)/i, "</em>, dans ")
      .replace(/<em(?: class="song-title")?>\s*<a\s+href="\/chansons\/narbonne-mon-amie"[^>]*>\s*[^<]+<\/a>\s*\.?\s*<\/em>/i,
        song("narbonne-mon-amie", "Narbonne mon amie") + " (1961).")
      .replace(linkTitle("ne-cherchez-pas-dans-les-pianos"), song("ne-cherchez-pas-dans-les-pianos", "Ne cherchez pas dans les pianos"))
      .replace(linkTitle("la-jolie-sardane"), song("la-jolie-sardane", "La jolie sardane"))
      .replace(/et la rue de l'Argenterie qui\s*<em>[\s\S]*?<\/em><\/p>/i,
        'et la rue de l’Argenterie, où, dans ' + song("france-dimanche", "France dimanche") +
        ', « la sortie de la grand-messe […] a tout l’air d’une kermesse devant les pâtisseries ».</p>')
      .replace(/<em>(?:&quot;|")Mes Jeunes Années(?:&quot;|")?<\/em>/gi, "<em>Mes jeunes années</em>")
      .replace(/<em>(?:&quot;|")Coq Catalan(?:&quot;|")?<\/em>/i, "<em>Coq Catalan</em>")
      .replace(/(<\/em>)\s+([,.])/g, "$1$2")
      .replace("Port la Nouvelle", "Port-la-Nouvelle")
      .replace("Galérande de Villaséca", "Galcéran de Villaseca")
      .replace("Salvador Dali", "Salvador Dalí")
      .replace("mecredi", "mercredi").replace("guide,.", "guide.")
      .replace("garcons élevés comme eux, dans une famille chalheureuse", "garçons élevés comme eux, dans une famille chaleureuse")
      .replace("C'est passionant", "C’est passionnant");
    body = presentArticlePhotos(body, {
      "fresque-trenet-narbonne.jpg": "La fresque dédiée à Charles Trenet à Narbonne.",
      "maison-natale-charles-trenet-narbonne.jpg": "La maison natale de Charles Trenet à Narbonne, photographiée en 2014.",
      "ann.jpg": "Ann Allnatt devant la porte de la maison natale.",
      "port-la-nouvelle-plage-raynal.jpg": "La plage et le phare de Port-la-Nouvelle en 2020.",
      "gare-perpignan-2002.jpg": "La gare de Perpignan en juin 2002.",
      "avenuegare.jpg": "L’ancienne avenue de la Gare à Perpignan, sur une carte postale.",
    }, {
      "maison-natale-charles-trenet-narbonne.jpg": ["Jean-Hugues Roy (image redimensionnée)", "https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Charles-Trenet.jpg"],
      "port-la-nouvelle-plage-raynal.jpg": ["Maxime Raynal (image redimensionnée)", "https://commons.wikimedia.org/wiki/File:Effet_mer_-_Flickr_-_Amanclos.jpg"],
      "gare-perpignan-2002.jpg": ["Monster1000", "https://commons.wikimedia.org/wiki/File:Gare_perpignan.jpg"],
    })
      .replace("Jean-Hugues Roy (image redimensionnée)</a>", 'Jean-Hugues Roy (image redimensionnée)</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>')
      .replace("Maxime Raynal (image redimensionnée)</a>", 'Maxime Raynal (image redimensionnée)</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>')
      .replace("Monster1000</a>", 'Monster1000</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>');
  }
  if (id === 46) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const stage = '<p><img src="/media/nuit-du-jouet-1963.jpg" width="288" height="510" alt="Charles Trenet debout devant son micro" loading="lazy" decoding="async"></p>';
    const collioure = '<p><img src="/media/collioure-plage-gausachs.jpg" width="1024" height="431" alt="Barques sur la plage de Collioure" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/nuit-du-jouet-1963\.jpg"[^>]*>\s*/i, "");
    body = body
      .replace(/, l'affaire se terminant par un non-lieu\./i, ".")
      .replace(/<\/p>(?=\s*<p>J'ai redécouvert)/, '</p>\n<p><small>En 1964, la cour d’appel a annulé la peine de prison avec sursis prononcée en première instance et ramené l’amende à 5 000 francs. <a href="https://kenneseditions.com/wp-content/uploads/2021/02/TRENET_DOSSIER_PRESSE.pdf#page=18">Voir la chronologie du procès dans <em>Trenet hors-chant</em></a>.</small></p>')
      .replace(/<p>\s*(<img\b[^>]*\ssrc="\/media\/torse\.jpg"[^>]*>)\s*(?=Trenet a dit)/i, "<p>$1</p>\n<p>")
      .replace(/<em(?: class="song-title")?>\s*<a\s+href="\/chansons\/je-chante"[^>]*>Je chante<\/a>\s*<\/em>\s*/i,
        song("je-chante", "Je chante") + ", ")
      .replace(/par un suicide n'est qu'un exemple/, "par un suicide, n’est qu’un exemple")
      .replace(/<em>\s*(?:&quot;|")il y a parfois des petits regrets qui viennent vous pincer le coeur(?:&quot;|")\s*<em>\(Les petits rerets - 1959\)<\/em>\.<\/em>/i,
        ' « Il y a parfois des petits regrets qui viennent vous pincer le cœur » (' + song("les-petits-regrets", "Les petits regrets") + ", 1959).")
      .replace(/<em>(?:&quot;|")(Le Trou de mon quai|Henri, pourquoi n'aimes-tu pas les femmes \?)(?:&quot;|")<\/em>/gi,
        (_match, title) => '<em class="song-title">' + title.replace("Le Trou", "Le trou").replace("n'aimes", "n’aimes").replace(" ?", " ?") + '</em>')
      .replace(/<br\s*\/?>\s*[Il]l est vrai que si dans les folles années/i, "</p>\n<p>Il est vrai que si dans les folles années")
      .replace("déjàtoutes", "déjà toutes")
      .replace(/Dans ce pays catalan des <em>verts platanes<\/em>/i,
        "Dans ce pays catalan des « verts platanes » de " + song("la-jolie-sardane", "La jolie sardane"))
      .replace(/à l'é<em>ternel clocher d'or,<\/em>/i, "à l’« éternel clocher d’or »,")
      .replace(/dans des <em>sentiers pleins d'oiseaux et de fleurs\s*<\/em>et/i,
        'dans les « sentiers pleins d’oiseaux et de fleurs » de ' + song("mes-jeunes-annees", "Mes jeunes années") + ", et")
      .replace(/Sur la plage du <em>(?:&quot;|")Bocal du Tech(?:&quot;|")<\/em> je cherche en vain le piano\.\.\.<\/p>/i,
        'Sur la plage du Bocal du Tech, je cherche en vain ' + song("le-piano-de-la-plage", "Le piano de la plage") + '…</p>\n' + collioure)
      .replace(/je me rappelle ses propres paroles\s*:\s*<em>\s*(?:&quot;|")il faut garder quelques sourires pour se moquer des jours sans joie(?:&quot;|")\.\s*<\/em>\s*(?:<br\s*\/?>\s*)*<em>\s*(?:<br\s*\/?>\s*)*/i,
        'je me rappelle les paroles de ' + song("il-faut-garder-la-poesie", "Il faut garder la poésie") +
        ' : « Il faut garder quelques sourires pour se moquer des jours sans joie. »</p>\n<blockquote><p>')
      .replace(/<\/em><\/em><\/p>\s*<p><em>\(\s*<a\s+href="\/chansons\/rien-ne-peut-changer-ma-joie"[^>]*>[^<]+<\/a>\s*-\s*1959\)<\/em><\/p>/i,
        '</em></p><cite>' + song("rien-ne-peut-changer-ma-joie", "Rien ne peut changer ma joie") + ' (1959)</cite></blockquote>')
      .replace(/<p>Pour lire les textes des chansons évoquées dans l'article\s*:<\/p>[\s\S]*$/i, "");
    body = presentArticlePhotos(stage + "\n" + body, {
      "nuit-du-jouet-1963.jpg": "Charles Trenet sur scène à la Nuit du jouet, à Lyon, le 20 février 1963.",
      "torse.jpg": "Charles Trenet.",
      "collioure-plage-gausachs.jpg": "Barques sur la plage de Collioure, entre 1915 et 1930.",
    }, {
      "collioure-plage-gausachs.jpg": ["Marcel·lí Gausachs i Gausachs, Centre Excursionista de Catalunya (domaine public)", "https://commons.wikimedia.org/wiki/File:Cotlliure,_vista_des_de_la_platja.jpeg"],
    });
  }
  if (id === 47) {
    body = body.replace(
      /Charles Trenet après sa première attaque cérébrale et après de longs mois de rééducation, rétorqua à quelqu[’']un qui lui signifiait qu[’']il marchait de mieux en mieux/i,
      '<a href="/articles/143-pascal-sevran-et-la-chance-aux-chansons">Pascal Sevran</a> raconte qu’après la première attaque cérébrale de Charles Trenet et de longs mois de rééducation, il lui dit combien il était heureux de le voir marcher. Trenet lui glissa à l’oreille',
    );
    const photo = cover("le-dernier-troubadour-partition-retouchee.png", "article-photo")
      .replace('alt=""', 'alt="Portrait de Charles Trenet sur la couverture orange de la partition Le dernier troubadour"');
    const figure = `<figure class="article-figure">${photo}<figcaption>Couverture retouchée de la partition du <em>Dernier Troubadour</em> (éditions Raoul Breton).</figcaption></figure>`;
    if (!body.includes("le-dernier-troubadour-partition-retouchee.png")) body = body.replace("qu’il enregistrera en 1947.</p>", `qu’il enregistrera en 1947.</p>\n${figure}`);
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const guitry = '<p><img src="/media/sacha-guitry-gerschel-carnavalet.jpg" width="950" height="1440" alt="Sacha Guitry debout, coiffé d’un chapeau et appuyé sur une canne" loading="lazy" decoding="async"></p>';
    const drawings = '<p><img src="/media/dessincharles.gif" width="120" height="184" alt="Autoportrait dessiné de Charles Trenet" loading="lazy" decoding="async"><img src="/media/dessinguitry.gif" width="120" height="146" alt="Autoportrait dessiné de Sacha Guitry" loading="lazy" decoding="async"></p>';
    intro = intro
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/guitry\.gif"[^>]*>\s*<\/p>\s*/i, "")
      .replace(/n’avait il/, "n’avait-il")
      .replace(/avait été le seul à donner sa voix/, "avait donné sa voix")
      .replace(/<em>Dodo manière\s*<\/em>\s*\?/i, "<em>Dodo Manières</em> ?");
    body = body
      .replace(/<p>\s*<strong>LES RENCONTRES\s*<\/strong>\s*<\/p>/i, "<h2>Les rencontres</h2>")
      .replace(/<p>\s*<strong>LE DERNIER TROUBADOUR\s*<\/strong>\s*<\/p>/i, "<h2>Le dernier troubadour</h2>")
      .replace(/<p>\s*<strong>DES GOÛTS ET DES COULEURS\s*<\/strong>\s*<\/p>/i, "<h2>Des goûts et des couleurs</h2>")
      .replace(/<img\b[^>]*\ssrc="\/media\/(?:dessincharles|dessinguitry)\.gif"[^>]*>\s*/gi, "")
      .replace(/les deux autoportraits au début de cet article\.<\/p>/i, "les deux autoportraits ci-dessous.</p>\n" + drawings)
      .replace("Le 12 mai 1941 Sacha Guitry organisa", "Le 10 mai 1941, Sacha Guitry organisa")
      .replace("dans la salle de la Comédie Française, celui-ci ayant pour titre<em> Le triomphe d’Antoine</em>",
        'à la Comédie-Française, intitulé <em><a href="https://commons.wikimedia.org/wiki/File:Recueil._%22Le_triomphe_d%27Antoine%22_gala_organis%C3%A9_par_Sacha_Guitry_et_Ren%C3%A9_Benjamin_-_btv1b105094839_%28008_of_109%29.jpg">Le triomphe d’Antoine</a></em>')
      .replace(/<a\s+href="\/chansons\/le-temps-qui-passe-nous-a-voles"[^>]*>\s*<em>Terre\s*!<\/em>\s*<\/a>/i,
        '<em class="song-title"><a href="https://www.youtube.com/watch?v=0sqbmmrPf2M">Terre !</a></em>')
      .replace(/<a\s+href="\/chansons\/([^"]+)"[^>]*>\s*<em(?: class="song-title")?>\s*([^<>]+?)\s*<\/em>\s*<\/a>/gi,
        (_match, slug: string, label: string) => slug === "le-soleil-et-la-lune"
          ? '(' + song(slug, "Le soleil et la lune") + ', 1939)'
          : song(slug, label.replace(/\s*-\s*1947$/, "").trim()) + (slug === "le-dernier-troubadour" ? " (1947)" : ""))
      .replace(/(<\/em>)\s+([,.])/g, "$1$2")
      .replace("Cette polka du Roi, Charles la composa", song("la-polka-du-roi", "La polka du roi") + ", Charles la composa")
      .replace("La scène doit se situer au alentour de 1942. Elle nous rapporte", "La date de la scène reste incertaine. Elle nous rapporte")
      .replace("une chanson portant le même titre que la comédie musicale, qu’il enregistrera en 1947.",
        "la chanson " + song("le-dernier-troubadour", "Le dernier troubadour") + ", qu’il enregistrera en 1947.")
      .replace("puis devinrent collaborateurs à la libération", "puis furent accusés de collaboration à la Libération")
      .replace("du <em>Dernier Troubadour</em>", "de la chanson " + song("le-dernier-troubadour", "Le dernier troubadour"));
    body = presentArticlePhotos(guitry + "\n" + body, {
      "sacha-guitry-gerschel-carnavalet.jpg": "Sacha Guitry, vers 1905–1915.",
      "dessincharles.gif": "Autoportrait de Charles Trenet.",
      "dessinguitry.gif": "Autoportrait de Sacha Guitry.",
    }, {
      "sacha-guitry-gerschel-carnavalet.jpg": ["Charles Gerschel, Paris Musées / musée Carnavalet (PH9098, CC0, image redimensionnée)", "https://commons.wikimedia.org/wiki/File:Portrait_de_Sacha_Guitry_(1885-1957),_acteur_et_auteur_dramatique._PH9098.jpg"],
    });
  }
  if (id === 48) {
    const venue = '<p><img src="/media/cabaret-la-rose-rouge.jpg" width="1920" height="1507" alt="Un groupe sous l’enseigne du cabaret parisien La Rose Rouge" loading="lazy" decoding="async"></p>';
    const portrait = '<p><img src="/media/boris-vian-harcourt-1948.jpg" width="460" height="650" alt="Portrait en noir et blanc de Boris Vian" loading="lazy" decoding="async"></p>';
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    intro = intro
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/vian\.gif"[^>]*>\s*<\/p>\s*/i, "")
      .replace(/un cabaret de la Rive-Gauche où débutera Juliette Gréco, Les Frères Jacques et Barbara\./i,
        'un <a href="https://classes.bnf.fr/echo/grand/ech_113.php">cabaret de la rive gauche</a>, au 76, rue de Rennes, où se produisaient notamment les Frères Jacques.')
      .replace("<em>L'écume des jours</em>", "<em>L’Écume des jours</em>");
    body = body
      .replace(/<\/?em(?: class="song-title")?>/gi, "")
      .replace(/<a\s+href="\/chansons\/mam-zelle-clio"[^>]*>[^<]+<\/a>\s+\./i, song("mam-zelle-clio", "Mam’zelle Clio") + ".")
      .replace(/<a\s+href="\/chansons\/paule-sur-mes-epaules"[^>]*>[^<]+<\/a>\s+\./i, song("paule-sur-mes-epaules", "Paule sur mes épaules") + ".")
      .replace("fou chantant .", "fou chantant.")
      .replace("A suivre .", "<em>À suivre</em>.")
      .replace(/\s+<\/p>/g, "</p>");
    const source = '<cite>Boris Vian, <em>Arts</em>, nº 469, juin 1954. <a href="https://mosaique.limedia.fr/presse-en-ligne/numero/charles-trenet-4578/">Voir la référence dans Limédia</a>.</cite>';
    body = presentArticlePhotos(venue + "\n<blockquote>\n" + body + "\n" + source + "\n</blockquote>\n" + portrait, {
      "cabaret-la-rose-rouge.jpg": "Devant le cabaret La Rose Rouge, à Paris.",
      "boris-vian-harcourt-1948.jpg": "Boris Vian en 1948.",
    }, {
      "boris-vian-harcourt-1948.jpg": ["Studio Harcourt, Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Vian_Harcourt_1948_3.jpg"],
    });
  }
  if (id === 49) {
    const photo = (file: string, alt: string) =>
      cover(`perpignan-${file}.jpg`, "article-photo").replace('alt=""', `alt="${alt}"`);
    const park = photo("park-hotel", "Façade et entrée du Park Hôtel à Perpignan");
    const templiers = [
      photo("templiers-facade", "Façade jaune et enseigne des Templiers à Collioure"),
      photo("templiers-interieur-1", "Banquette rouge et tableaux accrochés dans la salle des Templiers"),
      photo("templiers-interieur-2", "Vue de la salle des Templiers avec le bar et les tableaux"),
    ].join("\n");
    const bausil = photo("bausil-trenet", "Albert Bausil à gauche, avec le jeune Charles Trenet");
    const maison = photo("maison", "Façade de la maison de Charles Trenet à Perpignan, côté piscine");
    const maisonCoteRue = photo("maison-villaseca", "Façade de la maison de Charles Trenet, rue Galcéran de Villaseca");
    if (!body.includes("/media/perpignan-park-hotel.jpg")) {
      body = body
        .replace(/<p>Dans l['’]établissement du boulevard Bourrat,[\s\S]*?<\/p>/,
          `$&\n<figure class="article-figure">${park}<figcaption>Le Park Hôtel, boulevard Bourrat à Perpignan.</figcaption></figure>`)
        .replace(/<p>Bon vivant, Trénet a laissé[\s\S]*?<\/p>/,
          `$&\n<figure class="article-figure"><div class="article-photo-gallery">${templiers}</div><figcaption>Les Templiers à Collioure. Photos du <a href="https://www.collioure-locals-guide.com/fr/les-templiers-restaurant" rel="noopener nofollow">Collioure Locals Guide</a>.</figcaption></figure>`)
        .replace(/<p>L['’]historien local, Yves Hoffmann,[\s\S]*?<\/p>/, (paragraph) =>
          `${paragraph}\n<figure class="article-figure">${bausil}<figcaption>Albert Bausil et le jeune Charles Trenet.</figcaption></figure>`)
        .replace(/<p>Aux souvenirs succèdent les anecdotes[\s\S]*?<\/p>/,
          `$&\n<figure class="article-figure">${maison}<figcaption>La maison de Charles Trenet à Perpignan, côté piscine.</figcaption></figure>\n<figure class="article-figure">${maisonCoteRue}<figcaption>La maison de Charles Trenet à Perpignan, côté rue Galcéran de Villaseca. Photo D. Daussaint, 2026.</figcaption></figure>`);
    }
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/dernphoto\.jpg"[^>]*>\s*/i, "");
    body = body
      .replace("de sa Mer.", 'de sa <em class="song-title"><a href="/chansons/la-mer" aria-label="La mer">Mer</a></em>.')
      .replace("fidèle en amitié comme dans la chanson.", 'fidèle en amitié, comme dans la chanson <em class="song-title"><a href="/chansons/fidele">Fidèle</a></em>.')
      .replace("qu'ilsjugeaient", "qu’il jugeait")
      .replace(/(<figure\b[^>]*>\s*<img\b[^>]*\ssrc="\/media\/perpignan-maison\.jpg"[^>]*>[\s\S]*?<\/figure>)\s*(<figure\b[^>]*>\s*<img\b[^>]*\ssrc="\/media\/perpignan-maison-villaseca\.jpg"[^>]*>[\s\S]*?<\/figure>)/i,
        '<div class="article-book-covers article-house-views">$1\n$2</div>')
      .replace("La maison de Charles Trenet à Perpignan, côté rue Galcéran de Villaseca. Photo D. Daussaint, 2026.",
        "Côté rue Galcéran de Villaseca. Photo D. Daussaint, 2026.");
  }
  if (id === 50) {
    const oldPhotos = /<img\b[^>]*\ssrc="\/media\/(?:bruel|trenbru)\.jpg"[^>]*>\s*/gi;
    const duo = '<p><img src="/media/trenbru.jpg" width="256" height="184" alt="Charles Trenet et Patrick Bruel chantent côte à côte, un micro à la main" loading="lazy" decoding="async"></p>';
    const portrait = '<p><img src="/media/patrick-bruel-harcourt-2002.jpg" width="591" height="735" alt="Portrait de Patrick Bruel par le Studio Harcourt" loading="lazy" decoding="async"></p>';
    const aznavour = cover("bruel-aznavour.jpg", "article-photo")
      .replace('alt=""', 'alt="Patrick Bruel et Charles Aznavour se saluent"');
    const aznavourFigure = '<figure class="article-figure">' + aznavour + '<figcaption>Patrick Bruel et Charles Aznavour.</figcaption></figure>';
    intro = intro.replace(oldPhotos, "")
      .replace(/<p>\s*<br\s*\/?>\s*/i, "<p>")
      .replace(/<em>\s*l['’]Entre-Deux<\/em>/i, 'l’album <em>Entre deux</em>');
    body = body
      .replace(oldPhotos, "")
      .replace(/<em>(Mon amant de Saint[- ]Jean|Comme ils disent|Qu'est-ce qu'on attend pour être heureux \?|A Paris dans chaque faubourg|La complainte de la butte)\s*<\/em>/g,
        (_match, title: string) => '<em class="song-title">' + title.replace("Saint Jean", "Saint-Jean")
          .replace("Qu'est-ce qu'on", "Qu’est-ce qu’on").replace(" ?", " ?").replace("A Paris", "À Paris")
          .replace("de la butte", "de la Butte") + '</em>')
      .replace(/<em(?: class="song-title")?>\s*<a\s+href="(\/chansons\/[^"]+)"[^>]*>\s*([^<>]+?)\s*<\/a>\s*<\/em>|<a\s+href="(\/chansons\/[^"]+)"[^>]*>\s*<em(?: class="song-title")?>\s*([^<>]+?)\s*<\/em>\s*<\/a>/gi,
        (_match, outerHref, outerTitle, href, title) =>
          '<em class="song-title"><a href="' + (outerHref ?? href) + '">' + (outerTitle ?? title).trim() + '</a></em>')
      .replace(/(<\/em>)\s+\./g, "$1.")
      .replace(/(<\/em>)\.(?=\s*<br\s*\/?>\s*N'est-il)/, "$1")
      .replace("« Entre-Deux »", "<em>Entre deux</em>")
      .replace(/<p>Note du webmaster\s*:[\s\S]*?<\/p>\s*$/i,
        '<p><small>La <a href="https://www.patrickbruel.com/musique/entre-deux/">liste des titres d’<em>Entre deux</em></a> figure sur le site officiel de Patrick Bruel. Les paroles de <a href="https://catalogue.bnf.fr/ark:/12148/cb48742563c"><em class="song-title">Mon amant de Saint-Jean</em></a> sont de Léon Agel et la musique d’Émile Carrara.</small></p>')
      .replace(/<p>(?=Dommage que les producteurs)/i, portrait + "\n<p>");
    if (!body.includes("/media/bruel-aznavour.jpg")) {
      body = body.replace(/<p>Parlons maintenant des réussites[\s\S]*?<\/p>/, (paragraph) => paragraph + "\n" + aznavourFigure);
    }
    body = presentArticlePhotos(duo + "\n" + body, {
      "trenbru.jpg": "Charles Trenet et Patrick Bruel, micro en main.",
      "patrick-bruel-harcourt-2002.jpg": "Patrick Bruel en 2002.",
    }, {
      "patrick-bruel-harcourt-2002.jpg": ["Studio Harcourt Paris", "https://commons.wikimedia.org/wiki/File:BRUEL_Patrick-24x30-2002.jpg"],
    }).replace("Studio Harcourt Paris</a>",
      'Studio Harcourt Paris</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>');
  }
  if (id === 51) {
    const portraits = '<p><img src="/media/noel-coward-allan-warren.jpg" width="913" height="1200" alt="Portrait de Noël Coward photographié par Allan Warren" loading="lazy" decoding="async"><img src="/media/trenet-bourges-1977.jpg" width="431" height="468" alt="Charles Trenet souriant, vu de profil" loading="lazy" decoding="async"></p>';
    const youth = '<p><img src="/media/coward5.jpg" width="168" height="180" alt="Noël Coward et son frère enfants" loading="lazy" decoding="async"></p>';
    const stage = '<p><img src="/media/noel-coward-gertrude-lawrence-private-lives.jpg" width="890" height="500" alt="Gertrude Lawrence et Noël Coward sur un canapé dans la pièce Private Lives" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/(?:coward1|noel-coward-allan-warren)\.jpg"[^>]*>\s*/i, "")
      .replace("Noel Coward", "Noël Coward").replace("petit garcon", "petit garçon");
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/coward[345]\.jpg"[^>]*>\s*/gi, "")
      .replace(/<p class="cover-credit">[\s\S]*?<\/p>\s*$/i, "")
      .replace(/<p>(?=Son premier grand succès)/i, youth + "\n<p>")
      .replace(/<p>(?=Ses succès sur la scène de Londres)/i, stage + "\n<p>")
      .replace(/<em>(Poor Little Rich Girl|Mad Dogs and Englishmen|The Stately Homes of England)<\/em>/g,
        (_match, title: string) => '<em class="song-title">' + title + '</em>')
      .replace(/<em>The Vortex \(1924\)<\/em>/i, "<em>The Vortex</em> (1924)")
      .replace(/"Douce-amère" fut d’ailleurs le titre de son plus grand succès\./i,
        "<em>Bitter Sweet</em> fut d’ailleurs l’un de ses plus grands succès.")
      .replace(/<em>In Which We Serve<\/em>, qui a pour cadre la marine marchande en temps de guerre, a été portée à l'écran et lui a même rapporté un <em>Oscar<\/em> pour le scénario\./i,
        'Le film <em>In Which We Serve</em> (1942), coréalisé avec David Lean, suit l’équipage d’un destroyer de la marine britannique. Il vaut à Coward un <a href="https://www.noelcowardarchive.com/works">Oscar d’honneur en 1943</a>.')
      .replace("troupe professionelle", "troupe professionnelle").replace("londoniene", "londonienne")
      .replace("son operette", "son opérette")
      .replaceAll("son coté", "son côté").replace("un coté", "un côté")
      .replace("leur facon", "leur façon").replaceAll("Jamaique", "Jamaïque")
      .replace("Noël a la Jamaïque", "Noël à la Jamaïque").replace("Noël dû aussi", "Noël dut aussi")
      .replace("la scéne", "la scène").replace("dans nos coeurs", "dans nos cœurs");
    body = presentArticlePhotos(portraits + "\n" + body, {
      "noel-coward-allan-warren.jpg": "Noël Coward en 1972.",
      "trenet-bourges-1977.jpg": "Charles Trenet au Printemps de Bourges en 1977.",
      "coward5.jpg": "Noël Coward et son frère, enfants.",
      "noel-coward-gertrude-lawrence-private-lives.jpg": "Gertrude Lawrence et Noël Coward dans Private Lives, à Broadway en 1931.",
    }, {
      "noel-coward-allan-warren.jpg": ["Allan Warren, portrait redimensionné", "https://commons.wikimedia.org/wiki/File:Noel_Coward_Allan_warren.jpg"],
      "trenet-bourges-1977.jpg": ["Paul kiujcom, recadrage par Gilbertus", "https://commons.wikimedia.org/wiki/File:Charles_Trenet-1977.jpg"],
      "noel-coward-gertrude-lawrence-private-lives.jpg": ["Studio Vandamm, Theatre Magazine, mars 1931", "https://commons.wikimedia.org/wiki/File:Private-Lives-1931-2.jpg"],
    })
      .replace(/(portrait redimensionné|recadrage par Gilbertus)<\/a>/g,
        '$1</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>')
      .replace("dans Private Lives, à Broadway", "dans <em>Private Lives</em>, à Broadway");
  }
  if (id === 52) {
    body = body.replace(/\s+Vous pensez sans doute que j[’']exagère\s*\?\s*Voici trois commentaires [^\n]*?\(attention, ça pue\s*!\)/i, "");
    body = body.replace(/<p>Les citations reprises dans cet article sont puisées dans [^\n]*?<\/p>/, "");
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const stage = '<p><img src="/media/trenet-comet-1951.jpg" width="1200" height="851" alt="Charles Trenet sur scène, à côté d’un piano" loading="lazy" decoding="async"></p>';
    const liberation = '<p><img src="/media/liberation-paris-hotel-de-ville-1944.jpg" width="1280" height="950" alt="Réception de l’état-major des Forces françaises de l’intérieur à l’Hôtel de Ville de Paris" loading="lazy" decoding="async"></p>';
    const portraits = '<p><img src="/media/bru2.jpg" width="156" height="216" alt="Charles Trenet souriant, coiffé d’un chapeau" loading="lazy" decoding="async"><img src="/media/bru3.jpg" width="160" height="110" alt="Charles Trenet les bras écartés, devant son ombre" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/vampire\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>\s*<em>\s*A force d’être gentil, on finit par être suspect\s*"\s*\(Charles Trenet\)\s*<\/em>\s*<\/p>/i,
        '<p><em>« À force d’être gentil, on finit par être suspect »</em> (Charles Trenet)</p>');
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/bru[123]\.jpg"[^>]*>\s*/gi, "")
      .replace(/<p>\s*<strong>\s*TRENET COLLABO \?\s*<\/strong>\s*<\/p>/i, "<h2>Trenet collabo ?</h2>")
      .replace(/<p>\s*<strong>\s*TRENET PEDOPHILE \?\s*<\/strong>\s*<\/p>/i, "<h2>Trenet pédophile ?</h2>")
      .replace(/<p>\s*<strong>\s*TRENET VAMPIRE \?\s*<\/strong>\s*<\/p>/i, "<h2>Trenet vampire ?</h2>")
      .replace(/les <em>sanglots long<\/em>s de Verlaine/i,
        'les vers de Paul Verlaine dans ' + song("verlaine", "Verlaine"))
      .replace(/<a\s+href="\/chansons\/(si-tu-vas-a-paris|douce-france)"[^>]*>\s*<em(?: class="song-title")?>\s*([^<>]+?)\s*<\/em>\s*<\/a>\s*/gi,
        (_match, slug: string, title: string) => song(slug, title) + (slug === "si-tu-vas-a-paris" ? " " : ""))
      .replace("fut convoqué à comparaître devant un de ces affreux tribunaux d’épuration", "fut convoqué devant le comité d’épuration")
      .replace(/Il n'y avait rien à lui reprocher, il fut donc totalement blanchi\. Aucun blâme, aucun jugement\.{2,}/i,
        'Le comité lui interdit de se produire pendant dix mois, une sanction ensuite ramenée à trois mois. <a href="/articles/128-1945-charles-trenet-face-au-comite-d-epuration">Le dossier du comité d’épuration revient sur cette décision.</a>')
      .replace(/<h2>Trenet pédophile \?<\/h2>/, liberation + '\n<h2>Trenet pédophile ?</h2>')
      .replace(/<h2>Trenet vampire \?<\/h2>/, '<p>Sur le procès en appel de Charles Trenet, voir <a href="/bibliographie#trenet-hors-chant"><em>Trenet, hors-chant</em></a> de Jacques Pessis (Kennes Éditions, 2021).</p>\n' + portraits + '\n<h2>Trenet vampire ?</h2>');
    body = presentArticlePhotos(stage + '\n' + body, {
      "trenet-comet-1951.jpg": "Charles Trenet sur scène en 1951.",
      "liberation-paris-hotel-de-ville-1944.jpg": "À la Libération de Paris, l’état-major des FFI est reçu à l’Hôtel de Ville, le 25 août 1944.",
      "bru2.jpg": "Portrait de Charles Trenet.",
      "bru3.jpg": "Charles Trenet, les bras écartés, devant son ombre.",
    }, {
      "trenet-comet-1951.jpg": ["Comet Photo AG, ETH-Bibliothek Zürich (Com_X-T011-002), image redimensionnée", "https://commons.wikimedia.org/wiki/File:Charles_Trenet_-_1951_-_2.jpg"],
      "liberation-paris-hotel-de-ville-1944.jpg": ["Paris Musées / musée Carnavalet, PH20215 (CC0)", "https://www.parismuseescollections.paris.fr/fr/musee-carnavalet/oeuvres/liberation-de-paris-25-aout-1944-reception-a-l-hotel-de-ville-de-l-etat"],
    }).replace("image redimensionnée</a>", 'image redimensionnée</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>');
  }
  if (id === 53) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const olympia = '<p><img src="/media/facade-olympia-71.jpg" width="247" height="310" alt="La façade de l’Olympia où s’affichent les noms de Charles Trenet et de Jacqueline Boyer" loading="lazy" decoding="async"></p>';
    const profile = '<p><img src="/media/profil.jpg" width="176" height="238" alt="Charles Trenet de profil, micro à la main" loading="lazy" decoding="async"></p>';
    const father = '<p><img src="/media/papafidel.jpg" width="91" height="213" alt="Le père de Claude Le Saint déguisé en Charles Trenet" loading="lazy" decoding="async"></p>';
    const author = '<p><img src="/media/fidel.jpg" width="100" height="120" alt="Portrait de Claude Le Saint" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/fidel\.jpg"[^>]*>\s*/i, "")
      .replace("bien évidement", "bien évidemment");
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/profil\.jpg"[^>]*>\s*/i, "")
      .replace(/<em(?: class="song-title")?>\s*<a\s+href="\/chansons\/ou-sont-ils-donc"[^>]*>[^<]+<\/a>\s*,\s*<\/em>/i,
        song("ou-sont-ils-donc", "Où sont-ils donc ?") + ",")
      .replace("A l'instar de sa chanson", "À l’instar de sa chanson")
      .replace("c'est moi qui faisait", "c’est moi qui faisais")
      .replace("s'il sortait à Quel", "s’il sortait ? Quel")
      .replace("me demanda-t-il ?", " me demanda-t-il ?")
      .replace("fixé sur un pied? à 1 mètre", "fixé sur un pied, à 1 mètre")
      .replace("je ne comprend pas", "je ne comprends pas")
      .replace(/<em>"Oh oui, je me souviens c’était aux "\s*Etoiles de la chanson",<\/em>s'exclama-t-il\.\s*<em>([^<]+?)"<\/em>/i,
        "<em>« Oh oui, je me souviens, c’était aux Étoiles de la chanson »</em>, s’exclama-t-il. <em>« $1 »</em>")
      .replace(/(?:<br\s*\/?>\s*)?<img\b[^>]*\ssrc="\/media\/papafidel\.jpg"[^>]*>\s*/i,
        '</p>\n' + profile + '\n<p>')
      .replace("Pendant qu'il dédicaçait mes photos. Je m'enhardis", "Pendant qu’il dédicaçait mes photos, je m’enhardis")
      .replace(/Charles s'en souvenait et rigola\.<\/p>/, "Charles s'en souvenait et rigola.</p>\n" + father)
      .replace(/<em>\s*La romance de Paris,\s*<a\s+href="\/chansons\/boum"[^>]*>[^<]+<\/a>,\s*<a\s+href="\/chansons\/je-chante"[^>]*>[^<]+<\/a>,\s*<\/em>/i,
        song("la-romance-de-paris", "La romance de Paris") + ", " + song("boum", "Boum !") + ", " + song("je-chante", "Je chante"))
      .replace("Très touché par ses gentilles paroles, à la demande unanime, entonna alors",
        "J’étais très touché par ses gentilles paroles. À la demande unanime du public, Charles entonna alors");
    const more = '<p><small>Voir aussi <a href="/articles/129-1971-charles-trenet-a-l-olympia">le programme et les archives de l’Olympia 1971</a> et <a href="https://www.lemonde.fr/archives/article/1971/05/10/charles-trenet-a-l-olympia_2477350_1819218.html">le compte rendu de Claude Sarraute dans <em>Le Monde</em></a>.</small></p>';
    body = presentArticlePhotos(olympia + "\n" + body + "\n" + author + "\n" + more, {
      "facade-olympia-71.jpg": "Charles Trenet et Jacqueline Boyer à l’affiche de l’Olympia en 1971.",
      "profil.jpg": "Charles Trenet de profil, photographié par Claude Le Saint sur son téléviseur.",
      "papafidel.jpg": "Le père de Claude Le Saint, lui aussi admirateur de Charles Trenet.",
      "fidel.jpg": "Claude Le Saint, dit Fidel, auteur du témoignage.",
    });
  }
  if (id === 54) {
    const statue = '<p><img src="/media/godefroid-de-bouillon-place-royale.jpg" width="868" height="1320" alt="Statue équestre de Godefroid de Bouillon sur la place Royale à Bruxelles" loading="lazy" decoding="async"></p>';
    const crusader = '<p><img src="/media/croise-a-cheval.jpg" width="400" height="550" alt="Figurine d’un croisé à cheval portant un étendard blanc à croix rouge" loading="lazy" decoding="async"></p>';
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/jld\.jpg"[^>]*>\s*/i, "");
    body = body
      .replace(/Ce mari d'une certaine\s*<a\s+href="\/chansons\/la-dame-de-beziers"[^>]*>\s*<em(?: class="song-title")?>Dame de Béziers<\/em>\s*<\/a>/i,
        'Prenez le mari de ' + song("la-dame-de-beziers", "La dame de Béziers"))
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/croisade\.jpg"[^>]*>\s*/i, crusader + "\n<p>")
      .replace(/<a\s+href="\/chansons\/pauvre-georges-andre"[^>]*>\s*<em(?: class="song-title")?>\s*Pauvre Georges-André\s*<\/em>\s*<\/a>\s*\?/i,
        song("pauvre-georges-andre", "Pauvre Georges-André") + " ?")
      .replace("Geprges-André", "Georges-André")
      .replace("la transformer un piège", "la transformer en piège")
      .replace("perpétuité…et", "perpétuité… et")
      .replace(/(constat horrifique\s*:)\s*<br\s*\/?>\s*<em>(Quand il revint[\s\S]*?)<\/em>\s*<br\s*\/?>\s*\(Maman était passée par là\)\.\s*<br\s*\/?>\s*<em>(Les garde-manger[\s\S]*?)"\s*<\/em>\s*<br\s*\/?>\s*\(Quelle horreur !\)\s*<br\s*\/?>\s*<em>(Le gaz coupé[\s\S]*?)<\/em><\/p>/i,
        '$1</p>\n<blockquote><p>$2<br>(Maman était passée par là.)</p><p>$3<br>(Quelle horreur !)</p><p>$4</p></blockquote>');
    body = presentArticlePhotos(statue + "\n" + body, {
      "godefroid-de-bouillon-place-royale.jpg": "La statue équestre de Godefroid de Bouillon, œuvre d’Eugène Simonis, place Royale à Bruxelles.",
      "croise-a-cheval.jpg": "Un croisé à cheval.",
    }, {
      "godefroid-de-bouillon-place-royale.jpg": ["Romainbehar, Wikimedia Commons (CC0, photo redimensionnée)", "https://commons.wikimedia.org/wiki/File:Bruxelles_-_Place_Royale_-_Statue_%C3%A9questre_de_Godefroid_de_Bouillon_(Louis-Eug%C3%A8ne_Simonis).jpg"],
    });
  }
  if (id === 55) {
    const castillet = cover("trenet-castillet.jpg", "article-photo")
      .replace('alt=""', 'alt="Charles Trenet fait un signe de la main près du Castillet"');
    const bausil = cover("trenet-bausil.jpg", "article-photo")
      .replace('alt=""', 'alt="Albert Bausil, à gauche, avec le jeune Charles Trenet"');
    if (!body.includes("/media/trenet-castillet.jpg")) {
      body = body
        .replace(/<p>C['’]est \(\.\.\.\) en 1926,[\s\S]*?<\/p>/, (paragraph) =>
          `${paragraph}\n<figure class="article-figure">${castillet}<figcaption>Charles Trenet près du Castillet, à Perpignan.</figcaption></figure>`)
        .replace(/<p>Mais le grand initiateur,[\s\S]*?<\/p>/, (paragraph) =>
          `${paragraph}\n<figure class="article-figure">${bausil}<figcaption>Albert Bausil et le jeune Charles Trenet.</figcaption></figure>`);
    }
    const postcard = '<p><img src="/media/perpignan-palmarium-1909.jpg" width="1625" height="1090" alt="Carte postale ancienne du café du Palmarium, place Arago à Perpignan" loading="lazy" decoding="async"></p>';
    const book = '<p><img src="/media/biblio-folle-jeunesse.jpg" width="401" height="605" alt="Couverture du livre La folle jeunesse de Charles Trenet, de Bernard Revel" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/revel\.jpg"[^>]*>\s*/i, "")
      .replace(/ouvrage\s*(?:"|&quot;)LA FOLLE JEUNESSE DE CHARLES TRENET(?:"|&quot;)\.<\/em>/i,
        'ouvrage</em> <em>La folle jeunesse de Charles Trenet</em>.');
    body = body
      .replace(/(<p>Voici la version Trenet\s*:[\s\S]*?<\/p>)/i, "$1\n" + postcard)
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/trenetbausil\.jpg"[^>]*>\s*/i,
        '<p><img src="/media/trenetbausil.jpg" width="152" height="220" alt="Le jeune Charles Trenet et Albert Bausil debout" loading="lazy" decoding="async"></p>\n<p>')
      .replace('il a créé <em>Le Coq catalan</em>', 'il a créé <em><a href="https://presselocaleancienne.bnf.fr/ark:/12148/cb327483295">Le Coq catalan</a></em>')
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/follejeunesse\.jpg"[^>]*>[\s\S]*?<\/p>\s*$/i,
        '<p>Extrait de <em><a href="https://catalogue.bnf.fr/ark:/12148/cb38897957v">La folle jeunesse de Charles Trenet</a></em>, de Bernard Revel (Mare Nostrum, 2002).</p>\n' + book)
      .replace(/Lire la 2ème partie\.\.\./i, "Lire la deuxième partie");
    body = presentArticlePhotos(body, {
      "perpignan-palmarium-1909.jpg": "Le Palmarium, place Arago à Perpignan, sur une carte postale oblitérée en novembre 1909.",
      "trenetbausil.jpg": "Le jeune Charles Trenet avec Albert Bausil, son mentor.",
      "biblio-folle-jeunesse.jpg": "La couverture du livre de Bernard Revel.",
    }, {
      "perpignan-palmarium-1909.jpg": ["Carte postale, Wikimedia Commons (domaine public)", "https://commons.wikimedia.org/wiki/File:Palmarium-18_novembre_1909.jpg"],
    });
  }
  if (id === 56) {
    body = largerImage(body, "coqcat.jpg", "coq-catalan.jpg", 500, 255)
      .replace(/<p>(<img\b[^>]*src="\/media\/coq-catalan\.jpg"[^>]*>)/, (_, image: string) => {
        const logo = image.replace('class="float-left"', 'class="article-photo"')
          .replace('alt=""', 'alt="En-tête de l’hebdomadaire Le Coq catalan"');
        return `<figure class="article-figure">${logo}</figure>\n<p>`;
      });
    if (!body.includes("/media/bausil-portrait-chapeau.jpg")) {
      const portrait = cover("bausil-portrait-chapeau.jpg", "article-photo")
        .replace('alt=""', 'alt="Portrait d’Albert Bausil coiffé d’un chapeau"');
      const jardin = cover("bausil-portrait-assis.jpg", "article-photo")
        .replace('alt=""', 'alt="Albert Bausil, coiffé d’un béret, assis près d’un arbre"');
      body = body
        .replace(/(Et moi sur le quai de la gare,[^<]*?au bout de la nuit\.)\s*»(?=<\/p>)/, "<em>$1</em>")
        .replace(/<p>Charles a 16 ans\. La bande à Bausil[\s\S]*?<\/p>/, (paragraph) =>
          `${paragraph}\n<figure class="article-figure">${portrait}<figcaption>Albert Bausil.</figcaption></figure>`)
        .replace(/<p>Le poète Paul Pugnaud,[\s\S]*?<\/p>/, (paragraph) =>
          `${paragraph}\n<figure class="article-figure">${jardin}<figcaption>Albert Bausil en plein air.</figcaption></figure>`);
    }
    const poster = '<p><img src="/media/vernet-les-bains-steinlen-1896.jpg" width="960" height="1345" alt="Affiche illustrée par Steinlen pour la station thermale de Vernet-les-Bains" loading="lazy" decoding="async"></p>';
    const book = '<p><img src="/media/biblio-folle-jeunesse.jpg" width="401" height="605" alt="Couverture du livre La folle jeunesse de Charles Trenet, de Bernard Revel" loading="lazy" decoding="async"></p>';
    const song = '<em class="song-title"><a href="/chansons/en-quittant-une-ville-j-entends">En quittant une ville (J’entends)</a></em>';
    intro = intro.replace(/<img\b[^>]*\ssrc="\/media\/(?:bausil|bausil-portrait-chapeau)\.jpg"[^>]*>\s*/i, "")
      .replace(/des extraits du dernier livre\s*\((?:"|&quot;)LA FOLLE JEUNESSE DE CHARLES TRENET(?:"|&quot;)\) de notre membre Bernard Revel/i,
        'des extraits de <cite>La folle jeunesse de Charles Trenet</cite>, de notre membre Bernard Revel,')
      .replace(">1ère partie</a>", ">première partie</a>");
    const masthead = /<figure\b[^>]*>\s*<img\b[^>]*\ssrc="\/media\/coq-catalan\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const logo = masthead.exec(body)?.[0];
    if (logo) {
      body = body.replace(masthead, "").replace(/<p>(?=Charles peint et expose)/i,
        () => logo.replace("</figure>", "<figcaption>En-tête de l’hebdomadaire <em>Le Coq catalan</em>.</figcaption></figure>") + "\n<p>");
    }
    body = body
      .replace(/(<p>Mais la goutte d'eau[\s\S]*?<\/p>)/i, "$1\n" + poster)
      .replace(/(<p>A son retour à[\s\S]*?Paris au bout de la nuit\.<\/em><\/p>)/i,
        "$1\n<p>Ces vers sont tirés de " + song + " (1938).</p>")
      .replace("le 2 –mars 1943", "le 2 mars 1943")
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/follejeunesse\.jpg"[^>]*>[\s\S]*?<\/p>\s*$/i,
        '<p>Extrait de <em><a href="https://catalogue.bnf.fr/ark:/12148/cb38897957v">La folle jeunesse de Charles Trenet</a></em>, de Bernard Revel (Mare Nostrum, 2002).</p>\n' + book);
    body = presentArticlePhotos(body, {
      "vernet-les-bains-steinlen-1896.jpg": "Affiche de Steinlen pour la station thermale de Vernet-les-Bains, 1896.",
      "biblio-folle-jeunesse.jpg": "La couverture du livre de Bernard Revel.",
    }, {
      "vernet-les-bains-steinlen-1896.jpg": ["BnF, département des Estampes et de la photographie (domaine public)", "https://commons.wikimedia.org/wiki/File:Vernet-Les-Bains._Pyr%C3%A9n%C3%A9es-orientales._Grand_%C3%A9tablissement_thermal_au_Canigou,_Casino,_Chemins_de_fer_du_Midi_affiche,_Steinlen.jpg"],
    });
  }
  if (id === 57) {
    const filename = "discographie-integrale-6.jpg";
    intro = largerImage(intro, "integrale6.jpg", filename, 813, 696);
    intro = intro.replace(/<img\b[^>]*src="\/media\/discographie-integrale-6\.jpg"[^>]*>/,
      (image) => image.replace(/\s(?:width|height|alt)="[^"]*"/g, "")
        .replace("<img ", '<img width="813" height="696" alt="Pochette du volume 6 de l’Intégrale Charles Trenet" '));
    intro = presentArticlePhotos(intro, {
      [filename]: "L’Intégrale Charles Trenet, volume 6 (1939–1951).",
    }, {
      [filename]: ["Frémeaux &amp; Associés", "https://www.fremeaux.com/fr/538-charles-trenet-integrale-vol-6-1939-1951-3448960208628-fa086.html"],
    });
  }
  if (id === 58) {
    const portrait = "trenet-comet-1951-portrait.jpg";
    const score = "petit-format-je-chante.jpg";
    intro = largerImage(intro, "cartecoul.jpg", portrait, 899, 1200)
      .replace(/(<img\b[^>]*src="\/media\/trenet-comet-1951-portrait\.jpg")([^>]*?)\s+alt="[^"]*"/,
        '$1$2 alt="Portrait de Charles Trenet en 1951"');
    intro = presentArticlePhotos(intro, {
      [portrait]: 'Charles Trenet en 1951. <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>',
    }, {
      [portrait]: ["Comet Photo AG, ETH-Bibliothek Zürich (Com_X-T011-001), portrait recadré et redimensionné", "https://commons.wikimedia.org/wiki/File:Charles_Trenet_-_1951_-_1_(cropped).jpg"],
    });
    body = body
      .replace(/<p>\s*<img\b[^>]*src="\/media\/partitions\.jpg"[^>]*>([\s\S]*?)<\/p>/,
        (_paragraph, words: string) => {
          const entries = [...words.matchAll(/(?:^|<br\s*\/?>)\s*(\d+)\s+([^<]+)/g)];
          if (entries.length !== 20) return `<p>${words}</p>`;
          const items = entries.map(([, count, label]) => {
            const word = label!.trim().toLocaleLowerCase("fr").replace("ami (e)", "ami(e)");
            return `<li><span>${word}</span> <strong>${count}</strong></li>`;
          });
          return `<ul class="word-frequencies">${items.join("")}</ul>`;
        })
      .replace(/(?=<p>Ne comptez pas sur moi)/,
        `<p><img src="/media/${score}" width="276" height="450" alt="Couverture illustrée de la partition Je chante" loading="lazy" decoding="async"></p>\n`);
    body = presentArticlePhotos(body, {
      [score]: 'Couverture de la partition de <em class="song-title"><a href="/chansons/je-chante">Je chante</a></em>, éditions Raoul Breton.',
    });
  }
  if (id === 59) {
    const book = "mes-jeunes-annees-laffont-1978.webp";
    const journal = "biblio-europe-805.jpg";
    const quay = "bouquiniste-quai-megisserie-paris.jpg";
    const bookTitle = '<cite>Mes jeunes années</cite>';
    const quotedBookTitle = /<em>\s*["“«]\s*Mes Jeunes Années\s*["”»]\s*<\/em>/gi;
    intro = intro.replace(/<img\b[^>]*src="\/media\/autographe2\.jpg"[^>]*>\s*/i, "")
      .replace(quotedBookTitle, bookTitle);
    body = body
      .replace(/<img\b[^>]*src="\/media\/mesjeunes\.gif"[^>]*>\s*/i, "")
      .replace(quotedBookTitle, bookTitle)
      .replace(/<em>\s*["“«]\s*Europe\s*-\s*revue littéraire mensuelle\s*["”»]\s*<\/em>/i, "<cite>Europe</cite>")
      .replace(/(<p>Il y a un an,[\s\S]*?<\/p>)/i,
        `$1\n<p><img src="/media/${quay}" width="1280" height="853" alt="Boîtes de bouquinistes ouvertes quai de la Mégisserie, à Paris" loading="lazy" decoding="async"></p>`)
      .replace(/(<p>Il y avait beaucoup de monde\.[\s\S]*?<\/p>)/i,
        `$1\n<p><img src="/media/${journal}" width="200" height="344" alt="Couverture de la revue Europe consacrée à Charles Trenet" loading="lazy" decoding="async"> <img src="/media/${book}" width="280" height="456" alt="Couverture du livre Mes jeunes années" loading="lazy" decoding="async"></p>`);
    body = presentArticlePhotos(body, {
      [quay]: 'Un bouquiniste quai de la Mégisserie, à Paris, en 2020. <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>',
      [journal]: 'La revue <cite>Europe</cite>, n° 805, mai 1996.',
      [book]: `${bookTitle}, Charles Trenet et Marie-Louise Caussat-Trenet, Robert Laffont, 1978.`,
    }, {
      [quay]: ["Photo de Polymagou, Wikimedia Commons, version redimensionnée", "https://commons.wikimedia.org/wiki/File:Bouquiniste,_quai_de_la_M%C3%A9gisserie,_Paris_1er.jpg"],
    });
  }
  if (id === 60) {
    const drawing = "cocteaublanc.jpg";
    const album = "album-vrai-1981-cbs.jpg";
    const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
    const vrai = song("vrai-vrai-vrai", "Vrai ! Vrai ! Vrai !");
    intro = largerImage(intro, "cocteaublanc2.jpg", drawing, 200, 306)
      .replace("me disait au homme au sujet de Charles", "me disait un homme au sujet de Charles")
      .replace(/(<img\b[^>]*src="\/media\/cocteaublanc\.jpg"[^>]*?)\balt="[^"]*"/,
        '$1alt="Charles Trenet représenté avec des ailes d’ange dans un dessin de Jean Cocteau"')
      .replace(/<em>l['’]Âne qui mange des roses<\/em>/i, "<cite>L’Âne qui mange des roses</cite>");
    intro = presentArticlePhotos(intro, {
      [drawing]: "Charles Trenet en ange, dessin de Jean Cocteau.",
    });
    body = body
      .replace(/<em>\s*<a href="\/chansons\/johnny-tu-me-manques">[\s\S]*?<\/em>/i,
        [song("johnny-tu-me-manques", "Johnny, tu me manques"), song("banlieue-de-banlieue", "Banlieue de banlieue"),
          song("l-abbe-a-l-harmonium", "L’abbé à l’harmonium")].join(", "))
      .replace(/<em>\s*<a href="\/chansons\/y-a-un-grillon-dans-la-maison">[^<]+<\/a>\s*<\/em>\s*(?=<\/p>)/i,
        song("y-a-un-grillon-dans-la-maison", "Y’a un grillon dans la maison") + ".")
      .replace(/, Frédérica, confirme que <em>\s*<a href="\/chansons\/michelle-j-aimerais-tant">[^<]+<\/a>\s*<\/em>/i,
        `, ${song("frederica", "Frédérica")}, confirme, dans ${song("michelle-j-aimerais-tant", "Michelle, j’aimerais tant")}, que le prénom`)
      .replace(/du <em>\s*<a href="\/chansons\/le-jardin-extraordinaire">[^<]+<\/a>\s*<\/em>/i,
        `dans ${song("le-jardin-extraordinaire", "Le jardin extraordinaire")}`)
      .replace(/<img\b[^>]*src="\/media\/interrogation\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>\s*<em>(vrai le petit pensionnaire[\s\S]*?)<\/em>\s*<br\s*\/?>\s*\(<em>\s*<a href="\/chansons\/vrai-vrai-vrai">[^<]+<\/a>\s*<\/em>\)\s*<\/p>/i,
        `<blockquote><p>$1</p></blockquote>\n<p>${vrai} (1981)</p>\n<p><img src="/media/${album}" width="857" height="859" alt="Pochette du 33-tours de Charles Trenet paru chez CBS en 1981" loading="lazy" decoding="async"></p>`);
    body = presentArticlePhotos(body, {
      [album]: "<cite>Vrai ! Vrai ! Vrai !</cite>, 33-tours paru chez CBS en 1981.",
    }, {
      [album]: ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/70728.html"],
    });
  }
  if (id === 61) {
    intro = intro
      .replace(/<img\b[^>]*src="\/media\/leonard\.jpg"[^>]*>\s*/i, "")
      .replace(/<a href="http:\/\/www\.monsieurcinema\.tiscali\.fr\/"[^>]*>\s*<em>Monsieur Cinéma<\/em>\s*<\/a>/i, "<cite>Monsieur Cinéma</cite>")
      .replace(/http:\/\/www\.imdb\.com\//gi, "https://www.imdb.com/")
      .replace("inmanquablement", "immanquablement");
    body = songsByFilm();
  }
  if (id === 62) {
    const instrument = "ondioline-modele-annees-1950.jpg";
    const django = "django-reinhardt-gottlieb-1946.jpg";
    const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
    const ame = song("l-ame-des-poetes", "L’âme des poètes");
    const songLinks = (html: string) => html
      .replace(/<a href="\/chansons\/([^"]+)">\s*<em>\s*([^<]+?)\s*<\/em>\s*<\/a>/g,
        (_title, slug: string, label: string) => song(slug, label))
      .replace(/<em>\s*(<a href="\/chansons\/[^"]+">[^<]+<\/a>)\s*<\/em>/g, '<em class="song-title">$1</em>');
    intro = songLinks(intro.replace(/<img\b[^>]*src="\/media\/micro\.jpg"[^>]*>\s*/i, ""));
    body = songLinks(body)
      .replace(/son (?=<em>\s*[ÂA]me des poètes)/gi, "la chanson ")
      .replace(/cette damnée\s+<em>\s*[ÂA]me des poètes\s*<\/em>/i, `cette damnée chanson, ${ame},`)
      .replace(/<em>\s*(?:L['’])?[ÂA]me des poètes\s*<\/em>/gi, ame)
      .replace('href="/chansons/le-diable-au-village">Dimanche prochain', 'href="/chansons/dimanche-prochain">Où irons-nous dimanche prochain ?')
      .replace(/<em>Padam Padam, Mon manège à moi…<\/em>/i,
        '<em class="song-title">Padam, padam…</em> et <em class="song-title">Mon manège à moi</em>')
      .replace("ce jour-là, c'était un dimanche et pour payer", "pour payer")
      .replace(" avait battu le rappel de tout les musiciens", ", avait battu le rappel de tous les musiciens")
      .replace(/(<p>Nous sommes le 8 janvier 1951\.[\s\S]*?<\/p>)/i,
        `$1\n<p><img src="/media/${django}" width="1280" height="1344" alt="Django Reinhardt jouant de la guitare" loading="lazy" decoding="async"></p>`)
      .replace(/<img\b[^>]*src="\/media\/ondioline\.jpg"[^>]*>\s*/i, "")
      .replace(/(<p>[-–]\s*C'est l'ondioline du père Jenny[^<]+<\/p>)/i,
        `$1\n<p><img src="/media/${instrument}" width="1280" height="1280" alt="Clavier et meuble en bois d’une Ondioline de Georges Jenny" loading="lazy" decoding="async"></p>`)
      .replace(/inventé par Georges Jenny à la fin des années '30/i, "mis au point par Georges Jenny au début des années 1940")
      .replace(/du moins à en juger par la description qu'en fait <a href="http:\/\/granuvox\.com\/AVE_Aventuriers_Son\/ave_Ondioline\.htm"[^>]*>Alain de Filippis<\/a>[\s\S]*?(?= C'est ainsi que le miracle se produisit)/i,
        'comme le montre le <a href="https://ondioline.com/about/">dossier consacré à l’Ondioline</a>. La pression des doigts sur les touches modulait l’attaque, un mouvement latéral du clavier produisait le vibrato et une genouillère permettait de régler le volume pendant le jeu.</p>\n<p>')
      .replace(/<p>\s+C'est ainsi/, "<p>C'est ainsi")
      .replace("même s'il fut fabriqué jusqu'à la mort de son inventeur en 1976, cet instrument est aujourd'hui bien oublié", "fabriquée jusque dans les années 1970, elle est longtemps restée méconnue")
      .replace("Alain de Filippis, rapporte", "Alain de Filippis rapporte");
    body = presentArticlePhotos(body, {
      [django]: "Django Reinhardt au club Aquarium, à New York, vers novembre 1946.",
      [instrument]: 'Une Ondioline de Georges Jenny, modèle des années 1950. <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>',
    }, {
      [django]: ["William P. Gottlieb, Library of Congress · restauration Adam Cuerden · domaine public", "https://commons.wikimedia.org/wiki/File:Django_Reinhardt_(Gottlieb_07301).jpg"],
      [instrument]: ["ForgottenFuturesBB, Wikimedia Commons · image redimensionnée", "https://commons.wikimedia.org/wiki/File:Classic50sModelOndioline-1-A6A1448-Cleaned--Sam-Valle-Retouch.jpg"],
    });
  }
  if (id === 63) {
    const concert = "trenet-montreal-delorimier-1946.jpg";
    const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
    intro = largerImage(intro, "lorimer.jpg", concert, 960, 1285)
      .replace(/(<img\b[^>]*src="\/media\/trenet-montreal-delorimier-1946\.jpg"[^>]*?)\balt="[^"]*"/,
        '$1alt="Charles Trenet sur scène, le bras levé, au stade De Lorimier"');
    intro = presentArticlePhotos(intro, {
      [concert]: "Charles Trenet au stade De Lorimier, à Montréal, le 24 juillet 1946.",
    }, {
      [concert]: ["Conrad Poirier, BAnQ, P48,S1,P12764 · première reproduction transmise par Patrick Tremblay", "https://commons.wikimedia.org/wiki/File:Action._Rodeo_Charles_Trenet_(50618312902).jpg"],
    });
    body = body
      .replace(/Je vais vous raconter l['’]histoire d['’]un monsieur\./i,
        `Je vais vous raconter ${song("l-histoire-d-un-monsieur", "l’histoire d’un monsieur")}.`)
      .replace("un peu de mes jeunes années qui courent", `un peu de ${song("mes-jeunes-annees", "mes jeunes années")} qui courent`)
      .replace(/Boum\s*!\s+J'n'ai pas aimé La Mer, j'n'ai pas aimé la Mort du chiffonnier\./i,
        `${song("boum", "Boum !")} J’n’ai pas aimé ${song("la-mer", "La mer")}, j’n’ai pas aimé ${song("la-mort-du-chiffonnier", "La mort du chiffonnier")}.`)
      .replace(/<a href="\/chansons\/([^"]+)">\s*<em>\s*([^<]+?)\s*<\/em>\s*<\/a>/g,
        (_title, slug: string, label: string) => song(slug, label))
      .replace(/<em>\s*«\s*Le Soleil a rendez-vous avec la lune\s*»\s*<\/em>/i, "<cite>Le Soleil a rendez-vous avec la lune</cite>")
      .replace("Radio-Canada fit jouer la fameuse chanson sur ses ondes",
        `Radio-Canada fit jouer ${song("le-soleil-et-la-lune", "Le soleil et la lune")} sur ses ondes`)
      .replace(/<img\b[^>]*src="\/media\/cassette\.jpg"[^>]*>/,
        (image) => image.replace(/\sstyle="[^"]*"/, "")
          .replace(/alt="[^"]*"/, 'alt="Cassette audio de Caroline avec une étiquette au nom de Charles Trenet"'))
      .replace(/<hr\s*\/?>\s*<p><strong>CREDIT PHOTO<\/strong>[\s\S]*?<\/p>\s*$/i, "");
    body = presentArticlePhotos(body, { "cassette.jpg": "La cassette de Caroline." });
  }
  if (id === 64) {
    const portrait = "trenet-sur-scene-olympia-1975.jpg";
    const nightingale = "rossignol-philomele-warrieboy.jpg";
    const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
    const songLinks = (html: string) => html.replace(/<a href="\/chansons\/([^"]+)">\s*<em>\s*([^<]+?)\s*<\/em>\s*<\/a>/g,
      (_title, slug: string, label: string) => song(slug, label));
    intro = songLinks(largerImage(intro, "oiseau.jpg", portrait, 1622, 2048))
      .replace(/(<img\b[^>]*src="\/media\/trenet-sur-scene-olympia-1975\.jpg"[^>]*?)\balt="[^"]*"/,
        '$1alt="Charles Trenet sur scène, le chapeau à la main"');
    intro = presentArticlePhotos(intro, {
      [portrait]: "Charles Trenet sur la scène de l’Olympia en 1975.",
    }, {
      [portrait]: ["Voir le récit de ce récital", "/articles/131-trenet-notre-prince-charles-de-la-chanson"],
    });
    body = songLinks(body)
      .replace(/ou à ces\s+(<em class="song-title"><a href="\/chansons\/les-oiseaux-de-paris">[^<]+<\/a><\/em>) auquel le chanteur, profitant de leur retour de migration, charge de remettre le bonjour a ses amis/i,
        "ou encore à $1, que le chanteur charge, à leur retour de migration, de remettre le bonjour à ses amis")
      .replace(/(<p>Comme Charles a dû les aimer[\s\S]*?<\/p>)/i,
        `$1\n<p><img src="/media/${nightingale}" width="1280" height="853" alt="Rossignol philomèle perché sur une branche" loading="lazy" decoding="async"></p>`)
      .replace(/Plus joyeux, ces <em class="song-title"><a href="\/chansons\/les-oiseaux-me-donnent-envie-de-chanter">[^<]+<\/a><\/em>, le printemps venu/i,
        `Plus joyeuse, la chanson ${song("les-oiseaux-me-donnent-envie-de-chanter", "Les oiseaux me donnent envie de chanter")} évoque le printemps`)
      .replace('href="/chansons/la-mer">La Mer', 'href="/chansons/la-mer">La mer')
      .replace(/les canards anglophones d'un <em class="song-title"><a href="\/chansons\/le-jardin-extraordinaire">[^<]+<\/a><\/em>/i,
        `les canards anglophones dans ${song("le-jardin-extraordinaire", "Le jardin extraordinaire")}`)
      .replace(/auxquels il restait si <em class="song-title"><a href="\/chansons\/fidele">[^<]+<\/a><\/em>/i,
        `dans ${song("fidele", "Fidèle")}`)
      .replace(/Quant au bon <em class="song-title"><a href="\/chansons\/le-roi-dagobert">[^<]+<\/a><\/em>, sa chanson/i,
        `Dans ${song("le-roi-dagobert", "Le roi Dagobert")}, la chanson du bon roi`)
      .replace("j'ai oublié le <em", "j’ai oublié <em")
      .replace(/<img\b[^>]*src="\/media\/charleschante\.jpg"[^>]*>\s*/i, "")
      .replace(/le poème <em>Les corbeaux<\/em>/i, `le poème ${song("les-corbeaux", "Les corbeaux")}`)
      .replace("Un couple très sympathiques", "Un couple très sympathique")
      .replace(/baptisés\s+(?:<em>)?Augustine et Augustin(?:<\/em>)?/i,
        `baptisés ${song("augustine-et-augustin", "Augustine et Augustin")}`)
      .replace(/(<p>Dans l'annexe de son livre[\s\S]*?<\/p>)/i,
        '$1\n<p>Un enregistrement de Trenet sur scène figure dans le <a href="https://www.fremeaux.com/fr/7039-integrale-charles-trenet-vol-13-3448960209328-fa093.html">volume 13 de l’Intégrale</a>.</p>')
      .replace(/En 1939, il a appellée? la jeune fille jolie de sa chanson <em>mon petit oiseau<\/em>/i,
        `Dans ${song("vous-etes-jolie", "Vous êtes jolie")}, enregistrée en 1938, il appelle la jeune fille « mon petit oiseau »`)
      .replace(/<p>il semble bien/i, "<p>Il semble bien")
      .replace(/<p><em>["«]\s*(Dans le soir merveilleux)<\/em><\/p>\s*<p>([^<]+)<\/p>\s*<p>([^<]+)<\/p>\s*<p>([^<]+?)["»]\.\s*<\/p>/i,
        "<blockquote><p>$1<br>$2<br>$3<br>$4</p></blockquote>");
    body = presentArticlePhotos(body, {
      [nightingale]: `Un rossignol philomèle, comme celui de ${song("la-petite-musique", "La petite musique")}. <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>`,
    }, {
      [nightingale]: ["Warrieboy, Wikimedia Commons · image redimensionnée", "https://commons.wikimedia.org/wiki/File:Luscinia_megarhynchos_-_Common_nightingale_-_Nachtegaal.jpg"],
    });
  }
  if (id === 65) {
    const bausil = "bausilnico.jpg";
    const rostand = "edmond-rostand-reutlinger-1903.jpg";
    const book = "<cite>Primeroses et rimes roses</cite>";
    intro = intro
      .replace(/<p>\s*<img\b[^>]*src="\/media\/nicolas\.jpg"[^>]*>\s*/i,
        `<p><img src="/media/${bausil}" width="157" height="321" alt="Albert Bausil jeune, debout et coiffé d’un chapeau" loading="lazy" decoding="async"></p>\n<p>`)
      .replace(/<em>Primeroses et Rimes roses<\/em>/gi, book)
      .replace(/<br>\s*<em>«\s*(Ah, les premières fleurs,[\s\S]*?)\s*»\s*<\/em>\s*<br>\s*Paul Verlaine<\/p>/i,
        "</p>\n<blockquote><p>$1</p><cite>Paul Verlaine</cite></blockquote>");
    intro = presentArticlePhotos(intro, {
      [bausil]: `Le jeune Albert Bausil, portrait reproduit dans ${book}.`,
    });
    body = body
      .replace(/<img\b[^>]*src="\/media\/bausilnico\.jpg"[^>]*>\s*/i, "")
      .replace(/<em>Primeroses et Rimes roses<\/em>/gi, book)
      .replace(/(<p>S’ensuit un texte qu’Albert offre à son Maître, Edmond Rostand\s*:<\/p>)\s*<p><em>\s*«\s*Maître,\s*<\/em><\/p>([\s\S]*?)<p>ALBERT BAUSIL<\/p>\s*<p>Perpignan, mars 1905\.<\/p>/i,
        `<p><img src="/media/${rostand}" width="960" height="1353" alt="Edmond Rostand de profil, en habit d’académicien" loading="lazy" decoding="async"></p>\n$1\n<blockquote class="primeroses-dedication"><p>Maître,</p>$2<p>Albert Bausil<br>Perpignan, mars 1905.</p></blockquote>`)
      .replace(/<hr\s*\/?>\s*(?=<p><em>Pour moi Maître aimé)/i, '<section class="primeroses-poems" aria-label="Poèmes extraits du recueil">')
      .replace(/<hr\s*\/?>/gi, "")
      .replace(/<p><strong>LA MUSE AU POÈTE<\/strong><\/p>/i, "<h2>La Muse au poète</h2>")
      .replace(/<p><strong>L’Âme des cloches<\/strong><\/p>/i, "<h2>L’Âme des cloches</h2>")
      .replace(/<p><strong>CLOCHES (D’(?:HIVER|ÉTÉ|AUTOMNE)|DE PRINTEMPS)<\/strong><\/p>/gi,
        (_heading, season: string) => `<h3>Cloches ${season.toLocaleLowerCase("fr")}</h3>`)
      .replace(/(<p>Novembre 1901\.<\/p>)\s*$/i, "$1\n</section>");
    body = presentArticlePhotos(body, {
      [rostand]: "Edmond Rostand en habit d’académicien, en 1903.",
    }, {
      [rostand]: ["Léopold-Émile Reutlinger, Wikimedia Commons · domaine public", "https://commons.wikimedia.org/wiki/File:Edmond_Rostand.jpg"],
    });
  }
  if (id === 66) {
    const book = "biblio-bulles-enchantees.jpg";
    intro = intro.replace(/<p>\s*<img\b[^>]*src="\/media\/dessincharles\.(?:jpg|gif)"[^>]*>\s*/i,
      `<p><img src="/media/${book}" width="280" height="385" alt="Couverture de Bulles enchantées, illustré par Filipandré" loading="lazy" decoding="async"></p>\n<p>`)
      .replace("Georges Remy", "Georges Remi");
    intro = presentArticlePhotos(intro, {
      [book]: "<cite>Bulles enchantées</cite>, chansons de Charles Trenet illustrées par Filipandré (Éditions DS, 1993).",
    }, {
      [book]: ["Voir la bibliographie de Charles Trenet", "/bibliographie"],
    });
    body = comicsAndSongs(body);
  }
  if (id === 67) {
    const chaplin = "charlie-chaplin-violoncelle-1915.jpg";
    const manuscript = "revoir-paris-manuscrit.jpg";
    intro = largerImage(intro, "chaplin.jpg", chaplin, 1226, 1536)
      .replace(/(<img\b[^>]*src="\/media\/charlie-chaplin-violoncelle-1915\.jpg"[^>]*?)\balt="[^"]*"/,
        '$1alt="Charlie Chaplin assis, jouant du violoncelle"')
      .replace(/<em>\s*la Comtesse de Hong Kong<\/em>/i, "<cite>La Comtesse de Hong Kong</cite>")
      .replace(/<a href="\/chansons\/la-romance-de-paris">\s*<em(?: class="song-title")?>\s*La romance de Paris\s*<\/em>\s*<\/a>/i,
        '<em class="song-title"><a href="/chansons/la-romance-de-paris">La romance de Paris</a></em>');
    intro = presentArticlePhotos(songComparisons(intro), {
      [chaplin]: "Charlie Chaplin au violoncelle, en 1915.",
    }, {
      [chaplin]: ["Library of Congress, cph.3b11417 · domaine public", "https://lccn.loc.gov/2005689014"],
    });
    body = songComparisons(body);
    body = presentArticlePhotos(body, {
      "cloclo.jpg": "Claude François avec Charles Trenet.",
      [manuscript]: 'Manuscrit de <em class="song-title"><a href="/chansons/revoir-paris">Revoir Paris</a></em>, daté du 1er janvier 1947.',
    });
  }
  if (id === 68) {
    const favart = "opera-comique-salle-favart-2008.jpg";
    const statue = "ile-d-amour-statue-la-varenne.jpg";
    const favartPhoto = '<img src="/media/' + favart + '" width="960" height="1280" alt="Balcons dorés de la salle Favart à l’Opéra-Comique" loading="lazy" decoding="async">';
    const statuePhoto = cover(statue, "article-photo")
      .replace('alt=""', 'alt="Deux amoureux en bronze, assis face à la Marne"');
    const songNames: Record<string, string> = {
      "y-a-d-la-joie": "Y’a d’la joie !",
      "boum": "Boum !",
      "que-reste-t-il-de-nos-amours": "Que reste-t-il de nos amours ?",
      "la-mer": "La mer",
      "a-la-porte-du-garage": "À la porte du garage",
    };
    intro = intro.replace(/<img\b[^>]*src="\/media\/legion\.jpg"[^>]*>\s*/i, "");
    body = body
      .replace(/<p>(?=\s*En entrant)/i, "<h2>18 mai 2003</h2>\n<p>")
      .replace(/<br\s*\/?>\s*(<img\b[^>]*src="\/media\/conference\.jpg"[^>]*>)\s*<br\s*\/?>\s*(Le lendemain, le 19 mai,[\s\S]*?<\/p>)/i,
        '</p>\n<h2>19 mai 2003 à l’Opéra-Comique</h2>\n<p>$2\n<p>' + favartPhoto + '</p>\n<p>$1</p>')
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/(?:lebon|orange1)\.jpg"[^>]*>)\s*([\s\S]*?<\/p>)/gi,
        (_paragraph, photo: string, prose: string) => '<p>' + prose + '\n<p>' + photo.replace(/\sstyle="[^"]*"/, "") + '</p>')
      .replace(/<p>Quelques jours plus tard, en flânant[\s\S]*?<\/p>/,
        (paragraph) => '<h2>À La Varenne</h2>\n' + paragraph.replace("des vers connus :", 'des vers de <em class="song-title"><a href="/chansons/revoir-paris">Revoir Paris</a></em> :') + '\n<p>' + statuePhoto + '</p>')
      .replace(/<em>L['’]âme d['’]un poète<\/em>/, "<cite>L’âme d’un poète</cite>")
      .replace(/<a href="\/chansons\/y-a-d-la-joie">\s*<em>[^<]+<\/em>\s*<\/a>\s*[!]/gi,
        '<a href="/chansons/y-a-d-la-joie"><em>Y’a d’la joie</em></a>')
      .replace(/<a href="\/chansons\/([^"]+)">\s*<em>([^<]+)<\/em>\s*<\/a>|<em>\s*<a href="\/chansons\/([^"]+)">([^<]+)<\/a>\s*<\/em>/gi,
        (_markup, linkedSlug: string | undefined, linkedTitle: string | undefined, italicSlug: string | undefined, italicTitle: string | undefined) => {
          const slug = linkedSlug ?? italicSlug!;
          const title = songNames[slug] ?? (linkedTitle ?? italicTitle!).trim();
          return '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
        })
      .replace(/<em>\s*Y['’]\s*a d['’]la joie\s*!?\s*<\/em>(?:\s*!)?/gi,
        '<em class="song-title"><a href="/chansons/y-a-d-la-joie">Y’a d’la joie !</a></em>');
    body = presentArticlePhotos(body, {
      "lebon.jpg": "Christian Lebon et Charles Trenet.",
      "conference.jpg": "Billet de la conférence-concert en hommage à Charles Trenet, le 19 mai 2003.",
      "orange1.jpg": "Georges El Assidi, Christian Lebon, Jacques Pessis et Charles Trenet.",
      [favart]: 'La salle Favart, à l’Opéra-Comique, photographiée en 2008 par Andreas Praefcke. Image redimensionnée · <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>.',
      [statue]: "La sculpture de l’Île d’Amour sur les bords de Marne, à La Varenne.",
    }, {
      [favart]: ["Photo sur Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Salle_Favart_auditorium.jpg"],
      [statue]: ["Voir « Un dimanche au bord de l’eau… »", "/articles/102-un-dimanche-au-bord-de-l-eau-la-varenne-juillet-2012"],
    });
  }
  if (id === 69) {
    const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
    const chagall = "la-vie-chagall.jpg";
    const monet = "monet-allee-des-iris-met.jpg";
    const cezanne = "cezanne-sainte-victoire-gardanne-nga.jpg";
    const chagallPhoto = '<img src="/media/la-vie-chagall.jpg" width="370" height="280" alt="La Vie de Marc Chagall, avec un soleil rouge entouré de personnages" loading="lazy" decoding="async">';
    const monetPhoto = '<img src="/media/monet-allee-des-iris-met.jpg" width="1280" height="1421" alt="Une allée bordée d’iris dans le jardin de Claude Monet" loading="lazy" decoding="async">';
    const cezannePhoto = '<img src="/media/cezanne-sainte-victoire-gardanne-nga.jpg" width="1280" height="940" alt="La montagne Sainte-Victoire derrière des maisons aux toits de tuiles" loading="lazy" decoding="async">';
    const titles: Record<string, string> = {
      "hop-hop": "Hop ! Hop !",
      "quand-un-facteur-s-envole": "Quand un facteur s’envole",
    };
    intro = intro
      .replace(/<img\b[^>]*src="\/media\/chagall-jongleur\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>(?=\s*En regard)/i, '<p>' + chagallPhoto + '</p>\n<p>')
      .replace(/<em>\s*La Vie\s*<\/em>/i, "<cite>La Vie</cite>")
      .replace("puisqu'elles se sont rencontrées !", "puisqu’elles se sont rencontrées, comme dans " + song("le-soleil-et-la-lune", "Le soleil et la lune") + " !")
      .replace("Tour Eiffel en ballade", "tour Eiffel en balade")
      .replace("qui fontaussi", "qui font aussi")
      .replace(/<a href="\/chansons\/([^"]+)">\s*<em(?: class="song-title")?>([^<]+)<\/em>\s*<\/a>/gi,
        (_link, slug: string, title: string) => song(slug, titles[slug] ?? title.trim()));
    intro = presentArticlePhotos(intro, {
      [chagall]: "Marc Chagall, <cite>La Vie</cite>, 1964.",
    }, {
      [chagall]: ["Voir la notice et la reproduction de la Fondation Maeght", "https://www.fondation-maeght.com/la-vie-marc-chargall/"],
    });
    body = body
      .replace(/<img\b[^>]*src="\/media\/chagall-poete-endormi\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/i, "")
      .replace(/\s*<br\s*\/?>\s*<img\b[^>]*src="\/media\/la-vie-chagall\.jpg"[^>]*>\s*<br\s*\/?>\s*/i,
        '</p>\n<h2>De Collioure à la Sainte-Victoire</h2>\n<p>')
      .replace(/\s*<br\s*\/?>\s*<img\b[^>]*src="\/media\/sainte-victoire-cezanne\.jpg"[^>]*>\s*<br\s*\/?>\s*/i,
        '</p>\n<p>' + cezannePhoto + '</p>\n<h2>De la peinture à la chanson</h2>\n<p>')
      .replace(/<a href="\/chansons\/la-jolie-sardane">\s*<em[^>]*>\s*La jolie sardane\s*<\/em>\s*<\/a>/i,
        song("la-jolie-sardane", "La jolie sardane"))
      .replace(/Un beau jardin de Monet rappelle deux autres jardins,[\s\S]*?(?=Les dessins de Jean Cocteau)/,
        'Un beau jardin de Monet rappelle deux autres jardins, ceux de ' + song("jardin-du-mois-de-mai", "Jardin du mois de mai") +
        ' et de ' + song("le-jardin-extraordinaire", "Le jardin extraordinaire") + '.</p>\n<p>' + monetPhoto + '</p>\n<p>')
      .replace(/<a href="\/chansons\/(chanson-pour-noel|fons-godail)">\s*\(\s*<em[^>]*>([^<]+)<\/em>\s*[-–]\s*(\d{4})\s*\)\s*<\/a>/gi,
        (_link, slug: string, title: string, year: string) => song(slug, title.trim()) + ' (' + year + ')')
      .replace(/<em>Montmartre qui s['’]endort sur une toile d['’]Utrillo<\/em> devient une valse douce au son des accordéons\. <em>Quel bal il y a dans ma tête<\/em> fait songer à <em>un tableau de Renoir<\/em>\./,
        'dans ' + song("le-coeur-de-paris", "Le cœur de Paris") + ', « Montmartre qui s’endort dans une toile d’Utrillo » devient une valse douce au son des accordéons. Dans ' +
        song("les-accordeons", "Les accordéons") + ', « Quel bal il y a dans ma tête » fait songer à « un tableau de Renoir ».')
      .replace(/<em>Montagne Saint Victoire<\/em>/, "montagne Sainte-Victoire");
    body = presentArticlePhotos(body, {
      [monet]: "Claude Monet, <cite>L’Allée des iris</cite>, 1914–1917.",
      [cezanne]: "Paul Cézanne, <cite>La Montagne Sainte-Victoire, vue des environs de Gardanne</cite>, vers 1887.",
    }, {
      [monet]: ["The Metropolitan Museum of Art · domaine public", "https://www.metmuseum.org/art/collection/search/438007"],
      [cezanne]: ["National Gallery of Art · domaine public", "https://www.nga.gov/artworks/53122-montagne-sainte-victoire-near-gardanne"],
    });
  }
  if (id === 70) {
    const song = (title: string, slug?: string) =>
      '<em class="song-title">' + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + '</em>';
    const douceFrance = song("Douce France", "douce-france");
    const laMer = song("La mer", "la-mer");
    const bougies = song("Soufflez, soufflez les bougies", "soufflez-soufflez-les-bougies");
    const titles: Record<string, string> = {
      "douce-france": "Douce France",
      "la-mer": "La mer",
      "que-reste-t-il-de-nos-amours": "Que reste-t-il de nos amours ?",
      "bonsoir-jolie-madame": "Bonsoir, jolie madame",
      "soleil-d-octobre": "Soleil d’octobre",
      "soufflez-soufflez-les-bougies": "Soufflez, soufflez les bougies",
    };
    const thau = "etang-de-thau-sete-ferrer.jpg";
    const photo = (file: string, width: number, height: number, alt: string) =>
      '<img src="/media/' + file + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async">';
    const formatLinks = (html: string) => html.replace(
      /(<em(?: class="song-title")?>\s*)?<a href="\/chansons\/([^"]+)">\s*(?:<em(?: class="song-title")?>\s*)?([^<]+?)(?:\s*<\/em>)?\s*<\/a>(\s*<\/em>)?/gi,
      (_markup, opening: string | undefined, slug: string, label: string, closing: string | undefined) =>
        (opening && !closing ? opening : "") + song(titles[slug] ?? label.trim(), slug) + (!opening && closing ? closing : ""),
    );

    intro = intro.replace(/<img\b[^>]*src="\/media\/roland-gerbeau\.jpg"[^>]*>\s*/i, "");
    intro = intro.replace(/<br\s*\/?>\s*(C['’]est lui qui déclarait[^<]+)<em>([\s\S]+?)<br\s*\/?>\s*(?=Chanteur-sans-chance)/i,
      (_section, credit: string, quote: string) => {
        const words = quote.replace(/<\/?em(?: class="song-title")?>/gi, "")
          .trim().replace(/^["«]\s*|\s*["»]$/g, "")
          .replace("qui lancé", "qui ai lancé")
          .replace("La vie en rose", song("La vie en rose"))
          .replace("Ma cabane au Canada", song("Ma cabane au Canada"));
        return '</p>\n<p>' + credit.trim() + '</p>\n<blockquote><p>' + words + '</p></blockquote>\n<p>';
      });
    intro = formatLinks(intro);

    body = body
      .replace(/<p>\s*[.]?\s*(<img\b[^>]*src="\/media\/fidel-castro\.jpg"[^>]*>)\s*<br\s*\/?>\s*<strong>([^<]+)<\/strong>\s*<\/p>\s*(<p>La carrière[\s\S]*?<\/p>)/i,
        '<h2>$2</h2>\n$3\n<p>$1</p>')
      .replace(/<p>\s*<strong>((?:La rencontre|Un moment unique|Depuis les Amériques|Des années Pathé|Un inédit)[\s\S]*?)<\/strong>\s*<\/p>/gi, '<h2>$1</h2>')
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/(?:trenet-gerbeau-liberation|the-beatles|gerbeau-dedicace)\.jpg"[^>]*>)\s*([\s\S]*?<\/p>)/gi,
        '<p>$2\n<p>$1</p>')
      .replace(/<img\b[^>]*src="\/media\/(?:trenet-gerbeau-liberation|fidel-castro|the-beatles|gerbeau-dedicace)\.jpg"[^>]*>/gi,
        (image) => image.replace(/\sstyle="[^"]*"/, ""))
      .replace(/<h2>Un moment unique[.\u2026]*<\/h2>/i, '<h2>La naissance de ' + laMer + '</h2>')
      .replace(/<p>Ce sera[\s\S]*?<\/p>(?:\s*<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/douce-france-gerbeau\.jpg"[^>]*>[\s\S]*?<\/figure>)?/i,
        (section) => section.replace(/<\/p>[\s\S]*$/, '</p>') +
          '\n<p>Gerbeau situe cet enregistrement en 1943 dans son témoignage. La discographie de Frémeaux &amp; Associés date sa version Polydor du <a href="https://www.fremeaux.com/images/stories/livrets_pdf/FA490.pdf#page=6">6 mai 1944</a>.</p>\n<p>' +
          photo("douce-france-gerbeau.jpg", 679, 1051, "Partition de Douce France avec les portraits de Charles Trenet et Roland Gerbeau") + '</p>')
      .replace(/<p>Mais Trenet n['’]avait, semble-t-il,[\s\S]*?<\/p>(?:\s*<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/la-mer-gerbeau\.jpg"[^>]*>[\s\S]*?<\/figure>)?/i,
        (section) => section.replace(/<\/p>[\s\S]*$/, '</p>') + '\n<p>' +
          photo("la-mer-gerbeau.jpg", 400, 551, "Partition de La mer avec un portrait de Charles Trenet et le nom de Roland Gerbeau") + '</p>')
      .replace(/<p>Autre souvenir mémorable[\s\S]*?<\/p>/i, (paragraph) => paragraph + '\n<p>' +
        photo(thau, 1280, 720, "L’étang de Thau photographié depuis Mèze, avec Sète à l’horizon") + '</p>')
      .replace(/<em>(Douce France|La mer)<\/em>/gi, (_match, title: string) => /^douce/i.test(title) ? douceFrance : laMer)
      .replace(/(ut écrit| chanter)\s*<\/em>Douce France\s*<em>/g, "$1 </em>" + douceFrance + "<em>")
      .replace(/(composer|a SACEM,)\s*<\/em>La mer/gi, "$1 </em>" + laMer)
      .replace(/<em>(Ma cabane au Canada|Sainte Rita)<\/em>/gi, (_match, title: string) => song(title))
      .replace(/(<h2>Un inédit\s*:\s*)(?:<em>)?Soufflez,?\s*soufflez les bougies(?:<\/em>)?(<\/h2>)/i, "$1" + bougies + "$2")
      .replace(/(<li>Les versions de [\s\S]*?)<em>Marie\s*-?\s*Marie<\/em>/i, '$1' + song("Marie Marie", "marie-marie"))
      .replace(/<ul>\s*<br\s*\/?>/gi, "<ul>")
      .replace("Frémeaux & Associéss", "Frémeaux &amp; Associés");
    body = formatLinks(presentArticlePhotos(body, {
      "trenet-gerbeau-liberation.jpg": "Charles Trenet et Roland Gerbeau.",
      "douce-france-gerbeau.jpg": "Partition de " + douceFrance + ", aux éditions Salabert.",
      "la-mer-gerbeau.jpg": "Partition de " + laMer + ", aux éditions Raoul Breton.",
      "fidel-castro.jpg": "Roland Gerbeau rencontre Fidel Castro à Cuba.",
      "the-beatles.jpg": "Roland Gerbeau avec les Beatles en 1965.",
      "gerbeau-dedicace.jpg": "Portrait dédicacé de Roland Gerbeau.",
      [thau]: 'L’étang de Thau et Sète, vus depuis Mèze en 2022. Christian Ferrer · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · photo redimensionnée.',
    }, {
      [thau]: ["Photo sur Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:%C3%89tang_de_Thau_and_S%C3%A8te.jpg"],
    }));
  }
  if (id === 71) {
    const venue = "chez-gerard-rue-saint-paul-1946.jpg";
    const venuePhoto = '<img src="/media/' + venue + '" width="960" height="1239" alt="Façade et enseigne de Chez Gérard, rue Saint-Paul à Québec" loading="lazy" decoding="async">';
    const song = (slug: string, title: string) =>
      '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    intro = intro
      .replace(/<em>(Chez Gérard, la petite scène des grandes vedettes)<\/em>/i, "<cite>$1</cite>")
      .replace(/(<p>Avec l['’]aimable collaboration[\s\S]*?<\/p>)/i, '$1\n<p>' + venuePhoto + '</p>')
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/gerard-thibault\.jpg"[^>]*>)\s*([\s\S]*?)<br\s*\/?>\s*(En 1949,[\s\S]*?<\/p>)/i,
        '<p>$2</p>\n<p>$1</p>\n<p>$3')
      .replace(/Gérard Thibault\. Incontournable référence du développement de la chanson au Québec, et à Québec, vient de mourir\. À 86 ans\./i,
        "Gérard Thibault (1917–2003) a marqué l’histoire de la chanson au Québec, et tout particulièrement dans la ville de Québec.");
    intro = presentArticlePhotos(intro, {
      [venue]: "Le restaurant Chez Gérard, rue Saint-Paul, à Québec en 1946. Fonds Gérard Thibault, Bibliothèque et Archives nationales du Québec.",
      "gerard-thibault.jpg": "Gérard Thibault, restaurateur et impresario.",
    }, {
      [venue]: ["Photographie d’archives sur Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Chez_Gerard,_rue_Saint-Paul,_1946.jpg"],
    });
    body = body
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/(?:trenet-thibault|dans-les-rues-de-quebec)\.jpg"[^>]*>)\s*([\s\S]*?<\/p>)/gi,
        '<p>$2\n<p>$1</p>')
      .replace(/(<img\b[^>]*src="\/media\/dans-les-rues-de-quebec\.jpg"[^>]*?)\balt="[^"]*"/i,
        '$1alt="Manuscrit signé par Charles Trenet avec un dessin de rue dans la marge"')
      .replace(/<p>\s*<em>«\s*(Allô, Monsieur Gérard\s*\?)<\/em>([\s\S]*?Charles Trenet\.)\s*»<\/p>/i,
        '<blockquote><p>$1$2</p></blockquote>')
      .replace(/<p>(?=Grâce à une publicité radio)/i, '<h2>Les premiers soirs</h2>\n<p>')
      .replace(/<p>(?=Seul un contrat aux)/i, '<h2>Un cabaret qui transforme le quartier</h2>\n<p>')
      .replace(/<a href="\/chansons\/([^"]+)">\s*<em(?: class="song-title")?>([^<]+)<\/em>\s*<\/a>/gi,
        (_link, slug: string, title: string) => song(slug, title.trim().replace(/J'ai/, "J’ai")))
      .replace(/<em>«\s*(Chez Gérard, la petite scène des grandes vedettes)\s*»<\/em>/i, "<cite>$1</cite>");
    body = presentArticlePhotos(body, {
      "trenet-thibault.jpg": "Charles Trenet sur la scène de Chez Gérard, à Québec.",
      "dans-les-rues-de-quebec.jpg": "Manuscrit illustré de " + song("dans-les-rues-de-quebec", "Dans les rues de Québec") + ", signé par Charles Trenet.",
    });
    body += '\n<p>En 1995, Trenet évoque encore Gérard Thibault dans ' + song("helicoptere", "Hélicoptère") +
      '. <a href="https://www.ordre-national.gouv.qc.ca/membres/membre.asp?id=327">Notice de l’Ordre national du Québec</a>.</p>';
  }
  if (id === 72) {
    const expo = "wagon-bi-foudre-train-capitale-2003.jpg";
    const mural = '<figure class="article-figure"><a class="train-mural" href="/media/fresque-trenet-narbonne.jpg" aria-label="Voir la fresque de Narbonne en entier"><img src="/media/fresque-trenet-narbonne.jpg" width="1400" height="800" alt="Une locomotive au visage de Charles Trenet laisse échapper des notes de musique." loading="lazy" decoding="async"></a><figcaption>Charles Trenet en locomotive, détail de la fresque de Narbonne. <a href="/media/train-notes-trenet.jpg">Voir le dessin original</a></figcaption></figure>';
    const postcard = "wagon-foudres-orleans.webp";
    const song = (slug: string, title: string) =>
      '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const expoPhoto = '<img src="/media/' + expo + '" width="1280" height="960" alt="Deux grands tonneaux en bois sur un wagon exposé sur les Champs-Élysées" loading="lazy" decoding="async">';
    intro = intro
      .replace(/<img\b[^>]*src="\/media\/train-notes-trenet\.jpg"[^>]*>\s*/i, "")
      .replace("découvrir les trains d'autrefois.", 'découvrir les trains d’autrefois à l’exposition « Train Capitale ».')
      .replace("Champs Elysées, entre la Place de la Concorde et le Rond Point", "Champs-Élysées, entre la place de la Concorde et le Rond-Point")
      .replace(/chataigniers/g, "châtaigniers")
      .replace("Il y avaient", "Il y avait");
    intro = presentArticlePhotos(intro + '\n<p>' + expoPhoto + '</p>', {
      [expo]: 'Le wagon bi-foudre à l’exposition « Train Capitale », sur les Champs-Élysées le 29 mai 2003. Photo de Patrick Giraud, redimensionnée · <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>.',
    }, {
      [expo]: ["Photo sur Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:France_Paris_Champs_Elysees_Wagon_bi_foudres.JPG"],
    });

    body = largerImage(body, "wagon-foudres.jpg", postcard, 740, 470)
      .replace(/<figure\b[^>]*>\s*(<img\b[^>]*src="\/media\/wagon-foudres-orleans\.webp"[^>]*>)\s*<figcaption>[\s\S]*?<\/figcaption>\s*<\/figure>/i, '<p>$1</p>')
      .replace(/(<img\b[^>]*src="\/media\/wagon-foudres-orleans\.webp"[^>]*?)\balt="[^"]*"/i,
        '$1alt="Convoi de wagons-foudres en gare d’Orléans sur une carte postale ancienne"')
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/trenet-train\.jpg"[^>]*>)\s*(Dans un interview[\s\S]*?<\/p>)/i, '<p>$2\n<p>$1</p>')
      .replace(/<p>Dans un interview accordé a Claude Chebel, Charles a confié\s*<em>([\s\S]*?)<\/em>\s*<\/p>/i,
        '<p>Dans un entretien accordé à Claude Chebel, Charles a confié :</p>\n<blockquote><p>$1</p></blockquote>')
      .replace(/<p>(Il s['’]est même dessiné[\s\S]*?<\/p>)/i, (paragraph) =>
        paragraph + '\n' + mural)
      .replace(/<a href="\/chansons\/je-fais-la-course-avec-le-train">\s*\(\s*<em>Je fais la course avec le train\s*[-–]\s*(\d{4})<\/em>\s*\)\s*<\/a>/i,
        '(' + song("je-fais-la-course-avec-le-train", "Je fais la course avec le train") + ', $1)')
      .replace(/<em>\s*(?:<a href="\/chansons\/la-mer">)?La Mer(?:<\/a>)?\s*<\/em>/gi, song("la-mer", "La mer"))
      .replace(/<a href="\/chansons\/(le-revenant|fidele)">\s*<em(?: class="song-title")?>([^<]+)<\/em>\s*<\/a>/gi,
        (_link, slug: string, title: string) => song(slug, title.trim()))
      .replace(/<p>(?=Depuis le jour de sa naissance)/i, '<h2>Les trains de son enfance</h2>\n<p>')
      .replace(/(les express<\/em>\.)\s*(?=Parmi ces vieux wagons)/i, '$1</p>\n<h2>Les wagons de l’exposition</h2>\n<p>')
      .replace("Il consistait d'un plateforme avec deux énormes tonneaux, fabriqués en bois, installés côte à côte.", "Il portait deux énormes tonneaux en bois montés sur une plateforme.")
      .replace(/<p>(?=Dans un entretien accordé)/i, '<h2>Les trains dans ses chansons et ses dessins</h2>\n<p>')
      .replace(/chataigniers/g, "châtaigniers");
    body = presentArticlePhotos(body, {
      [postcard]: "Les wagons-foudres de la maison Dessaux fils à leur arrivée en gare d’Orléans, sur une carte postale ancienne.",
      "trenet-train.jpg": "Charles Trenet et ses compagnons à la fenêtre d’un train.",
    });
  }
  if (id === 73) {
    const montmartre = "montmartre-rue-caulaincourt-carnavalet.jpg";
    const catalogue = "discographie-charles-et-johnny-1934.jpg";
    const coupole = "la-coupole-paris.jpg";
    const song = (slug: string, title: string) =>
      '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const photo = (file: string, width: number, height: number, alt: string) =>
      '<img src="/media/' + file + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async">';

    intro = intro.replace(/<img\b[^>]*src="\/media\/charles-et-johnny\.jpg"[^>]*>\s*/i, "");
    intro = presentArticlePhotos(intro + '\n<p>' +
      photo(montmartre, 1320, 928, "Vue ancienne du moulin de la Galette et de Montmartre depuis la rue Caulaincourt") + '</p>', {
      [montmartre]: "Montmartre et le moulin de la Galette vus de la rue Caulaincourt, vers 1900.",
    }, {
      [montmartre]: ["Paris Musées / musée Carnavalet, PH12184 (CC0)", "https://www.parismuseescollections.paris.fr/fr/musee-carnavalet/oeuvres/moulin-de-la-galette-de-la-rue-caulaincourt-montmartre-18eme-arrondissement"],
    });
    body = body
      .replace(/<p>(?=Très vite, Charles déménage)/i, '<h2>Les premières adresses</h2>\n<p>')
      .replace(/(<p>La mère de Charles Trenet rentra[\s\S]*?<\/p>)\s*<p>\s*(<img\b[^>]*src="\/media\/trenet-17-ans\.jpg"[^>]*>)\s*<em>([\s\S]*?)<\/em>\s*<\/p>/i,
        (_section, context: string, _portrait: string, quote: string) => {
          const paragraphs = quote.replace(/<br\s*\/?>\s*(?=Enfin je vis|Mon interlocuteur|Nous montâmes|Je déposai)/gi, "</p>\n<p>");
          return '<p>' + photo("trenet-bausil.jpg", 745, 520, "Le jeune Charles Trenet, les cheveux peignés en arrière") + '</p>\n' + context +
            '\n<blockquote><p>' + paragraphs + '</p></blockquote>';
        })
      .replace(/<p>(Charles fréquente Montparnasse\.[\s\S]*?)<br\s*\/?>\s*(En même temps,[\s\S]*?<\/p>)(?:\s*<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/la-coupole-paris\.jpg"[^>]*>[\s\S]*?<\/figure>)?/i,
        '<h2>Montparnasse et les rencontres</h2>\n<p>$1</p>\n<p>' +
        photo(coupole, 960, 1218, "Clients attablés et serveurs dans la salle de La Coupole") + '</p>\n<p>$2')
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/trenet-hess\.jpg"[^>]*>)\s*(C['’]est également durant cette période[\s\S]*?<\/p>)/i, '<p>$2\n<p>' + photo("discographie-integrale-1.jpg", 815, 696, "Charles Trenet chante les bras ouverts aux côtés de Johnny Hess") + '</p>')
      .replace(/<p>(?=Les deux jeunes hommes deviennent)/i, '<h2>La naissance de Charles et Johnny</h2>\n<p>')
      .replace(/<p>\s*<em>(Vacances[\s\S]*?)<\/em><br\s*\/?>\s*\(<a href="\/chansons\/quand-les-beaux-jours-seront-la">(?:<em class="song-title">)?Quand les beaux jours seront là(?:<\/em>)?\s*[-–]\s*1933<\/a>\)\s*<\/p>/i,
        '<figure class="song-excerpt"><blockquote><p>$1</p></blockquote><figcaption>' +
        song("quand-les-beaux-jours-seront-la", "Quand les beaux jours seront là") + ' (1933)</figcaption></figure>')
      .replace(/<p>(Heureusement pour eux,[\s\S]*?<\/p>)/i, '<p>$1\n<p>' +
        photo(catalogue, 216, 300, "Le duo Charles et Johnny sur la couverture du catalogue Pathé d’avril 1934") + '</p>')
      .replace(/<em>«\s*le roi des resquilleurs\s*»<\/em>/i, "<cite>Le Roi des resquilleurs</cite>")
      .replace(/<em>«\s*le roi du cirage\s*»<\/em>/i, "<cite>Le Roi du cirage</cite>");
    body = presentArticlePhotos(body, {
      "trenet-bausil.jpg": 'Le jeune Charles Trenet, détail d’une photo prise avec Albert Bausil.<br><a href="/media/trenet-17-ans.jpg">Voir le portrait à dix-sept ans</a>',
      [coupole]: "La Coupole, à Montparnasse.",
      "discographie-integrale-1.jpg": 'Charles et Johnny, détail de la pochette de l’Intégrale, vol. 1.<br><a href="/media/discographie-integrale-1.jpg">Voir la pochette complète</a>',
      [catalogue]: "Charles et Johnny en couverture du catalogue Pathé d’avril 1934.",
    });
    body += '\n<p>Retrouvez aussi les paroles de ' + song("si-tu-vas-a-paris", "Si tu vas à Paris") + '.</p>';
  }
  if (id === 74) {
    const sleeve = "pommes-de-ma-douche-pochette.jpg";
    const stage = "pommes-de-ma-douche-sur-scene.jpg";
    const album = "<cite>J’ai connu de vous… Monsieur Trenet</cite>";
    const song = (slug: string, title: string) =>
      '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const tracks = [
      ["boum", "Boum !"],
      ["fleur-bleue", "Fleur bleue"],
      ["quand-j-etais-petit", "Quand j’étais petit"],
      ["menilmontant", "Ménilmontant"],
      ["bonsoir-jolie-madame", "Bonsoir, jolie madame"],
      ["vous-etes-jolie", "Vous êtes jolie"],
      ["fidele", "Fidèle"],
      ["j-ai-connu-de-vous", "J’ai connu de vous"],
      ["devant-la-mer", "Devant la mer"],
      ["n-y-pensez-pas-trop", "N’y pensez pas trop"],
      ["revoir-paris", "Revoir Paris"],
      ["le-soleil-et-la-lune", "Le soleil et la lune"],
      ["vous-qui-passez-sans-me-voir", "Vous qui passez sans me voir"],
      ["la-vie-qui-va", "La vie qui va"],
      ["l-ame-des-poetes", "L’âme des poètes"],
    ] as const;
    const tracklist = '<h2>Les titres de l’album</h2>\n<ol class="album-tracks">\n' +
      tracks.map(([slug, title]) => '<li>' + song(slug, title) + '</li>').join("\n") + '\n</ol>';

    intro = largerImage(intro, "pommes-de-ma-douche.jpg", sleeve, 1267, 1129)
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/pommes-de-ma-douche-pochette\.jpg"[^>]*>)\s*(<em>)?\s*(?:<br\s*\/?>\s*)?/i,
        (_paragraph, coverImage: string, emphasis: string | undefined) => '<p>' +
          coverImage.replace(/\bwidth="\d+"/, 'width="1267"').replace(/\bheight="\d+"/, 'height="1129"')
            .replace('alt=""', 'alt="Les cinq musiciens en chapeau sur la pochette de J’ai connu de vous… Monsieur Trenet"') +
          '</p>\n<p>' + (emphasis ?? ""))
      .replace(/dans l['’]esprit du Maître\s*:\s*<\/em>\s*[«»"]?\s*(?:<em(?: class="song-title")?><a href="\/chansons\/j-ai-connu-de-vous">)?J['’]ai connu de vous(?:<\/a><\/em>)?\s*…\s*Monsieur Trenet\s*[«»"]?\s*<em>\s*par le quintet manouche\s*<\/em>\s*Les Pommes de ma douche\s*<em>/i,
        'dans l’esprit du Maître, </em>' + album + '<em> par le quintette manouche Les Pommes de ma Douche')
      .replace(/\s+et, surtout, avec l['’]accord de l['’]éditeur, d['’]écouter quelques extraits de cette musique qui pétille…/i,
        ' et à découvrir les chansons retenues par le quintette.');
    intro = presentArticlePhotos(intro, { [sleeve]: "Les Pommes de ma Douche, " + album + ", 2004." });

    body = largerImage(body, "quintet-scene.jpg", stage, 480, 360)
      .replace(/\s*<br\s*\/?>\s*(<img\b[^>]*src="\/media\/pommes-de-ma-douche-sur-scene\.jpg"[^>]*>)\s*<br\s*\/?>\s*((?:Un peu plus tard)[\s\S]*?<\/p>)/i,
        (_passage, stageImage: string, paragraph: string) => '</p>\n<p>' + paragraph + '\n<p>' +
          stageImage.replace('alt=""', 'alt="Les cinq musiciens des Pommes de ma Douche sur scène"') + '</p>')
      .replace(/<p>\s*Le quintet\s+<em>Les Pommes de ma douche<\/em>, c['’]est\s*:\s*<br\s*\/?>\s*([\s\S]*?)<\/p>/i,
        (_paragraph, players: string) => '<h2>Les musiciens du quintette</h2>\n<ul>\n' +
          players.split(/<br\s*\/?>/i).map((player) => '<li>' + player.trim().replace("David RIVIERE", "David RIVIÈRE") + '</li>').join("\n") + '\n</ul>')
      .replace(/<p>Quelques extraits pour la mise en[\s\S]*?<\/p>\s*<p>\s*1\s*[-–][\s\S]*?<\/p>/i, tracklist)
      .replace(/<p>En France, vous le trouverez chez votre disquaire[\s\S]*?<\/p>/i,
        '<p><a href="https://bcd.ville-issy.fr/index.php?lvl=notice_display&amp;id=18789">Notice du disque et liste des pistes au catalogue des BCD d’Issy-les-Moulineaux</a>.</p>')
      .replace(/<p>(With their very first acclaimed 2003 album[\s\S]*?)<\/p>/i, '<h2>Présentation en anglais</h2>\n<p lang="en">$1</p>')
      .replace(/“Il va tomber des cordes”/i, "<cite>Il va tomber des cordes</cite>")
      .replace(/<em>Il va tomber des cordes<\/em>/i, "<cite>Il va tomber des cordes</cite>")
      .replace(/<p>\s*<img\b[^>]*src="\/media\/banner-pommes\.jpg"[^>]*>\s*<\/p>/i, "");
    body = presentArticlePhotos(body, { [stage]: "Les cinq musiciens des Pommes de ma Douche en concert." });
  }
  if (id === 75) {
    const poster = "la-route-enchantee-affiche-banquet.png";
    const still = "route-enchantee5.jpg";
    const score = "chanson-route-enchantee.jpg";
    const song = (slug: string, title: string) =>
      '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const photo = (file: string, width: number, height: number, alt: string) =>
      '<img src="/media/' + file + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async">';

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/route-enchantee-2\.jpg"[^>]*>\s*/i, "")
      .replace(/<a href="\/textes\/la-route-enchantee-synopsis"><em>La route enchantée<\/em><\/a>/i,
        '<cite><a href="/textes/la-route-enchantee-synopsis">La Route enchantée</a></cite>')
      .replace(/(<p>De tous les films[\s\S]*?<\/p>)/i, '$1\n<p>' +
        photo(poster, 1132, 774, "Affiche de La Route enchantée montrant un banquet au château") + '</p>');
    intro = presentArticlePhotos(intro, {
      [poster]: "Affiche de <cite>La Route enchantée</cite>, film de Pierre Caron avec Charles Trenet et Marguerite Moreno (1938).",
    }, {
      [poster]: ["Fiche du film à la Cinémathèque française", "https://www.cinematheque.fr/film/47338.html"],
    });

    body = body
      .replace(/\s*<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/la-route-enchantee-affiche-banquet\.png"[^>]*>[\s\S]*?<\/figure>/i, "")
      .replace(/(<p>Jacques y est accueilli par la châtelaine[\s\S]*?<\/p>)/i, '$1\n<p>' +
        photo(still, 222, 250, "Charles Trenet dans son costume de troubadour, auprès de deux autres personnages") + '</p>')
      .replace(/\s*<br\s*\/?>\s*(<img\b[^>]*src="\/media\/route-enchantee-2-2\.jpg"[^>]*>)\s*<br\s*\/?>\s*(Cette histoire[\s\S]*?<\/p>)/i,
        '</p>\n<p>$2\n<p>$1</p>')
      .replace(/<img\b[^>]*src="\/media\/route-enchantee-3\.jpg"[^>]*>\s*/i, "")
      .replace(/<a href="\/chansons\/([^"]+)">\s*<em(?: class="song-title")?>([^<]+)<\/em>\s*<\/a>/gi,
        (_link, slug: string, title: string) => song(slug, slug === "boum" ? "Boum !" :
          slug === "si-le-coeur-vous-en-dit" ? "Si le cœur vous en dit" : title.trim()))
      .replace(/<p>Et quelles chansons ! On y trouve (?:<em class="song-title"><a href="\/chansons\/je-chante">Je chante<\/a><\/em>),\s*([\s\S]*?soixante ans après\.<\/p>)/i,
        '<h2>Les chansons du film</h2>\n<p>Et quelles chansons ! Parmi les titres repris dans les extraits de la bande originale, on retrouve $1\n<p>Le ' +
        '<a href="https://www.fremeaux.com/fr/557-charles-trenet-integrale-vol-3-1937-1941-3700368474884-fa083.html">volume 3 de l’Intégrale</a> réunit ces extraits et une version studio de ' +
        song("je-chante", "Je chante") + ' enregistrée en 1937.</p>\n<p>' +
        photo(score, 199, 300, "Couverture rouge et crème de la partition de La Route enchantée") + '</p>')
      .replace(/<p>(?=Et d['’]ailleurs, ce besoin)/i, '<h2>Le goût de la grande route</h2>\n<p>')
      .replace(/<em>["«]\s*Adieu Léonard\s*["»]<\/em>/i, "<cite>Adieu Léonard</cite>")
      .replace(/<p>\s*<em>["«]\s*(A quoi bon tant de choses quotidiennes[\s\S]*?portée de la main)\s*["»]\.?<\/em>\s*<\/p>/i,
        '<blockquote><p>$1</p></blockquote>')
      .replace(">Voir la vidéo sur YouTube</a>", ">Voir l’extrait de La Route enchantée sur YouTube</a>");
    body = presentArticlePhotos(body, {
      [still]: "Charles Trenet en troubadour dans <cite>La Route enchantée</cite>.",
      [score]: "Partition de " + song("la-route-enchantee", "La route enchantée") + ", aux éditions Raoul Breton.",
      "route-enchantee-2-2.jpg": "La scène des faux fantômes dans La Route enchantée.",
    });
  }
  if (id === 76) {
    const bourges = "trenet-alain-meilland-bourges-1977.jpg";
    const bourgesPhoto = '<img src="/media/' + bourges + '" width="820" height="816" alt="Charles Trenet souriant auprès d’Alain Meilland" loading="lazy" decoding="async">';
    const leclerc = '<cite><a href="https://fondationlionelgroulx.org/bibliotheque/felix-leclerc-le-roi-heureux">Félix Leclerc, le roi heureux</a></cite>';
    intro = intro
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/jacques-bertin\.jpg"[^>]*>)\s*(<em>[\s\S]*?<\/p>)/i, '<p>$2\n<p>$1</p>')
      .replace(/<a href="https?:\/\/velen\.chez\.tiscali\.fr\/bertin\/index1\.htm"[^>]*>([^<]+)<\/a>/i, "$1")
      .replace(/<a href="https?:\/\/velen\.chez\.tiscali\.fr\/bertin\/leclerc\.htm"[^>]*>[^<]+<\/a>/i, leclerc)
      .replace("ne laissera personne indifférent .", "ne laissera personne indifférent.");
    intro = presentArticlePhotos(intro, { "jacques-bertin.jpg": "Jacques Bertin, auteur de cette tribune." });

    body = body
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/(?:paris-match|chirac-trenet)\.jpg"[^>]*>)\s*([\s\S]*?<\/p>)/gi,
        '<p>$2\n<p>$1</p>')
      .replace(/<p>(?=Les médias unanimes)/i, '<h2>Le texte de Jacques Bertin</h2>\n<p>')
      .replace(/["«]\s*l['’][aâ]me des poètes\s*["»]\s*:/i,
        '<em class="song-title"><a href="/chansons/l-ame-des-poetes">L’âme des poètes</a></em> :')
      .replace(/<br\s*\/?>\s*<img\b[^>]*src="\/media\/bourges\.jpg"[^>]*>\s*<\/p>/i,
        '</p>\n<p>' + bourgesPhoto + '</p>');
    body = presentArticlePhotos(body, {
      "paris-match.jpg": "La une de Paris Match consacrée à Charles Trenet après sa mort en 2001.",
      "chirac-trenet.jpg": "Charles Trenet avec Jacques Chirac.",
      [bourges]: 'Charles Trenet et Alain Meilland au premier Printemps de Bourges, en avril 1977. Photo de Paul kiujcom · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.',
    }, {
      [bourges]: ["Photo sur Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Alain_Meilland_Charles_Trenet_printemps_de_bourges_1977.jpg"],
    });
  }
  if (id === 77) {
    const portrait = "arielle-dombasle-portrait.jpg";
    const banner = "duos-de-l-impossible-tf1.jpg";
    const score = "que-reste-t-il.jpg";
    const linkedSong = '<em class="song-title"><a href="/chansons/que-reste-t-il-de-nos-amours">Que reste-t-il de nos amours ?</a></em>';
    const portraitPhoto = '<img src="/media/' + portrait + '" width="400" height="600" alt="Portrait en noir et blanc d’Arielle Dombasle" loading="lazy" decoding="async">';
    const scorePhoto = '<img src="/media/' + score + '" width="183" height="275" alt="Partition de Que reste-t-il de nos amours avec les portraits de Charles Trenet et de Lucienne Boyer" loading="lazy" decoding="async">';
    const songs: Record<string, string> = {
      "plus bleu que tes yeux": "Plus bleu que tes yeux",
      "la foule": "La foule",
      "le port d’amsterdam": "Amsterdam",
      "le bal perdu": "C’était bien (Au petit bal perdu)",
    };

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/(?:arielle-dombasle|arielle-dombasle-portrait)\.jpg"[^>]*>\s*/i, "")
      .replace(/«\s*LES DUOS DE L['’]IMPOSSIBLE\s*»/i, "<cite>Les Duos de l’impossible</cite>")
      .replace("car il a encore", "car il y a encore");
    body = body
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/duos-de-l-impossible-tf1\.jpg"[^>]*>)\s*<br\s*\/?>\s*/i, "<p>$1</p>\n<p>")
      .replace(/<em>\s*«\s*(Plus bleu que tes yeux|La Foule|Le port d['’]Amsterdam|Le bal perdu)\s*»\s*<\/em>/gi,
        (_markup, title: string) => '<em class="song-title">' + songs[title.toLowerCase().replace("d'", "d’")] + '</em>')
      .replace(/(?:<em(?: class="song-title")?>\s*)?(?:<a href="\/chansons\/que-reste-t-il-de-nos-amours">|«\s*)Que reste-t-il de nos amours\s*\?(?:<\/a>|\s*»)(?:\s*<\/em>)?/i, linkedSong)
      .replace(/(<p>Puis il y eut… Trenet\.[\s\S]*?)<br\s*\/?>\s*(Mais qui allaient-ils[\s\S]*?<\/p>)/i,
        '<h2>Le duo avec Charles Trenet</h2>\n$1</p>\n<p>' + portraitPhoto + scorePhoto + '</p>\n<p>$2')
      .replace("Arielle Domsbale", "Arielle Dombasle")
      .replace("avec Edith Piaf", "avec Édith Piaf")
      .replace("Elodie Frégé", "Élodie Frégé");
    body = presentArticlePhotos(body, {
      [banner]: "L’émission de TF1 du 7 mai 2005, présentée par Jean-Pierre Foucault.",
      [portrait]: "Arielle Dombasle.",
      [score]: "Partition de " + linkedSong + ", aux éditions Salabert.",
    }, {
      [banner]: ["Émission répertoriée par l’INA", "https://w.inatheque.fr/medias/inatheque_fr/fonds_audiovisuels/guides_thematiques/Guide_des_sources_les_varietes_dans_les_collections_de_l_INA.pdf#page=40"],
      [score]: ["Notice de la partition au Mucem", "https://mucem.org/notice/c/292362/"],
    });
  }
  if (id === 78) {
    const barbican = "barbican-centre-londres.jpg";
    const drawing = "cocteaublanc.jpg";
    const sothebys = "sothebys-new-bond-street-2006.jpg";
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<p><img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<img\b[^>]*src="\/media\/chapeau-melon\.jpg"[^>]*>\s*/i, "");
    body = body
      .replace(/<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/barbican-centre-londres\.jpg"[^>]*>[\s\S]*?<\/figure>\s*/i, "")
      .replace(/<img\b[^>]*src="\/media\/(?:barbican-center|sothebys)\.jpg"[^>]*>\s*/gi, "")
      .replace("Barbican Center", "Barbican Centre")
      .replace(/<em>\s*["«]\s*Le Grand Charles\s*["»]\s*<\/em>/i, "<cite>Le Grand Charles</cite>")
      .replace("voyage àç Londres", "voyage à Londres")
      .replace(/<p>J['’]ai téléphoné au Barbican Centre[\s\S]*?<\/p>/i,
        (paragraph) => paragraph + "\n" + photo(barbican, 1440, 532, "Vue panoramique du Barbican Centre et de son enseigne"))
      .replace(/<p>Pourtant, une étude des biographies[\s\S]*?<\/p>/i,
        (paragraph) => paragraph + "\n" + photo(drawing, 200, 306, "Dessin de Charles Trenet par Jean Cocteau, avec des ailes et un œillet à la boutonnière"))
      .replace(/<p>Charles a aussi fréquenté les hôtels de ventes[\s\S]*?<\/p>/i,
        (paragraph) => paragraph + "\n" + photo(sothebys, 1280, 1707, "Façade et entrée de Sotheby’s sur New Bond Street, à Londres"));
    body = presentArticlePhotos(body, {
      [barbican]: "Le Barbican Centre, à Londres.",
      [drawing]: "Charles Trenet, dessiné par Jean Cocteau en 1938.",
      [sothebys]: "Sotheby’s sur New Bond Street, à Londres, en 2006. Photo de <a href=\"https://commons.wikimedia.org/wiki/File:Sotheby%27s_london_new-bond-street.jpg\">Claus Hoppe</a>, redimensionnée · <a href=\"https://creativecommons.org/licenses/by/2.5/\">CC BY 2.5</a>.",
    });
    const archiveNote = '<aside class="article-archive-note" aria-labelledby="trenet-londres-archives">\n'
      + '<h2 id="trenet-londres-archives">Ce que les archives ont révélé depuis</h2>\n'
      + '<p>Ces éléments ont été retrouvés après la rédaction de l’article d’Ann, qui nous a quittés depuis. Nous les publions en hommage à celle qui avait ouvert cette enquête.</p>\n'
      + '<p>Une <a href="https://www.alamy.com/stock-photo-charles-trenet-1950-charles-trenet-d2001-the-french-singer-and-composer-106560028.html">photo de la Press Association</a> montre Charles Trenet à la gare Victoria le 11 novembre 1950. Sa légende annonce un spectacle au Saville Theatre. En 1975, le producteur Richard Jackson présente Trenet en concert au Royal Albert Hall, comme le rappelle sa biographie dans un <a href="https://www.um.edu.mt/library/oar/bitstream/123456789/130770/1/%281990%29%20The%20Human%20Voice%20Programme%20Souvenir%20version%20%281282%29.pdf#page=6">programme de 1990</a>.</p>\n'
      + '<p>Le <a href="https://natorecords.bandcamp.com/album/lextraordinaire-jardin-de-charles-trenet">label nato</a> rapporte que Steve Beresford et Andrew Brenner ont assisté à un concert londonien de Trenet pendant l’enregistrement de leur album hommage. Le label évoque aussi une adaptation anglaise de <em class="song-title"><a href="/chansons/le-jardin-extraordinaire">Le jardin extraordinaire</a></em>. Le récital évoqué au <a href="https://www.barbican.org.uk/s/barbicanat35/">Barbican Centre</a>, inauguré en 1982, reste à confirmer.</p>' + '\n</aside>';
    body = body + "\n" + archiveNote;
  }
  if (id === 79) {
    const townHall = "narbonne-hotel-de-ville-descouens.jpg";
    const roof = "narbonne-mon-amie-45t-1983.jpg";
    const portrait = "narbonne-robinne.jpg";
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const narbonne = song("narbonne-mon-amie", "Narbonne mon amie");
    const douceFrance = song("douce-france", "Douce France");
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<p><img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async"></p>';
    const roofPhoto = photo(roof, 500, 498, "Pochette du 45 tours Narbonne mon amie et Douce France, avec Charles Trenet sur le toit de sa maison natale");
    const townHallPhoto = photo(townHall, 1280, 1293, "Façade de l’hôtel de ville de Narbonne et tour du palais des Archevêques");
    const portraitPhoto = photo(portrait, 240, 167, "Charles Trenet souriant, à bord d’une voiture");
    const release = '<a href="https://catalogue.bnf.fr/ark:/12148/cb38091293z">Columbia ESRF 1308</a>';
    intro = intro
      .replace(/<img\b[^>]*src="\/media\/trenet-toit\.jpg"[^>]*>\s*/i, "")
      .replace(/<em>\s*NARBONNE MON AMIE est une chanson[\s\S]*?<\/em>/i,
        narbonne + " est une chanson de Charles Trenet parue en 1961 sur un super 45 tours (" + release + ").")
      .replace(/<em>\s*["«]\s*Toutes mes chansons\s*["»]\s*<\/em>/i, "<cite>Toutes mes chansons</cite>");
    body = body
      .replace(/<p>\s*<img\b[^>]*src="\/media\/narbonne-robinne\.jpg"[^>]*>\s*<\/p>\s*/i, "")
      .replace(/<img\b[^>]*src="\/media\/hotel-de-ville-narbonne\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>Ce disque comporte face 1\s*:\s*NARBONNE MON AMIE<br\s*\/?>\s*et en face 2\s*:\s*DOUCE FRANCE<\/p>/i,
        "<p>Face A&nbsp;: " + narbonne + "<br>Face B&nbsp;: " + douceFrance + "</p>")
      .replace(/<p>La photo illustrant la pochette[\s\S]*?<\/p>/i, (paragraph) => paragraph + "\n" + roofPhoto)
      .replace(/<p>PATHE-MARCONI,/i, "<h2>Le 45 tours de 1983</h2>\n<p>Pathé-Marconi,")
      .replace(/(<p>Je prenais le numéro[\s\S]*?)<br\s*\/?>\s*(Arrivé au bout de la rue du Pont des Marchands)/i,
        "$1</p>\n" + townHallPhoto + "\n<p>$2")
      .replace(/<p>Je réalise brusquement[\s\S]*?<\/p>/i, (paragraph) => paragraph + "\n" + portraitPhoto)
      .replace(/["«]\s*NARBONNE MON AMIE\s*["»]/g, narbonne)
      .replace(/<p>Annie et Claude GUY<br>\s*<em>Anciens disquaires à Narbonne\.<\/em><\/p>/i,
        "<p><em>Annie et Claude Guy, anciens disquaires à Narbonne.</em></p>\n" + photo("claude-guy-narbonne-2024.jpg", 1200, 675, "Claude Guy présente la pochette du 45 tours dans une rue de Narbonne"))
      .replace(/<p><strong>SUR L’ORIGINE DU TITRE<\/strong><\/p>/i, "<h2>Sur l’origine du titre</h2>")
      .replace(/\(\s*la Mer,\s*Le vieux piano de la plage,\s*etc…\)/i,
        "(" + song("la-mer", "La mer") + ", " + song("le-piano-de-la-plage", "Le piano de la plage") + "…)")
      .replace("Me MOULY, Maire de Narbonne", "Hubert Mouly, maire de Narbonne")
      .replace(/\bTRENET\b/g, "Trenet")
      .replace("Jean FAGEDET", "Jean Fagedet")
      .replace(/Fernand DUFOUR, allias Louis CETTE,\s*<br>\s*<em>Journaliste, 1986\.<\/em>/i,
        "<em>Fernand Dufour, alias Louis Cette, journaliste, 1986.</em>");
    body = presentArticlePhotos(body, {
      [roof]: "Charles Trenet sur le toit de sa maison natale. La photographie de Jean Fagedet illustre la pochette du 45 tours de 1983.",
      [townHall]: "L’hôtel de ville de Narbonne, dans le palais des Archevêques, en 2017. <a href=\"https://commons.wikimedia.org/wiki/File:Palais_des_Archev%C3%AAques_de_Narbonne.jpg\">Didier Descouens, Wikimedia Commons</a> · photo redimensionnée · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/deed.fr\">CC BY-SA 4.0</a>.",
      [portrait]: "Charles Trenet, à bord d’une voiture.",
      "claude-guy-narbonne-2024.jpg": 'Claude Guy avec le 45 tours de ' + narbonne + '.<br>Photo de Jules Mestre · <a href="https://www.ladepeche.fr/2024/02/19/quand-un-ancien-disquaire-editait-1-000-vinyles-de-narbonne-mon-amie-11774167.php">La Dépêche du Midi, 19 février 2024</a>.',
    }, {
      [roof]: ["Pochette reproduite par Encyclopédisque", "https://www.encyclopedisque.fr/disque/22302.html"],
    });
  }
  if (id === 80) {
    const coverFile = "recital-la-varenne-ina-2005.jpg";
    const score = "recital-1954.jpg";
    const portrait = "francis-blanche-portrait.png";
    const albumUrl = "https://www.qobuz.com/fr-fr/album/concert-a-la-varenne-saint-hilaire-en-1954-inedit-charles-trenet/3329184686020";
    const tracks: [string, string?][] = [
      ["Revoir Paris", "revoir-paris"], ["Boum !", "boum"],
      ["Débit de l’eau, débit de lait", "debit-de-l-eau-debit-de-lait"], ["L’âme des poètes", "l-ame-des-poetes"],
      ["Mam’zelle Clio", "mam-zelle-clio"], ["Dans les pharmacies", "dans-les-pharmacies"],
      ["Les bœufs"], ["En avril à Paris", "en-avril-a-paris"], ["Paule sur mes épaules", "paule-sur-mes-epaules"],
      ["La jolie sardane", "la-jolie-sardane"], ["Le roi Dagobert", "le-roi-dagobert"],
      ["Le serpent python", "le-serpent-python"], ["Y’a d’la joie", "y-a-d-la-joie"], ["La mer", "la-mer"],
    ];
    const song = (title: string, slug?: string) =>
      '<em class="song-title">' + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + '</em>';
    const trackByTitle = new Map(tracks.map(([title, slug]) => [title.toLowerCase(), song(title, slug)]));
    trackByTitle.set("boum", song("Boum !", "boum"));
    const songForBlanche = song("Débit de l’eau, débit de lait", "debit-de-l-eau-debit-de-lait");
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async">';
    const coverPhoto = photo(coverFile, 600, 600, "Pochette du récital INA avec Charles Trenet auprès d’une automobile");
    intro = presentArticlePhotos(intro.replace(/<img\b[^>]*src="\/media\/(?:recital-la-varenne-1954|discographie-la-varenne-1954)\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>/i, "<p>" + coverPhoto + "</p>\n<p>"), {
      [coverFile]: "Le récital de La Varenne, paru en CD en 2005 chez INA Mémoire vive.",
    }, {
      [coverFile]: ["Consulter l’édition INA sur Qobuz", albumUrl],
    });
    const pairedPhotos = "<p>" + photo(score, 176, 270, "Couverture de la partition Débit de l’eau, débit de lait, aux éditions Salabert")
      + photo(portrait, 330, 332, "Francis Blanche, une pipe à la bouche") + "</p>";
    const trackList = '<h2>Les chansons du récital</h2>\n<ol class="olympia-repertoire">\n'
      + tracks.map(([title, slug]) => "<li>" + song(title, slug) + "</li>").join("\n") + "\n</ol>";
    body = body
      .replace(/<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/francis-blanche-portrait\.png"[^>]*>[\s\S]*?<\/figure>\s*/i, "")
      .replace(/<img\b[^>]*src="\/media\/recital-1954\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>Pour (?:(?!<\/p>)[\s\S])*?la petite chanson périlleuse[^<]*<\/p>/i, (paragraph) => paragraph + "\n" + pairedPhotos)
      .replace(/<p>(?:<em[^>]*>(?:<a[^>]*>)?)?Revoir Paris(?:<\/a>)?(?:<\/em>)?\s+[-–]\s+(?:(?!<\/p>)[\s\S])*?La mer(?:<\/a>)?(?:<\/em>)?\.?\s*<\/p>/i, trackList)
      .replace(/<em(?: class="song-title")?>(?:<a href="\/chansons\/[^"]*">)?([^<]+)(?:<\/a>)?<\/em>/gi,
        (markup, title: string) => trackByTitle.get(title.trim().toLowerCase().replace(/'/g, "’")) ?? markup)
      .replace(/l’interprétation de Boum /i, "L’interprétation de " + song("Boum !", "boum") + " ")
      .replace(/(?<=succès, de )Padam, Padam/i, song("Padam, padam"))
      .replace(/(?<=auteur du )Chant des ouvriers/i, song("Chant des ouvriers"))
      .replace(/l[’']\s*[“«"]\s*Air de la Calomnie\s*[”»"]/i, "l’" + song("Air de la calomnie"))
      .replace(/<em(?: class="song-title")?>(?:<a href="\/chansons\/le-roi-dagobert">)?Le bon roi Dagobert(?:<\/a>)?\s+\(Dada Gogo Bébert\)<\/em>/i,
        song("Le bon roi Dagobert", "le-roi-dagobert") + " (" + song("Dada-gogo-bébert", "le-roi-dagobert") + ")")
      .replace(/<p><em>Label\s*:[^<]*<br\s*\/?>\s*Charles Trenet\s*-\s*Concert à la Varennes? en 1954<\/em><\/p>\s*/i, "")
      .replace(/<p>Référence\s*:\s*IMV060[\s\S]*?<\/p>\s*<p>Paraîtra chez Abeille Musique le 27 mai 2005\.<\/p>/i,
        '<p>CD INA Mémoire vive (IMV060, 58 min 06 s), paru le 27 mai 2005. Récital enregistré au cinéma Le Dôme de La Varenne-Saint-Hilaire et diffusé sur Paris Inter le 19 mai 1954.</p>\n'
        + '<p>Les sources divergent sur la date du récital. <a href="https://www.fremeaux.com/fr/3858-charles-trenet-integrale-vol-10-1949-1955-3448960209021-fa090.html">Le livret de l’intégrale Frémeaux</a> indique le 29 avril 1954. <a href="https://www.diggersfactory.com/fr/vinyl/226802/charles-trenet-concert-a-la-varenne">La réédition en vinyle</a> donne le 16 mai 1954, comme le texte d’origine de cet article.</p>');
    body = presentArticlePhotos(body, {
      [score]: "La partition de " + songForBlanche + ", publiée aux éditions Salabert.",
      [portrait]: "Francis Blanche, coauteur de " + songForBlanche + ".",
    });
  }
  if (id === 81) {
    const firstBook = "brialy-le-ruisseau-des-singes.jpg";
    const sequel = "brialy-j-ai-oublie-de-vous-dire-xo.jpg";
    const portrait = "souvenirs-brialy.jpg";
    const publisher = "https://xoeditions.com/livres/jai-oublie-de-vous-dire/";
    const festival = "https://www.festivalderamatuelle.com/1988";
    const memoirTitle = "<cite>J’ai oublié de vous dire…</cite>";
    const quote = (passage: string) => "<blockquote><p>" + passage.trim().replace(/^«\s*/, "") + "</p></blockquote>";
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async">';

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/(?:brialy|brialy-le-ruisseau-des-singes)\.jpg"[^>]*>\s*/i, "")
      .replace(/<em>\s*Le Ruisseau des Singes\s*<\/em>/i, "<cite>Le Ruisseau des singes</cite>")
      .replace(/<em>\s*J[’']ai oublié de vous dire(?:…|\.\.\.)\s*<\/em>/i, memoirTitle)
      .replace("qu’il a rencontré.", "qu’il a rencontrés.")
      .replace("se cotoyent", "se côtoient")
      .replace("est toutefois ponctués", "est toutefois ponctué")
      .replace(/en précisant\s*:<br\s*\/?>\s*<em>(Souvent,[\s\S]*?)<\/em><\/p>/i,
        (_markup, passage: string) => "en précisant&nbsp;:</p>\n" + quote(passage.replace("aoir", "avoir")));

    const books = "<p>"
      + photo(firstBook, 631, 855, "Couverture du Ruisseau des singes, avec le portrait de Jean-Claude Brialy en noir et blanc")
      + photo(sequel, 390, 608, "Couverture de J’ai oublié de vous dire…, avec Jean-Claude Brialy et un papillon bleu") + "</p>";
    const concertArchive = '<p>Les archives du festival présentent le récital de Charles Trenet et sa photographie dans <a href="'
      + festival + '">la galerie de l’édition 1988</a>.</p>';
    body = body
      .replace(/^<div class="article-book-covers">[\s\S]*?<\/div>\s*/i, "")
      .replace(/<img\b[^>]*src="\/media\/souvenirs-brialy\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>Brialy brocarde[\s\S]*?<br\s*\/?>\s*<em>(Il habitait La Varenne[\s\S]*?)<\/em><\/p>/i,
        (paragraph, passage: string) => paragraph.replace(/<br\s*\/?>[\s\S]*$/i, "</p>\n" + quote(passage)))
      .replace(/<p>Dans le même esprit,/i, "<h2>Le gala de Ramatuelle</h2>\n<p>Dans le même esprit,")
      .replace(/<p>En 1987,/i, concertArchive + "\n<p>En 1987,")
      .replace(/<p>Enfin,\s*<em>([\s\S]*?)<\/em><\/p>/i,
        (_markup, passage: string) => "<h2>Les dernières minutes avant le spectacle</h2>\n" + quote(passage))
      .replace(/<p><em>(«?\s*J’avais les larmes aux yeux[\s\S]*?)<\/em><\/p>/i,
        (_markup, passage: string) => quote(passage) + "\n<p>"
          + photo(portrait, 498, 320, "Charles Trenet souriant, un œillet rouge à la boutonnière") + "</p>")
      .replace(/<p>[AÀ] la fin du spectacle/i, "<h2>Le dîner après le spectacle</h2>\n<p>À la fin du spectacle")
      .replace(/<p><em>((?:Charles grogne|Pierre Elsen)[\s\S]*?)<\/em><\/p>/gi,
        (_markup, passage: string) => quote(passage))
      .replace(/<p>Pour Jean-Claude Brialy,([\s\S]*?)<br\s*\/?>\s*<em>([\s\S]*?)<\/em><\/p>/i,
        (_markup, lead: string, passage: string) => "<p>Pour Jean-Claude Brialy," + lead + "</p>\n" + quote(passage))
      .replace(/<p>Sources\s*:[\s\S]*?XO Editions, Paris 2004<\/p>/i,
        '<p>Extraits de <a href="' + publisher + '">' + memoirTitle + '</a>, Jean-Claude Brialy, XO Éditions, 2004.</p>');

    body = presentArticlePhotos(books + "\n" + body, {
      [firstBook]: "<cite>Le Ruisseau des singes</cite>, autobiographie de Jean-Claude Brialy.",
      [sequel]: memoirTitle + ", XO Éditions, 2004.",
      [portrait]: "Charles Trenet.",
    }, {
      [firstBook]: ["Notice de la BnF", "https://catalogue.bnf.fr/ark:/12148/cb37117870s"],
      [sequel]: ["Fiche de l’éditeur", publisher],
    });
  }
  if (id === 82) {
    const pool = "trenet-antibes.jpg";
    const aerial = "trenet-antibes2.jpg";
    const gallery = "https://www.architecturedecollection.fr/produit/villa-architecture-paquebot-avec-piscine-la-carriere-charles-trenet-juan-les-pins/";
    const song = '<em class="song-title"><a href="/chansons/la-mer">La mer</a></em>';
    const book = "<cite>Trenet, l’âme d’un poète</cite>";
    const quote = (passage: string) => "<blockquote><p>" + passage.trim() + "</p></blockquote>";
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<p><img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async"></p>';
    const poolPhoto = photo(pool, 260, 385, "Façade blanche de la villa La Carrière, avec ses terrasses et sa piscine");
    const aerialPhoto = photo(aerial, 637, 413, "Vue aérienne de la villa La Carrière, de son jardin et de l’allée rouge");

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/antibes\.jpg"[^>]*>\s*/i, "")
      .replace(/Le site\s*<a\b[^>]*>[\s\S]*?<\/a>\s*l[’']annonce sur le net\s*:\s*la propriété de Charles Trenet, sur la Côte d[’']Azur et le long de ces «\s*golfes clairs\s*» qu[’']il chérissait tant, est aujourd[’']hui à vendre\./i,
        "En 2005, <cite>Résidences Immobilier</cite> annonçait la mise en vente de la propriété de Charles Trenet, sur la Côte d’Azur, le long de ces « golfes clairs » qu’évoque " + song + ".")
      .replace("car il faudra tout de même débourser près de 4.000.000 euros", "car le prix annoncé était de près de 4 millions d’euros")
      .replace("pour devenir l’heureux propriétaire de ce bien", "")
      .replace(/\s+:\s*<em>\s*Surface totale/i, ".<em> Surface totale")
      .replace(/Cette actualité immobilière/i, "Cette annonce")
      .replace(/«\s*La Belle et la Bête\s*»/i, "<cite>La Belle et la Bête</cite>");

    body = body
      .replace(/<img\b[^>]*src="\/media\/trenet-antibes2?\.jpg"[^>]*>\s*/gi, "")
      .replace(/«\s*L[’']Âme d[’']un poète\s*»/i, book)
      .replace(/<br\s*\/?>\s*<em>(Pas question de manquer,[\s\S]*?)<\/em><\/p>/i,
        (_markup, passage: string) => "</p>\n" + quote(passage))
      .replace("presque tout à été vendu,.", "presque tout a été vendu.")
      .replace("aujourd’hui proposée à la vente", "proposée à la vente en 2005")
      .replace(/<p>Il restait «\s*La Carrière/i, "<h2>Une maison en forme de paquebot</h2>\n<p>Il restait « La Carrière")
      .replace(/<p>A ses débuts,[\s\S]*?<\/p>/i, (paragraph) => paragraph.replace("<p>A", "<p>À") + "\n" + poolPhoto)
      .replace(/<br\s*\/?>\s*<em>\s*(Cela donne un immense paquebot[\s\S]*?)<\/em><\/p>/i,
        (_markup, passage: string) => "</p>\n" + quote(passage) + "\n" + aerialPhoto)
      .replace(/<p>Charles disait/i, "<h2>Les souvenirs de Trenet</h2>\n<p>Charles disait")
      .replace(/<em>\s*(En juillet 1940,[\s\S]*?)<\/em><\/p>/i, (_markup, passage: string) => "</p>\n" + quote(passage))
      .replace(/<em>\s*(Si Charles Trenet s[’']est éteint[\s\S]*?)<\/em><\/p>/i,
        (_markup, passage: string) => "</p>\n" + quote(passage))
      .replace(/<a\b[^>]*href="https?:\/\/www\.residences-immobilier\.com[^"]*"[^>]*>[\s\S]*?<\/a>\s*,/i,
        "<cite>Résidences Immobilier</cite>,")
      .replace("ces magnifiques clichés ensoleillés réalisés par Edith Andreotta", "les clichés ensoleillés réalisés par Édith Andreotta")
      .replace(/<p>Sources\s*:\s*«\s*L[’']Âme d[’']un Poète\s*» de Jacques Pessis\s*–\s*Librairie Plon\s*-\s*Paris\s*-\s*1993<\/p>/i,
        "<p>" + book + ", Jacques Pessis, Plon, 1993.</p>");
    body = presentArticlePhotos(body, {
      [pool]: "La façade et la piscine de La Carrière à Juan-les-Pins. Photo Édith Andreotta.",
      [aerial]: "La villa et son jardin vus du ciel. Photo Abaca, publiée par Purepeople.",
    }, {
      [aerial]: ["Voir d’autres photos de la villa dans la galerie d’Architecture de Collection", gallery],
    });
  }
  if (id === 83) {
    const poster = "vernet-les-bains-steinlen-1896.jpg";
    const record = "45t-fantome-tour-eiffel-cbs.jpg";
    const novel = "oeuvres-pierre-juliette-et-l-automate.jpg";
    const song = (title: string, slug?: string) => '<em class="song-title">'
      + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + "</em>";
    const miss = song("Miss Emily", "miss-emily");
    const trenetement = song("Trenetement", "trenetement");
    const chiffon = song("La mort du chiffonnier", "la-mort-du-chiffonnier");
    const java = song("La java des scaphandriers", "la-java-des-scaphandriers");
    const hotel = song("L’hôtel borgne", "l-hotel-borgne");
    const ghost = song("Le fantôme de la Tour Eiffel");
    const clio = song("Mam’zelle Clio", "mam-zelle-clio");
    const sing = song("Je chante", "je-chante");
    const revenant = song("Le revenant", "le-revenant");
    const dame = song("La dame au piano", "la-dame-au-piano");
    const novelTitle = "<cite>Pierre, Juliette et l’automate</cite>";
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<p><img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async"></p>';
    const posterPhoto = photo(poster, 960, 1345, "Affiche de Steinlen pour la station thermale de Vernet-les-Bains, au pied du Canigou");
    const recordPhoto = photo(record, 500, 495, "Pochette du 45 tours montrant Trenet qui plane devant la tour Eiffel");
    const novelPhoto = photo(novel, 313, 500, "Couverture bleue du roman de Charles Trenet Pierre, Juliette et l’automate");
    const list = [
      [hotel, 1935], [sing, 1937], [miss, 1938], [clio, 1939], [java, 1939], [revenant, 1970],
      [chiffon, 1973], [dame, 1975], [ghost, 1982], [trenetement, 1994],
    ].map(([title, year]) => "<li>" + title + (year ? " (" + year + ")" : "") + "</li>").join("\n");
    intro = intro
      .replace(/<img\b[^>]*src="\/media\/charles-jeune\.jpg"[^>]*>\s*/i, "")
      .replace(/déguisé en fantôme avec Albert Bausil,/i,
        'déguisé en fantôme avec Albert Bausil à <a href="/articles/56-le-coq-catalan-2-2">Vernet-les-Bains</a>,');
    body = body
      .replace(/Outre l[’']amant de Miss [ÉE]mily, le suicide est présent dans Je chante jusqu[’']à Trenetement, écrit avec Aznavour vers 1994\./i,
        "Outre le destin de l’amant dans " + miss + ", le suicide est présent dans " + trenetement
          + ", écrit et chanté par Charles Aznavour sur une musique de Trenet en <a href=\"https://catalogue.bnf.fr/ark:/12148/cb47526260k\">1994</a>.")
      .replace(/meurent le chiffonnier et les amants en scaphandriers\./i,
        "meurent le chiffonnier de " + chiffon + " et les amants de " + java + ".")
      .replace(/comme dans l[’']Hôtel Borgne/i, "comme dans " + hotel)
      .replace(/dans le film La Route enchantée/i, "dans le film <cite>La Route enchantée</cite>")
      .replace(/Puissant, le Fantôme de la Tour Eiffel sera,/i, "Puissant, le héros de " + ghost + " sera,")
      .replace(/<p>Ces fantômes sont parfois(?:(?!<\/p>)[\s\S])*?<\/p>/i,
        (paragraph) => paragraph + "\n" + recordPhoto)
      .replace(/dans Mam[’']zelle Clio/gi, "dans " + clio)
      .replace(/de Je Chante/gi, "de " + sing)
      .replace(/qu[’']il était le Revenant\./i, "qu’il était lui-même " + revenant + ".")
      .replace(/à Mam[’']zelle Clio/gi, "dans " + clio)
      .replace(/<p>Si son enfance est la source/i, "<h2>Les fantômes de la maison natale</h2>\n<p>Si son enfance est la source")
      .replace("il ne sont pas sous le lit", "ils ne sont pas sous le lit")
      .replace("il sont bel et bien", "ils sont bel et bien")
      .replace(/C[’']est le fantôme d[’']une infirmière ou d[’']une dame qui joue là-haut\./i,
        "C’est le fantôme d’une infirmière ou d’une dame qui joue là-haut, comme dans " + dame + ".")
      .replace(/<p>Enfin, tour à tour joyeuses[^<]*<\/p>/i,
        (paragraph) => paragraph.replace(/Pierre, Juliette et l[’']automate/i, novelTitle) + "\n" + novelPhoto)
      .replace(/<p>\s*<em>Note du webmaster[\s\S]*?<\/p>/i,
        '<h2>Les chansons évoquées par Nicolas Paquin</h2>\n<ul class="olympia-repertoire">\n' + list + "\n</ul>");
    body = presentArticlePhotos(posterPhoto + "\n<h2>Dans les chansons et au cinéma</h2>\n" + body, {
      [poster]: "Affiche de Théophile Alexandre Steinlen pour Vernet-les-Bains, 1896. BnF, Gallica.",
      [record]: "Pochette du 45 tours " + ghost + ", sorti chez CBS en 1982.",
      [novel]: novelTitle + ", roman de Charles Trenet publié chez Robert Laffont en 1983.",
    }, {
      [poster]: ["Reproduction de l’affiche sur Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Vernet-Les-Bains._Pyr%C3%A9n%C3%A9es-orientales._Grand_%C3%A9tablissement_thermal_au_Canigou,_Casino,_Chemins_de_fer_du_Midi_affiche,_Steinlen.jpg"],
      [record]: ["Fiche du 45 tours sur Encyclopédisque", "https://www.encyclopedisque.fr/disque/23532.html"],
    });
  }
  if (id === 84) {
    const coverFile = "notre-dame-album-posthume.png";
    const cathedral = "notre-dame-paris-2005-pouhier.jpg";
    const album = "https://music.apple.com/fr/album/je-nirai-pas-%C3%A0-notre-dame/1295879577";
    const song = (title: string, slug?: string) =>
      '<em class="song-title">' + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + "</em>";
    const titleTrack = song("Je n’irai pas à Notre-Dame");
    const just = song("Juste pour rire");
    const fais = song("Fais ta vie", "fais-ta-vie");
    const tracks = [
      titleTrack, song("Ce soir je viens chez toi"), song("Pardon", "pardon"), song("La tramontane"), song("Les indiens"),
      just + " (version inédite)", song("L’amour, ça s’en vient"), song("Soleil d’octobre", "soleil-d-octobre"),
      fais + " (version parlée)", song("Le visage de l’amour", "le-visage-de-l-amour"), song("Pars si tu veux", "pars-si-tu-veux"),
    ];
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<p><img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async"></p>';
    const coverPhoto = photo(coverFile, 712, 642, "Pochette de l’album posthume, avec Charles Trenet souriant en noir et blanc");
    const cathedralPhoto = photo(cathedral, 594, 795, "Façade ouest de Notre-Dame de Paris photographiée à travers les branches d’un arbre");
    const trackList = '<h2>Les onze titres de l’album</h2>\n<ol class="olympia-repertoire">\n'
      + tracks.map((track) => "<li>" + track + "</li>").join("\n") + "\n</ol>";

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/(?:trenet-notre-dame\.jpg|notre-dame-album-posthume\.png)"[^>]*>\s*/i, "")
      .replace("Nous l’ avons", "Nous l’avons")
      .replace("vontonté", "volonté")
      .replace(/lundi 12 février/i, "lundi 13 février 2006");
    body = body
      .replace("presqu’hilare", "presque hilare")
      .replace("à 89 ans, se permet", "se permet")
      .replace(/Dans <em>\s*Je n[’']irai pas à [ND]otre-Dame\s*<\/em>/i, "Dans " + titleTrack)
      .replace(/(?<=chanter )(?:(?:<a href="\/chansons\/la-mer">)La mer<\/a>|La mer)\s*,/i, song("La mer", "la-mer") + ",")
      .replace(/<p>\s*<em>\s*(«\s*L[’']Eglise n[’']est pas un théâtre[\s\S]*?)<\/em>\s*<\/p>/i,
        (_markup, passage: string) => '<blockquote><p>' + passage.trim() + "</p></blockquote>\n" + cathedralPhoto)
      .replace(/Il s[’']agit de <em>\s*Juste pour rire\s*<\/em>/i, "Il s’agit de " + just)
      .replace(/Avec <em>\s*Fais ta vie\s*<\/em>, Trenet nous livre une version parlée de sa chanson de 1999\./i,
        "Avec " + fais + ', Trenet nous livre une version parlée de la chanson parue sur son <a href="https://music.apple.com/fr/album/fais-ta-vie/1295877689">album de 1995</a>.')
      .replace(/C[’']est dernier voyage/i, "C’est un dernier voyage")
      .replace(/<p>(?:<em(?: class="song-title")?>)?Je n[’']irai pas à [ND]otre-Dame(?:<\/em>)?\s*<br\s*\/?>\s*(?:(?!<\/p>)[\s\S])*?Pars,?\s+si tu veux(?:<\/a>)?(?:<\/em>)?\s*<\/p>/i, trackList);
    body = presentArticlePhotos(coverPhoto + "\n" + body, {
      [coverFile]: "Pochette du disque posthume, paru chez Warner le 13 février 2006.",
      [cathedral]: "La façade de Notre-Dame de Paris en novembre 2005. <a href=\"https://commons.wikimedia.org/wiki/File:Facade_Notre_Dame_de_Paris.jpg\">Photo d’Eric Pouhier, recadrée sur Wikimedia Commons</a> · <a href=\"https://creativecommons.org/licenses/by/2.5/\">CC BY 2.5</a>.",
    }, {
      [coverFile]: ["Consulter l’édition Warner de l’album", album],
    });
  }
  if (id === 85) {
    const avenue = "avenue-charles-trenet-narbonne.jpg";
    const aznavour = "aznavour-trenet.jpg";
    const song = (title: string, slug: string) =>
      '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const mer = song("La mer", "la-mer");
    const boum = song("Boum !", "boum");
    const amours = song("Que reste-t-il de nos amours ?", "que-reste-t-il-de-nos-amours");
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<p><img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async"></p>';
    const avenuePhoto = photo(avenue, 885, 500, "Buste de Charles Trenet et plaque de l’avenue devant sa maison natale à Narbonne");
    const aznavourPhoto = photo(aznavour, 250, 202, "Charles Aznavour et Charles Trenet sourient côte à côte devant un gâteau");

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/trenet-portrait\.jpg"[^>]*>\s*/i, "")
      .replace("Site de Amis", "site des Amis");
    body = body
      .replace(/<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/avenue-charles-trenet-narbonne\.jpg"[^>]*>[\s\S]*?<\/figure>\s*/i, "")
      .replace(/<img\b[^>]*src="\/media\/rue-trenet\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/i, "")
      .replace(/<img\b[^>]*src="\/media\/aznavour-trenet\.jpg"[^>]*>\s*/i, "")
      .replace("chacun de ses quatre derniers albums (dont le posthume) révèlent", "chacun de ses quatre derniers albums (dont le posthume) révèle")
      .replace(/<p>Tout cela est faux\. Trenet durera[^<]*<\/p>/i, (paragraph) => paragraph + "\n" + avenuePhoto)
      .replace(/<p>Alors il faut se tourner/i, "<h2>Les compilations et le reste du répertoire</h2>\n<p>Alors il faut se tourner")
      .replace(/avec, dessus, la Mer,\s*Boum\s*et\s*(?:<em(?: class="song-title")?>\s*)?(?:<a href="\/chansons\/que-reste-t-il-de-nos-amours">)?Que reste-t-il de nos amours\s*\?(?:<\/a>)?(?:\s*<\/em>)?/i,
        "avec, dessus, " + mer + ", " + boum + " et " + amours)
      .replace(/un Frémeau à trente piastres/i, "un Frémeaux à trente piastres")
      .replace(/<p>Reste Aznavour,[^<]*<\/p>/i, (paragraph) => "<h2>Les éditeurs et les ayants droit</h2>\n" + aznavourPhoto + "\n" + paragraph)
      .replace("que son auteur lui-même a laissé", "que son auteur lui-même a laissée");
    body = presentArticlePhotos(body, {
      [avenue]: "L’avenue Charles-Trenet, devant la maison natale du chanteur, à Narbonne.",
      [aznavour]: "Charles Aznavour et Charles Trenet.",
    }, {
      [aznavour]: ["Voir aussi la photo d’Aznavour dans la loge de Trenet en mai 1971", "https://www.ledauphine.com/actualite/2013/05/17/notre-charles-qui-etes-au-ciel"],
    });
    body += "\n<h2>Repères</h2>\n"
      + '<p>Cette chronique a paru en novembre 2007. La <a href="https://aznavourfoundation.org/fr/charles_aznavour/biography">Fondation Aznavour</a> situe en 1992 la reprise des éditions Raoul Breton par Charles Aznavour et Gérard Davoust.</p>\n'
      + '<p>Depuis, Frémeaux &amp; Associés a notamment publié un <a href="/articles/163-l-integrale-volume-16-poesie">seizième volume de son intégrale</a>, consacré aux raretés, aux inédits et aux enregistrements publics.</p>';
  }
  if (id === 86) {
    const first = "sevran-la-vie-sans-lui.png";
    const second = "sevran-des-lendemains-de-fetes.png";
    const third = "sevran-on-dirait-qu-il-va-neiger-poche.webp";
    const song = (title: string, slug?: string) =>
      '<em class="song-title">' + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + "</em>";
    const photo = (name: string, width: number, height: number, title: string) =>
      '<p><img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="Couverture de ' + title
        + ', de Pascal Sevran" loading="lazy" decoding="async"></p>';
    const firstPhoto = photo(first, 400, 650, "La Vie sans lui");
    const secondPhoto = photo(second, 764, 1216, "Des lendemains de fêtes");
    const thirdPhoto = photo(third, 280, 456, "On dirait qu’il va neiger");
    const bookHeading = (title: string, figure: string, date: string) =>
      "<h2><cite>" + title + "</cite></h2>\n" + figure + "\n<h3>" + date + "</h3>";
    const amours = song("Que reste-t-il de nos amours ?", "que-reste-t-il-de-nos-amours");

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/pascal-sevran\.jpg"[^>]*>\s*/i, "")
      .replace(/"\s*La Chance aux Chansons\s*"/i, "<cite>La Chance aux chansons</cite>")
      .replace(/qui offrit à Dalida l[’']une de ses plus belles chansons\s*\(<\/em>\s*Il venait d[’']avoir dix-huit ans\)\./i,
        "qui a cosigné pour Dalida </em>" + song("Il venait d’avoir dix-huit ans") + ".")
      .replace("A fil des pages", "Au fil des pages")
      .replace("François Mitterand", "François Mitterrand")
      .replace("il parle aussi son ami", "il parle aussi de son ami");
    body = body
      .replace(/<img\b[^>]*src="\/media\/(?:la-vie-sans-lui\.jpg|sevran-la-vie-sans-lui\.png|des-lendemains-de-fetes\.jpg|sevran-des-lendemains-de-fetes\.png|on-dirait-qu-il-va-neiger\.jpg)"[^>]*>\s*/gi, "")
      .replace(/<p>\s*<strong>\s*Paris, 17 mai 1999\.\s*<\/strong>\s*<\/p>/i,
        bookHeading("La Vie sans lui", firstPhoto, "Paris, 17 mai 1999"))
      .replace(/<p>\s*<strong>\s*Morterolles, 9 juin 2000\.\s*<\/strong>\s*<\/p>/i,
        bookHeading("Des lendemains de fêtes", secondPhoto, "Morterolles, 9 juin 2000"))
      .replace(/<p>\s*<strong>\s*Morterolles, 24 février 2001\.\s*<\/strong>\s*<\/p>/i,
        bookHeading("On dirait qu’il va neiger", thirdPhoto, "Morterolles, 24 février 2001"))
      .replace(/<p>\s*<strong>\s*((?:Paris, (?:5 juillet|28 septembre) 2000|Morterolles, 25 février 2001))\.\s*<\/strong>\s*<\/p>/gi,
        "<h3>$1</h3>")
      .replace(/<p><em>\s*Extraits de [^<]*?Journal I © Editions Albin Michel S\.A\., 2000<\/em><\/p>/i,
        "<p><small>Extraits de <cite>La Vie sans lui</cite>, journal I © Éditions Albin Michel, 2000.</small></p>")
      .replace(/<p><em>\s*Extraits de [^<]*?Journal II © Editions Albin Michel S\.A\., 2001<\/em><\/p>/i,
        "<p><small>Extraits de <cite>Des lendemains de fêtes</cite>, journal II © Éditions Albin Michel, 2001. Le vers cité dans l’entrée du 9 juin est tiré de " + amours + ".</small></p>")
      .replace(/<p><em>\s*Extraits de [^<]*?Journal III © Editions Albin Michel S\.A\., 2002<\/em><\/p>/i,
        "<p><small>Extraits de <cite>On dirait qu’il va neiger</cite>, journal III © Éditions Albin Michel, 2002.</small></p>")
      .replace(/<em>\s*(?:<a href="\/chansons\/douce-france">)?Douce France(?:<\/a>)?\s*<\/em>/i, song("Douce France", "douce-france"))
      .replace(/<em>\s*(?:<a href="\/chansons\/y-a-d-la-joie">)?Y[’']a d[’']la joie(?:<\/a>)?\s*<\/em>/i, song("Y’a d’la joie", "y-a-d-la-joie"));
    body = presentArticlePhotos(body, {
      [first]: "Premier tome du journal de Pascal Sevran. Couverture de l’édition de poche.",
      [second]: "Deuxième tome du journal. Couverture de l’édition de poche.",
      [third]: "Troisième tome du journal. Couverture de l’édition de poche.",
    }, {
      [first]: ["Voir la notice d’Albin Michel", "https://www.albin-michel.fr/la-vie-sans-lui-9782226113801"],
      [second]: ["Voir la notice d’Albin Michel", "https://www.albin-michel.fr/des-lendemains-de-fetes-9782226121240"],
      [third]: ["Voir la notice d’Albin Michel", "https://www.albin-michel.fr/on-dirait-quil-va-neiger-9782226130686"],
    });
  }
  if (id === 88) {
    const house = "maison-natale-charles-trenet-narbonne.jpg";
    const plaque = "maison-narbonne-plaque.jpg";
    const shutter = "maison-narbonne-volet.jpg";
    const song = '<em class="song-title"><a href="/chansons/maman-ne-vends-pas-la-maison">Maman, ne vends pas la maison</a></em>';
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async">';
    const housePhoto = "<p>" + photo(house, 1080, 1440, "Façade aux volets verts et entrée de la maison natale de Charles Trenet à Narbonne") + "</p>";
    const details = "<p>" + photo(plaque, 240, 184, "Plaque indiquant la naissance de Charles Trenet dans la maison, le 18 mai 1913")
      + photo(shutter, 124, 200, "Un volet vert de la maison natale de Charles Trenet") + "</p>";
    const visit = '<h2>Visiter la maison natale</h2>\n'
      + '<p>13, avenue Charles-Trenet, 11100 Narbonne.</p>\n'
      + '<p><a href="https://www.narbonne.fr/maison-natale-charles-trenet">Horaires et renseignements auprès de la Ville de Narbonne</a><br>'
      + '<a href="https://visites.narbonne.fr/maison-natale-de-charles-trenet/1-site-maison-natale-de-charles-trenet">Réserver une visite</a><br>'
      + '<a href="https://www.audetourisme.com/fr/fiche/narbonne/maison-natale-de-charles-trenet_TFOPCULAR0110000076/">Galerie d’Aude Tourisme</a></p>';
    const verse = (lines: string) => "<blockquote><p>" + lines.trim().replace(/^<br\s*\/?>\s*/i, "") + "</p></blockquote>";
    intro = intro.replace(/<img\b[^>]*src="\/media\/bruno1\.jpg"[^>]*>\s*/i, "")
      .replace("à leurs tours chansons", "à leur tour chansons");

    body = body
      .replace(/^<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/maison-natale-charles-trenet-narbonne\.jpg"[^>]*>[\s\S]*?<\/figure>\s*/i, "")
      .replace(/<img\b[^>]*src="\/media\/maison-narbonne-(?:statue|plaque|volet)\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/gi, "")
      .replace(/<p>(?=<em>\s*«\s*Je reste fidèle)/i, "<h2>La maison dans la chanson</h2>\n<p>")
      .replace("22 ans C’est", "22 ans. C’est")
      .replace(/il lui adresse une chanson\s*:\s*<em>\s*«\s*Maman,?\s+ne vends?\s+pas la maison\s*»\s*<\/em>/i, "il lui adresse une chanson&nbsp;: " + song + ".")
      .replace(/<p><em>\s*(Maman, ne vends pas notre vieille maison[\s\S]*?)<\/em><\/p>/i,
        (_markup, lines: string) => verse(lines.replace(/<a\b[^>]*>([^<]+)<\/a>/gi, "$1"))
          + '\n<p><a href="https://mucem.org/notice/c/209520/">Voir la partition de 1935 conservée au Mucem</a>.</p>')
      .replace(/<p><em>\s*(<br\s*\/?>\s*Y a des souvenirs[^<]*<br\s*\/?>\s*Des parfums[^<]*)<\/em><br\s*\/?>\s*(Les murs eux-mêmes[^<]*)<br\s*\/?>\s*<em>([\s\S]*?)<\/em><\/p>/i,
        (_markup, first: string, prose: string, last: string) => verse(first) + "\n<p>" + prose + "</p>\n" + verse(last))
      .replace(/<p>\s*<strong>Maison Charles Trenet<br(?:(?!<\/p>)[\s\S])*?<\/p>(?:\s*<p><a href="https:\/\/www\.audetourisme\.com\/fr\/fiche\/narbonne\/maison-natale-de-charles-trenet_[^"]+">[^<]*<\/a>\.?<\/p>)?/i,
        details + "\n" + visit)
      .replace(/<p><em>\s*(Elle est si jolie avec ses volets verts,[\s\S]*?)<\/em><\/p>/i,
        (_markup, lines: string) => verse(lines))
      .replace("Ann Allnatt, qui aujourd’hui nous a quitté", "Ann Allnatt, qui nous a quittés");
    body = presentArticlePhotos(housePhoto + "\n" + body, {
      [house]: "La maison natale de Charles Trenet à Narbonne, en 2014. Photo redimensionnée de <a href=\"https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Charles-Trenet.jpg\">Jean-Hugues Roy</a> · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/deed.fr\">CC BY-SA 4.0</a>.",
      [plaque]: "La plaque commémorative près de l’entrée.",
      [shutter]: "L’un des volets verts évoqués dans la chanson.",
    });
  }
  if (id === 89) {
    const institute = "coupole-institut-de-france-zeusupsistos.jpg";
    const singers = "trenet-et-brassens-1961.jpg";
    const song = (title: string, href: string) =>
      '<em class="song-title"><a href="' + href + '">' + title + '</a></em>';
    const photo = (name: string, width: number, height: number, alt: string) =>
      '<p><img src="/media/' + name + '" width="' + width + '" height="' + height + '" alt="' + alt + '" loading="lazy" decoding="async"></p>';
    const openingPhoto = photo(institute, 960, 1440, "Intérieur de la Coupole de l’Institut de France, avec les sièges au pied du dôme");
    const singersPhoto = photo(singers, 1921, 1898, "Portrait en noir et blanc de Charles Trenet et Georges Brassens côte à côte");
    const archive = '<p><a href="https://www.bridgemanimages.com/en/noartistknown/charles-trenet-receives-a-golden-hat-with-marcel-pagnol-and-jean-cocteau-1955-b-w-photo/photograph/asset/1643834">Voir la photo de Trenet avec Marcel Pagnol et Jean Cocteau lors de la remise de son chapeau d’or en 1955</a>.</p>';
    const dabadie = "https://www.academie-francaise.fr/les-immortels/jean-loup-dabadie?election=10-04-2008&amp;fauteuil=19";
    const baisers = song("Les baisers", "https://pierreperret.fr/discographie/paroles/baisers/");
    const trompettes = song("Les trompettes de la renommée", "https://www.paroles.net/georges-brassens/paroles-les-trompettes-de-la-renommee");
    const poets = song("L’âme des poètes", "/chansons/l-ame-des-poetes");
    intro = intro.replace(/<img\b[^>]*src="\/media\/jld\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>\s*<em>\s*<br\s*\/?>/i, "<p><em>");

    body = body
      .replace(/<img\b[^>]*src="\/media\/trenet-brassens\.jpg"[^>]*>\s*/i, "")
      .replace(/<p>\s*<img\b[^>]*src="\/media\/trenet-pagnol-cocteau\.jpg"[^>]*>\s*<\/p>/i, archive)
      .replace(/l[’']élection de Valéry Giscard d[’']Estaing à l[’']Académie française/i,
        'l’<a href="https://www.academie-francaise.fr/actualites/election-de-m-valery-giscard-destaing-f16">élection de Valéry Giscard d’Estaing</a> à l’Académie française')
      .replace("à l'égard cet", "à l’égard de cet")
      .replace(/<p>La preuve\s*\?(?:(?!<\/p>)[\s\S])*?<\/p>/i, (paragraph) => paragraph + "\n" + singersPhoto)
      .replace(/<br\s*\/?>\s*<em>\s*["«]\s*(Au XXe siècle,[\s\S]*?)["»]\s*<\/em><\/p>/i,
        (_markup, passage: string) => "</p>\n<blockquote><p>"
          + passage.trim().replace(/<br\s*\/?>\s*/gi, "</p><p>").replace("Jean-Loup Dabadie", '<a href="' + dabadie + '">Jean-Loup Dabadie</a>')
          + "</p></blockquote>")
      .replace(/<p>Ci-gît Piron/i, "<h2>La postérité du Fou chantant</h2>\n<p>Ci-gît Piron")
      .replace(/que l[’']âme des poètes est immortelle/i, "que " + poets + " est immortelle")
      .replace(/<p>Lucien J\. Heldé<br\s*\/?>\s*Juillet 2008\.<\/p>/i, "<p><em>Lucien J. Heldé</em><br>Juillet 2008.</p>")
      .replace(/<p>Notes\s*:\s*<\/p>\s*((?:<p>[1-6]\s*-\s*(?:(?!<\/p>)[\s\S])*?<\/p>\s*){6})/i,
        (_markup, notes: string) => {
          const content = notes
            .replace(/<a\b[^>]*>Bio de Georgius<\/a>/i, '<a href="https://catalogue.bnf.fr/ark:/12148/cb379552956">Un enregistrement de Georgius à la BnF</a>')
            .replace(/<a\b[^>]*>\(Les trompettes de la renommée\)<\/a>/i, "(" + trompettes + ").")
            .replace(/<a\b[^>]*>Les baisers<\/a>/i, baisers + ".")
            .replace(/Le Passage, Éditions/i, "<cite>Le Passage</cite>, Éditions")
            .replace(/<p>([1-6])\s*-\s*((?:(?!<\/p>)[\s\S])*?)<\/p>/gi, '<li id="note$1">$2</li>');
          return '<h2>Notes</h2>\n<ol>\n' + content.trim() + "\n</ol>";
        });
    body = presentArticlePhotos(openingPhoto + "\n" + body, {
      [institute]: "Sous la Coupole de l’Institut de France, à Paris, en 2023. <a href=\"https://commons.wikimedia.org/wiki/File:Institut_de_France_Int%C3%A9rieur_Coupole.jpg\">Photo de ZeusUpsistos, redimensionnée</a> · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/deed.fr\">CC BY-SA 4.0</a>.",
      [singers]: "Charles Trenet et Georges Brassens en 1961.",
    });
  }
  if (id === 91) {
    const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
    const bookTitle = '<cite>L’Affaire Trenet, bataille pour un héritage</cite>';
    const book = '<img src="/media/affaire-trenet-couverture-jouanneau.jpg" width="400" height="628" alt="Couverture de L’Affaire Trenet, de Julien Jouanneau" loading="lazy" decoding="async" class="article-photo">';
    const group = '<img src="/media/trenetophiles-exposition-paris-2013.jpg" width="580" height="773" alt="Cinq trenetophiles devant l’affiche de l’exposition Le Fou chantant" loading="lazy" decoding="async" class="article-photo">';
    const groupFigure = '<figure class="article-figure">' + group + '<figcaption>Un groupe de trenetophiles à l\'exposition Charles Trenet à Paris, en 2013 : avec Dominic Daussaint et Henri Chenut - Coll. D. Daussaint</figcaption></figure>';

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/jouanneau\.jpg"[^>]*>\s*/, "")
      .replace("Siences Po", "Sciences Po")
      .replace("A son actif", "À son actif")
      .replace(/<em>["«]Confessions d['’]un pigiste["»]<\/em>/, "<cite>Confessions d’un pigiste</cite>")
      .replace(/<em>["«]L['’]Affaire Trenet, Bataille pour un héritage["»]<\/em>/i, bookTitle);
    body = body
      .replace(/<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/trenetophiles-exposition-paris-2013\.jpg"[^>]*>[\s\S]*?<\/figure>\s*/, "")
      .replace(/<img\b[^>]*src="\/media\/(?:affaire-trenet\.gif|affaire-trenet-couverture-jouanneau\.jpg)"[^>]*>\s*/, "")
      .replace(/<p><strong>Extraits de [\s\S]*?Julien Jouanneau[\s\S]*?<\/p>/, () =>
        '<figure class="article-figure">' + book + '</figure>\n<h2>Extraits du livre</h2>\n'
        + '<p><small>Julien Jouanneau, ' + bookTitle
        + ', <a href="https://www.editionsdurocher.fr/product/88118/l-affaire-trenet/">Éditions du Rocher</a>, 2009.</small></p>')
      .replace("la chanson de Charles Aznavour", "la chanson " + song("trenetement", "Trenetement") + " de Charles Aznavour")
      .replace(/<p><em>"(Souvent il faut souffrir[\s\S]*?)"<\/em><\/p>/, "<blockquote><p>$1</p></blockquote>")
      .replace("Souvent a nuit,", "Souvent la nuit,")
      .replace(/<p>(Mais alors, qui sont ces Trenetophiles \?)\s*/, "<h2>Qui sont les Trenetophiles ?</h2>\n<p>$1 ")
      .replace(/ :\s*<em>"(J['’]ai moi-même 18 ans[\s\S]*?)\s*Un autre, encore plus jeune, a 15 ans\s*:\s*<em>"([\s\S]*?)<\/em>\s*<\/em>\s*(<a\b[^>]*href="\/articles\/42-[^>]+>)/,
        (_, first: string, second: string, link: string) => {
          const quote = first.replace(/["«]\s*Ya?['’]?\s+d['’]la joie\s*["»]/i, song("y-a-d-la-joie", "Y’a d’la joie"));
          return '.</p>\n<blockquote><p>' + quote + '</p></blockquote>\n<p>Un autre, encore plus jeune, a 15 ans.</p>\n'
            + '<blockquote><p>' + second + '</p></blockquote>\n<p>' + link;
        })
      .replace(/<p>Un autre stéréotype concernant les Trenetophiles[\s\S]*?<\/p>/,
        (paragraph) => '<h2>Au-delà des échanges en ligne</h2>\n' + paragraph + "\n" + groupFigure);
  }
  if (id === 92) {
    const jacket = '<img src="/media/discographie-integrale-9.jpg" width="815" height="697" alt="Pochette du volume 9 de l’Intégrale Charles Trenet, En avril à Paris (1952–1953)" loading="lazy" decoding="async" class="article-photo">';
    intro = '<figure class="article-figure">' + jacket + '</figure>\n' + intro
      .replace(/<img\b[^>]*src="\/media\/(?:trenet9\.jpg|integrale-vol-9-en-avril-a-paris\.jpg|discographie-integrale-9\.jpg)"[^>]*>\s*/, "")
      .replace(/<p><em>(Le volume[\s\S]*?)<\/em><\/p>/, "<p>$1</p>")
      .replace(/["«]\s*En avril à Paris\s*["»]/, '<em class="song-title"><a href="/chansons/en-avril-a-paris">En avril à Paris</a></em>');

    const sleeve = "disque-helian-trenet.jpg";
    const portrait = "helian-trenet-1953.jpg";
    const archives = '<p><img src="/media/' + sleeve + '" width="200" height="172" alt="Pochette bleue du disque Charles Trenet et Jacques Hélian vous invitent à danser" loading="lazy" decoding="async"> '
      + '<img src="/media/' + portrait + '" width="160" height="191" alt="Jacques Hélian et Charles Trenet côte à côte" loading="lazy" decoding="async"></p>';
    body = body
      .replace(
        /(<p>Parcourons le livret rédigé par Daniel Nevers\s*:<\/p>)(?!\s*<blockquote)\s*([\s\S]*?)\s*(<p><em>Note de Dominic Daussaint[\s\S]*?<\/p>)\s*([\s\S]*?)\s*(<p>Daniel NEVERS<\/p>)/i,
        "$1\n<blockquote class=\"livret-quote\">$2</blockquote>\n$3\n<blockquote class=\"livret-quote\">$4</blockquote>\n$5",
      )
      .replace(/<img\b[^>]*src="\/media\/disque-helian-trenet\.jpg"[^>]*>\s*/, "")
      .replace(/<br\s*\/?>\s*<img\b[^>]*src="\/media\/helian-trenet-1953\.jpg"[^>]*>/, "")
      .replace(/<\/blockquote>\s*(?=<p><em>Note de Dominic Daussaint)/i,
        "</blockquote>\n" + presentArticlePhotos(archives, {}) + "\n")
      .replace(/<em>Charles Trenet et Jacques Hélian vous (?:imitent|invitent) à danser<\/em>/i,
        '<em><a href="https://catalogue.bnf.fr/ark:/12148/cb382634884">Charles Trenet et Jacques Hélian vous invitent à danser</a></em>')
      .replace(/<p>Parcourons le livret rédigé par Daniel Nevers\s*:<\/p>/,
        '<h2>Extraits du livret de Daniel Nevers</h2>')
      .replace(/<p>Daniel NEVERS<\/p>/, '<p><small>Daniel Nevers · <a href="https://www.fremeaux.com/fr/3944-charles-trenet-integrale-vol-9-1952-1953-3448960208925-fa089.html">Livret original chez Frémeaux &amp; Associés</a></small></p>');
  }
  if (id === 93) {
    const song = (title: string, slug?: string) =>
      '<em class="song-title">' + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + '</em>';
    const douceFrance = song("Douce France", "douce-france");
    const portrait = '<img src="/media/carla-bruni-vivement-dimanche-2013.jpg" width="510" height="720" alt="Portrait de Carla Bruni, les lunettes de soleil relevées sur la tête" loading="lazy" decoding="async" class="article-photo">';
    const record = '<img src="/media/douce-france-pochette-pathe.webp" width="600" height="580" alt="Pochette de Douce France, avec une rue de Montmartre et le Sacré-Cœur" loading="lazy" decoding="async" class="article-photo">';
    const score = '<img src="/media/douce-france-gerbeau.jpg" width="679" height="1051" alt="Partition de Douce France avec les portraits de Charles Trenet et de Roland Gerbeau" loading="lazy" decoding="async" class="article-photo">';
    intro = '<p>En février 2011, <i>Midi Libre</i> annonce que Carla Bruni prépare un nouvel album dans un studio parisien. Au programme, une adaptation italienne de ' + douceFrance + ', une chanson de Charles Trenet.</p>';
    body = body
      .replace(/<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/douce-france-pochette-pathe\.webp"[^>]*>[\s\S]*?<\/figure>\s*/, "")
      .replace(/<p>Les Français, qui continuent d['’]aimer les chansons de Charles Trenet,[\s\S]*?<\/p>/,
        '<p>La reprise sort en 2013 sous le titre ' + song("Dolce Francia") + ', sur l’album <cite>Little French Songs</cite>. '
        + '<a href="https://www.youtube.com/watch?v=FgluK8plI3I">Écouter Carla Bruni sur sa chaîne officielle</a>.</p>\n'
        + '<figure class="article-figure">' + portrait + '<figcaption>Carla Bruni à l’enregistrement de <cite>Vivement dimanche</cite>, en septembre 2013. '
        + '<a href="https://commons.wikimedia.org/wiki/File:Carla_Bruni_2013.jpg">Photo de Georges Biard</a> · '
        + '<a href="https://creativecommons.org/licenses/by-sa/3.0/deed.fr">CC BY-SA 3.0</a>.</figcaption></figure>')
      .replace(/<p>C['’]est l['’]occasion de revoir Charles Trenet[\s\S]*?<\/p>/,
        '<figure class="article-figure">' + record + '<figcaption>Pochette de ' + douceFrance + ', Disques Pathé.</figcaption></figure>\n'
        + '<p><a href="https://www.youtube.com/watch?v=snXXOBMlqBU">Voir Charles Trenet interpréter la chanson en 1967, dans les archives de l’INA</a>.</p>')
      .replace(/<p>Le même [«"]\s*Midi Libre\s*[»"] en profite pour publier les conclusions d['’]un sondage BVA/,
        '<h2>Un sondage de 2011</h2>\n<p><i>Midi Libre</i> publie alors les conclusions d’un '
        + '<a href="https://www.bva-xsight.com/wp-content/uploads/2017/02/fichier_les_francais_et_charles_trenetdf4c6.pdf">sondage BVA</a>')
      .replace(/<img\b[^>]*src="\/media\/douce-france\.jpg"[^>]*>\s*/, "")
      .replace(/(<p>Revenons à [\s\S]*?<\/p>)/,
        '<h2>Le témoignage de Roland Gerbeau</h2>\n$1\n<figure class="article-figure">' + score + '</figure>')
      .replace("l'Ocupation", "l’Occupation")
      .replace(/<p><em>["«]\s*(?:\.\.\.|…)\s*([\s\S]*?on enregistrait surtout les très grandes vedettes[\s\S]*?)<\/em><\/p>/,
        (_, testimony: string) => '<blockquote><p>…' + testimony.trim().replace(/["»]\s*$/, "") + '</p></blockquote>')
      .replace(/<p><a\b[^>]*>Lire ici l['’]intégralité de l['’]article du "Midi Libre"<\/a>\.<\/p>\s*$/, "")
      .replace(/<em(?: class="song-title")?><a href="\/chansons\/douce-france">Douce France<\/a><\/em>|<a href="\/chansons\/douce-france">Douce France<\/a>|<em>["«]Douce France[»"]<\/em>|[«"]\s*Douce France\s*[»"]/g, douceFrance)
      .replace(/<em(?: class="song-title")?><a href="\/chansons\/la-mer">La [Mm]er<\/a><\/em>|[«"]\s*La [Mm]er\s*[»"]/g, song("La mer", "la-mer"))
      .replace(/["«]Maréchal, nous voilà\s*![»"]/, song("Maréchal, nous voilà !"))
      .replace(/["«]La Marseillaise[»"]/, song("La Marseillaise"))
      .replace("l'autre camps", "l’autre camp")
      .replace("mâtinée de swing", "mâtiné de swing");
  }
  if (id === 94) {
    const nagui = '<img src="/media/nagui-cannes-2019-joan-hernandez-mir.jpg" width="383" height="522" alt="Nagui au Festival de Cannes en 2019" loading="lazy" decoding="async" class="article-photo">';
    const noel = '<img src="/media/matthieu-noel.jpg" width="99" height="151" alt="Matthieu Noël devant un micro d’Europe 1" loading="lazy" decoding="async" class="article-photo">';
    const naguiFigure = '<figure class="article-figure">' + nagui + '<figcaption>Nagui à Cannes en 2019. '
      + '<a href="https://commons.wikimedia.org/wiki/File:Nagui_Cannes_2019.jpg">Photo de Joan Hernandez Mir</a> · '
      + '<a href="https://creativecommons.org/licenses/by/2.0/deed.fr">CC BY 2.0</a>.</figcaption></figure>';
    const noelFigure = '<figure class="article-figure">' + noel + '<figcaption>Matthieu Noël au micro d’Europe 1.</figcaption></figure>';

    intro = '<p><small>Billet d’opinion publié en février 2012.</small></p>\n' + intro
      .replace(/<img\b[^>]*src="\/media\/bruno1\.jpg"[^>]*>\s*/, "")
      .replace(/dire <em>«\s*on peut aimer ses chansons mais l[’']homme est discutable\s*["»]\s*\(je cite de mémoire\)\./i,
        'dire « on peut aimer ses chansons mais l’homme est discutable » (je cite de mémoire). <em>');
    body = body
      .replace(/<p>\s*<img\b[^>]*src="\/media\/nagui\.jpg"[^>]*>\s*<\/p>/, () => naguiFigure)
      .replace(/<p>\s*<img\b[^>]*src="\/media\/matthieu-noel\.jpg"[^>]*>\s*/, () => '<h2>Matthieu Noël</h2>\n' + noelFigure + "\n<p>")
      .replace(/["«]\s*tout le monde veut prendre sa place\s*["»]/i, "<cite>Tout le monde veut prendre sa place</cite>")
      .replace(/une émission de France 5\s*[«"]\s*Un Soir avec Charles Trenet\s*[»"]/i,
        'une émission de France 5, <cite>Un soir avec… Charles Trenet</cite>')
      .replace(/(<p>Lequel triste sire[\s\S]*?<\/p>)/, "$1\n"
        + '<p><small>France 5 a diffusé cet hommage le 17 février 2011. '
        + '<a href="https://www.fichier-pdf.fr/2011/02/17/ouestfrance-2011-02-17-147-1/">Voir la grille télévisée publiée dans Ouest-France</a>.</small></p>')
      .replace(/(Préparez vos zygomatiques, parce que là c['’]est du lourd\s*!)<br>\s*Matthieu Noël\s*:\s*<em>\s*<br>\s*«\s*([\s\S]*?)\s*»\s*\.?\s*<\/em><\/p>/,
        "$1</p>\n<blockquote><p>$2</p><footer>Matthieu Noël, cité par Bruno Jamin</footer></blockquote>")
      .replace(/<blockquote><p>A quoi/, "<blockquote><p>À quoi")
      .replace("son jardin extraordinaire", 'son <em class="song-title"><a href="/chansons/le-jardin-extraordinaire">jardin extraordinaire</a></em>');
  }
  if (id === 95) {
    const song = (title: string, slug?: string) =>
      '<em class="song-title">' + (slug ? '<a href="/chansons/' + slug + '">' + title + '</a>' : title) + '</em>';
    const programme = '<p><img src="/media/etoile-trenet-1947-1.jpg" width="322" height="429" alt="Couverture manuscrite du programme Chansons et confidences, daté du 28 novembre au 28 décembre 1947" loading="lazy" decoding="async"> '
      + '<img src="/media/etoile-trenet-1947-2.jpg" width="385" height="265" alt="Page intérieure du programme de 1947 avec les titres du récital en deux colonnes" loading="lazy" decoding="async"></p>';
    const roget = '<p><img src="/media/maurice-roget.jpg" width="240" height="310" alt="Portrait de Maurice Roget" loading="lazy" decoding="async"></p>';

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/trenet-cine-revue\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/, "")
      .replace("Elisabeth Duncker, nous", "Elisabeth Duncker nous")
      .replace(/Théâtre de l['’]Etoile/g, "Théâtre de l’Étoile")
      .replace(/["«]\s*Confidentiel\s*[»"]/, "<cite>Confidentiel</cite>")
      .replace(/<p>Le récital au Théâtre de l’Étoile de 1947[\s\S]*?<\/p>/,
        '<p>On retrouve l’enregistrement du Théâtre de l’Étoile dans le '
        + '<a href="https://www.fremeaux.com/fr/537-charles-trenet-integrale-vol-7-1947-1951-3700368474129-fa087.html">volume 7 de l’<cite>Intégrale Charles Trenet</cite></a>'
        + ' chez Frémeaux &amp; Associés, et des extraits dans <cite>La vie en mauve</cite>, paru en 2005.</p>');
    body = body
      .replace(/<p>\s*(?:<img\b[^>]*src="\/media\/maurice-roget\.jpg"[^>]*>\s*)?<strong>A PROPOS DE CHARLES TRENET,?\s*(?:<br\s*\/?>)?\s*<\/strong>\s*<\/p>/i,
        () => '<h2>À propos de Charles Trenet</h2>\n<p><em>Par Maurice Roget</em></p>\n' + presentArticlePhotos(roget, {}))
      .replace(/<p>\s*(?:<img\b[^>]*src="\/media\/etoile-trenet-1947-1\.jpg"[^>]*>\s*)?<strong>CONFIDENTIEL\s*<br\s*\/?>\s*par Charles Trenet\s*<\/strong>\s*<\/p>/i,
        '<h2>Confidentiel</h2>\n<p><em>Par Charles Trenet</em></p>')
      .replace(/<p>\s*<img\b[^>]*src="\/media\/etoile-trenet-1947-2\.jpg"[^>]*>\s*<\/p>\s*/, "")
      .replace(/<em>(?:<a href="\/chansons\/y-a-d-la-joie">)?["«]?\s*Y[’']?a d['’]la joie\s*[»"]?(?:<\/a>)?<\/em>/i, song("Y’a d’la joie", "y-a-d-la-joie"))
      .replace(/<em>Ménilmontant,\s*(?:<a href="\/chansons\/fleur-bleue">)?Fleur bleue(?:<\/a>)?,\s*l['’]inoubliable Polka du roi,\s*Je chante<\/em>/i,
        [song("Ménilmontant", "menilmontant"), song("Fleur bleue", "fleur-bleue"),
          "l’inoubliable " + song("Polka du roi", "la-polka-du-roi"), song("Je chante", "je-chante")].join(", "))
      .replace(/<em>(?:<a href="\/chansons\/la-mer">)?["«]?\s*La [Mm]er\s*[»"]?(?:<\/a>)?<\/em>/, song("La mer", "la-mer"))
      .replace(/<p><strong>NOTA BENE\s*:<\/strong><br>\s*<em>Charles Trenet a dédicacé ce texte à Maurice Roget\s*:<\/em><\/p>\s*<p><strong>LES DOUZE MARCHANDES<\/strong><br>\s*<em>Paroles et musique\s*:\s*Charles Trenet<br>Dédié ["«]A Maurice Roget, amico meo["»]<\/em><\/p>/i,
        '<h2>' + song("Les douze marchandes") + '</h2>\n<p><em>Paroles et musique de Charles Trenet. Dédié « À Maurice Roget, amico meo ».</em></p>');

    body = presentArticlePhotos(programme, {
      "etoile-trenet-1947-1.jpg": "Couverture du programme du Théâtre de l’Étoile.",
      "etoile-trenet-1947-2.jpg": "Le répertoire imprimé dans le programme, avec l’orchestre d’Albert Lasry et les chœurs de René Saint-Paul.",
    }) + "\n" + body;
  }
  if (id === 97) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const portrait = '<img src="/media/raymond-marcillac-1947.png" width="297" height="416" alt="Portrait en noir et blanc de Raymond Marcillac en 1947" loading="lazy" decoding="async" class="article-photo">';
    const belgiumPhotos = '<p><img src="/media/ancienne-belgique-1960.jpg" width="228" height="202" alt="Charles Trenet parle avec des spectateurs autour d’une table" loading="lazy" decoding="async"> '
      + '<img src="/media/bruxelles-1960.jpg" width="215" height="235" alt="Charles Trenet signe des autographes, entouré de spectateurs" loading="lazy" decoding="async"></p>';
    const songs = [
      song("cloches-sonnez", "Cloches, sonnez !"),
      song("menilmontant", "Ménilmontant"),
      song("rome", "Rome"),
      song("fleur-bleue", "Fleur bleue"),
      song("giovanni", "Giovanni"),
    ];
    intro = '<p>Le dimanche 13 mars 1960, Charles Trenet participe à <cite>Sports dimanche</cite>, diffusée de 15 h 30 à 17 h 30. '
      + 'Il y chante ' + songs.join(", ") + ' et une nouvelle composition, ' + song("rien-ne-peut-changer-ma-joie", "Rien ne peut changer ma joie") + '.</p>\n'
      + '<p>Voici des extraits de son entretien avec Raymond Marcillac, recueillis par Jean Séraphin et publiés dans le <cite>Journal des Amis de Charles Trenet</cite> de mars 1960.</p>\n'
      + '<p>Le <a href="https://www.fremeaux.com/fr/7305-charles-trenet-integrale-vol-14-3448960209427-fa094.html">volume 14 de l’<cite>Intégrale Charles Trenet</cite></a> '
      + 'réunit quatre chansons de cette émission enregistrées par Jean Séraphin et conservées dans la collection d’Elisabeth Duncker.</p>';
    const portraitFigure = '<figure class="article-figure">' + portrait
      + '<figcaption>Raymond Marcillac en 1947. <a href="https://commons.wikimedia.org/wiki/File:Identite-RaymondMarcillac-1947.png">Photo de carte de presse</a>, domaine public.</figcaption></figure>';

    body = body
      .replace(/<img\b[^>]*src="\/media\/(?:ancienne-belgique-1960|bruxelles-1960)\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/g, "")
      .replace(/<\/em>(?:>|&gt;)(?=<\/p>)/g, "</em>")
      .replace("vous sous souvenez", "vous vous souvenez")
      .replace("quelques chose de nouveau", "quelque chose de nouveau")
      .replace(/«\s*La mer,\s*qu['’]on voit danser…\s*»/, "« " + song("la-mer", "La mer") + ", qu’on voit danser… »")
      .replace(/\s*\*\)(?=<\/em>)/, ' <sup><a href="#note-1960">1</a></sup>')
      .replace(/<p>\s*\*\)\s*Nous sommes en 1960\s*!\s*<\/p>/, '<p id="note-1960"><small>1. Nous sommes en 1960 !</small></p>')
      .replace(/<p><em>\s*Nota Bene\s*:\s*<br\s*\/?>\s*Les photos qui illustrent cet article[\s\S]*?<\/p>/i, "");
    body = portraitFigure + "\n<h2>L’entretien</h2>\n" + body.trim()
      + '\n<h2>Charles Trenet à Bruxelles</h2>\n<p>Elisabeth Duncker a pris ces deux photos à l’occasion du récital de Charles Trenet à l’Ancienne Belgique, au début de novembre 1960.</p>\n'
      + presentArticlePhotos(belgiumPhotos, {});
  }
  if (id === 98) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const stage = '<p><img src="/media/pernod-brumieres.jpg" width="238" height="212" alt="Deux hommes se serrent la main devant un véhicule de Pernod" loading="lazy" decoding="async"></p>';
    const record = '<p><img src="/media/mouloudji-trenet.jpg" width="224" height="225" alt="Pochette du 45 tours Mouloudji chante Charles Trenet" loading="lazy" decoding="async"></p>';
    const journal = '<p><img src="/media/journal-amis-trenet.jpg" width="200" height="226" alt="Dessin et inscription manuscrite du Journal des Amis de Charles Trenet" loading="lazy" decoding="async"></p>';
    const tour = '<p><img src="/media/trenet-geminiani.jpg" width="271" height="186" alt="Charles Trenet et Raphaël Géminiani au milieu du public" loading="lazy" decoding="async"> '
      + '<img src="/media/geminiani-brest-tour-de-france-1952.jpg" width="920" height="1057" alt="Raphaël Géminiani en tenue de coureur au départ du Tour de France 1952 à Brest" loading="lazy" decoding="async"></p>';

    intro = intro
      .replace(/<p>\s*<img\b[^>]*src="\/media\/cocteaublanc2\.jpg"[^>]*>\s*<\/p>\s*/, "")
      .replace(/["«]\s*Les Trois Roses\s*["»]/i, song("les-trois-roses", "Les trois roses"));
    body = body
      .replace(/<p>\s*<img\b[^>]*src="\/media\/(?:pernod-brumieres|journal-amis-trenet)\.jpg"[^>]*>\s*<\/p>\s*/g, "")
      .replace(/<img\b[^>]*src="\/media\/(?:mouloudji-trenet|trenet-geminiani)\.jpg"[^>]*>\s*/g, "")
      .replace(/(Voici Charles Trenet\s*!)\s*"(?=<\/p>)/, "$1 »")
      .replace("une excellent excuse", "une excellente excuse")
      .replace("je lui adressai la parole, Il", "je lui adressai la parole. Il")
      .replace(/<p>J['’]étais, à l['’]époque, responsable[\s\S]*?<\/p>/, (paragraph) =>
        '<h2>Sur les routes du Tour</h2>\n' + paragraph + "\n"
        + presentArticlePhotos(stage, { "pernod-brumieres.jpg": "Un véhicule de Pernod, évoqué par Gérard Brumières dans son récit." }))
      .replace(/<em(?: class="song-title")?>(?:<a href="\/chansons\/du-soir-au-lendemain">)?Du soir au lendemain(?:<\/a>)?<\/em>|["«]\s*Du soir au lendemain\s*[»"]/i,
        song("du-soir-au-lendemain", "Du soir au lendemain"))
      .replace(/<em(?: class="song-title")?>(?:<a href="\/chansons\/c-est-le-rhone-qui-ronronne">)?C['’]est le Rhône qui ronronne(?:<\/a>)?<\/em>|["«]\s*C['’]est le Rhône qui ronronne\s*[»"]/i,
        song("c-est-le-rhone-qui-ronronne", "C’est le Rhône qui ronronne"))
      .replace(/(<p>Le soir, après le spectacle,[\s\S]*?<\/p>)/, (_, paragraph: string) =>
        paragraph + "\n" + presentArticlePhotos(record, {
          "mouloudji-trenet.jpg": "Le 45 tours <cite>Mouloudji chante Charles Trenet</cite>, Philips, 1956.",
        }, {
          "mouloudji-trenet.jpg": ["Voir les titres et les crédits du disque", "https://www.encyclopedisque.fr/disque/10666.html"],
        }))
      .replace(/(<p><em>\s*Texte paru dans le Numéro Spécial[\s\S]*?<\/p>)/i, (_, paragraph: string) =>
        paragraph + "\n" + presentArticlePhotos(journal, {}))
      .replace(/<p>\s*<strong>TOUR DE FRANCE<\/strong>\s*<\/p>/i,
        () => '<h2>' + song("tour-de-france", "Tour de France") + '</h2>\n' + presentArticlePhotos(tour, {
          "trenet-geminiani.jpg": "Charles Trenet avec Raphaël Géminiani.",
          "geminiani-brest-tour-de-france-1952.jpg": "Raphaël Géminiani au départ du Tour de France 1952, à Brest. Photographe anonyme, domaine public.",
        }, {
          "geminiani-brest-tour-de-france-1952.jpg": ["But-Club – Le Miroir des sports, 30 juin 1952, sur Gallica", "https://gallica.bnf.fr/ark:/12148/bpt6k5179202g/f2.item"],
        }))
      .replace(/De la Mer aux Pyrénées/, "De " + song("la-mer", "la mer") + " aux Pyrénées")
      .replace(/Pour enfin revoir Paris/, "Pour enfin " + song("revoir-paris", "revoir Paris"))
      .replace(/<p><em>Une chanson inédite de Charles Trenet<\/em><br>\s*([\s\S]*?)<\/p>/i,
        '<p><em>Une chanson inédite de Charles Trenet</em></p>\n<blockquote class="song-excerpt"><p>$1</p></blockquote>')
      .replace(/<p>Juillet 1952\s*<br>\s*Paru dans l['’]Equipe en juillet 1983\.<\/p>/i,
        '<p><small>Juillet 1952. Paru dans <cite>L’Équipe</cite> en juillet 1983.</small></p>');
  }
  if (id === 100) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const headings = [
      ["Nous nous trouvons à Gabarret", "Les Landes et la tournée"],
      ["Parlons du travail", "Le métier et le public"],
      ["Parlons de vos chansons", "Écrire des chansons"],
      ["Parlons maintenant de la jeune génération", "Les yé-yé et la chanson"],
    ];
    const repertoire: [string, string][] = [
      ["rachel-dans-ta-maison", "Rachel dans ta maison"],
      ["ma-philosophie", "Ma philosophie"],
      ["chante-le-vent", "Chante le vent"],
      ["la-cigale-et-la-fourmi", "La cigale et la fourmi"],
      ["ou-sont-ils-donc", "Où sont-ils donc ?"],
      ["kangourou", "Kangourou"],
      ["demain-c-est-la-fin-du-monde", "Demain c’est la fin du monde"],
      ["l-ame-des-poetes", "L’âme des poètes"],
      ["la-tarentelle-de-caruso", "La tarentelle de Caruso"],
      ["a-la-porte-du-garage", "À la porte du garage"],
      ["boum", "Boum !"],
      ["la-mer", "La mer"],
      ["y-a-d-la-joie", "Y’a d’la joie"],
      ["douce-france", "Douce France"],
      ["la-jolie-sardane", "La jolie sardane"],
      ["je-chante", "Je chante"],
    ];
    const postcard = '<p><img style="clip-path:inset(10% 0 3% 0)" src="/media/gabarret-rue-de-la-poste.jpg" width="1602" height="1046" alt="Carte postale sépia représentant la rue de la Poste à Gabarret, avec des habitants devant leurs maisons" loading="lazy" decoding="async"></p>';
    const sign = '<p><img src="/media/panneau-gabarret.webp" width="1024" height="1024" alt="Panneau d’entrée de Gabarret entouré de suspensions fleuries" loading="lazy" decoding="async"></p>';
    const presenter = '<p><img style="clip-path:inset(1.19% 0 10.71% 0)" src="/media/christian-brincourt.jpg" width="147" height="168" alt="Portrait de Christian Brincourt, journaliste à Radio-Luxembourg lors de l’entretien" loading="lazy" decoding="async"></p>';
    const deauville = '<p><img style="clip-path:inset(0 0 10.47% 0)" src="/media/trenet-deauville-1966.jpg" width="196" height="258" alt="Charles Trenet devant une voiture à Deauville en 1966, photo d’Elisabeth Duncker" loading="lazy" decoding="async"></p>';
    const portraits = '<p><img src="/media/salut-les-copains.jpg" width="276" height="183" alt="Photo de groupe des chanteurs de Salut les copains" loading="lazy" decoding="async"> '
      + '<img style="clip-path:inset(0 0 9.63% 0)" src="/media/jean-claude-pascal-dalida-trenet-bobino.jpg" width="270" height="187" alt="Jean-Claude Pascal, Dalida et Charles Trenet à Bobino" loading="lazy" decoding="async"></p>';

    const dialogueStart = intro.search(/<p><em>\s*-\s*Bonjour Charles Trenet/);
    if (dialogueStart >= 0) {
      body = intro.slice(dialogueStart).trim() + "\n" + body;
      intro = intro.slice(0, dialogueStart).trim();
    }
    intro = intro
      .replace(/<img\b[^>]*src="\/media\/trenet-radio-luxembourg\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/, "")
      .replace(/["«]\s*Le Tour de France de la Chanson\s*["»]/i, "<cite>Le Tour de France de la chanson</cite>");
    body = body
      .replace(/<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/panneau-gabarret\.webp"[^>]*>[\s\S]*?<\/figure>\s*/, "")
      .replace(/<p>\s*<img\b[^>]*src="\/media\/radio-1960\.jpg"[^>]*>\s*<\/p>\s*/, "")
      .replace(/<img\b[^>]*src="\/media\/(?:christian-brincourt|gabarret-1960|trenet-deauville-1966|salut-les-copains)\.jpg"[^>]*>\s*/g, "")
      .replace(/<br\s*\/?>\s*<img\b[^>]*src="\/media\/jean-claude-pascal-dalida-trenet-bobino\.jpg"[^>]*>\s*/, "")
      .replace(/<p>- Certainement\. Il y a un grand charme dans les Landes\.[\s\S]*?<\/p>/, (paragraph) =>
        paragraph + "\n" + presentArticlePhotos(sign, { "panneau-gabarret.webp": "À l’entrée de Gabarret, dans les Landes." }))
      .replace(/<p>- L['’]été maintenant,[\s\S]*?<\/p>/, (paragraph) =>
        paragraph + "\n" + presentArticlePhotos(deauville, {
          "trenet-deauville-1966.jpg": "Charles Trenet à Deauville en 1966. Photo d’Elisabeth Duncker.",
        }))
      .replace(/<p>- Voilà\. Dans la chanson je suis très sévère[\s\S]*?<\/p>/, (paragraph) =>
        paragraph + "\n" + presentArticlePhotos(portraits, {
          "salut-les-copains.jpg": "Les chanteurs de la génération yé-yé réunis pour <cite>Salut les copains</cite>.",
          "jean-claude-pascal-dalida-trenet-bobino.jpg": "Jean-Claude Pascal, Dalida et Charles Trenet à Bobino.",
        }))
      .replace(/[«"]\s*Narbonne mon amie\s*[»"]/g, song("narbonne-mon-amie", "Narbonne mon amie"))
      .replace(/[«"]\s*La mer\s*[»"]/g, song("la-mer", "La mer"))
      .replace(/[«"]\s*Mes jeunes années\s*[»"]/g, song("mes-jeunes-annees", "Mes jeunes années"))
      .replace(/[«"]\s*L['’]âme des poètes\s*[»"]/g, song("l-ame-des-poetes", "L’âme des poètes"))
      .replace(/Vous qui avez toujours chanté la joie, Mes jeunes années,[\s\S]*?, etc\.<\/em>/, () =>
        'Vous qui avez toujours chanté la joie, </em>' + song("mes-jeunes-annees", "Mes jeunes années") + ", "
        + song("y-a-d-la-joie", "Y’a d’la joie") + ", " + song("boum", "Boum !") + "<em>, etc.</em>")
      .replace(/<p><em>\s*Chansons interprétées\s*:[\s\S]*?<\/p>/i, () =>
        '<h2>Les chansons du récital</h2>\n<ul class="gabarret-repertoire">\n'
        + repertoire.map(([slug, title]) => "<li>" + song(slug, title) + "</li>").join("\n") + "\n</ul>");
    for (const [question, heading] of headings) {
      body = body.replace("<p><em>- " + question, "<h2>" + heading + "</h2>\n<p><em>- " + question);
    }
    body = presentArticlePhotos(postcard, {
      "gabarret-rue-de-la-poste.jpg": "La rue de la Poste à Gabarret au début du XXe siècle, cliché Flautiaux.",
    }, {
      "gabarret-rue-de-la-poste.jpg": ["Wikimedia Commons · domaine public", "https://commons.wikimedia.org/wiki/File:Gabarret_(Landes)_-_rue_de_la_Poste.jpg"],
    }) + "\n<h2>L’entretien avec Christian Brincourt</h2>\n" + presentArticlePhotos(presenter, {
      "christian-brincourt.jpg": "Christian Brincourt, qui mène l’entretien.",
    }) + "\n" + body;
  }
  if (id === 101) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const joie = song("y-a-d-la-joie", "Y’a d’la joie");
    const polka = song("la-polka-du-roi", "La polka du roi");
    const sections: [RegExp, string, string][] = [
      [/SUR LE FOU CHANTANT/i, "Le Fou chantant", "le-fou-chantant"],
      [/SUR SON 1(?:<sup>)?er(?:<\/sup>)? CONTRAT CHEZ COLUMBIA/i, "Son premier contrat chez Columbia", "columbia"],
      [/SUIS-JE UN HOMME D['’]AFFAIRES\s*\?/i, "Suis-je un homme d’affaires ?", "homme-d-affaires"],
      [/SUR\s+(?:["«]\s*)?(?:<em[^>]*><a[^>]*>)?Y[’']?\s*A\s+D['’]LA\s+JOIE(?:<\/a><\/em>)?\s*!?\s*["»]?/i, "Sur " + joie, "y-a-d-la-joie"],
      [/SUR MAX JACOB/i, "Max Jacob", "max-jacob"],
      [/LA CHANSON,\s*UN ART MINEUR\s*\?/i, "La chanson, un art mineur ?", "la-chanson"],
      [/MON PUBLIC ET LA JEUNESSE/i, "Mon public et la jeunesse", "mon-public"],
      [/CLIN D['’]OEIL EN GUISE DE CONCLUSION/i, "Clin d’œil en guise de conclusion", "conclusion"],
    ];
    const columbia = '<p><img src="/media/disques-columbia.jpg" width="178" height="177" alt="Pochette de disque Columbia avec un disque visible au centre" loading="lazy" decoding="async"></p>';
    const chevalier = '<p><img src="/media/maurice-chevalier-casino-1937.jpg" width="960" height="1285" style="clip-path:inset(2% 3% 8% 10%)" alt="Maurice Chevalier en costume, sur la scène du Casino de Paris en 1937" loading="lazy" decoding="async"> '
      + '<img src="/media/maurice-chevalier.jpg" width="174" height="270" alt="Partition illustrée de Y’a d’la joie, avec le portrait de Maurice Chevalier" loading="lazy" decoding="async"></p>';
    const jacob = '<p><img src="/media/max-jacob-van-vechten-1934.jpg" width="640" height="512" style="clip-path:inset(1.6% 1.7% 1.6% 1.6%)" alt="Portrait en noir et blanc de Max Jacob" loading="lazy" decoding="async"></p>';
    const rose = '<p><img src="/media/cabaret-la-rose-rouge.jpg" width="1920" height="1507" style="clip-path:inset(2.5% 3.6% 3.5% 1.9%)" alt="Un groupe de personnes devant l’enseigne du cabaret La Rose Rouge" loading="lazy" decoding="async"></p>';
    const trenet = '<p><img src="/media/scheveningen-02-1961.jpg" width="160" height="164" style="clip-path:inset(0 0 7.93% 0)" alt="Charles Trenet debout devant une voiture à Scheveningen en 1961" loading="lazy" decoding="async"></p>';

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/scheveningen-1961\.jpg"[^>]*>\s*/, "")
      .replace("Sur EUROPE N°1", "Sur Europe n°1")
      .replace(/["«]Journal du Club de Amis de Charles Trenet["»]/, "<cite>Journal du Club des Amis de Charles Trenet</cite>")
      .replace(/<p>Voici les thèmes évoqués ci-après[\s\S]*?<\/p>/, () =>
        '<p><a href="https://www.europe1.fr/emissions/70-ans-deurope-1/emission-quand-les-vedettes-semparaient-seules-de-lantenne-deurope-1-300118">Écouter un extrait d’archive présenté par Europe 1</a>. '
        + 'Le <a href="https://www.fremeaux.com/fr/7737-integrale-charles-trenet-volume-15-3448960209526-fa095.html">volume 15 de l’<cite>Intégrale Charles Trenet</cite></a> comprend également des extraits de l’émission.</p>\n'
        + '<nav class="roman-sommaire" aria-label="Sommaire de l’article"><ul>'
        + sections.map(([, title, id]) => '<li><a href="#' + id + '">' + (id === "y-a-d-la-joie" ? "Sur <em>Y’a d’la joie</em>" : title) + '</a></li>').join("\n") + '</ul></nav>');
    body = body
      .replace(/<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/cabaret-la-rose-rouge\.jpg"[^>]*>[\s\S]*?<\/figure>\s*/, "")
      .replace(/<img\b[^>]*src="\/media\/(?:disques-columbia|maurice-chevalier|max-jacob|scheveningen-02-1961)\.jpg"[^>]*>\s*/g, "");
    for (const [heading, title, id] of sections) {
      body = body.replace(/<p><strong>\s*([\s\S]*?)\s*<\/strong>\s*(<br\s*\/?>\s*|<\/p>)/gi,
        (paragraph, name: string, boundary: string) => heading.test(name)
          ? '<h2 id="' + id + '">' + title + '</h2>\n' + (boundary.startsWith("<br") ? "<p>" : "")
          : paragraph);
    }
    body = body
      .replace(/<p>Ce rendez-vous, nous l['’]avons attendu[\s\S]*?<\/p>/, (paragraph) =>
        paragraph + "\n" + presentArticlePhotos(columbia, { "disques-columbia.jpg": "Pochette d’un disque Columbia." }))
      .replace(/<p>Il faut vous dire que mon éditeur Raoul Breton[\s\S]*?<\/p>/, (paragraph) =>
        paragraph + "\n" + presentArticlePhotos(chevalier, {
          "maurice-chevalier-casino-1937.jpg": "Maurice Chevalier au Casino de Paris en 1937.",
          "maurice-chevalier.jpg": "Partition publiée aux éditions Raoul Breton.",
        }, {
          "maurice-chevalier-casino-1937.jpg": ["Agence Meurisse, BnF · Gallica", "https://gallica.bnf.fr/ark:/12148/btv1b9026677b.item"],
        }))
      .replace(/(<h2 id="max-jacob">[^<]*<\/h2>)/, (_, heading: string) =>
        heading + "\n" + presentArticlePhotos(jacob, { "max-jacob-van-vechten-1934.jpg": "Max Jacob en 1934." }, {
          "max-jacob-van-vechten-1934.jpg": ["Photo de Carl Van Vechten · Library of Congress", "https://www.loc.gov/pictures/item/2004663085/"],
        }))
      .replace(/<p>Pour les jeunes, le fou-chantant n['’]existe plus[\s\S]*?<\/p>/, (paragraph) =>
        paragraph + "\n" + presentArticlePhotos(rose, { "cabaret-la-rose-rouge.jpg": "La façade du cabaret La Rose Rouge, à Paris." }))
      .replace(/(<h2 id="conclusion">[^<]*<\/h2>)/, (_, heading: string) =>
        heading + "\n" + presentArticlePhotos(trenet, { "scheveningen-02-1961.jpg": "Charles Trenet à Scheveningen en 1961. Photo d’Elisabeth Duncker." }))
      .replace(/(j['’]ai composé |prenez |Avant de créer |je chante toujours )Y[’']?\s*a\s+d['’]la joie/gi, "$1" + joie)
      .replace(/C['’]est pour lui que j['’]ai composé la Polka du roi/i, "C’est pour lui que j’ai composé " + polka)
      .replace(/(Sans un accident de taxi, |en quelque sorte, |j['’]ai composé )la Polka du roi/gi, "$1" + polka)
      .replace(/[«"]\s*Il existe encore des bergères\s*[»"]/i, '<em class="song-title">Il existe encore des bergères</em>')
      .replace(/[«"]\s*Les feuilles mortes\s*[»"]/i, '<em class="song-title">Les feuilles mortes</em>')
      .replace(/Ils fredonnent J['’]ai ta main/i, "Ils fredonnent " + song("j-ai-ta-main", "J’ai ta main"))
      .replace(/soutenait à son père que Mam['’]?zelle Clio/i, "soutenait à son père que " + song("mam-zelle-clio", "Mam’zelle Clio"))
      .replace("C’est la vie qui va, les souvenirs", "C’est " + song("la-vie-qui-va", "la vie qui va") + ", les souvenirs")
      .replace("les angoisses à la porte du garage", "les angoisses " + song("a-la-porte-du-garage", "à la porte du garage"))
      .replace(/(«\s*Les elfes, divinités de la nuit, les elfes couchent dans mon lit\.\s*»)/, "$1 <small>(extrait de " + song("je-chante", "Je chante") + ")</small>")
      .replace(/[«"]\s*source bleue\s*[»"]/i, song("source-bleue", "Source bleue"));
  }
  if (id === 102) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const postcard = '<p><img src="/media/ile-d-amour-carte-postale-1911.jpg" width="1645" height="1054" style="clip-path:inset(27.2% 0 0 0)" alt="Carte postale ancienne montrant une barque sur la Marne près de l’Île d’Amour" loading="lazy" decoding="async"></p>';
    const river = '<p><img src="/media/marne.jpg" width="259" height="195" alt="Fleurs roses sur la berge de la Marne" loading="lazy" decoding="async"></p>';
    const house = '<p><img src="/media/villa-medicis.jpg" width="550" height="371" alt="Maison de Charles Trenet, visible derrière son portail et des arbres" loading="lazy" decoding="async"></p>';
    const statues = '<p><img src="/media/ile-d-amour-statue-la-varenne.jpg" width="1100" height="1467" alt="Statue de deux amoureux vus de dos, face à la Marne" loading="lazy" decoding="async"> '
      + '<img src="/media/statue-varenne1.jpg" width="500" height="333" alt="Statue de l’Île d’Amour avec, à l’arrière-plan, le quai sous la neige" loading="lazy" decoding="async"></p>';
    const street = '<p><img src="/media/rue-saint-paulin-2.jpg" width="440" height="480" alt="Plaque de la rue Saint-Paulin à côté d’un portail de La Varenne" loading="lazy" decoding="async"></p>';

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/trenet-1950\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/, "")
      .replace("après midi", "après-midi")
      .replace("les bords de La Marne", "les bords de la Marne");
    body = body
      .replace(/<figure\b[^>]*>\s*<img\b[^>]*src="\/media\/(?:ile-d-amour-carte-postale-1911|ile-d-amour-statue-la-varenne)\.jpg"[^>]*>[\s\S]*?<\/figure>\s*/g, "")
      .replace(/<p>\s*<img\b[^>]*src="\/media\/rue-saint-paulin\.jpg"[^>]*>\s*<\/p>\s*/, "")
      .replace(/<img\b[^>]*src="\/media\/(?:marne|statue2|villa-medicis|statue-varenne1)\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/g, "")
      .replace(/(<p>Tiens, mais là,[\s\S]*?Île d['’]Amour que je vois\s*!)\s*(<\/p>|<br\s*\/?>\s*)/,
        (_, paragraph: string, boundary: string) => paragraph + "</p>\n" + presentArticlePhotos(postcard, {
          "ile-d-amour-carte-postale-1911.jpg": "Les bords de la Marne et l’Île d’Amour à La Varenne-Chennevières. Carte postale de 1911, E. M., nº 579.",
        }) + "\n" + presentArticlePhotos(river, { "marne.jpg": "La végétation au bord de la Marne." }) + "\n"
        + (boundary.startsWith("<br") ? "<p>" : ""))
      .replace(/<p>Et puis voilà une jolie maison de banlieue[\s\S]*?posé[e]? là en l['’]honneur du poète et fou chantant\.\s*(?:<br\s*\/?>\s*)?<\/p>/i,
        (paragraph) => '<h2>La maison de Charles Trenet</h2>\n'
        + paragraph.replace("celle ou la maman", "celle où la maman").replace("dit il dans", "dit-il dans")
          .replace(/["«]\s*Revoir Paris\s*[»"]/i, song("revoir-paris", "Revoir Paris")) + "\n"
        + presentArticlePhotos(house, { "villa-medicis.jpg": "L’ancienne maison de Charles Trenet, quai Winston-Churchill." }, {
          "villa-medicis.jpg": ["Les villas du quai Winston-Churchill", "https://www.tourisme-seine-et-marne.fr/culture-et-patrimoine-du-cote-de-vaires-sur-marne/7819597-quai-winston-churchill-ses-villas-bords-marne/"],
        }))
      .replace(/(<p>Cette maison, c['’]est Jean Cocteau[\s\S]*?<\/p>)/, (_, paragraph: string) =>
        paragraph + "\n<h2>La sculpture de l’Île d’Amour</h2>\n" + presentArticlePhotos(statues, {
          "ile-d-amour-statue-la-varenne.jpg": "La sculpture de l’Île d’Amour, hommage à Charles Trenet.",
          "statue-varenne1.jpg": "Le quai et la sculpture sous la neige.",
        }, {
          "ile-d-amour-statue-la-varenne.jpg": ["Voir la notice de la sculpture", "https://www.tourisme-seine-et-marne.fr/culture-et-patrimoine-du-cote-de-vaires-sur-marne/7817349-l-ile-amour-hommage-charles-trenet/"],
        }))
      .replace(/<p>En s['’]éloignant,[\s\S]*?<\/p>/, (paragraph) =>
        "<h2>Rue Saint-Paulin</h2>\n" + paragraph
          .replace("rue Saint Paulin", "rue Saint-Paulin")
          .replace(/Rappelez vous le kangourou qui saute le mur car il s['’]ennuyait\s*\.{3}/,
            "Rappelez-vous " + song("kangourou", "Kangourou") + " et ce kangourou qui saute le mur parce qu’il s’ennuyait…")
        + "\n" + presentArticlePhotos(street, { "rue-saint-paulin-2.jpg": "La rue Saint-Paulin, évoquée dans la chanson." }));
  }
  if (id === 103) {
    const dedication = '<img src="/media/dedicace-jean-seraphin.jpg" width="658" height="600" alt="Dédicace manuscrite de Charles Trenet à Jean Séraphin sur le coffret Toutes mes chansons" loading="lazy" decoding="async">';
    const chapters: [RegExp, string, string][] = [
      [/STUDIO PATH[EÉ] A BOULOGNE,\s*LE 17 NOVEMBRE 1964/i, "Studio Pathé à Boulogne, le 17 novembre 1964", "seance-novembre"],
      [/STUDIO PATH[EÉ] A BOULOGNE,\s*LES 29 ET 31 D[EÉ]CEMBRE 1964/i, "Studio Pathé à Boulogne, les 29 et 31 décembre 1964", "seances-decembre"],
      [/FRANCE[- ]INTER,\s*[EÉ]MISSION\s*[«"]\s*FAITES COMME CHEZ VOUS\s*[»"]\s*DU 14 MAI 1968/i, "France Inter, le 14 mai 1968", "entretien"],
      [/LE MOT DE LA FIN DE JEAN S[EÉ]RAPHIN/i, "Le mot de la fin de Jean Séraphin", "mot-de-la-fin"],
    ];
    intro = intro
      .replace(/<img\b[^>]*src="\/media\/trenet-1960\.jpg"[^>]*>\s*/, "")
      .replace(/<p>Notre reportage se déroule en 3 temps\s*:[\s\S]*?<\/p>/, () =>
        '<nav class="sessions-sommaire" aria-label="Sommaire de l’article"><ul>'
        + chapters.map(([, title, id]) => '<li><a href="#' + id + '">' + title + '</a></li>').join("\n") + '</ul></nav>');
    body = body
      .replace(/<p>\s*(<img\b[^>]*src="\/media\/(?:jean-seraphin|claude-chebel)\.jpg"[^>]*>)\s*(<strong>[^<]+<\/strong><br\s*\/?>\s*<em>[\s\S]*?<\/em><\/p>)/gi,
        "<p>$2\n<p>$1</p>")
      .replace(/<p>((?:(?!<\/p>)[\s\S])*?)(?:<br\s*\/?>\s*)?(<img\b[^>]*src="\/media\/coffret-33tours\.jpg"[^>]*>)\s*<\/p>\s*(<p><em>Quelques mois auparavant[\s\S]*?<\/p>)/,
        (_, before: string, pressRelease: string, paragraph: string) =>
          '<p>' + before.trimEnd() + '</p>\n' + paragraph + "\n<p>" + pressRelease + " " + dedication + "</p>")
      .replace(/(les 14 titres manquants sont\s*:\s*)([\s\S]*?)\s*\.<\/p>/i,
        (_, lead: string, list: string) => {
          const tracks = list.split(/\s+–\s+|\s+-\s+|(?<=Les soldats)-\s+/);
          return lead.trimEnd().replace(/les 14 titres manquants sont\s*:$/i, "voici les 14 titres manquants.") + '</p>\n<ul class="sessions-titres">\n'
            + tracks.map((title) => "<li>" + title.trim() + "</li>").join("\n") + "\n</ul>";
        });
    for (const [pattern, title, id] of chapters) {
      body = body.replace(/<p>\s*<strong>([^<]+)<\/strong>\s*(?:<br\s*\/?>\s*)?/gi,
        (paragraph, heading: string) => pattern.test(heading) ? '<h2 id="' + id + '">' + title + '</h2>\n<p>' : paragraph);
    }
    body = presentArticlePhotos(body, {
      "jean-seraphin.jpg": "Jean Séraphin, auteur de ce témoignage.",
      "epiciere-45t.jpg": "Le 45 tours Columbia paru en 1965. La pochette montre Charles Trenet en studio.",
      "coffret-33tours.jpg": "Le bulletin de Pathé-Marconi annonce le coffret de treize disques en décembre 1964.",
      "dedicace-jean-seraphin.jpg": "Le coffret Toutes mes chansons, dédicacé à Jean Séraphin.",
      "henri-chenut.jpg": "Photographie d’archive accompagnant le témoignage d’Henri Chenut.",
      "chansons-sans-epoque.jpg": "Pochette du 33 tours Chansons sans époque, Columbia, 1968.",
      "claude-chebel.jpg": "Claude Chebel, qui mène l’entretien sur France Inter.",
      "raoul-breton.jpg": "Papier à en-tête des éditions Raoul Breton, évoqué par Charles Trenet.",
      "preface-chansons-sans-epoque.jpg": "Préface manuscrite de Charles Trenet pour le disque Chansons sans époque.",
    }, {
      "epiciere-45t.jpg": ["Notice du 45 tours à la BnF", "https://catalogue.bnf.fr/ark:/12148/cb37829542m"],
      "chansons-sans-epoque.jpg": ["Notice du 33 tours à la BnF", "https://catalogue.bnf.fr/ark:/12148/cb37834806k"],
    });
  }
  if (id === 104) {
    const song = '<em class="song-title"><a href="/chansons/la-maison-du-poete">La maison du poète</a></em>';
    const score = '<p><img src="/media/maison-du-poete-partition-1956.jpg" width="415" height="593" alt="Première page de la partition de La maison du poète, avec la mélodie, les accords et les paroles" loading="lazy" decoding="async"></p>';
    const houses = '<p><img src="/media/villa-medicis-2.jpg" width="550" height="371" alt="Façade et balcon visibles derrière le portail du 91 quai Winston-Churchill" loading="lazy" decoding="async"> '
      + '<img src="/media/villa-medicis-varenne.jpg" width="250" height="223" alt="Vue de la rue et de la façade d’une des maisons de l’ancienne propriété" loading="lazy" decoding="async"></p>';
    const river = '<p><img src="/media/quai-marne-la-varenne.jpg" width="500" height="436" alt="La Marne et la balustrade rouge qui longe le quai" loading="lazy" decoding="async"> '
      + '<img src="/media/quai.jpg" width="550" height="382" alt="La balustrade rouge et verte vue de l’autre côté de la chaussée, avec la Marne à l’arrière-plan" loading="lazy" decoding="async"></p>';
    const oldQuay = '<p><img src="/media/quai-la-varenne.jpg" width="517" height="480" alt="Vue ancienne de la Marne avec le panneau Quai de La Varenne et une balustrade au premier plan" loading="lazy" decoding="async"></p>';
    const signs = '<p><img src="/media/rue-saint-paulin-2.jpg" width="440" height="480" alt="Plaque Rue Saint-Paulin à côté d’un portail" loading="lazy" decoding="async"> '
      + '<img src="/media/quai-winston-churchill.jpg" width="550" height="409" alt="Plaque du quai Winston-Churchill devant les arbres et la Marne" loading="lazy" decoding="async"></p>';
    const envelope = '<p><img src="/media/1957.jpg" width="400" height="213" alt="Dos d’une enveloppe au nom de Charles Trenet, portant l’adresse 91 quai de La Varenne" loading="lazy" decoding="async"></p>';

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/partition-maison-du-poete\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/, "")
      .replace(/<p><em>\s*[»«"]\s*(C['’]est une bien gentille maison,[\s\S]*?)\s*[»"]\s*<\/em><\/p>/i,
        (_, verse: string) => '<blockquote><p>' + verse.replace(/(?:<a href="\/chansons\/la-maison-du-poete">)?La maison du poète(?:<\/a>)?/i, song) + '</p></blockquote>')
      .replace("</a> a déposé", "</a> déposé")
      .replace("Suivons-là", "Suivons-la");
    body = body
      .replace(/<p><strong>PEREGRINATIONS A LA VARENNE<\/strong><\/p>/i, "<h2>Pérégrinations à La Varenne</h2>")
      .replace(/<img\b[^>]*src="\/media\/villa-medicis-varenne\.jpg"[^>]*>\s*/, "")
      .replace(/<p>\s*<img\b[^>]*src="\/media\/(?:villa-medicis-2|quai-marne-la-varenne|quai|quai-la-varenne|rue-saint-paulin-2|quai-winston-churchill|1957)\.jpg"[^>]*>\s*<\/p>\s*/g, "")
      .replace(/«\s*Villa Medicis\s*«/i, "villa Médicis")
      .replace(/«\s*Villa Médicis\s*»/g, "« Villa Médicis »")
      .replace(/(<p>Il y avait la [\s\S]*?<\/p>)/, (_, paragraph: string) =>
        paragraph + "\n" + presentArticlePhotos(houses, {
          "villa-medicis-2.jpg": "La villa Médicis au 91, quai Winston-Churchill.",
          "villa-medicis-varenne.jpg": "Une autre vue de l’ancienne propriété de Charles Trenet, côté rue.",
        }, {
          "villa-medicis-2.jpg": ["Les villas du quai Winston-Churchill", "https://www.tourisme-seine-et-marne.fr/culture-et-patrimoine-du-cote-de-vaires-sur-marne/7819597-quai-winston-churchill-ses-villas-bords-marne/"],
        }))
      .replace(/(<p>Sans doute mes photos[\s\S]*?<\/p>)/, (_, paragraph: string) =>
        "<h2>Le quai au fil des années</h2>\n" + paragraph + "\n" + presentArticlePhotos(river, {
          "quai-marne-la-varenne.jpg": "La balustrade au bord de la Marne, dans les photographies d’Elisabeth Duncker.",
          "quai.jpg": "La balustrade rouge et verte, vue depuis la chaussée.",
        }))
      .replace(/(<p>Ces photos ont été prises en mars 1966[\s\S]*?<\/p>)/, (_, paragraph: string) =>
        presentArticlePhotos(oldQuay, { "quai-la-varenne.jpg": "Le panneau de l’ancien quai de La Varenne." }) + "\n" + paragraph + "\n"
        + presentArticlePhotos(signs, {
          "rue-saint-paulin-2.jpg": "La plaque de la rue Saint-Paulin.",
          "quai-winston-churchill.jpg": "Le quai Winston-Churchill, au bord de la Marne.",
        }))
      .replace(/<p>Pour conclure, voici un poème[\s\S]*?<\/p>\s*<p><em><strong>PRINTEMPS A LA VARENNE<\/strong><\/em><\/p>\s*<p>([\s\S]*?)<\/p>/i,
        '<h2><cite>Printemps à La Varenne</cite></h2>\n<p>Charles Trenet récite ce poème dans <cite>Radioscopie</cite>, au micro de Jacques Chancel sur France Inter, le 28 mars 1978.</p>\n'
        + '<blockquote><p>$1</p></blockquote>\n<p><a href="https://www.qobuz.com/fr-fr/album/radioscopie-charles-trenet-jacques-chancel-sentretient-avec-charles-trenet/3760002141695">Retrouver cette émission dans l’édition INA de <cite>Radioscopie</cite></a>.</p>');
    body = presentArticlePhotos(score, {
      "maison-du-poete-partition-1956.jpg": "Première page de la partition de " + song + " (Éditions Arpège, 1956).",
    }, {
      "maison-du-poete-partition-1956.jpg": ["Le-Livre · AbeBooks", "https://www.abebooks.co.uk/sheet-music/MAISON-POETE-TRENET-CHARLES-EDITIONS-ARPEGE/2214713015/bd"],
    }) + "\n" + body.trim()
      + "\n" + presentArticlePhotos(envelope, { "1957.jpg": "Une enveloppe de Charles Trenet portant l’ancienne adresse du quai de La Varenne." });
  }
  if (id === 105) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const concert = '<p><img src="/media/charles-trenet-bastille-1993-rtl.jpg" width="2000" height="1777" alt="Charles Trenet sur scène à la Bastille, devant un micro, avec son chapeau et un œillet rouge" loading="lazy" decoding="async"></p>';
    const globeOpening = '<p><img src="/media/globe3.jpg" width="450" height="612" style="clip-path:inset(19.8% 35.1% 4.8% 0%)" alt="Charles Trenet sourit en tenant une assiette au-dessus de sa tête" loading="lazy" decoding="async"></p>';
    const globeClose = '<p><img src="/media/globe2.jpg" width="450" height="621" style="clip-path:inset(0 0 52.1% 0)" alt="Charles Trenet tient la main devant un œil dans le reportage de Globe Hebdo" loading="lazy" decoding="async"></p>';
    const globeWave = '<p><img src="/media/globe1.jpg" width="396" height="522" alt="Charles Trenet en marinière, une main levée en signe de salut" loading="lazy" decoding="async"></p>';

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/photo-cover-globe\.jpg"[^>]*>\s*(?:<br\s*\/?>\s*)?/, "")
      .replace(/le numéro 14 de l['’]éphémère Globe Hebdo/, "le numéro 14 de l’éphémère <cite>Globe Hebdo</cite>");
    body = body
      .replace(/<img\b[^>]*src="\/media\/globe[1-4]\.jpg"[^>]*>\s*/g, "")
      .replace(/(<p>Le 19 mai, il fêtera ses 80 ans[\s\S]*?<\/p>)/, (_, paragraph: string) =>
        paragraph + "\n" + presentArticlePhotos(concert, {
          "charles-trenet-bastille-1993-rtl.jpg": "Charles Trenet sur scène à l’Opéra Bastille en 1993.",
        }, {
          "charles-trenet-bastille-1993-rtl.jpg": ["Photographie d’archives publiée par RTL", "https://www.rtl.fr/actu/economie-consommation/charles-trenet-en-vacances-sur-la-nationale-7-7779382127"],
        }) + '\n<p>À retrouver sur le site, <a href="/articles/154-pour-ses-80-berges-trenet-prend-la-bastille">le récit du concert du 19 mai 1993</a>. '
        + '<a href="https://www.dailymotion.com/video/x1qwkvj">Voir le reportage de l’INA sur cette soirée</a>.</p>')
      .replace(/(<p><strong>GH\s*:\s*ce statut exceptionnel[\s\S]*?<\/p>)/i, (_, paragraph: string) =>
        paragraph + "\n" + presentArticlePhotos(globeOpening, { "globe3.jpg": "Charles Trenet, photographié pour Globe Hebdo par Françoise Huguier." }))
      .replace(/(<p><strong>GH\s*:\s*Parmi toutes les rencontres)/i, '<h2>Artaud, Dalí et Cocteau</h2>\n$1')
      .replace(/(<p><strong>GH\s*:\s*Mais comment avez-vous rencontré Antonin Artaud[\s\S]*?<\/p>)/i, (_, paragraph: string) =>
        paragraph + "\n" + presentArticlePhotos(globeClose, { "globe2.jpg": "Portrait de Charles Trenet par Françoise Huguier pour Globe Hebdo." }))
      .replace(/(<p><strong>GH\s*:\s*Vous avez été la vedette)/i, '<h2>Le cinéma et la chanson</h2>\n$1')
      .replace(/(<p><strong>GH\s*:\s*Quand vous vous retournez)/i, '<h2>Un regard sur ses 80 ans</h2>\n$1')
      .replace(/(<p><strong>GH\s*:\s*Quelle place l['’]amour)/i, (_, paragraph: string) =>
        presentArticlePhotos(globeWave, { "globe1.jpg": "Charles Trenet salue de la main. Photo de Françoise Huguier pour Globe Hebdo." }) + "\n" + paragraph)
      .replace(/[«"]\s*Mon C[oœ]eur s['’]envole\s*[»"]/i, song("mon-coeur-s-envole-vers-toi", "Mon cœur s’envole"))
      .replace(/\bJe chante(?=\s*(?:est le compte-rendu|, c’est surtout))/g, song("je-chante", "Je chante"))
      .replace(/(Maintenant c['’]est fini,\s*)y['’]a d['’]la joie/i, "$1" + song("y-a-d-la-joie", "y’a d’la joie"))
      .replace(/(Il y a )l['’]âme des poètes(?=,\s*je l['’]ai chantée)/i, "$1" + song("l-ame-des-poetes", "l’âme des poètes"));
  }
  if (id === 106) {
    const captions = {
      "charles-trenet-radio-50.jpg": "Charles Trenet dans le reportage de Radio 50.",
      "article-radio-50.jpg": "Le titre du reportage de Marc Andry dans Radio 50.",
      "affiche-concert-lavarenne.jpg": "L’affiche du récital du vendredi 16 juin 1950 au cinéma Le Dôme.",
      "charles-et-sa-mere.jpg": "Charles Trenet et sa mère, dans le reportage de Radio 50.",
      "trenet-1950-2.jpg": "Charles Trenet sur scène, le chapeau à la main.",
      "johnny-hess-1950.jpg": "Johnny Hess, à droite, parmi les spectateurs.",
      "couverture-radio-50-no-296.jpg": "La couverture de Radio 50, nº 296, datée du 24 juin 1950.",
    };
    const photos = new Map(
      [...(intro + body).matchAll(/<img\b[^>]*src="\/media\/([^"]+)"[^>]*>/g)]
        .map(([tag, filename]) => [filename, tag]),
    );
    const gallery = (...filenames: (keyof typeof captions)[]) => presentArticlePhotos(
      '<p>' + filenames.map((filename) => photos.get(filename) ?? "").join("") + '</p>',
      captions,
    );
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const titles: Record<string, [string, string]> = {
      "oh\u00E9 paris": ["ohe-paris", "Oh\u00E9 Paris"],
      "revoir paris": ["revoir-paris", "Revoir Paris"],
      "dans les rues de qu\u00E9bec": ["dans-les-rues-de-quebec", "Dans les rues de Qu\u00E9bec"],
      "le voyage au canada.": ["voyage-au-canada", "Le voyage au Canada"],
      "la polka du roi": ["la-polka-du-roi", "La polka du roi"],
      "formidable": ["formidable", "Formidable"],
      "la mer": ["la-mer", "La mer"],
      "le d\u00E9bit de lait": ["debit-de-l-eau-debit-de-lait", "Le d\u00E9bit de lait"],
      "que reste-t-il de nos amours\u202F?": ["que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours\u202F?"],
      "j\u2019ai ta main": ["j-ai-ta-main", "J\u2019ai ta main"],
      "y\u2019a d\u2019la joie.": ["y-a-d-la-joie", "Y\u2019a d\u2019la joie"],
    };
    intro = intro.replace(
      /Extrait de\s*:\s*RADIO 50 No\. 296 du 24 juin 1950\.<img\b[^>]*>\s*/,
      'Reportage de Marc Andry, paru dans <cite>Radio 50</cite> (nº 296, 24 juin 1950).</p>\n<p>',
    );
    body = body
      .replace(/<img\b[^>]*>|<br>(?=Près de moi)/g, "")
      .replace(/^<p><br>\s*/, "<p>")
      .replace(/<p>\s*<\/p>\s*/g, "")
      .replace(/<p>(\s*Quand il apparut)/, (_, opening: string) =>
        gallery("affiche-concert-lavarenne.jpg", "charles-trenet-radio-50.jpg") + "\n<p>" + opening.trimStart())
      .replace(/(?=<p>Elle était au premier rang)/, gallery("charles-et-sa-mere.jpg") + "\n")
      .replace(/(?=<p>Après cette note bouffonne)/, gallery("trenet-1950-2.jpg") + "\n")
      .replace(/(?=<p>\s*Près de moi, Johnny Hess)/, gallery("johnny-hess-1950.jpg") + "\n")
      .replace(/<p><em>Crédit photos\s*:\s*André Gardé<\/em><\/p>/, () =>
        '<h2>Le reportage dans <cite>Radio 50</cite></h2>\n'
        + gallery("article-radio-50.jpg", "couverture-radio-50-no-296.jpg")
        + '\n<p><em>Photographies d’André Gardé.</em></p>'
        + '\n<p>À lire aussi, <a href="/articles/80-recital-inedit-a-la-varenne-en-1954">le récit du concert de 1954 au même cinéma</a>.</p>')
      .replace(/<em>(?:<a href="\/chansons\/[^"]+">)?([^<]+)(?:<\/a>)?\s*<\/em>/g, (original, title: string) => {
        const name = title.trim().replace(/\s+\?/g, "\u202F?");
        const entry = titles[name.toLowerCase()];
        if (!entry) return original;
        return song(...entry) + (name.endsWith(".") ? "." : "") + (title.endsWith(" ") ? " " : "");
      })
      .replace(/<p>(Nous irons à Toronto[\s\S]*?cheval…)<\/p>/, "<blockquote><p>$1</p></blockquote>");
  }
  if (id === 107) {
    const hotel = '<p><img src="/media/grand-hotel-noailles-marseille-2014.jpg" width="1280" height="961" alt="Façade de l’ancien Grand Hôtel sur la Canebière à Marseille" loading="lazy" decoding="async"></p>';
    const hotelFigure = presentArticlePhotos(hotel, {
      "grand-hotel-noailles-marseille-2014.jpg": "L’ancien Grand Hôtel sur la Canebière, qui abritait le Mélodie Bar. Photo de 2014.",
    }, {
      "grand-hotel-noailles-marseille-2014.jpg": [
        "Photo de Fred Romero, Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Marseille_-_Former_H%C3%B4tel_de_Noailles_(16444911982).jpg",
      ],
    }).replace("</figcaption>", ' · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></figcaption>');

    intro = intro
      .replace(/<p><em>\s*(?:<img\b[^>]*>\s*)?Marseille, 1936<\/em><\/p>/, "<p><em>Marseille, 1937</em></p>")
      .replace(/Marseille\.\s*Cet article/, "Marseille. Cet article")
      .replace(/<p>Elisabeth Duncker[\s\S]*?<\/p>/, '<p><em>Texte partagé par Elisabeth Duncker, qui le tenait de Robert Sprengers, à Bruxelles.</em></p>');
    body = hotelFigure + "\n" + body.replace(
      /<br\s*\/?>\s*(<img\b[^>]*src="\/media\/charles-piano-1936\.jpg"[^>]*>)\s*<br\s*\/?>/i,
      (_, photo: string) => "</p>\n" + presentArticlePhotos("<p>" + photo + "</p>", {
        "charles-piano-1936.jpg": "Charles Trenet au piano.",
      }) + "\n<p>",
    );
  }
  if (id === 108) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const papa = song("papa-pique-et-maman-coud", "Papa pique");
    const captions = {
      "maubeuge-freddy.jpg": "Freddy Lienhart au piano à Maubeuge.",
      "maubeuge-trenet-hebey.jpg": "Charles Trenet et son manager Émile Hebey à la kermesse de Maubeuge.",
    };
    const arrival = /<img\b[^>]*src="\/media\/maubeuge-trenet-hebey\.jpg"[^>]*>/i.exec(body)?.[0];
    const opening = arrival ? presentArticlePhotos("<p>" + arrival + "</p>", captions) + "\n" : "";

    intro = intro
      .replace(/<img\b[^>]*src="\/media\/maubeuge\.jpg"[^>]*>\s*/i, "")
      .replace(/<p><em>\s*(?:<br\s*\/?>\s*)?11 juillet 1964<br\s*\/?>/i, '<p><em><time datetime="1964-07-11">11 juillet 1964</time></em></p>\n<p><em>')
      .replace(/«\s*L’auberge du cheval blanc\s*»/i, "<cite>L’Auberge du Cheval-Blanc</cite>");

    body = body
      .replace(/<p>(<img\b[^>]*src="\/media\/maubeuge-freddy\.jpg"[^>]*>)\s*/i, (_, photo: string) =>
        "<h2>Avec Freddy Lienhart</h2>\n" + presentArticlePhotos("<p>" + photo + "</p>", captions) + "\n<p>")
      .replace(/<img\b[^>]*src="\/media\/maubeuge-trenet-hebey\.jpg"[^>]*>\s*/i, "")
      .replace(/(?=<p>Et puis Monsieur Hebey, qui s’est éclipsé)/, "<h2>L’arrivée de Charles Trenet</h2>\n")
      .replace(/(?=<p>Que va annoncer Charles)/, "<h2>Le tour de chant</h2>\n")
      .replace(/(?=<p>Retour à la loge et aux journalistes)/, "<h2>Après le récital</h2>\n")
      .replace(/«\s*La mer\s*»/gi, song("la-mer", "La mer"))
      .replace(/«\s*Mes jeunes années\s*»/gi, song("mes-jeunes-annees", "Mes jeunes années"))
      .replace(/«\s*Je chante\s*»/gi, song("je-chante", "Je chante"))
      .replace(/«\s*Boum\s*»|<em class="song-title"><a href="\/chansons\/boum">Boum<\/a><\/em>/gi, song("boum", "Boum !"))
      .replace(/«\s*Papa pique\s*»/gi, papa)
      .replace(/Six mille personnes disent avec une grande conscience professionnelle\s*:\s*«\s*[\s\S]*?\s*»<\/p>/i,
        "Six mille personnes reprennent le refrain avec une grande conscience professionnelle.</p>\n"
        + "<blockquote><p>Papa pique et maman coud, Papa pique et maman coud, Maman coud, Maman coud – Papa pique et maman coud.</p></blockquote>")
      .replace(/<em class="song-title"><a href="\/chansons\/chacun-son-reve">Chacun son rêve<\/a><\/em>/g, "Chacun son rêve")
      .replace(/<br\s*\/?>\s*<img\b[^>]*src="\/media\/voix-du-nord\.jpg"[^>]*>/i, "")
      .replace(/<p><em>Compte-rendu paru[\s\S]*?<\/em><\/p>/i,
        '<p><em>Compte rendu paru dans le bulletin <cite>Y a d’la joie</cite>, nº 83, juillet 1964, du Club des Amis de Charles Trenet.</em></p>')
      .replace(/<p>Photo 1\s*:[\s\S]*?<\/p>/i, '<p><a href="https://lesbrasseriesdelavesnois.fr/c_m_mau_kbm_prog.html">Consulter le programme de la kermesse de 1964</a> dans les archives des Brasseries de l’Avesnois.</p>');
    body = opening + body;
  }
  if (id === 109) {
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const captions = {
      "trenet-1980.jpg": "Le gala des Classes moyennes à Forest National en 1976.",
      "trenet-recital.jpg": "Charles Trenet sur scène à Forest National, le 24 septembre 1976.",
      "forest-national-3.jpg": "Charles Trenet devant son micro, sur la scène de Forest National.",
      "forest-national-6.jpg": "Charles Trenet de profil pendant le récital.",
      "forest-repertoire-1.jpg": "Répertoire manuscrit de Charles Trenet, premier feuillet.",
      "forest-repertoire-2.jpg": "Répertoire manuscrit de Charles Trenet, deuxième feuillet.",
      "forest-repertoire-3.jpg": "Répertoire manuscrit de Charles Trenet, troisième feuillet.",
      "alhambra-bruxelles-1904.png": "La façade du théâtre de l’Alhambra à Bruxelles, sur une carte postale de 1904.",
    };
    const alhambra = '<p><img src="/media/alhambra-bruxelles-1904.png" width="517" height="732" style="clip-path:inset(0 0 5.2% 0)" alt="Façade monumentale du théâtre de l’Alhambra, vue depuis le boulevard Émile Jacqmain" loading="lazy" decoding="async"></p>';
    const verses = (html: string) => html.replace(
      /<em>«\s*((?:Je chante|Fidèle, fidèle)[^<]+<br\s*\/?>[^<]+?)\s*»<\/em>(?:<\/p>)?/gi,
      (_, excerpt: string) => {
        const first = excerpt.startsWith("Je chante, je chante");
        const last = excerpt.startsWith("Fidèle");
        const attribution = first ? song("je-chante", "Je chante") : last ? song("fidele", "Fidèle") : "";
        return '<blockquote><p>« ' + excerpt + ' »</p>' + (attribution ? '<footer>' + attribution + '</footer>' : '') + '</blockquote>';
      },
    );
    intro = verses(intro
      .replace(/<p>(<img\b[^>]*src="\/media\/trenet-1980\.jpg"[^>]*>)\s*(<em>[\s\S]*?<\/em>)<\/p>/i,
        (_, image: string, date: string) => '<p>' + date.replace(/"Forest National"/g, "Forest National") + '</p>\n'
          + presentArticlePhotos('<p>' + image.replace(/clip-path:inset\([^)]*\)/, "clip-path:inset(0 6% 8.5% 0)") + '</p>', captions))
      .replace(/(<p>Et soudain, depuis les coulisses …)\s*<br\s*\/?>/i, "$1</p>\n"));
    body = verses(body.replace(/<p>(?=<em>«\s*(?:Je chante|Fidèle, fidèle))/gi, ""))
      .replace(/(<p>Ce soir-là,[\s\S]*?aux rythmes de )[^\n]*?<\/p>/i, (_paragraph, lead: string) => lead
        + song("il-pleut-dans-ma-chambre", "Il pleut dans ma chambre") + ", "
        + song("la-vie-qui-va", "C’est la vie qui va") + ", "
        + song("papa-pique-et-maman-coud", "Papa pique et maman coud") + " et "
        + song("la-polka-du-roi", "La polka du roi") + " !</p>")
      .replace(/<p>Entracte\.<\/p>/i, "<h2>À l’entracte</h2>")
      .replace(/(<p>Ce théâtre, à présent disparu,[\s\S]*?<\/p>)/i, (_, paragraph: string) => paragraph + "\n"
        + presentArticlePhotos(alhambra, captions, {
          "alhambra-bruxelles-1904.png": ["Carte postale reproduite sur Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Alhambra_(Brussel,_1904).PNG"],
        }))
      .replace(/<p>(<img\b[^>]*src="\/media\/forest-repertoire-1\.jpg"[\s\S]*?)<\/p>\s*<p><em>\s*Crédit Photos\s*:\s*Elisabeth Duncker\s*<\/em><\/p>\s*(<p>Les photos qui illustrent ce texte[\s\S]*?<\/p>)/i,
        (_, scans: string, note: string) => "<h2>Le répertoire manuscrit</h2>\n"
          + note.replace("En fin d'article, les titres des chansons du répertoire de ce soir-là, documents pour lesquels Elisabeth précise d'ailleurs", "À propos des feuillets du répertoire de ce soir-là, Elisabeth précise")
          + "\n<p>" + scans + "</p>");
    body = presentArticlePhotos(body, captions);
  }
  if (id === 110) {
    const captions = {
      "dans-la-loge.jpg": "Portrait dédicacé de Charles Trenet.",
      "affiche-cocteau-03.jpg": "Dessin de Jean Cocteau pour Charles Trenet, portant l’inscription « Je te l’avais dit ».",
      "trenet-1938.jpg": "Charles Trenet sur scène, dans le dossier consacré à ses débuts à l’A.B.C.",
      "affiche-vdor.jpg": "Affiche Columbia de Charles Trenet, avec un décor champêtre.",
      "affiche-cocteau-02.jpg": "Projet d’affiche de Jean Cocteau représentant Trenet en ange.",
      "coq-catalan.jpg": "L’en-tête du Coq catalan, hebdomadaire fondé par Albert Bausil.",
    };
    const sources: Record<string, [string, string]> = {
      "trenet-1938.jpg": ["1938, les débuts à l’A.B.C.", "/articles/115-1938-les-debuts-a-l-a-b-c"],
      "coq-catalan.jpg": ["Notice du journal à la Bibliothèque nationale de France", "https://presselocaleancienne.bnf.fr/ark:/12148/cb327483295"],
    };
    const stage = '<p><img src="/media/trenet-1938.jpg" width="237" height="250" alt="Charles Trenet sur scène devant un piano, vu depuis la salle" loading="lazy" decoding="async"></p>';
    intro = intro.replace(/<p>(<img\b[^>]*src="\/media\/dans-la-loge\.jpg"[^>]*>)\s*<em>Article extrait[\s\S]*?<\/em><\/p>/i,
      (_, photo: string) => '<p><em>Extrait du <cite>Coq catalan</cite> du <time datetime="1938-06-04">4 juin 1938</time>.</em></p>\n<p>'
        + photo.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:inset(0 6% 6% 0)" ') + "</p>");
    const posters = /<p>((?:<img\b[^>]*src="\/media\/affiche-(?:vdor|cocteau-02)\.jpg"[^>]*>\s*){2})/i;
    const comparison = posters.exec(body)?.[1];
    body = body
      .replace(/<p>(<img\b[^>]*src="\/media\/affiche-cocteau-03\.jpg"[^>]*>)\s*/i, '<h2>Le dessin de Jean Cocteau</h2>\n<p>$1</p>\n<p>')
      .replace(/<p><em>(Les paroles de [\s\S]*?)<\/em><\/p>/i, (_, quote: string) =>
        "<blockquote><p>" + quote.replace(/(?:«\s*Y’a d’la joie\s*»|<a href="\/chansons\/y-a-d-la-joie">Y’a d’la joie<\/a>)\s*(?=,)/,
          '<em class="song-title"><a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a></em>') + "</p></blockquote>")
      .replace(/(?=<p>Charles Trenet vient de faire ses débuts)/, "<h2>Les débuts à l’A.B.C.</h2>\n" + stage + "\n")
      .replace(posters, "<p>")
      .replace(/(?=<p>Tout en l’écoutant, j’examine la loge)/, "<h2>Les deux affiches</h2>\n")
      .replace(/(?=<p>- Adieu, mon vieux Charles)/, () => comparison ? "<p>" + comparison + "</p>\n" : "");
    intro = presentArticlePhotos(intro, captions);
    body = presentArticlePhotos(body, captions, sources);
  }
  if (id === 111) {
    const captions = {
      "affiche-entete.jpg": "Affiche de Charles Trenet.",
      "livre-cirque-royal.jpg": "Histoire du Cirque Royal (1878–1995), par Laurent Weinstein, avec une préface de Raymond Devos.",
      "raymond-devos.jpg": "Raymond Devos, auteur de la préface.",
      "cirque-royal-1943.jpg": "Charles Trenet au Cirque royal en 1943.",
      "cirque-royal-1956.jpg": "Charles Trenet, chapeau à la main, lors de son retour au Cirque royal en 1956.",
      "tele-moustique-1987.jpg": "Caricature de Charles Trenet pour ses cinquante ans de chanson, dans Télé Moustique.",
      "affiche-cirque-royal.jpg": "Affiche du récital du samedi 28 novembre 1987 au Cirque royal.",
      "cirque-royal-le-soir.jpg": "L’annonce du récital de novembre 1987 dans Le Soir.",
      "cirque-livre-dor.jpg": "Une page dédicacée du livre d’or du Cirque royal.",
      "que-reste-t-il.jpg": "Partition de Que reste-t-il de nos amours ?, chanson créée par Lucienne Boyer.",
      "mes-jeunes-annees-2.jpg": "Partition de Mes jeunes années avec son titre néerlandais, Mijn heerlijke jeugd.",
      "cirque-royal-1987.jpg": "Programme du gala du 28 novembre 1987 pour les cinquante ans de chanson de Trenet.",
      "cirque-royal-le-soir-2.jpg": "Charles Trenet dans une coupure du Soir consacrée à sa venue à Bruxelles.",
      "cirque-royal-1993.jpg": "Une page du Soir consacrée à Charles Trenet, exposée sur un chevalet.",
      "cirque-royal-botanique.jpg": "Affiche du festival de chanson du Botanique, du 7 au 19 septembre 1993.",
      "cirque-royal-programme.jpg": "Programme du récital de Charles Trenet au Cirque royal le 7 septembre 1993.",
      "corque-royal-1993.jpg": "L’entrée du Cirque royal, rue de l’Enseignement à Bruxelles.",
    };
    const cropped = {
      "cirque-royal-1943.jpg": "inset(0 0 7.5% 0)",
      "cirque-royal-1956.jpg": "inset(0 0 8.5% 0)",
      "tele-moustique-1987.jpg": "inset(0 0 7% 0)",
    };
    const photos = new Map(
      [...body.matchAll(/<img\b[^>]*src="\/media\/([^"]+)"[^>]*>/g)].map(([tag, name]) => [name, tag]),
    );
    const gallery = (...names: (keyof typeof cropped)[]) => "<p>" + names.map((name) =>
      (photos.get(name) ?? "").replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:' + cropped[name] + '" '),
    ).join("") + "</p>\n";
    intro = presentArticlePhotos(intro, captions);
    body = body
      .replace(/<img\b[^>]*src="\/media\/(?:cirque-royal-1943|cirque-royal-1956|tele-moustique-1987)\.jpg"[^>]*>/g, "")
      .replace(/(?=<p>C’est ainsi que naquit)/, '<h2>Les récitals de 1943 et 1956</h2>\n' + gallery("cirque-royal-1943.jpg", "cirque-royal-1956.jpg"))
      .replace(/(?=<p><strong>Charles Trenet : 50 ans de chansons)/, '<h2>1987, cinquante ans de chansons</h2>\n' + gallery("tele-moustique-1987.jpg"))
      .replace(/<p>[-]{5,}<br\s*\/?>\s*(<img\b[^>]*src="\/media\/cirque-royal-1993\.jpg"[^>]*>)<\/p>/i, '<h2>1993, le festival du Botanique</h2>\n<p>$1</p>')
      .replace(/<p>[-]{5,}<br\s*\/?>/gi, "<p>")
      .replace(/(?=<p><img\b[^>]*src="\/media\/livre-cirque-royal\.jpg")/, "<h2>L’histoire du Cirque royal</h2>\n")
      .replace(/<p>(<img\b[^>]*src="\/media\/cirque-royal-programme\.jpg"[^>]*>)\s*<strong>COUP D’ŒIL EN COULISSE[^<]*<br\s*\/?>Par Elisabeth Duncker<\/strong><\/p>/i,
        '<h2>En coulisse avant et après le récital</h2>\n<p><em>Par Elisabeth Duncker</em></p>\n<p>$1</p>');
    body = presentArticlePhotos(body, captions, {
      "corque-royal-1993.jpg": ["Le bâtiment à l’Inventaire du patrimoine architectural de Bruxelles", "https://monument.heritage.brussels/fr/buildings/33507"],
    });
  }
  if (id === 112) {
    const captions = {
      "jean-seraphin-1979.jpg": "Jean Séraphin en 1979.",
      "programme-olympia-1955.jpg": "Programme de l’Olympia en 1955, avec l’orchestre de Guy Luypaerts en première partie.",
      "guy-luypaerts.jpg": "Guy Luypaerts, chef de l’Association symphonique de Paris, dans le programme de l’Olympia.",
      "dedicace-jean-seraphin.jpg": "Pochette Columbia dédicacée par Charles Trenet à Jean Séraphin.",
      "article-perrot1.jpg": "La chronique de Jacques Parrot sur le récital de l’Étoile, dans La Semaine Radiophonique.",
      "album-etoile-1961.jpg": "Pochette du disque Récital 1961 au Théâtre de l’Étoile.",
      "theatre-etoile-1961.jpg": "Charles Trenet dans sa loge du Théâtre de l’Étoile en 1961. Photo de l’agence Dalmas.",
      "semaine-radiophonique.jpg": "En-tête de La Semaine Radiophonique.",
      "lettre-charles-1961.jpg": "Lettre manuscrite de Charles Trenet à Jean Séraphin, le 25 avril 1961.",
      "aix-palais-justice.jpg": "Le palais de justice d’Aix-en-Provence.",
      "autorisation-club.jpg": "L’autorisation manuscrite donnée par Trenet à Élisabeth Duncker pour fonder le Club, en août 1954.",
      "journal-no-100.jpg": "La couverture du centième et dernier numéro du bulletin, paru en décembre 1968.",
      "catherine-sauvage.jpg": "Le disque de Catherine Sauvage où figure Le grand monsieur blond.",
      "livre-paul-guth.jpg": "Lettre ouverte aux idoles, de Paul Guth, chez Albin Michel.",
      "paul-guth.jpg": "Jean Séraphin et Elisabeth Duncker lors d’une séance de dédicaces.",
    };
    const chapters = [
      ["concerto", "<cite>Un Parisien à New York</cite>", /UN PARISIEN [AÀ] NEW YORK/i],
      ["jean-seraphin", "Qui était Jean Séraphin ?", /QUI ÉTAIT JEAN SÉRAPHIN\s*\?/i],
      ["ancienne-belgique", "Du neuf à l’Ancienne Belgique", /[«\s]*DU NEUF À L’ANCIENNE BELGIQUE[\s»]*/i],
      ["bulletin", "Le bulletin <cite>Y’a d’la joie !</cite>", /Y’A D’LA JOIE\s*!/i],
      ["polemique", "Une polémique", /UNE POLÉMIQUE…/i],
      ["paris", "Retour à Paris", /RETOUR À PARIS/i],
      ["aix", "Le procès d’Aix-en-Provence", /LE PROCÈS D’AIX-EN-PROVENCE/i],
      ["dix-ans", "Les dix ans du bulletin", /LES 10 ANNÉES DE « Y’A D’LA JOIE\s*! »/i],
      ["numero-100", "Le numéro 100", /LE NUMÉRO 100…/i],
    ] as const;
    const toc = '<nav class="archive-toc" aria-label="Sommaire"><ul>'
      + chapters.map(([anchor, title]) => '<li><a href="#' + anchor + '">' + title + '</a></li>').join("")
      + '</ul></nav>';
    body = body
      .replace(/<p>\s*\.{3}\s*dont voici les têtes de chapitres\s*:[\s\S]*?<\/p>/i, toc)
      .replace(/(<p><img\b[^>]*src="\/media\/programme-olympia-1955\.jpg"[^<]*<img\b[^>]*src="\/media\/guy-luypaerts\.jpg"[^>]*><\/p>)\s*(<p><strong>UN PARISIEN [AÀ] NEW YORK<\/strong><\/p>)/i, "$2\n$1")
      .replace(/clip-path:inset\(0% 0% 1\.52% 0%\)(?=" src="\/media\/theatre-etoile-1961\.jpg")/, "clip-path:inset(0 0 5.2% 0)")
      .replace(/clip-path:inset\(0% 0% 4\.67% 0%\)(?=" src="\/media\/aix-palais-justice\.jpg")/, "clip-path:inset(0 0 8% 0)")
      .replace(/(<p>Il quitta pour quelques jours[\s\S]*?<\/p>)/i, '$1\n<p>Plusieurs enregistrements réalisés par Jean Séraphin et conservés par Élisabeth Duncker figurent dans le volume 14 de l’Intégrale. <a href="https://www.fremeaux.com/fr/7305-charles-trenet-integrale-vol-14-3448960209427-fa094.html">Voir le livret et les extraits chez Frémeaux &amp; Associés</a>.</p>');
    for (const [anchor, title, pattern] of chapters) {
      body = body.replace(new RegExp("<p><strong>" + pattern.source + "</strong></p>", "i"), '<h2 id="' + anchor + '">' + title + '</h2>');
    }
    body = presentArticlePhotos(body, captions);
  }
  if (id === 113) {
    const published = '<p>Poème écrit par Charles Trenet à l’âge de 16 ans et publié dans <cite>Radio 50</cite> en décembre 1950.</p>';
    const lead = '<p><img src="/media/radio-50-mme-trenet.jpg" width="265" height="365" alt="Charles Trenet et sa mère côte à côte en couverture de Radio 50" loading="lazy" decoding="async"></p>';
    const archive = presentArticlePhotos(lead, {
      "radio-50-mme-trenet.jpg": "Charles Trenet et sa mère en couverture d’un numéro de Radio 50 de décembre 1950.",
    });
    intro = published;
    body = body.replace(
      /^(?:<table\b[^>]*>\s*)?(?:<tbody>\s*)?<tr>\s*<td>\s*([\s\S]*?)<\/td>\s*<td>\s*<img\b[^>]*>\s*<\/td>\s*<\/tr>(?:\s*<\/tbody>)?(?:\s*<\/table>)?\s*$/i,
      (_, poem: string) => {
        const firstStanza = poem.replace(/^([^<]+[\s\S]*?)(?=\s*<p>)/i, "<p>$1</p>");
        const verses = firstStanza.replace(/<p>\s*Charles Trenet\s*<\/p>\s*$/i, "").trim();
        return '<blockquote class="noel-poem">' + verses + '<footer>Charles Trenet</footer></blockquote>\n' + archive;
      },
    );
  }
  if (id === 114) {
    const captions = {
      "belles-annees-1.jpg": "De gauche à droite, Charles Trenet, Jean-Claude Menessier, Henri Segers et Helmut Zacharias.",
      "belles-annees-3.jpg": "Annonce de l’émission dans la presse. Charles Trenet et Jean-Claude Menessier sont à gauche.",
      "belles-annees-8.jpg": "Charles Trenet sur le plateau de la RTB, entre le palmier du décor et une caméra.",
      "belles-annees-11.jpg": "Charles Trenet derrière le petit bar du studio 6.",
      "belles-annees-6.jpg": "Charles Trenet au bar, avec Christian Rémy de dos.",
      "belles-annees-10.jpg": "Charles Trenet chante sur le plateau, à côté du grand écran.",
      "belles-annees-7.jpg": "Charles Trenet entre Georges Bastogne, à gauche, et Jules Verbeeck, à droite.",
      "affiche-printemps-a-paris.jpg": "Charles Trenet sur un document publicitaire de Printemps à Paris, dont un extrait a été projeté au studio.",
      "hotel-amigo.jpg": "L’hôtel Amigo, près de la Grand-Place de Bruxelles.",
    };
    const clips: Record<string, string> = {
      "belles-annees-1.jpg": "inset(7.85% 0 0 0)",
      "belles-annees-6.jpg": "inset(0 0 5.2% 0)",
      "belles-annees-7.jpg": "inset(0 0 4.5% 0)",
    };
    const portrait = /<img\b[^>]*\ssrc="\/media\/belles-annees-4\.jpg"[^>]*>/i.exec(intro)?.[0] ?? "";
    const group = /<img\b[^>]*\ssrc="\/media\/belles-annees-1\.jpg"[^>]*>/i.exec(body)?.[0] ?? "";

    intro = intro.replace(portrait, "")
      .replace(/<br\s*\/?>\s*<strong><em>Par Elisabeth DUNCKER<\/em><\/strong>/i, "");
    if (group) intro += "\n<p>" + group + "</p>";

    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    body = body
      .replace(group, "")
      .replace(/<p>\s*En bonus\s*:\s*<br\s*\/?>\s*<img\b[^>]*src="\/media\/interview\.jpg"[^>]*>\s*<\/p>/i, SPA_INTERVIEW)
      .replace(/<p>Pour voir un extrait[^<]*<a\b[^>]*sonuma\.be[^>]*>[\s\S]*?<\/a>\s*<\/p>/i, "")
      .replace(/<em>\s*(?:<a href="\/chansons\/que-reste-t-il-de-nos-amours">)?Que reste-t-il de nos amours(?:<\/a>)?\s*,\s*La route enchantée\s*<\/em>/i,
        song("que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?")
          + ", " + song("la-route-enchantee", "La route enchantée"))
      .replace(/<em>\s*(?:<a href="\/chansons\/l-ame-des-poetes">)?L[’']âme des poètes(?:<\/a>)?\.\s*(?=<br\s*\/?>)/i,
        song("l-ame-des-poetes", "L’âme des poètes") + ". <em>")
      .replace(/chanson (?:<a href="\/chansons\/la-mer">La Mer<\/a>|«\s*La mer\s*»)/i,
        'chanson </em>' + song("la-mer", "La mer") + '<em>')
      .replace(/<em>(?:<a href="\/chansons\/(?:la-mer|il-y-avait-des-arbres|il-vend-des-televiseurs-aux-paysans|joue-moi-de-l-electrophone|pigeon-vole|chante-le-vent)">)?(La Mer|Il y avait des arbres|Il vend des téléviseurs aux paysans|Joue-moi de l’électrophone|Pigeon vole|Chante le vent)(?:<\/a>)?(\.?)<\/em>/gi,
        (_, title: string, stop: string) => {
          const slug: Record<string, string> = {
            "la mer": "la-mer",
            "il y avait des arbres": "il-y-avait-des-arbres",
            "il vend des téléviseurs aux paysans": "il-vend-des-televiseurs-aux-paysans",
            "joue-moi de l’électrophone": "joue-moi-de-l-electrophone",
            "pigeon vole": "pigeon-vole",
            "chante le vent": "chante-le-vent",
          };
          return song(slug[title.toLowerCase()]!, /^La mer$/i.test(title) ? "La mer" : title) + stop;
        })
      .replace(/<em>Fidèle<\/em>/i, song("fidele", "Fidèle"))
      .replace(/la chanson du même titre, que Charles y créa/i,
        'la chanson ' + song("printemps-a-paris", "Printemps à Paris") + ', que Charles y créa')
      .replace(/(?=<p>Dans sa loge en bas)/i,
        '<p><small>Depuis ce témoignage, un enregistrement de cette chanson a été publié dans le <a href="https://www.fremeaux.com/fr/7039-integrale-charles-trenet-vol-13-3448960209328-fa093.html">volume 13 de l’Intégrale Frémeaux &amp; Associés</a>.</small></p>\n'
        + '<p><img src="/media/affiche-printemps-a-paris.jpg" width="234" height="350" alt="" loading="lazy" decoding="async"></p>\n')
      .replace(/(?=<p>Petit à petit le studio s’anime)/, "<h2>L’enregistrement au studio 6</h2>\n");

    const placePhotos = (html: string) => presentArticlePhotos(html.replace(/<img\b[^>]*\ssrc="\/media\/([^"]+)"[^>]*>/gi,
      (image, name: string) => clips[name] ? image.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:' + clips[name] + '" ') : image),
    captions);
    intro = placePhotos(intro);
    body = placePhotos(body);
  }
  if (id === 115) {
    const captions = {
      "trenet-1938.jpg": "Charles Trenet sur scène, vu depuis la salle.",
      "petit-format-je-chante.jpg": "Partition de Je chante, aux éditions Raoul Breton.",
      "petit-format-polka-roi.jpg": "Partition de La polka du roi, aux éditions Raoul Breton.",
      "maurice-chevalier-casino-1937.jpg": "Maurice Chevalier sur la scène du Casino de Paris en 1937.",
      "figaro-1938.jpg": "Coupure du Figaro consacrée au succès de Charles Trenet à l’A.B.C., en octobre 1938.",
    };
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    const stage = /<img\b[^>]*\ssrc="\/media\/trenet-1938\.jpg"[^>]*>/i.exec(body)?.[0] ?? "";
    intro = intro
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/centenaire-1\.jpg"[^>]*>\s*<\/p>\s*/i, "")
      .replace(/^<p>A l’occasion/i, "<p>À l’occasion")
      .replace(/<p>MARS 1938[\s\S]*?<\/p>/i, "");
    if (stage) intro += "\n<p>" + stage + "</p>";
    intro = presentArticlePhotos(intro, captions);

    if (stage) body = body.replace(stage, "");
    body = body
      .replace(/<p><img\b[^>]*\ssrc="\/media\/petit-format-je-chante\.jpg"[^>]*>([\s\S]*?)<\/p>/i,
        (paragraph) => {
          const imageTags = [...paragraph.matchAll(/<img\b[^>]*>/gi)].map(([image]) => image);
          const text = paragraph.replace(/<img\b[^>]*>/gi, "").trim();
          return text + "\n<p>" + imageTags.join("") + "</p>";
        })
      .replace(/<div class="article-book-covers" style="clear:both">\s*(<figure[\s\S]*?)<\/div>\s*/i, (_, figures: string) =>
        "<p>" + (figures.match(/<img\b[^>]*>/gi) ?? []).join("") + "</p>\n")
      .replace(/<p><strong>MARS 1938\s*[–-]\s*UNE EXPLOSION À L’A\.B\.C\.<\/strong><\/p>/i, "<h2>Mars 1938, les débuts à l’A.B.C.</h2>")
      .replace(/<p><strong>\s*«\s*CE N’EST PAS UNE SCÈNE QU’IL LUI FAUT, MAIS UN ASILE D’ALIÉNÉS\s*!\s*»\s*<\/strong><\/p>/i,
        '<h2>Le témoignage de Mme Breton</h2>\n<p>« Ce n’est pas une scène qu’il lui faut, mais un asile d’aliénés ! »</p>')
      .replace(/<p><strong>TRENET : UN SOUFFLE NOUVEAU<\/strong><\/p>/i, "<h2>Les réactions de la presse</h2>")
      .replace(/<p><strong>UNE GRANDE VEDETTE<\/strong><\/p>/i, "<h2>Une grande vedette</h2>")
      .replace(/(ses premiers disques\s*:\s*<\/em>)\s*[\s\S]*?(?=<\/p>)/i, (_, opening: string) => opening
        + " " + song("je-chante", "Je chante") + ", " + song("pigeon-vole", "Pigeon vole")
        + ", " + song("j-ai-ta-main", "J’ai ta main") + ", " + song("la-polka-du-roi", "La polka du roi")
        + " et " + song("biguine-a-bango", "Biguine à Bango") + ".")
      .replace(/<em>\s*(?:<a href="\/chansons\/y-a-d-la-joie">)?[«"]?\s*Y(?:[’']|\s+)a d[’']la joie\s*[»"]?(?:<\/a>)?\s*<\/em>/gi,
        song("y-a-d-la-joie", "Y’a d’la joie"))
      .replace(/(<p><em>Le programme actuel[\s\S]*?)<a href="\/chansons\/y-a-d-la-joie">[^<]+<\/a>/i,
        '$1</em>' + song("y-a-d-la-joie", "Y’a d’la joie") + '<em>')
      .replace(/(<p><em>Le programme actuel[\s\S]*?)«\s*Y(?:[’']|\s+)a d[’']la joie\s*»/i,
        '$1</em>' + song("y-a-d-la-joie", "Y’a d’la joie") + '<em>')
      .replace(/<em>Route enchantée<\/em>/i, song("la-route-enchantee", "Route enchantée"))
      .replace(/(<p>Il faut dire que son nom était déjà un peu connu[\s\S]*?<\/p>)/i,
        '$1\n<p><img src="/media/maurice-chevalier-casino-1937.jpg" width="960" height="1285" style="clip-path:inset(2% 3% 8% 10%)" alt="" loading="lazy" decoding="async"></p>')
      .replace(/<p><strong><em>\*\*Lire prochainement[\s\S]*?<\/p>/i,
        '<p><a href="/articles/118-charles-trenet-triomphe-au-theatre-de-l-etoile-a-paris">Lire « Charles Trenet triomphe au Théâtre de l’Étoile »</a>.</p>');
    const scores = /<p>\s*<img\b[^>]*\ssrc="\/media\/petit-format-je-chante\.jpg"[^>]*>\s*<img\b[^>]*\ssrc="\/media\/petit-format-polka-roi\.jpg"[^>]*>\s*<\/p>/i.exec(body)?.[0];
    const applause = /<p><em>Et quand il a fini de chanter/i;
    if (scores && applause.test(body)) {
      body = body.replace(scores, "").replace(applause, (paragraph) => scores + "\n" + paragraph);
    }
    body = body.replace(/<p><em>((?:Il s’est passé|Le programme actuel|… D’abord|… Je veux|Tout concourt)[\s\S]*?)<\/em><\/p>/gi,
      (_, quote: string) => '<blockquote class="abc-press"><p>'
        + quote.replace(/(<em class="song-title">[\s\S]*?<\/em>)|<\/?em>/gi, (_, title?: string) => title ?? "")
        + '</p></blockquote>');
    body = presentArticlePhotos(body, captions, {
      "maurice-chevalier-casino-1937.jpg": ["Agence Meurisse, BnF, via Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Maurice_Chevalier_dans_la_nouvelle_revue_du_Casino_de_Paris_-_btv1b9026677b.jpg"],
    });
  }
  if (id === 116) {
    const people = [
      ["Guy Luypaerts", "guy-luypaerts"],
      ["Léo Chauliac", "leo-chauliac"],
      ["Henri Leca", "henri-leca"],
      ["Albert Lasry", "albert-lasry"],
      ["Norbert Glanzberg", "norbert-glanzberg"],
      ["Freddy Lienhart", "freddy-lienhart"],
      ["Christian Rémy", "christian-remy"],
      ["Roger Pouly", "roger-pouly"],
      ["Jacques Lalue", "jacques-lalue"],
      ["Pierre Nicolas", "pierre-nicolas"],
      ["Alphonse Masselier", "alphonse-masselier"],
      ["Pierre Spiers", "pierre-spiers"],
    ] as const;
    const sections = new Map(people.map(([name, anchor]) => [name.toUpperCase(), `<h2 id="${anchor}">${name}</h2>`]));
    const portrait = '<p><img src="/media/charles-piano-1936.jpg" width="503" height="312" alt="" loading="lazy" decoding="async"></p>';
    intro = intro
      .replace(/<img\b[^>]*\ssrc="\/media\/piano-vignette\.jpg"[^>]*>/i, "")
      .replace(/<em>\s*<strong>par Elisabeth Duncker, avec la collaboration de Jean Séraphin<\/strong>\s*<\/em>/i,
        "<small><em>Par Elisabeth Duncker</em></small>")
      .replace(/<blockquote>\s*Guy Luypaerts,[\s\S]*?<\/blockquote>\s*(?:<p>\s*\.\.\.\s*<\/p>)?/i, () =>
        '<nav aria-label="Les accompagnateurs"><ul class="accompanist-index">'
        + people.map(([name, anchor]) => `<li><a href="#${anchor}">${name}</a></li>`).join("\n") + '</ul></nav>');
    intro = presentArticlePhotos(portrait + "\n" + intro, {
      "charles-piano-1936.jpg": "Charles Trenet au piano.",
    });
    if (!body.includes('<figure class="article-figure">')) body = presentAccompanistPhotos(body);
    body = body
      .replace(/<p>\s*<strong>([^<]+)<\/strong>/gi, (original, name: string) => {
        const heading = sections.get(name);
        return heading ? heading + '\n<p>' + people.find(([label]) => label.toUpperCase() === name)![0] : original;
      })
      .replace(/(?=<p>Son successeur fut <strong>ALPHONSE MASSELIER)/i, sections.get("ALPHONSE MASSELIER") + "\n")
      .replace(/(?=<p>Il convient de mentionner ici aussi <strong>PIERRE SPIERS)/i, sections.get("PIERRE SPIERS") + "\n")
      .replace(/<strong>ALPHONSE MASSELIER<\/strong>/gi, "Alphonse Masselier")
      .replace(/<strong>PIERRE SPIERS<\/strong>/gi, "Pierre Spiers")
      .replace(/<blockquote>\.\s*<br\s*\/?>\s*/i, "<blockquote>")
      .replace(/<\/blockquote>\.\s*<br\s*\/?>\s*(Depuis,[\s\S]*?)(?=\s*<p>)/i, "</blockquote>\n<p>$1</p>")
      .replace(/<img\b[^>]*\ssrc="\/media\/luypaerts-remy\.jpg"[^>]*>/i,
        (image) => image.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:inset(0 0 11.5% 0)" '))
      .replaceAll("Affiche d’un récital de Charles Trenet.", "Affiche d’un récital de Charles Trenet à Londres, avec Norbert Glanzberg annoncé au piano.");
    body = largerImage(body, "leo-chauliac-charles-trenet.png", "chauliac-trenet.jpg", 255, 410)
      .replace(/\s*<p><\/p>/g, "");
    body = formatAccompanistSongs(body);
  }
  if (id === 117) {
    const portraits = {
      "portrait-albert-bausil.jpg": "Albert Bausil, poète et ami de Charles Trenet.",
      "bausil-portrait-chapeau.jpg": "Albert Bausil, poète et ami de Charles Trenet.",
      "bausil-dessin.jpg": "Portrait en couleurs d’Albert Bausil.",
    };
    const church = cover("eglise-saint-jacques-perpignan.jpg", "article-photo")
      .replace('alt=""', 'alt="Le clocher de briques de l’église Saint-Jacques à Perpignan"');
    intro = presentArticlePhotos(intro, portraits);
    body = body
      .replace("<p><strong>SOUS LES CLOCHES D’ICI</strong><br><em>Pour Charles Trenet</em></p>",
        `<figure class="article-figure">${church}<figcaption>Le clocher de l’église Saint-Jacques à Perpignan, cité dans le poème.<br>Photo de <a href="https://commons.wikimedia.org/wiki/File:Perpignan%2CSt_Jacques002%2Cext%C3%A9rieur2.jpg">Finoskov, Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></figcaption></figure>
<h2>Sous les cloches d’ici</h2>
<p><em>Pour Charles Trenet</em></p>`)
      .replace("chanter les goigs dels ous,", 'chanter les <em class="song-title"><a href="https://gallica.bnf.fr/accueil/fr/html/els-goigs-dels-ous-un-chant-de-paques-en-pays-catalan">goigs dels ous</a></em>,')
      .replace(/<img (?=[^>]*\bsrc="\/media\/bausil-dessin\.jpg")/,
        '<img style="clip-path:inset(0 7.4% 4.3% 0)" ');
    body = presentArticlePhotos(body, portraits);
  }
  if (id === 118) {
    const captions = {
      "trenet-1947.jpg": "Charles Trenet au micro.",
      "revoir-paris-manuscrit.jpg": "Manuscrit de Revoir Paris, signé et daté du 1er janvier 1947.",
      "etoile-trenet-1947-1.jpg": "Couverture du programme du récital Chansons et confidences, en 1947.",
      "programme-chansons-confidences.jpg": "Programme du récital de 1947, avec l’orchestre d’Albert Lasry et les chœurs Saint-Paul.",
      "opera-1951.jpg": "Opéra, le 19 septembre 1951. Jean Barreyre y rend compte du retour de Trenet à l’Étoile.",
      "l-etoile-1951.jpg": "Charles Trenet et son chapeau au Théâtre de l’Étoile, en 1951.",
      "cahiers-du-disque.jpg": "Couverture des Cahiers du disque, qui rendent compte de l’enregistrement du récital de 1952.",
    };
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    intro = intro
      .replace(/\(\s*Holding hands(?:<\/em>)?\s*(?:<em>)?\s*et(?:\s*<\/em>)?\s*(?:<em>)?\s*Boom\s*!(?:\s*<\/em>)?\s*(?:<em>)?\s*,\s*notamment\)(?:<\/em>)?/i,
        '(<em class="song-title">Holding Hands</em>, version anglaise de ' + song("j-ai-ta-main", "J’ai ta main")
        + ', et <em class="song-title">Boom !</em>, version anglaise de ' + song("boum", "Boum !") + ', notamment)')
      .replace(/(il composa )(?:(?:<em>)Revoir Paris<\/em>|Revoir Paris)/i, '$1' + song("revoir-paris", "Revoir Paris"));
    intro = presentArticlePhotos(intro, captions);

    const first = cover("etoile-1952-columbia-1.jpg", "article-photo")
      .replace('alt=""', 'alt="Pochette rouge de la première partie du récital de Charles Trenet à l’Étoile"');
    const second = cover("etoile-1952-columbia-2.jpg", "article-photo")
      .replace('alt=""', 'alt="Pochette bleue de la deuxième partie du récital de Charles Trenet à l’Étoile"');
    const programme = /<img\b[^>]*\ssrc="\/media\/programme-chansons-confidences\.jpg"[^>]*>/i.exec(body)?.[0] ?? "";
    const programmeCover = '<img src="/media/etoile-trenet-1947-1.jpg" width="322" height="429" alt="" loading="lazy" decoding="async">';

    body = body.replace(
      /<p>\s*<img\b[^>]*src="\/media\/etoile-1952\.jpg"[^>]*>\s*<br\s*\/?>\s*/i,
      () => `<div class="article-book-covers" style="clear:both">
<figure class="article-figure">${first}<figcaption>1<sup>re</sup> partie · Columbia FS 1004<br><a href="https://www.encyclopedisque.fr/disque/59590.html">Encyclopédisque</a></figcaption></figure>
<figure class="article-figure">${second}<figcaption>2<sup>e</sup> partie · Columbia FS 1005<br><a href="https://www.encyclopedisque.fr/disque/59626.html">Encyclopédisque</a></figcaption></figure>
</div>
<p>`,
    )
      .replace(/<p>\s*\(\*\*\) Lire aussi notre article[\s\S]*?<\/p>/i, "")
      .replace(/<p>\s*\(\*\) De ce concert[\s\S]*?<\/p>/i, "")
      .replace(/(<p>Le 28 novembre 1947,[\s\S]*?au Théâtre de l’Étoile\.)\s*\(\*\)\s*<\/p>/i,
        '$1</p>\n<p>' + programmeCover + programme + '</p>\n'
        + '<p>Lire aussi <a href="/articles/95-chansons-et-confidences">Chansons et confidences</a>. '
        + 'L’enregistrement du récital de 1947 figure dans le <a href="https://www.fremeaux.com/fr/537-charles-trenet-integrale-vol-7-1947-1951-3700368474129-fa087.html">volume 7 de l’Intégrale Frémeaux &amp; Associés</a>.</p>')
      .replace(/<p><strong>LE PREMIER ONE-MAN SHOW<\/strong><\/p>/i, "<h2>1947, le premier one-man-show de Trenet à l’Étoile</h2>")
      .replace(/<p><strong>DEUX MOIS À GUICHETS FERMÉS<\/strong><\/p>/i, "<h2>1951, deux mois à guichets fermés</h2>")
      .replace(/<p><strong>UNE EXPÉRIENCE SENSATIONNELLE<\/strong><\/p>/i, "<h2>1952, le récital enregistré sur deux microsillons</h2>")
      .replace(/<\/em>Les b[œo]e?ufs\s*<em>/i, "</em>" + song("les-boeufs", "Les bœufs") + "<em>")
      .replace(/<\/em>Fleur bleue\b/gi, "</em>" + song("fleur-bleue", "Fleur bleue"))
      .replace(/<\/em>La mer\s*<em>/gi, "</em>" + song("la-mer", "La mer") + "<em>")
      .replace(/<\/em>L[’']âme des poètes\s*(\.?)\s*<em>\s*/gi,
        (_, stop: string) => "</em>" + song("l-ame-des-poetes", "L’âme des poètes") + stop + " <em>")
      .replace(/<img\b[^>]*\ssrc="\/media\/l-etoile-1951\.jpg"[^>]*>/i, (image) =>
        image.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:inset(0 2.02% 20.25% 0)" '))
      .replace(/(?=<p>Dans <em>ÉCHOS<\/em>)/i,
        '<p>Le récital enregistré en 1952 est repris dans le <a href="https://www.fremeaux.com/fr/3910-charles-trenet-integrale-vol-8-1951-1952-3448960208826-fa088.html">volume 8 de l’Intégrale Frémeaux &amp; Associés</a>.</p>\n')
      .replace(/<hr\s*\/?>\s*<hr\s*\/?>/gi, "<hr/>")
      .replace(/<p><strong>\*\*\s*Lire prochainement\s*:[\s\S]*?<\/p>/i,
        '<p><a href="/articles/119-charles-trenet-un-cru-de-grande-qualite-a-l-olympia">Lire « Charles Trenet, un cru de grande qualité à l’Olympia »</a>.</p>');
    for (const [pattern, slug, title] of [
      [/La légende de sainte Catherine/i, "sainte-catherine", "La légende de Sainte-Catherine"],
      [/Le serpent python/i, "le-serpent-python", "Le serpent python"],
      [/Dans les pharmacies/i, "dans-les-pharmacies", "Dans les pharmacies"],
      [/Au revoir,? mes amis\s*!/i, "au-revoir-mes-amis", "Au revoir mes amis !"],
    ] as const) {
      if (!body.includes(`href="/chansons/${slug}"`)) body = body.replace(pattern, song(slug, title));
    }
    body = presentArticlePhotos(body, captions, {
      "l-etoile-1951.jpg": ["Lire le compte rendu du récital dans Le Monde, 17 septembre 1951", "https://www.lemonde.fr/archives/article/1951/09/17/charles-trenet-a-l-etoile_2060899_1819218.html"],
    });
  }
  if (id === 119) {
    intro = presentArticlePhotos(intro, olympiaCaptions);
    body = largerImage(body, "cd-olympia-1956.jpg", "discographie-olympia-1956.jpg", 360, 347);
    body = largerImage(body, "programme-olympia.jpg", "programme-olympia-1956.jpg", 282, 350);
    body = largerImage(body, "programme-olympia-1955-01.jpg", "programme-olympia-1955.jpg", 250, 405);
    body = presentArticlePhotos(body, olympiaCaptions)
      .replace(/<p><strong>UN ART D’ENFANCE<\/strong><\/p>/i, "<h3>Un art d’enfance</h3>")
      .replace(/<p><strong>ÉNORME AFFLUENCE À L’OLYMPIA<\/strong><\/p>/i, "<h2>1955, une salle comble</h2>")
      .replace(/<p><strong>LE TRENET 1955 UN BON CRU<\/strong><\/p>/i, "<h3>Le Trenet 1955, un bon cru</h3>")
      .replace(/<p><strong>UN NOUVEAU TRENET ÉGAL À LUI-MÊME<\/strong><\/p>/i, "<h2>1956, le récital enregistré</h2>")
      .replace(/<p><strong>LE MIRACLE TRENET<\/strong><\/p>/i, "<h3>Le miracle Trenet</h3>")
      .replace(/<p><strong>CHARLES TRENET FAIT «\s*BOUM\s*» À L’OLYMPIA<\/strong><\/p>/i,
        "<h3>Charles Trenet fait « Boum » à l’Olympia</h3>")
      .replace(/<p><strong>\*{3}Lire prochainement\s*:[\s\S]*?<\/p>/i,
        '<p><a href="/articles/120-1958-charles-trenet-a-l-alhambra-maurice-chevalier-main-dans-la-main">Lire la suite sur les récitals de 1958 à l’Alhambra</a>.</p>')
      .replace(/(?=<hr\s*\/?>\s*<div class="article-book-covers [^"]+">\s*<figure[^>]*>\s*<img[^>]*\/bruno-coquatrix-2\.jpg)/i,
        '<p>L’enregistrement du récital figure dans le <a href="https://www.fremeaux.com/fr/3859-1209-charles-trenet-integrale-vol-12-1956-1959-3448960209229-fa092.html">volume 12 de l’Intégrale Frémeaux &amp; Associés</a>.</p>\n');
    const opening = /<figure\b[^>]*>\s*<img\b[^>]*\/affiche-kiffer\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const press = /<figure\b[^>]*>\s*<img\b[^>]*\/olympia-1954\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const poster = opening.exec(intro)?.[0];
    const clipping = press.exec(body)?.[0];
    if (poster && clipping) {
      intro = intro.replace(opening, () => clipping);
      body = body.replace(press, () => "<h2>1954, la rentrée à l’Olympia</h2>\n" + poster);
    }
    const crops: Record<string, string> = {
      "affiche-kiffer.jpg": "0 6.7% 4.5% 0",
      "olympia-1954-premiere.jpg": "0 5.41% 6.3% 0",
      "olympia-1955.jpg": "0 4% 8.5% 0",
      "programme-olympia-1956.jpg": "0 0.8% 0.75% 0",
    };
    body = body.replace(/<img\b[^>]*\ssrc="\/media\/([^"]+)"[^>]*>/gi, (tag, filename: string) => {
      const crop = crops[filename];
      return crop ? tag.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:inset(' + crop + ')" ') : tag;
    });
    intro = intro.replace(/<a href="#(coquatrix|pierre|besnard)"><strong>\(lire ici\)<\/strong><\/a>/g,
      '<a href="#$1">(voir plus bas)</a>');
    body = body
      .replace(/<p><strong>Bruno Coquatrix \(1910-1979\)<\/strong>/i, '<p><strong id="coquatrix">Bruno Coquatrix (1910-1979)</strong>')
      .replace(/<p><strong>L’abbé Pierre/i, '<p><strong id="pierre">L’abbé Pierre')
      .replace(/<p>\(\*3\) <strong>Marie Besnard/i, '<p><strong id="besnard">Marie Besnard');
  }
  if (id === 120) {
    const poster = /<p><img\b[^>]*\ssrc="\/media\/affiche-kiffer-01\.jpg"[^>]*><\/p>/i.exec(intro)?.[0];
    const premiere = /<p><img\b[^>]*\ssrc="\/media\/alhambra-1958-premiere\.jpg"[^>]*><\/p>/i.exec(body)?.[0];
    if (poster && premiere) {
      intro = intro.replace(poster, () => premiere);
      body = body.replace(premiere, "").replace(/^\s*/, () => `${poster}\n`);
    }
    body = body.replace(/<img\b[^>]*\ssrc="\/media\/alhambra\.jpg"[^>]*>/i,
      () => cover("alhambra-facade-1925.jpg", "article-photo") + "<br>");
    body = body
      .replace("<p><strong>CHAPEAU BAS, MONSIEUR TRENET !</strong></p>", "<h2>Chapeau bas, monsieur Trenet !</h2>")
      .replace(/<p>(?=<img\b[^>]*\ssrc="\/media\/alhambra-facade-1925\.jpg")/i,
        "<h2>Le théâtre de l’Alhambra</h2>\n<p>")
      .replace("<p><strong>CHARLES TRENET -300 CHANSONS EN VINGT ANS</strong> <em>par Jean Portelle</em></p>",
        "<h2>Charles Trenet, 300 chansons en vingt ans</h2>\n<p><small><em>par Jean Portelle</em></small></p>");
    intro = presentArticlePhotos(intro, alhambraCaptions);
    body = presentArticlePhotos(body, alhambraCaptions, {
      "alhambra-facade-1925.jpg": ["Agence Meurisse, BnF/Gallica", "https://gallica.bnf.fr/ark:/12148/btv1b9023179h"],
    });
    body = presentAlhambraArchives(body);
  }
  if (id === 121) {
    intro = presentArticlePhotos(
      intro.includes("trenet-sur-scene-etoile-1961.jpg") ? intro : intro.replace(/<img\b[^>]*src="\/media\/trenet-1961\.jpg"[^>]*>/i,
        (portrait) => portrait + cover("trenet-sur-scene-etoile-1961.jpg", "article-photo")),
      etoile1961Captions,
    );
    body = body.includes("trenet-et-brassens-1961.jpg") ? body : body
      .replace(/<img\b[^>]*src="\/media\/trenet-brassens-etoile\.jpg"[^>]*>/i,
        (portrait) => portrait + cover("trenet-et-brassens-1961.jpg", "article-photo"))
      .replace(/\s*(<img\b[^>]*src="\/media\/programme-etoile-4\.jpg"[^>]*>)/i, "<br>$1");
    body = presentArticlePhotos(body, etoile1961Captions)
      .replace(/<p><strong>FSX 139… OU LA LEÇON D’UN RÉCITAL – par Jean Séraphin<\/strong>\s*<br>([^<]+)<\/p>/i,
        "<h2>FSX 139… ou la leçon d’un récital</h2>\n<p><small><em>Par Jean Séraphin<br>$1</em></small></p>")
      .replace(/<p><strong>LA RENTRÉE D’UN POÈTE – par Claude Fachard\.<\/strong><\/p>/i,
        "<h2>La rentrée d’un poète</h2>\n<p><small><em>Par Claude Fachard</em></small></p>")
      .replace(/<p><strong>CHARLES TRENET SANS LÉGENDE<br>([^<]+)<\/strong><\/p>/i,
        "<h2>Charles Trenet sans légende</h2>\n<p><small><em>$1</em></small></p>")
      .replace(/(<figure\b[^>]*>\s*<img\b[^>]*\/pochette-etoile\.jpg"[^>]*>[\s\S]*?<\/figure>)/i,
        '$1\n<p>Le disque du récital figure dans le <a href="https://www.fremeaux.com/fr/7737-integrale-charles-trenet-volume-15-3448960209526-fa095.html">volume 15 de l’Intégrale Frémeaux &amp; Associés</a>.</p>');
    const opening = /<div class="article-book-covers article-archive-photos">\s*(<figure\b[^>]*>\s*<img\b[^>]*\/trenet-1961\.jpg"[^>]*>[\s\S]*?<\/figure>)\s*(<figure\b[^>]*>\s*<img\b[^>]*\/trenet-sur-scene-etoile-1961\.jpg"[^>]*>[\s\S]*?<\/figure>)\s*<\/div>/i;
    const portraits = opening.exec(intro);
    if (portraits) {
      intro = intro.replace(opening, "$2");
      const pianist = '<figure class="article-figure"><img class="article-photo" src="/media/freddy-lienhart-1961.jpg" width="282" height="250" alt="Freddy Lienhart, en extérieur en 1961" loading="lazy" decoding="async">'
        + "<figcaption>Freddy Lienhart, le pianiste du récital, en 1961.</figcaption></figure>";
      body = body.replace(/(?=<p>Les critiques de presse ne se sont pas trompés)/i,
        () => '<div class="article-book-covers article-archive-photos">' + portraits[1] + pianist + "</div>\n");
    }
    const crops: Record<string, string> = {
      "etoile-autographe.jpg": "0 1.64% 11% 0",
      "trenet-brassens-etoile.jpg": "0 3.33% 11.5% 0",
      "loge-etoile-2.jpg": "0 4.5% 16.3% 0",
      "loge-etoile-3.jpg": "0 3.85% 13.5% 0",
    };
    body = body.replace(/<img\b[^>]*\ssrc="\/media\/([^"]+)"[^>]*>/gi, (tag, filename: string) => {
      const crop = crops[filename];
      return crop ? tag.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:inset(' + crop + ')" ') : tag;
    });
    intro += '\n<p>Le récital de 1961 a été photographié par Roger Pic. <a href="https://commons.wikimedia.org/wiki/Category:R%C3%A9cital_de_Charles_Trenet._Th%C3%A9%C3%A2tre_de_l%27Etoile,_1961_-_btv1b10602761k">Voir les planches-contact du fonds de la BnF</a>.</p>';
  }
  if (id === 122) {
    const portrait = cover("pierre-delanoe-aznavour-1988.jpg", "article-photo")
      .replace('alt=""', 'alt="Pierre Delanoë souriant en 1988."');
    intro = intro.replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/pierre-delanoe\.jpg"[^>]*>\s*<\/p>/i,
      () => `<figure class="article-figure">${portrait}<figcaption>Pierre Delanoë, auteur du sonnet, le 5 juillet 1988.<br>Photo recadrée de <a href="https://commons.wikimedia.org/wiki/File:Charles_Aznavour_et_Pierre_Delanoe_(1988).jpg">Claude Richardet, Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></figcaption></figure>`)
      .replace("“Sonnet pour Charles Trenet”", "<em>Sonnet pour Charles Trenet</em>")
      .replace("poème (“Ode à Charles Trenet” est signé", "poème (<em>Ode à Charles Trenet</em>) est signé")
      .replace("“Carnet d'une liberté, un titre qu'aurait certaitement", "<em>Carnet d’une liberté</em>, un titre qu’aurait certainement");
    body = body
      .replace(/<\/?(?:tr|td)>/gi, "")
      .replace(/<strong>SONNET POUR CHARLES TRENET<\/strong><br>/i, "<h2>Sonnet pour Charles Trenet</h2>\n")
      .replace(/<p><strong>ODE À CHARLES TRENET<\/strong><br><em>([^<]+)<\/em><\/p>/i,
        "<h2>Ode à Charles Trenet</h2>\n<p><small><em>$1</em></small></p>")
      .replace("raconter la mer<br>", 'raconter <em><a href="/chansons/la-mer">la mer</a></em><br>')
      .replace(/«\s*Je chante\s*»/, '<em><a href="/chansons/je-chante">Je chante</a></em>')
      .replace("par le retour des saisons<br>", 'par <em><a href="/chansons/le-retour-des-saisons">le retour des saisons</a></em><br>');
    [intro, body] = presentCentenaryPoems(intro, body);
  }
  if (id === 123) {
    const lead = /<img\b[^>]*\ssrc="\/media\/mme-trenet-01\.jpg"[^>]*>/i.exec(intro)?.[0];
    const motherAndSon = /<img\b[^>]*\ssrc="\/media\/mme-trenet-08\.jpg"[^>]*>/i.exec(body)?.[0];
    if (lead && motherAndSon) {
      intro = intro.replace(lead, () => motherAndSon);
      body = body.replace(motherAndSon, () => lead);
    }
    intro = intro.replace("<strong><em>Par Elisabeth Duncker</em></strong>", "<small><em>Par Elisabeth Duncker</em></small>")
      .replace(/sa «\s*Route enchantée\s*»/, 'sa <a href="/chansons/la-route-enchantee">Route enchantée</a>');
    const characterPortrait = /<img\b[^>]*\ssrc="\/media\/mme-trenet-11\.jpg"[^>]*>/i.exec(body)?.[0];
    if (characterPortrait) {
      body = body.replace(characterPortrait, "").replace(/<p>(?=<strong>Le caractère n’était pas tout en or)/i,
        () => `<p>${characterPortrait}</p>\n<p>`);
    }
    const house = cover("maison-natale-charles-trenet-narbonne.jpg", "article-photo");
    body = body
      .replace(/<p>(?=<img\b[^>]*\ssrc="\/media\/mme-trenet-benno-13\.jpg")/i, () => `<p>${house}</p>\n<p>`)
      .replace(/<\/blockquote><br>(<img\b[^>]*\ssrc="\/media\/mme-trenet-04\.jpg"[^>]*>)<br><strong>Sa passion : la lecture<\/strong>/i,
        "</blockquote>\n<p>$1</p>\n<h2>Sa passion : la lecture</h2>")
      .replace(/<p><strong>([^<]+)<\/strong><\/p>(?=\s*<(?:p|blockquote)>)/g,
        "<h2>$1</h2>")
      .replace("parce que la route enchantée n’a pas", 'parce que <em><a href="/chansons/la-route-enchantee">la route enchantée</a></em> n’a pas')
      .replace("c’est la mer que Charles a décrite", 'c’est <a href="/chansons/la-mer">la mer</a> que Charles a décrite')
      .replace(/sous le titre «\s*Mes jeunes années\s*»/, "sous le titre <em>Mes jeunes années</em>")
      .replace("<strong>« Mes jeunes années »</strong>", "<strong><em>Mes jeunes années</em></strong>");
    body = largerImage(body, "livre-jeunes-annees.jpg", "mes-jeunes-annees-laffont-1978.webp", 280, 456);
    intro = presentArticlePhotos(intro, marieLouiseCaptions);
    body = presentArticlePhotos(body, marieLouiseCaptions, {
      "maison-natale-charles-trenet-narbonne.jpg": ["Jean-Hugues Roy, Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Charles-Trenet.jpg"],
      "mes-jeunes-annees-laffont-1978.webp": ["Voir la notice dans le catalogue des bibliothèques de Perpignan", "https://perpinianum.fr/Perpinianum/detailstatic.aspx?RSC_BASE=SYRACUSE&amp;RSC_DOCID=406222"],
    }).replace("Jean-Hugues Roy, Wikimedia Commons</a></figcaption>",
      'Jean-Hugues Roy, Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">CC BY-SA 4.0</a></figcaption>');
    body = presentMarieLouiseArchives(body);
  }
  if (id === 124) {
    const captions = {
      "bruno1.jpg": "Bruno Jamin, auteur de cet hommage.",
      "charles-piegons.jpg": "Charles Trenet et les pigeons, illustration de l’article.",
      "canigou-enneige-daussaint.jpg": "Le Canigou enneigé vu de Canet-en-Roussillon, le 3 avril 2026. Photo Dominic Daussaint.",
      "mer-canet-daussaint.jpg": "La mer à Canet-en-Roussillon, le 9 novembre 2026. Photo Dominic Daussaint.",
    };
    const mountain = cover("canigou-enneige-daussaint.jpg", "article-photo");
    const sea = cover("mer-canet-daussaint.jpg", "article-photo");
    intro = presentArticlePhotos(intro, captions);
    body = body
      .replace(/<tr>\s*<td>([\s\S]*?)(?=\s*<p>J’ai versé une larme)/i,
        (_stanza, verses) => `<p>${mountain}</p>\n<p>${verses.trim()}</p>`)
      .replace(/<\/(?:tr|td)>/gi, "")
      .replace(/qu’\s*«\s*la mer\s*»/, 'qu’<em><a href="/chansons/la-mer">la mer</a></em>')
      .replace(/«\s*le piano d’la plage\s*»/, '<em><a href="/chansons/le-piano-de-la-plage">le piano d’la plage</a></em>')
      .replace("Ou la Nationale sept", 'Ou la <em><a href="/chansons/route-nationale-7">Nationale sept</a></em>')
      .replace("Dans cette douce France", 'Dans cette <em><a href="/chansons/douce-france">douce France</a></em>')
      .replace("Tomber du ciel.", '<em><a href="/chansons/tombe-du-ciel">Tomber du ciel</a></em>.')
      .replace("<br>Bruno Jamin</p>", `</p>\n<p><small><em>Bruno Jamin</em></small></p>\n<p>${sea}</p>`);
    [intro, body] = presentJaminTribute(intro, presentArticlePhotos(body, captions));
  }
  if (id === 125) {
    const captions = {
      "bobino-1966-16.jpg": "Charles Trenet, les bras ouverts.",
      "bobino-1966-parisien-suspense.jpg": "Le Parisien annonce le report de la première.",
      "bobino-1966-rdv-paris.jpg": "Paris-Jour revient sur le rendez-vous manqué.",
      "bobino-1966-annonce-report.jpg": "À l’entrée de Bobino, le panneau annonce le report au 4 mars.",
      "bobino-1966-scene-musicien.jpg": "Charles Trenet et ses musiciens sur la scène de Bobino.",
      "bobino-1966-billet-grand-format.jpg": "Billet d’orchestre pour une représentation du vendredi à 21 h.",
      "bobino-1966-invitation.jpg": "Invitation au récital de Charles Trenet.",
      "bobino-1966-facade-bobino.jpg": "La façade de Bobino à l’affiche de Charles Trenet.",
      "bobino-1966-france-soir.jpg": "Le retour sur scène de Trenet dans France-Soir.",
      "bobino-1966-scene1.jpg": "Charles Trenet en scène, entouré de ses musiciens.",
      "bobino-1966-scene-grand-format.jpg": "Charles Trenet au micro de Bobino.",
      "bobino-1966-candide.jpg": "Le Nouveau Candide consacre un portrait à Charles Trenet.",
      "bobino-1966-jacob-nv-candide.jpg": "Les dessins de Max Jacob par Charles Trenet, reproduits dans Le Nouveau Candide.",
      "bobino-1966-programme-interieur.jpg": "Le programme annonce Jo, Jac et Joni, puis le récital de Charles Trenet.",
      "bobino-1966-pgm-hebey.jpg": "Une page du programme conçu par Émile Hebey.",
      "33t-barclay.jpg": "Une pochette de Charles Trenet chez Barclay.",
    };
    intro = presentArticlePhotos(intro, captions);
    body = largerImage(body, "bobino-1966-suspense.jpg", "bobino-1966-parisien-suspense.jpg", 351, 480);
    body = largerImage(body, "bobino-1966ticket.jpg", "bobino-1966-billet-grand-format.jpg", 368, 480);
    body = largerImage(body, "bobino-1966-scene3.jpg", "bobino-1966-scene-grand-format.jpg", 369, 480);
    body = largerImage(body, "bobino-1966-pgm.jpg", "bobino-1966-programme-interieur.jpg", 344, 480);
    body = presentArticlePhotos(body, captions);
  }
  if (id === 126) {
    const captions = {
      "theatre-ville-1969-portrait-couleur.jpg": "Charles Trenet dans son complet de scène.",
      "theatre-ville-1969-rencontre-1.jpg": "Charles Trenet en conversation.",
      "theatre-ville-1969-rencontre-2.jpg": "Charles Trenet lors d’une rencontre autour du récital.",
      "th-ville-figaro.jpg": "La critique de Françoise Varenne dans Le Figaro.",
      "theatre-ville-1969-dessin.jpg": "Charles Trenet croqué au crayon.",
      "theatre-ville-1969-recital.jpg": "Charles Trenet au micro.",
      "th-ville-6.jpg": "La façade du Théâtre de la Ville à l’époque du récital.",
      "theatre-sarah-bernhardt-2023.jpg": "La même façade, place du Châtelet, en novembre 2023.",
      "theatre-ville-1969-entree.jpg": "L’affiche de Charles Trenet à l’entrée du théâtre.",
      "theatre-ville-1969-affiche.jpg": "L’affiche du récital de 18 h 30.",
      "th-ville-billet.jpg": "Un billet d’invitation au Théâtre de la Ville.",
      "theatre-ville-1969-annonce.jpg": "L’annonce du récital dans le programme du théâtre.",
      "th-ville-4.jpg": "L’entretien de Vassilis Alexakis dans Le Figaro littéraire.",
    };
    intro = largerImage(intro, "th-ville9.jpg", "theatre-ville-1969-portrait-couleur.jpg", 342, 480);
    intro = presentArticlePhotos(intro.replace(/<p>(<img\b[^>]*>)(<strong><em>Par Elisabeth Duncker<\/em><\/strong>)<\/p>/i,
      "<p>$2</p>\n<p>$1</p>"), captions);
    body = largerImage(body, "th-ville-7.jpg", "theatre-ville-1969-rencontre-1.jpg", 154, 370);
    body = largerImage(body, "th-ville-8.jpg", "theatre-ville-1969-rencontre-2.jpg", 159, 421);
    body = largerImage(body, "th-ville.jpg", "theatre-ville-1969-dessin.jpg", 332, 480);
    body = largerImage(body, "th-ville-3.jpg", "theatre-ville-1969-recital.jpg", 320, 480);
    body = largerImage(body, "th-ville-5.jpg", "theatre-ville-1969-entree.jpg", 412, 480);
    body = largerImage(body, "th-ville-1.jpg", "theatre-ville-1969-affiche.jpg", 234, 480);
    body = largerImage(body, "th-ville-annonce.jpg", "theatre-ville-1969-annonce.jpg", 216, 480);
    const facade = cover("theatre-sarah-bernhardt-2023.jpg", "article-photo");
    body = body
      .replace(/<img\b[^>]*src="\/media\/th-ville-6\.jpg"[^>]*>/i, "$&" + facade)
      .replace(/(<img\b[^>]*src="\/media\/th-ville-billet\.jpg"[^>]*>)(\s*<img\b[^>]*src="\/media\/theatre-ville-1969-annonce\.jpg"[^>]*>)/i,
        "$2</p>\n<p>$1");
    body = presentArticlePhotos(body, captions, {
      "theatre-sarah-bernhardt-2023.jpg": ["ZeusUpsistos, Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Sarah-Bernhardt_1.jpg"],
    }).replace("ZeusUpsistos, Wikimedia Commons</a></figcaption>",
      'ZeusUpsistos, Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">CC BY-SA 4.0</a></figcaption>');
  }
  if (id === 127) {
    const captions = {
      "georges-vignette.jpg": "Georges El Assidi croqué dans Charlie Hebdo.",
      "cabu-trenet.jpg": "Charles Trenet dessiné par Cabu.",
      "trenet-avion.jpg": "Charles Trenet salue depuis la passerelle d’un avion.",
      "biblio-trenet-meconnu.jpg": "Trenet méconnu, de Vincent Lisita, aux éditions Les Échappés.",
      "trenetophiles-exposition-paris-2013.jpg": "Des amis de Charles Trenet devant l’affiche de l’exposition parisienne de 2013, avec Dominic Daussaint et Henri Chenut. Collection D. Daussaint.",
    };
    const exhibition = cover("trenetophiles-exposition-paris-2013.jpg", "article-photo");
    intro = presentArticlePhotos(intro, captions);
    body = largerImage(body, "trenet-couve.jpg", "biblio-trenet-meconnu.jpg", 300, 361)
      .replace(/&lt;\s*(?=<strong>ON PARLE SOUVENT)/, "")
      .replace(/(<p><em>Il y a beaucoup de monde à l’exposition[\s\S]*?<\/p>)/,
        (_match, paragraph: string) => paragraph + "\n<p>" + exhibition + "</p>")
      .replace(/<em>Propos recueillis par Vincent Lisita, auteur de <\/em>\s*Trenet méconnu<em>\s*, aux <\/em>Échappés\./,
        "Propos recueillis par Vincent Lisita, auteur de <em>Trenet méconnu</em>, aux éditions Les Échappés.");
    body = presentArticlePhotos(body, captions);
    [intro, body] = presentElAssidiInterview(intro, body);
  }
  if (id === 128) {
    const liberation = cover("liberation-paris-hotel-de-ville-1944.jpg", "article-photo");
    intro = intro
      .replace(/(<p>J'ai pensé que les comités d'épuration)/, "<p>" + liberation + "</p>\n$1")
      .replace("« Jazz et société sous l'Occupation » par Régnier Gérard",
        "<em>Jazz et société sous l'Occupation</em>, de Gérard Régnier");
    intro = presentArticlePhotos(intro, epurationCaptions, {
      "liberation-paris-hotel-de-ville-1944.jpg": ["Paris Musées / musée Carnavalet, PH20215 (CC0)", "https://www.parismuseescollections.paris.fr/fr/musee-carnavalet/oeuvres/liberation-de-paris-25-aout-1944-reception-a-l-hotel-de-ville-de-l-etat"],
    });
    body = body
      .replace(/<\/blockquote>\s*<br\s*\/?>\s*(<img\b[^>]*src="\/media\/trenet-mise-au-point\.jpg"[^>]*>)/i,
        "</blockquote>\n<p>$1</p>")
      .replace(/<em>Romance de Paris, Frédérica, Adieu Léonard(?:<\/em> et <em>| et )La Cavalcade des heures\s*<\/em>/,
        "<em>Romance de Paris</em>, <em>Frédérica</em>, <em>Adieu Léonard</em> et <em>La Cavalcade des heures</em> ")
      .replace(/<\/em>\s*Trenet méconnu<em>\s*, aux\s*<\/em>Échappés\.\./,
        "</em> <em>Trenet méconnu</em>, aux éditions Les Échappés.")
      .replace("<em>Trenet méconnu !</em>", "<em>Trenet méconnu</em> !");
    body = presentArticlePhotos(largerImage(body, "trenet-couve.jpg", "biblio-trenet-meconnu.jpg", 300, 361), epurationCaptions);
    [intro, body] = presentEpurationDossier(intro, body);
  }
  if (id === 129) {
    intro = presentArticlePhotos(
      intro.replace(/(<br\s*\/?>)(<img\b[^>]*>)\s*(<strong><em>Par Elisabeth Duncker<\/em><\/strong>)/i, "$1$3$2"),
      olympia1971Captions,
    );
    body = body.replace(/<\/blockquote>\s*<br\s*\/?>\s*((?:<img\b[^>]*>\s*)+)/gi, "</blockquote>\n<p>$1</p>\n");
    body = largerImage(body, "45t-bal-de-la-nuit.jpg", "olympia-1971-au-bal-de-la-nuit.jpg", 250, 250)
      .replace(/<img\b[^>]*src="\/media\/olympia-1971-au-bal-de-la-nuit\.jpg"[^>]*>/i,
        (tag) => tag.includes(' style="') ? tag : tag.replace("<img ", '<img style="clip-path:inset(2.5% 2.8% 3.5% 3.1%)" '));
    body = largerImage(body, "45t-oiseau-vacances.jpg", "olympia-1971-oiseau-des-vacances.jpg", 250, 253);
    body = largerImage(body, "album-fidele-71.jpg", "olympia-1971-fidele.jpg", 370, 372);
    body = largerImage(body, "annonce-olympia-71.jpg", "olympia-1971-annonce-grand-format.jpg", 181, 480);
    const televisionCover = cover("olympia-1971-tele-7-jours.jpg", "article-photo");
    body = body
      .replace(/<blockquote>\s*<br\s*\/?>\s*(<img\b[^>]*src="\/media\/olympia-1971-fidele\.jpg"[^>]*>)/i, "<p>$1</p>\n<blockquote>")
      .replace(/(<p>En février 1971, après avoir reçu au MIDEM[\s\S]*?<\/p>)/,
        '$1\n<p><img src="/media/distinctions-midem-1971.jpg" width="447" height="250" alt="" loading="lazy" decoding="async"></p>')
      .replace("<p>Que de compliments aussi dans la presse !</p>",
        "<p>Que de compliments aussi dans la presse !</p>\n<p>" + televisionCover + "</p>")
      .replace("qu’il cultive dans son jardin extraordinaire.</p>", "qu’il cultive dans son jardin extraordinaire.</em></p>")
      .replace("<p>Les jeunes ? Il en parle beaucoup, monsieur Trenet. Ça le tracasse, l’inquiète.</em>",
        "<p><em>Les jeunes ? Il en parle beaucoup, monsieur Trenet. Ça le tracasse, l’inquiète.</em>");
    body = presentArticlePhotos(body, olympia1971Captions, olympia1971Sources);
    body = body.replace("Quatre vues de Charles Trenet sur scène à l’Olympia.</figcaption>",
      'Quatre vues de Charles Trenet sur scène à l’Olympia.<br><a href="https://www.galerie-roger-viollet.fr/fr/photo-charles-trenet-1913-2001-chanteur-et-844461-2643448186">Autre photo du récital, à la galerie Roger-Viollet</a></figcaption>');
  }
  if (id === 130) {
    const captions = {
      "leo-chauliac-charles-trenet.png": "Charles Trenet et son pianiste Léo Chauliac, dans une coupure de presse.",
      "maurice-roget.jpg": "Maurice Roget, pianiste et impresario, évoqué par Léo Chauliac.",
      "chauliac-trenet.jpg": "Charles Trenet et Léo Chauliac au piano.",
    };
    intro = largerImage(intro, "vignette-chauliac.jpg", "leo-chauliac-charles-trenet.png", 360, 362)
      .replace(/<em>\s*paru dans <\/em>Radio Luxembourg 55<em>\s*Almanach magazine, p\. 104-105<\/em>/,
        "Paru dans <em>Radio Luxembourg 55, Almanach magazine</em>, p. 104–105.")
      .replace(/<\/em>\s*Trenet méconnu<em>\s*, aux\s*<\/em>Échappés\.<em>\./,
        "</em> <em>Trenet méconnu</em>, aux éditions Les Échappés.<em>")
      .replace("quand i1 plaît", "quand il plaît");
    body = body
      .replace("<em>Les Yeux de ma mère</em>", '<em class="song-title">Les yeux de ma mère</em>')
      .replace(/jouait\s*:\s*<em>\s*«\s*J['’]ai deux amours\s*»\s*<\/em>/,
        'jouait <em class="song-title">J’ai deux amours</em>')
      .replace(/(<p>Un soir, il jouait[\s\S]*?<\/p>)/,
        '$1\n<p><img src="/media/maurice-roget.jpg" width="240" height="310" alt="" loading="lazy" decoding="async"></p>')
      .replace(/<em>D['’]une prison\s*(?:&lt;|\()\*1\)<\/em>/, "<em>D’une prison</em> (*1)")
      .replace("La chanson, c'est <em>Verlaine</em>", 'La chanson, c’est <em class="song-title">Verlaine</em>')
      .replace(/<em>Lire aussi le texte d’Elisabeth Duncker\s*<\/em>\s*Charles et ses accompagnateurs/,
        'Lire aussi <a href="/articles/116-charles-et-ses-accompagnateurs">Charles et ses accompagnateurs</a>, par Elisabeth Duncker.')
      .replace(/Note de Vincent Lisita\s*:\s*<br>\s*\(\*\s*\)\s*-/,
        "(*1) Note de Vincent Lisita.")
      .replace("<em>Chanson d'automne.</em>", "<em>Chanson d’automne</em>.")
      .replace(/<em>D['’]une prison : « ([^»]+) »\.<\/em>/, "<em>D’une prison</em> : « $1 ».");
    intro = presentArticlePhotos(intro, captions);
    body = presentArticlePhotos(body, captions, {
      "chauliac-trenet.jpg": ["Voir aussi une photo de répétition, janvier 1947", "https://www.bridgemanimages.com/en/noartistknown/french-singer-charles-trenet-during-rehearsals-with-his-pianist-leo-chauliac-january-1947-photo/photograph/asset/1657366"],
    });
  }
  if (id === 131) {
    intro = presentArticlePhotos(
      intro.replace(/<img\b[^>]*src="\/media\/sur-scene-1\.jpg"[^>]*>/i,
        (portrait) => portrait + cover("trenet-sur-scene-olympia-1975.jpg", "article-photo")),
      olympia1975Captions,
    );
    body = body
      .replace(/(<img\b[^>]*>)\s*>\s*(?=<img\b)/gi, "$1")
      .replace(/(&lt;)(?=<strong>LES ADIEUX JOYEUX DE TRENET)/, "")
      .replace(/\s*(<img\b[^>]*src="\/media\/olympia-1975-07\.jpg"[^>]*>)/i, "<br>$1")
      .replace(/<p>([\s\S]*?)<\/p>/gi, (paragraph, wording: string) => {
        // These pictures interrupt sentences inside an italicised quotation.
        const figures: string[] = [];
        const text = wording.replace(/<img\b[^>]*src="\/media\/(?:olympia-1975-pub|olympia-invitation|avec-dali-1|sur-le-fil)\.jpg"[^>]*>/gi, (image) => {
          figures.push(image);
          return "";
        });
        return figures.length ? `<p>${text}</p>\n<p>${figures.join("")}</p>` : paragraph;
      });
    body = largerImage(body, "cd-olympia.jpg", "discographie-olympia-1975.jpg", 325, 325);
    body = largerImage(body, "45t-la-dame-au-piano.jpg", "olympia-1975-la-dame-au-piano.jpg", 250, 250);
    body = presentOlympia1975Photos(body);
  }
  if (id === 132) {
    const jeChante = '<em class="song-title"><a href="/chansons/je-chante">Je chante</a></em>';
    intro = largerImage(intro, "jean-seraphin-02.jpg", "ruban-1967-jean-seraphin.jpg", 283, 330)
      .replace(/«\s*Je chante\s*»/g, jeChante);
    intro = presentArticlePhotos(intro, rubanCaptions);
    body = body.replace(/<br\s*\/?>\s*(<img\b[^>]*src="\/media\/coffret-emi\.jpg"[^>]*>)\s*(<br\s*\/?>[\s\S]*?<\/p>)/i,
      "$2\n<p>$1</p>");
    body = largerImage(body, "robert-rocca.jpg", "ruban-1967-robert-rocca.jpg", 364, 480);
    body = largerImage(body, "tino-rossi.jpg", "ruban-1967-tino-rossi.jpg", 343, 480);
    body = largerImage(body, "coffret-emi.jpg", "dedicace-jean-seraphin.jpg", 420, 383)
      .replace(/<img\b[^>]*src="\/media\/dedicace-jean-seraphin\.jpg"[^>]*>/i,
        (image) => image.includes(' style="') ? image : image.replace("<img ", '<img style="clip-path:inset(0% 1.37% 1.33% 0%)" '))
      .replace(/«\s*Je chante\s*»|<a href="\/chansons\/je-chante">Je chante<\/a>/g, jeChante)
      .replace(/«\s*L’âme des poètes\s*»/, '<em class="song-title"><a href="/chansons/l-ame-des-poetes">L’âme des poètes</a></em>')
      .replace(/«\s*La mer\s*»/, '<em class="song-title"><a href="/chansons/la-mer">La mer</a></em>')
      .replace(/«\s*Y’a d’la joie\s*[«»]\s*(?=,)/, '<em class="song-title"><a href="/chansons/y-a-d-la-joie">Y’a d’la joie</a></em>')
      .replace(/«\s*la rose\s*»/, '<em class="song-title">la rose</em>')
      .replace(/«\s*Les bœufs\s*»/, '<em class="song-title">Les bœufs</em>')
      .replace("« Toutes mes chansons »", "<em>Toutes mes chansons</em>")
      .replace("(Valse du Moulin Rouge)", '(<em class="song-title">Valse du Moulin Rouge</em>)');
    body = presentArticlePhotos(body, rubanCaptions);
    const mireille = /<figure class="article-figure"><img\b[^>]*src="\/media\/mireille-mathieu\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const reception = /(Georges Auric donne en définitive son ruban à Mireille[^<]*<\/p>)/;
    const photo = body.match(mireille)?.[0];
    if (photo && reception.test(body)) {
      body = body.replace(photo, "").replace(reception, "$1\n" + photo.replace("</figcaption>",
        '<br><a href="https://www.bridgemanimages.com/fr/noartistknown/french-singer-mireille-mathieu-have-won-a-prize-during-a-gala-paris-december-6-1967-b-w-photo/black-and-white-photograph/asset/1671446">Voir une photo de la remise du ruban à Mireille Mathieu</a></figcaption>'));
    }
    if (!body.includes('class="article-transcription"')) {
      body = body.replace(/<figure class="article-figure"><img\b[^>]*src="\/media\/texte-mireille-mathieu\.jpg"[^>]*>[\s\S]*?<\/figure>/i,
        (figure) => figure + "\n" + mireilleMathieuTranscription);
    }
  }
  if (id === 133) {
    intro = presentArticlePhotos(
      intro.replace(/(<img\b[^>]*>)\s*(<strong><em>Par Elisabeth Duncker\.<\/em><\/strong>)/i, "$2$1"),
      album1981Captions,
    );
    body = body.includes('class="article-figure"') ? body : body
      .replace(/\s*(<img\b[^>]*src="\/media\/(?:grand-echiquier-rossi|sans-famille-02)\.jpg"[^>]*>)/gi, "<br>$1")
      .replace(/<br\s*\/?>\s*(<img\b[^>]*src="\/media\/y-a-ma-kamabah\.jpg"[^>]*>)\s*<\/em>/i, "</em><br>$1")
      .replace(/&lt;\s*(?=\(\*1\) Pierre Bouteiller)/, "");
    body = largerImage(body, "album-vrai.jpg", "album-vrai-1981-cbs.jpg", 410, 411);
    body = largerImage(body, "45t-sans-famille.jpg", "45t-sans-famille-cbs.jpg", 270, 269);
    body = largerImage(body, "45t-tino-rossi.jpg", "45t-soufflez-les-bougies-rossi.jpg", 250, 250);
    body = presentArticlePhotos(body, album1981Captions, {
      "album-vrai-1981-cbs.jpg": ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/70728.html"],
      "45t-sans-famille-cbs.jpg": ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/13930.html"],
      "45t-soufflez-les-bougies-rossi.jpg": ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/20581.html"],
    });
    const thumbnail = /<figure\b[^>]*>\s*<img\b[^>]*\/vignette-vrai\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const album = /<figure\b[^>]*>\s*<img\b[^>]*\/album-vrai-1981-cbs\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const coverFigure = body.match(album)?.[0];
    if (coverFigure && thumbnail.test(intro)) {
      intro = intro.replace(thumbnail, () => coverFigure.replace("<figcaption>Pochette du 33-tours Vrai ! Vrai ! Vrai !",
        "<figcaption>Pochette du 33-tours <cite>Vrai ! Vrai ! Vrai !</cite>"));
      body = body.replace(album, "");
    }

    body = body.replaceAll("Manuscrit de L’Écologiste, première page.", "Manuscrit de L’Écologiste, feuillet numéroté 1.")
      .replaceAll("Manuscrit de L’Écologiste, deuxième page.", "Manuscrit de L’Écologiste, feuillet numéroté 4.");
    const broadcast = /(<figcaption>Charles Trenet avec Tino et Laurent Rossi au Grand Échiquier\.)(<\/figcaption>)/i;
    body = body
      .replace(broadcast,
        '$1<br><a href="https://catalogue.ina.fr/doc/TV-RADIO/DA_CPB88000166/tino-rossi">Notice de l’émission du 29 janvier 1981 à l’INA</a>$2')
      .replace(/<p><strong>\s*MARS 1981 : STUDIO DAVOUT,[^<]+<\/strong><\/p>/i,
        "<h2>Mars 1981, les séances au studio Davout</h2>\n<p>73 bis, boulevard Davout, Paris 20<sup>e</sup></p>")
      .replace(/<p><strong>LE MAGAZINE DE PIERRE BOUTEILLER<\/strong><\/p>/i,
        "<h2>Le Magazine de Pierre Bouteiller</h2>")
      .replace(/(?=<hr\s*\/?>\s*<figure\b[^>]*>\s*<img\b[^>]*\/pierre-bouteiller-portrait\.jpg)/i,
        '<h2>Sur scène en juin 1981</h2>\n<figure class="article-figure">'
        + '<img class="article-photo" style="clip-path:inset(0 2.7% 2.25% 0)" src="/media/rond-point6.jpg" width="370" height="400" alt="Charles Trenet salue, debout parmi les artistes du Théâtre du Rond-Point" loading="lazy" decoding="async">'
        + '<figcaption>Charles Trenet salue les autres artistes lors de la soirée du 29 juin 1981 au Théâtre du Rond-Point.</figcaption></figure>\n'
        + '<p><a href="/articles/136-charles-trenet-au-theatre-du-rond-point-29-juin-1981">Lire le récit de la soirée au Théâtre du Rond-Point</a>.</p>\n');
  }
  if (id === 134) {
    const captions = {
      "adieu-leonard-lisita1.jpg": "Document publicitaire d’Adieu Léonard, film de Pierre Prévert sorti en 1943.",
      "alieu-leonard-lisita2.jpg": "Charles Trenet dans une scène d’Adieu Léonard.",
      "biblio-trenet-meconnu.jpg": "Trenet méconnu, par Vincent Lisita, aux éditions Les Échappés.",
    };
    intro = intro
      .replace(/<p>\s*<img\b[^>]*src="\/media\/trenet-phone\.jpg"[^>]*>\s*<\/p>\s*/i, "")
      .replace(/En l'automne 1943/, "À l’automne 1943")
      .replace(/<p>"(M\. Trenet est comique[^<]*?)\.\.\."\s*\(\*1\)", ironise l'hebdomadaire <em>Comoedia<\/em>, dans un article publi\u00E9 le 2 octobre"!<\/p>/i,
        "<p>\u00AB $1\u2026 \u00BB, ironise l\u2019hebdomadaire <cite>Com\u0153dia</cite> le 2 octobre 1943.</p>")
      .replace(/que le même journal publie deux semaines plus tard\.\s*\(\*2\)"/,
        "publiée par le même journal le 16 octobre 1943.")
      .replace(/<em>(La Route enchantée|Je chante|Romance de Paris|Frédérica|Adieu Léonard|La Cavalcade des heures)<\/em>/g, "<cite>$1</cite>");
    const illustrations = [...body.matchAll(/<img\b[^>]*src="\/media\/(?:adieu-leonard-lisita1|alieu-leonard-lisita2)\.jpg"[^>]*>/gi)].map(([image]) => image);
    body = body
      .replace(/<p>\s*<img\b[^>]*src="\/media\/(?:adieu-leonard-lisita1|alieu-leonard-lisita2)\.jpg"[^>]*>\s*<\/p>\s*/gi, "")
      .replace(/<p><strong>Une lettre de Charles Trenet\s*-\s*Rythme musical et rythme d['’]images\s*<\/strong><\/p>/i,
        '<h2>Rythme musical et rythme d’images</h2>\n<p><em>Lettre ouverte de Charles Trenet publiée dans <cite>Comœdia</cite> le 16 octobre 1943.</em></p>\n<blockquote class="trenet-letter">')
      .replace(/<p>Charles Trenet\.<\/p>\s*<hr\s*\/?>[\s\S]*?<hr\s*\/?>/i,
        '<footer>Charles Trenet.</footer></blockquote>\n'
        + '<p><a href="https://catalogue.bnf.fr/ark:/12148/cb32745939d.public">Consulter la notice de <cite>Comœdia</cite> à la Bibliothèque nationale de France</a>.</p>\n'
        + '<h2><cite>Adieu Léonard</cite></h2>\n<p>' + illustrations.join("") + '</p>\n'
        + '<p>La Cinémathèque française conserve les <a href="https://www.cinematheque.fr/seance/39979">essais d’acteurs du film</a>. '
        + 'Sur le site, retrouvez la <a href="/articles/61-a-chaque-chanson-son-film">filmographie de Charles Trenet</a>.</p>')
      .replace(/\bDrôle de drame(?= \()/, "<cite>Drôle de drame</cite>")
      .replace(/\bLa Règle du jeu(?= et tant d'autres)/, "<cite>La Règle du jeu</cite>")
      .replace(/<p><em><strong>NOTE\s*:\s*<\/strong>[\s\S]*?(<img\b[^>]*src="\/media\/trenet-couve\.jpg"[^>]*>)\s*<\/p>/i,
        (_, coverImage: string) => '<h2><cite>Trenet méconnu</cite></h2>\n'
          + '<p>Vincent Lisita, qui nous a transmis cet article, a publié <cite>Trenet méconnu</cite> aux éditions Les Échappés. L’ouvrage évoque des aspects moins connus de la vie de Trenet et présente plusieurs photographies alors inédites.</p>\n<p>'
          + coverImage + '</p>');
    body = presentArticlePhotos(largerImage(body, "trenet-couve.jpg", "biblio-trenet-meconnu.jpg", 500, 601), captions);
  }
  if (id === 135) {
    const captions = {
      "charles-poete.jpg": "Charles Trenet à sa table, devant un vase de fleurs.",
      "lettre-bonheur.jpg": "Dédicace à Charles Trenet en témoignage d’amitié.",
      "dedidace-max-jacob.jpg": "Dédicace manuscrite de Max Jacob à Charles Trenet.",
      "poeme-femme-soucis.jpg": "Fragment d’un texte de Charles Trenet reproduit dans Paris, des rues et des chansons.",
      "lettre-fouchet.jpg": "Lettre manuscrite de Max-Pol Fouchet sur la poésie de Charles Trenet.",
      "lettre-soupault.jpg": "Lettre manuscrite de Philippe Soupault à propos de Charles Trenet.",
      "lettre-montherlant2.jpg": "Lettre d’Henry de Montherlant à Charles Trenet, Alger, 3 mars 1933.",
      "la-priere-des-prisonniers2.jpg": "Manuscrit de La prière des prisonniers.",
      "texte-crepuscule.jpg": "Manuscrit de Crépuscule, sur papier à en-tête de Nogent-sur-Marne.",
      "quel-est-mon-destin2.jpg": "Quel est mon destin ? Manuscrit de l’examen d’entrée de Trenet à la Sacem, le 24 janvier 1933.",
      "recueil-poesie.jpg": "Avant-propos d’un recueil de poésie manuscrit de Charles Trenet, dédié à sa mère.",
      "lettre-paul-fort.jpg": "Hommage manuscrit signé Paul Fort.",
    };
    const documents = new Map(
      [...(intro + body).matchAll(/<img\b[^>]*\ssrc="\/media\/([^"]+)"[^>]*>/gi)].map(([image, file]) => [file, image]),
    );
    const browse = (files: (keyof typeof captions)[], links: Record<string, [string, string]> = {}) => {
      const images = files.map((name) => {
        const image = (documents.get(name) ?? "").replace(/\sclass="[^"]*"/, "");
        return name === "lettre-montherlant2.jpg"
          ? image.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:inset(11.6% 51% 2.4% 0)" ')
          : image;
      });
      return presentArticlePhotos("<p>" + images.join("") + "</p>", captions, links);
    };

    const songNames: Record<string, [string, string?]> = {
      "/chansons/sans-famille": ["Sans famille", "Scène de famille"],
      "/chansons/la-famille-musicienne": ["La famille musicienne", "Famille"],
      "/chansons/les-corbeaux": ["Les corbeaux"],
    };
    const poems: string[] = [];
    const songs: string[] = [];
    for (const [, href, label] of body.matchAll(/<a href="(\/(?:textes|chansons)\/[^"]+|\/articles\/113-noel-un-poeme-inedit)"[^>]*>([\s\S]*?)<\/a>/gi)) {
      if (!href || !label) continue;
      const title = label.replace(/<[^>]+>/g, "").trim();
      if (!title) continue;
      const song = songNames[href];
      if (song) {
        const [name, oldTitle] = song;
        const alternate = oldTitle ? " <small>(" + oldTitle + ")</small>" : "";
        songs.push(`<li><em class="song-title"><a href="${href}">${name}</a></em>${alternate}</li>`);
      } else {
        const poem = href === "/textes/ma-poesie" ? "Ma poésie" : title.replace(/\s+\?/g, " ?");
        poems.push(`<li><a href="${href}">${poem}</a></li>`);
      }
    }

    intro = '<p>Parmi les textes de Charles Trenet, certains ont été écrits comme des poèmes. '
      + '<a href="/textes/quel-est-mon-destin"><cite>Quel est mon destin ?</cite></a> date de son examen d’entrée à la Sacem, en janvier 1933. '
      + 'La même année, il dédie <a href="/textes/jeunesse"><cite>Jeunesse</cite></a> à Henry de Montherlant. '
      + 'Le poème paraît dans le <cite>Mercure de France</cite>.</p>\n'
      + browse(["charles-poete.jpg"]);
    const letters = browse(["lettre-fouchet.jpg", "lettre-soupault.jpg"], {
      "lettre-fouchet.jpg": ["Lire la lettre de Max-Pol Fouchet", "/textes/lettre-de-max-pol-fouchet"],
      "lettre-soupault.jpg": ["Lire la lettre de Philippe Soupault", "/textes/lettre-de-philippe-soupault"],
    });
    const montherlant = browse(["lettre-montherlant2.jpg"]).replace('class="article-figure"', 'class="article-figure montherlant-letter"');
    body = `<h2>Poèmes et autres textes</h2>
<ul class="poem-index">${poems.join("\n")}</ul>
<h2>Chansons</h2>
<ul>${songs.join("\n")}</ul>
<h2>Manuscrits et recueil</h2>
${browse(["quel-est-mon-destin2.jpg"], {
  "quel-est-mon-destin2.jpg": ["Voir le dossier du musée de la Sacem", "https://musee.sacem.fr/index.php/ExhibitionCMS/Chroniques/SimpleExhibitions?id=160"],
})}
${browse(["la-priere-des-prisonniers2.jpg", "texte-crepuscule.jpg"], {
  "la-priere-des-prisonniers2.jpg": ["Lire La prière des prisonniers", "/textes/la-priere-des-prisonniers"],
  "texte-crepuscule.jpg": ["Lire Crépuscule", "/textes/crepuscule"],
})}
${browse(["recueil-poesie.jpg", "poeme-femme-soucis.jpg"])}
<h2>Lettres et dédicaces</h2>
${letters}
${browse(["dedidace-max-jacob.jpg", "lettre-bonheur.jpg", "lettre-paul-fort.jpg"])}
${montherlant}
<details class="poem-letter-transcription">
<summary>Lire la lettre d’Henry de Montherlant</summary>
<blockquote>
<p>Mon cher camarade,</p>
<p>Une croisière en Méditerranée en m’empêchant d’être joint plus tôt par votre lettre et celle de M. Frantz Jourdain a retardé aussi ma réponse et ma joie de vous lire.</p>
<p>Votre poème est certainement d’un beau poète. J’en ai aimé le sentiment et le mouvement, surtout dans sa seconde partie. Il est charmant que vous ayez pensé à me le dédier.</p>
<p>Je vous remercie encore, et en bel espoir d’un bel avenir, je me dis votre dévoué,<br>Henry de Montherlant<br>Alger, 3 mars 1933</p>
</blockquote>
</details>`;
  }
  if (id === 136) {
    intro = presentArticlePhotos(intro, rondPoint1981Captions);
    body = body.replace(/&lt;(?=<strong><em>JOSE ARTUR)/, "");
    body = largerImage(body, "theatre-rond-point.jpg", "theatre-rond-point-paris-facade-2010.jpg", 560, 420);
    body = presentArticlePhotos(body, rondPoint1981Captions, {
      "theatre-rond-point-paris-facade-2010.jpg": ["Ralf.treinen, Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Paris_theatre_du_rond_point.jpg"],
    });
    body = body.replace("Ralf.treinen, Wikimedia Commons</a></figcaption>",
      'Ralf.treinen, Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></figcaption>');

    const opening = /<figure\b[^>]*>\s*<img\b[^>]*\/rond-point-1981-vignette\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const ensemble = /<figure\b[^>]*>\s*<img\b[^>]*\/rond-point6\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const thumbnail = intro.match(opening)?.[0];
    const stage = body.match(ensemble)?.[0];
    if (thumbnail && stage) {
      intro = intro.replace(opening, () => stage);
      body = body.replace(ensemble, () => thumbnail);
    }
    const hosts = "barrault-renaud-van-vechten-1952.jpg";
    const portrait = '<figure class="article-figure">'
      + cover(hosts, "article-photo").replace('alt=""', 'alt="Jean-Louis Barrault et Madeleine Renaud devant une affiche de leur compagnie"')
      + '<figcaption>Jean-Louis Barrault et Madeleine Renaud en 1952, près de trente ans avant l’hommage à Trenet.<br>'
      + '<a href="https://commons.wikimedia.org/wiki/File:Portrait_of_Jean-Louis_Barrault,_and_Madeleine_Renaud_LCCN2004662573.tif">Carl Van Vechten, Library of Congress</a></figcaption></figure>';
    body = body
      .replace(/(?=<p>Jean-Louis Barrault prononça ce petit compliment)/i, () => portrait + "\n")
      .replace(/<p><strong>\s*UNE PETITE FÊTE DE FAMILLE\s*<\/strong><\/p>/i, "<h2>Une petite fête de famille</h2>")
      .replace(/<p><strong>\s*UNE BOUFFÉE D['’]AIR PUR AVEC JOSÉ ARTUR\s*<\/strong><\/p>/i, "<h2>José Artur et le Pop-Club</h2>")
      .replace(/<p><em><strong>LA NOSTALGIE DE MON ENFANCE\s*<\/strong><br>par Wasaburo Fukuda\.<\/em><\/p>/i,
        "<h2>La nostalgie de mon enfance</h2>\n<p><small><em>Par Wasaburo Fukuda</em></small></p>")
      .replace(/<p><strong>UN DÉLIRE DE LIBERTÉ<\/strong><\/p>/i, "<h2>Les échos dans la presse</h2>")
      .replace(/Claude Fléouter dans\s*["«]\s*Le Monde\s*["»]/i,
        'Claude Fléouter dans <a href="https://www.lemonde.fr/archives/article/1981/07/01/au-theatre-du-rond-point-soiree-hommage-a-charles-trenet_3041871_1819218.html"><cite>Le Monde</cite> du 1<sup>er</sup> juillet 1981</a>')
      .replace(/<p><strong>\s*LIRE PROCHAINEMENT\s*:[\s\S]*?<\/p>/i,
        '<p><a href="/articles/137-1987-un-jubile-en-chansons-gentleman-trenet">Lire la suite sur le jubilé de 1987</a>.</p>')
      .replace(/http:\/\/www\.dailymotion\.com\/video\/(\w+)[^"]*/g, "https://www.dailymotion.com/video/$1");
    body = body
      .replace(/<figcaption>Déroulé de la soirée, avec le pot-pourri d’ouverture de Michel Legrand\.<\/figcaption>/i,
        "<figcaption>Déroulé de la soirée. Michel Legrand ouvre avec un pot-pourri et interprète ensuite La famille musicienne.</figcaption>")
      .replace(/<figcaption>Autre page du déroulé, avec le début de la seconde partie\.<\/figcaption>/i,
        "<figcaption>Le déroulé annonce Revoir Paris par Jean-Jacques Debout et Le voyage au Canada par Robert Charlebois.</figcaption>");
  }
  if (id === 137) {
    intro = presentArticlePhotos(
      intro.replace(/<strong>\s*<em>\s*(<img\b[^>]*src="\/media\/mumm3\.jpg"[^>]*>)\s*<\/em>\s*<\/strong>/i, "$1"),
      mumm1987Captions,
    );
    body = body.includes('class="article-figure"') ? body : body.replace(/\s*(<img\b[^>]*src="\/media\/(?:chance-aux-chansons|45t-moi-je-vends|nogent-rue-hoche)\.jpg"[^>]*>)/gi, "<br>$1");
    body = largerImage(body, "45t-fantome-tour-eiffel.jpg", "45t-fantome-tour-eiffel-cbs.jpg", 275, 272);
    body = largerImage(body, "45t-moi-je-vends.jpg", "45t-moi-je-vends-du-blues-cbs.jpg", 275, 275);
    body = largerImage(body, "45t-les-accordeons.jpg", "45t-les-accordeons-cbs.jpg", 275, 275);
    body = presentArticlePhotos(body, mumm1987Captions, {
      "45t-fantome-tour-eiffel-cbs.jpg": ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/23532.html"],
      "45t-moi-je-vends-du-blues-cbs.jpg": ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/14292.html"],
      "45t-les-accordeons-cbs.jpg": ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/42426.html"],
    });
    const thumbnail = /<figure\b[^>]*>\s*<img\b[^>]*\/mumm3\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const hall = /<figure\b[^>]*>\s*<img\b[^>]*\/mumm-6\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const smallPortrait = intro.match(thumbnail)?.[0];
    const opening = body.match(hall)?.[0];
    if (smallPortrait && opening) {
      intro = intro.replace(thumbnail, () => opening);
      body = body.replace(hall, () => smallPortrait);
    }
    const facade = /<figure\b[^>]*>\s*<img\b[^>]*\/theatre-champs-elysees\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const building = '<figure class="article-figure">'
      + cover("theatre-champs-elysees-facade-2013.jpg", "article-photo").replace('alt=""', 'alt="Façade Art déco du Théâtre des Champs-Élysées, avenue Montaigne à Paris"')
      + '<figcaption>Le Théâtre des Champs-Élysées, avenue Montaigne, photographié en 2013.<br>'
      + '<a href="https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_des_Champs-%C3%89lys%C3%A9es_DSC09330.jpg">Coldcreation, Wikimedia Commons</a> · '
      + '<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · Image redimensionnée.</figcaption></figure>';
    if (facade.test(body) && /<p>Devant le théâtre, stationnaient/i.test(body)) {
      body = body.replace(facade, "").replace(/(?=<p>Devant le théâtre, stationnaient)/i, () => building + "\n");
    }
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/zenith2\.jpg"[^>]*>/i, (tag) =>
        tag.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:inset(0 1.75% 8.5% 0)" '))
      .replace(/<img\b[^>]*\ssrc="\/media\/mumm-4\.jpg"[^>]*>/i, (tag) =>
        tag.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:inset(0 1.75% 10.5% 0)" '))
      .replace(/<p><strong>\s*UN BAPTÊME QUI FAIT MUMM\s*!\s*<\/strong><\/p>/i, "<h2>Un baptême qui fait Mumm !</h2>")
      .replace(/<p><strong>\s*TRENET 50 ANS DE Y'A D'LA JOIE\s*<\/strong><br>/i,
        "<h2>Trenet, cinquante ans de Y’a d’la joie</h2>\n<p>")
      .replace(/(?=<p>Auparavant, le 9 juin, il chanterait)/i,
        '<p><a href="https://www.lemonde.fr/archives/article/1987/04/25/le-onzieme-printemps-de-bourges-rendez-vous-avec-trenet_4054947_1819218.html">Lire le compte rendu du Printemps de Bourges 1987</a>.</p>\n')
      .replace(/<p><strong>LIRE PROCHAINEMENT\s*:<\/strong>[\s\S]*?<\/p>/i,
        '<p><a href="/articles/141-1988-chatelet-tout-neuf-trenet-tout-flamme">Lire la suite sur le récital au Châtelet en 1988</a>.</p>');
  }
  if (id === 138) {
    intro = presentArticlePhotos(
      intro.replace(/<em>\s*<strong>\s*<em>\s*(<img\b[^>]*src="\/media\/paris-match-2001\.jpg"[^>]*>)\s*<\/em>\s*<\/strong>\s*<\/em>/i, "$1"),
      hommage2001Captions,
    );
    body = body.includes('class="article-figure"') ? body : body
      .replace(/<p>\s*>\s*(<img\b[^>]*src="\/media\/deces-le-monde\.jpg"[^>]*>)\s*&lt;\s*<\/p>/i, "<p>$1</p>")
      .replace(/\s*(<img\b[^>]*src="\/media\/westdeutsche-allgemeine\.jpg"[^>]*>)/i, "<br>$1");
    body = largerImage(body, "livre-jacques-chancel.jpg", "chancel-nouveau-siecle.jpg", 220, 350);
    body = presentArticlePhotos(body, hommage2001Captions, {
      "chancel-nouveau-siecle.jpg": ["Éditions du Rocher", "https://www.editionsdurocher.fr/product/86067/nouveau-siecle/"],
      "deces-le-monde.jpg": ["Lire la une en PDF", "https://scholar.lib.vt.edu/InterNews/LeMonde/issues/2001/monde.20010220.pdf#page=1"],
      "aujourdhui-en-france.jpg": ["Lire l’article sur Narbonne", "https://www.leparisien.fr/archives/narbonne-pleure-l-enfant-du-pays-narbonne-aude-de-notre-correspondant-20-02-2001-2001971009.php"],
      "die-welt.jpg": ["Lire l’article de Die Welt", "https://www.welt.de/print-welt/article434768/Unsterblicher-des-franzoesischen-Chansons.html"],
      "the-guardian.jpg": ["Lire l’article du Guardian", "https://www.theguardian.com/world/2001/feb/20/jonhenley"],
    });

    const matchCover = /<figure\b[^>]*>\s*<img\b[^>]*\/paris-match-2001\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const mondeCover = /<figure\b[^>]*>\s*<img\b[^>]*\/deces-le-monde\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const magazine = intro.match(matchCover)?.[0];
    const frontPage = body.match(mondeCover)?.[0];
    const weeklyPress = /(?=<p><strong>Paris Match<\/strong>\s*:)/i;
    if (magazine && frontPage && weeklyPress.test(body)) {
      intro = intro.replace(matchCover, () => frontPage);
      body = body.replace(mondeCover, "").replace(weeklyPress, () => magazine + "\n");
    }
    const house = '<figure class="article-figure">'
      + cover("maison-natale-charles-trenet-narbonne.jpg", "article-photo")
        .replace('alt=""', 'alt="Maison natale de Charles Trenet et statue devant son entrée à Narbonne"')
      + '<figcaption>La maison natale de Charles Trenet, à Narbonne, en 2014.<br>'
      + '<a href="https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Charles-Trenet.jpg">Jean-Hugues Roy</a> · '
      + '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Image redimensionnée.</figcaption></figure>';

    body = body
      .replace(/<p><strong>LUNDI 19 FEVRIER,\s*8h30[^<]*<\/strong><\/p>/i, "<h2>Lundi 19 février 2001, 8 h 30</h2>")
      .replace(/<p>Tout au long de la journée, les réactions se sont multipliées\s*:<\/p>/i,
        '<h2>Les réactions du 19 février</h2>\n<p><a href="https://www.youtube.com/watch?v=bUnxGJ4w3q4">Voir le reportage de France 2 sur les réactions politiques, archivé par l’INA</a>.</p>')
      .replace(/<p><strong>LE POP CLUB DE JOSE ARTUR<\/strong><br>/i, "<h2>Le Pop Club de José Artur</h2>\n<p>")
      .replace(/<p><strong>NARBONNE PLEURE L['’]ENFANT DU PAYS<\/strong><br>/i, "<h2>Narbonne pleure l’enfant du pays</h2>\n<p>")
      .replace(/(?=<p>Gérard, 68 ans, est lui aussi en larmes)/i, () => house + "\n")
      .replace(/<p><strong>LA PRESSE<\/strong><br>/i, "<h2>Les hommages de la presse</h2>\n<p>")
      .replace("<strong>The Gardian</strong>", "<strong>The Guardian</strong>")
      .replace("<strong>Westdeutsche Allgmeine</strong>", "<strong>Westdeutsche Allgemeine Zeitung</strong>")
      .replace(/(?=<p>Il n['’]y a pas seulement la presse francophone)/i, "<h3>La presse internationale</h3>\n")
      .replace(/<p><strong>ON DIRAIT QU['’]IL VA NEIGER<\/strong><\/p>/i, "<h2>On dirait qu’il va neiger</h2>")
      .replace(/Pochette de L’Âme du poète, l’hommage d’Isabelle Aubret à Charles Trenet\./g,
        "Visuel de L’âme du poète, l’émission hommage diffusée sur France 2.")
      .replace(/(?=<p>\(N\.D\.L\.A\s*:\s*Elle ignorait)/i,
        '<p><small>Isabelle Aubret a remporté l’Eurovision 1962 avec <em class="song-title">Un premier amour</em>. <a href="https://www.eurovision.com/eurovision-song-contest/luxembourg-1962/participants/isabelle-aubret/">Palmarès officiel</a>.</small></p>\n');
  }
  if (id === 139) {
    const captions = {
      "trenet-sur-scene-etoile-1961.jpg": "Charles Trenet sur la scène du Théâtre de l’Étoile, à Paris, en 1961.",
      "lettre-roget.jpg": "Lettre de l’impresario Maurice Roget au Club des Amis de Charles Trenet.",
      "lette-hebey-1966.jpg": "Courrier du Club à Émile Hebey, annoté de sa réponse en septembre 1966.",
      "tahiti-1961.jpg": "Coupure de presse sur le séjour de Charles Trenet à Tahiti en 1961.",
      "urss-1962.jpg": "Coupure de presse sur la tournée de Charles Trenet en U.R.S.S. en 1962.",
      "nice-1962.jpg": "Coupure annonçant un récital au Palais de la Méditerranée à Nice en 1962.",
      "programme-strasbourg-1968.jpg": "Programme du Théâtre national de Strasbourg, du 11 au 17 décembre 1968.",
      "palais-beaux-arts-1969.jpg": "Programme du récital au Palais des Beaux-Arts de Bruxelles, le 7 mars 1969.",
    };
    const stage = '<p><img src="/media/trenet-sur-scene-etoile-1961.jpg" width="751" height="960" alt="Charles Trenet au micro avec son orchestre, au Théâtre de l’Étoile" loading="lazy" decoding="async"></p>';
    intro = intro
      .replace(/<p>\s*<img\b[^>]*src="\/media\/trenet-1960-etoile\.jpg"[^>]*>\s*<\/p>\s*/i, "")
      .replace(/<p><em><strong>Par Elisabeth Duncker<\/strong><\/em><\/p>/i, "<p><em>Par Elisabeth Duncker</em></p>")
      .replace("http://fr.wikipedia.org/wiki/Hall_de_la_chanson", "https://lehalldelachanson.com/lequipe-du-hall-de-la-chanson")
      .replace(/<p>\s*\.{3}\s*<\/p>\s*$/i, "");
    body = body
      .replace(/^(<p><img\b[^>]*src="\/media\/lettre-roget\.jpg"[\s\S]*?<\/p>)\s*(<p>Voici quelques extraits[\s\S]*?<\/p>)/i,
        "<h2>Les dates communiquées par ses impresarios</h2>\n$2\n$1")
      .replace(/(<p>En 1961, après la série[\s\S]*?<\/p>)/i, (paragraph) => paragraph + "\n" + stage)
      .replace(/"Toutes mes Chansons"/i, "<cite>Toutes mes chansons</cite>")
      .replace(/\(Voir notre article\s*:\s*"(<a href="\/articles\/103-chansons-sans-epoque">Chansons sans \u00E9poque<\/a>)''\s*\)\s*\./,
        "(voir notre article $1).")
      .replace(/(<p>Dois-je continuer \? Citons encore quelques récitals[\s\S]*?<\/p>)\s*<p>(<img\b[^>]*src="\/media\/programme-strasbourg-1968\.jpg"[^>]*>)<\/p>\s*(<p>Et tous les étés[\s\S]*?<\/p>)\s*<p>(<img\b[^>]*src="\/media\/palais-beaux-arts-1969\.jpg"[^>]*>)<\/p>/i,
        "$1\n<p>$2$4</p>\n$3")
      .replace(/<p><em><strong>(Pour la chanson, bien sûr,[\s\S]*?)<\/strong><\/em><\/p>/i, "<blockquote><p>$1</p><footer>Robert Rocca</footer></blockquote>");
    body = presentArticlePhotos(body, captions, {
      "trenet-sur-scene-etoile-1961.jpg": ["Le récit du récital au Théâtre de l’Étoile", "/articles/121-1961-recital-a-l-etoile-le-secret-de-trenet-il-est-fou-sans-etre"],
    });
  }
  if (id === 140) {
    const captions = {
      "tele-magazine-1959.jpg": "Charles Trenet en couverture de Télé Magazine.",
      "tele-magazine-1.jpg": "Première page du reportage de Michèle Huguet dans Télé Magazine, le 10 juin 1959.",
      "tele-magazine2.jpg": "Charles Trenet pratique les haltères sur la terrasse de sa maison à La Varenne. Photo de P. F. Jentille pour Télé Magazine.",
      "tele-magazine3.jpg": "Charles Trenet avec sa mère à La Varenne. Photo de P. F. Jentille pour Télé Magazine.",
      "tele-magazine4.jpg": "Dans sa bibliothèque, Trenet présente ses souvenirs du Japon et un moulage de la tête de Minou Drouet. Photos de P. F. Jentille pour Télé Magazine.",
      "ecole-vedettes1.jpg": "Annonce de l’émission du 13 juin 1959 à 21 h 35, avec Charles Trenet et Jacqueline Danno.",
      "ecode-vedettes-2.jpg": "Coupure de presse sur les trois nouvelles chansons de Trenet présentées à L’École des vedettes.",
      "journal-club.jpg": "Couverture du Journal des Amis de Charles Trenet de juin 1959.",
      "aimee-mortimer-cordy.jpg": "Aimée Mortimer, à gauche, avec Annie Cordy.",
    };
    const clips: Record<string, string> = {
      "tele-magazine2.jpg": "inset(0 2.79% 18.5% 0)",
      "tele-magazine3.jpg": "inset(0 2.18% 26% 0)",
      "aimee-mortimer-cordy.jpg": "inset(0 2.9% 12.5% 0)",
    };
    const programme = /<img\b[^>]*src="\/media\/ecole-vedettes1\.jpg"[^>]*>/i.exec(body)?.[0];
    intro = intro
      .replace(/<p><strong>A ["«]L['’]Ecole des Vedettes["»], le 13 juin 1959<\/strong><\/p>/i,
        '<p>À <cite>L’École des vedettes</cite>, le <time datetime="1959-06-13">13 juin 1959</time>.</p>')
      .replace(/<em class="song-title">Tour de France<\/em>|"Tour de France"/g, "Tour de France")
      .replace(/"Cinq Colonnes à la Une"/, "<cite>Cinq colonnes à la une</cite>")
      .replace(/"L['’]Ecole des Vedettes"/g, "<cite>L’École des vedettes</cite>");
    body = body
      .replace(/<img\b[^>]*src="\/media\/([^"]+)"[^>]*>/gi, (tag, filename: string) => {
        const clip = clips[filename];
        return clip ? tag.replace(/style="[^"]*"/, 'style="clip-path:' + clip + '"') : tag;
      })
      .replace(/\s*<img\b[^>]*src="\/media\/ecole-vedettes1\.jpg"[^>]*>/i, "")
      .replace(/<p><strong>A 46 ANS, IL EST RESTE LE "FOU CHANTANT"<\/strong><br><em>Extrait de "Télé Magazine" du 10 juin 1959<br><em>Reportage de Michèle HUGUET – Photos : P\.F\. Jentille<\/em><\/em><\/p>/i,
        '<p><em>Reportage de Michèle Huguet, photos de P. F. Jentille, dans <cite>Télé Magazine</cite> du 10 juin 1959.</em></p>')
      .replace(/^(<p><img\b[^>]*src="\/media\/tele-magazine-1\.jpg")/i,
        (opening) => (programme ? "<p>" + programme + "</p>\n" : "") + "<h2>À 46 ans, il est resté le Fou chantant</h2>\n" + opening)
      .replace(/<br>\s*<strong><em>Sa meilleure amie\s*:\s*sa mère<\/em><\/strong><\/p>/i, "</p>\n<h3>Sa mère, sa meilleure amie</h3>")
      .replace(/<p><strong><em>Il a fait construire sa maison à distance<\/em><\/strong><\/p>/i,
        "<h3>Il a fait construire sa maison à distance</h3>")
      .replace(/<br>\s*<strong>"Tout ce qui est gai, je veux le mettre en musique"<\/strong><\/p>/i,
        "</p>\n<h3>« Tout ce qui est gai, je veux le mettre en musique »</h3>")
      .replace(/<br><strong>POUR "L'ECOLE DES VEDETTES", CHARLES TRENET REVIENT DU JAPON<\/strong><em><br>France-Soir du 13 juin 1959<\/em><\/p>/i,
        '</p>\n<h2>Le retour du Japon dans <cite>France-Soir</cite></h2>\n<p><em>13 juin 1959.</em></p>')
      .replace(/<p><strong>RENTREE DE CHARLES A LA TV<\/strong><br><em>Nicole Bonnin dans " Le Journal des Amis de Charles Trenet" de juin 1959\.\s*<\/em><\/p>/i,
        '<h2>La rentrée de Charles à la télévision</h2>\n<p><em>Par Nicole Bonnin, dans <cite>Le Journal des Amis de Charles Trenet</cite> de juin 1959.</em></p>')
      .replace(/["«]\s*L['’][ÉE]cole des [Vv]edettes\s*["»]/g, "<cite>L’École des vedettes</cite>");
    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    body = body.replace(
      /["«]?\s*(<a href="\/chansons\/(y-a-d-la-joie|je-chante|berceuse|les-relations-mondaines|giovanni|cloches-sonnez)">(?:<em(?: class="song-title")?>)?([^<]+)(?:<\/em>)?(?:\s*!)?<\/a>)[\t ]*["»]?/g,
      (match: string, _anchor: string, slug: string, title: string) => {
        const name = title.trim().replace("J'ai", "J’ai").replace("Y'a d'la", "Y’a d’la");
        const prefix = /^\s/.test(match) ? " " : "";
        const trailing = /\s$/.test(match) ? " " : "";
        const label = slug === "cloches-sonnez" ? "Cloches sonnez !" : name;
        return prefix + song(slug, label) + trailing;
      },
    );
    intro = presentArticlePhotos(intro, captions);
    body = presentArticlePhotos(body, captions);
  }
  if (id === 141) {
    intro = presentArticlePhotos(intro, chatelet1988Captions);
    body = body
      .replace(/<strong><br>(<img\b[^>]*src="\/media\/chatelet\.jpg"[^>]*>)/i, "$1<strong>")
      .replace(/<em><br>(<img\b[^>]*src="\/media\/trenet-miterrand-sevran\.jpg"[^>]*>)<br>/i, "<br>$1<em>");
    body = presentArticlePhotos(body, chatelet1988Captions, {
      "chatelet.jpg": ["Lire l\u2019article du Monde sur la r\u00E9novation", "https://www.lemonde.fr/archives/article/1988/12/08/salle-reconstituee-acoustique-meilleure-le-chatelet-renove_4116207_1819218.html"],
      "telerama-chatelet.jpg": ["Lire l\u2019article du 14 d\u00E9cembre 1988", "https://www.telerama.fr/musique/en-1988-quand-trenet-faisait-boum-dans-telerama-6815342.php"],
    });

    const thumbnail = /<figure\b[^>]*>\s*<img\b[^>]*\/chatelet-vignette\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const concert = /<figure\b[^>]*>\s*<img\b[^>]*\/chatelet-1988-1\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const portrait = intro.match(thumbnail)?.[0];
    const scene = body.match(concert)?.[0];
    if (portrait && scene) {
      intro = intro.replace(thumbnail, () => scene);
      body = body.replace(concert, () => portrait);
    }

    const facade = /<figure\b[^>]*>\s*<img\b[^>]*\/chatelet\.jpg"[^>]*>[\s\S]*?<\/figure>/i;
    const theatre = '<figure class="article-figure">'
      + cover("theatre-chatelet-facade-2022.jpg", "article-photo").replace('alt=""', 'alt="Façade du Théâtre du Châtelet sur la place du Châtelet à Paris"')
      + '<figcaption>Le Théâtre du Châtelet, photographié en 2022.<br>'
      + '<a href="https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_du_Ch%C3%A2telet_Fa%C3%A7ade_(cropped).jpg">Arthur Weidmann, Wikimedia Commons</a> · '
      + '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Image redimensionnée.</figcaption></figure>';
    body = body.replace(facade, () => theatre)
      .replace(/<p><strong>\s*LE CHÂTELET NOUVEAU EST ARRIVÉ\s*<\/strong>\s*<br>/i,
        '<h2>La réouverture du Châtelet</h2>\n<p>')
      .replace(/(?=<p><strong>\s*TRENET : UN MARCHÉ NOIR ÉBLOUISSANT)/i,
        '<p><a href="https://www.lemonde.fr/archives/article/1988/12/08/salle-reconstituee-acoustique-meilleure-le-chatelet-renove_4116207_1819218.html">Lire l’article du Monde sur la rénovation</a>.</p>\n')
      .replace(/(?=<p>75 ANS ET TOUTES SES FOLIES)/i,
        '<h2>Les échos dans la presse</h2>\n<p><a href="https://www.lemonde.fr/archives/article/1988/12/20/charles-trenet-au-chatelet-le-premier-chanteur-metis-francais_4121562_1819218.html">Lire le compte rendu du Monde sur les récitals</a>.</p>\n')
      .replace(/<p><strong>\s*LA PREMIERE SUR EUROPE 1\s*<\/strong><br>/i, "<h2>La première sur Europe 1</h2>\n<p>")
      .replace(/<p><strong>\s*LE COMMENTAIRE DE PIERRE BOUTEILLER SUR FRANCE INTER\s*<\/strong><\/p>/i,
        "<h2>Le commentaire de Pierre Bouteiller sur France Inter</h2>")
      .replace(/<p><strong>\s*LIRE PROCHAINEMENT\s*:<\/strong>[\s\S]*?<\/p>/i,
        '<p><a href="/articles/146-1989-un-punch-d-enfer-au-palais-des-congres">Lire la suite sur le récital au Palais des Congrès en 1989</a>.</p>');
    body = formatChateletInterviews(body);
  }
  if (id === 142) {
    body = [presentDvdEditions(intro).trim(), body].filter(Boolean).join("\n");
    intro = "";
  }
  if (id === 143) {
    const opening = /<img\b[^>]*\ssrc="\/media\/sevran-trenet-elysees-1988\.jpg"[^>]*>/i.exec(intro)?.[0];
    const portrait = /<img\b[^>]*\ssrc="\/media\/sevran-chance-chansons\.jpg"[^>]*>/i.exec(body)?.[0];
    if (opening && portrait) {
      intro = intro.replace(opening, portrait);
      body = body.replace(portrait, opening);
    }
    intro = presentArticlePhotos(intro, sevranCaptions);
    body = largerImage(body, "livre-vie-sans-lui-sevran.jpg", "sevran-la-vie-sans-lui-albin-michel.jpg", 850, 1364);
    body = largerImage(body, "livre-lendemain-fetes.jpg", "sevran-des-lendemains-de-fetes-albin-michel.jpg", 850, 1300);
    body = presentArticlePhotos(body, sevranCaptions, {
      "sevran-la-vie-sans-lui-albin-michel.jpg": ["Voir la notice d’Albin Michel", "https://www.albin-michel.fr/la-vie-sans-lui-9782226113801"],
      "sevran-des-lendemains-de-fetes-albin-michel.jpg": ["Voir la notice d’Albin Michel", "https://www.albin-michel.fr/des-lendemains-de-fetes-9782226121240"],
    });
    body = body
      .replace(/<p><strong>LA CHANCE AUX CHANSONS<\/strong><\/p>/i, "<h2>La Chance aux chansons</h2>")
      .replace(/<p><strong>\s*LA CHANCE AUX CHANSONS – LES DIX ANS\.\s*<\/strong>\s*<br>/i, "<h3>Les dix ans de l’émission</h3>\n<p>")
      .replace(/(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/cd-sevran\.jpg"[\s\S]*?<\/figure>)\s*<p><strong>SON PREMIER ALBUM\.\s*<\/strong><\/p>/i,
        "<h2>Son premier album</h2>\n$1")
      .replace(/(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/sevran-la-vie-sans-lui-albin-michel\.jpg"[\s\S]*?<\/figure>)\s*<p>PASCAL SEVRAN ÉCRIVAIN<br>/i,
        "<h2>Pascal Sevran écrivain</h2>\n$1\n<p>");
    body = presentSevranArchives(body);
  }
  if (id === 144) {
    intro = intro
      .replace(/<strong><em>(<img\b[^>]*\ssrc="\/media\/printemps-vignette\.jpg"[^>]*>)<\/em><\/strong>/i, "$1")
      .replace('http://www.charliehebdo.fr/news/Trenet-meconnu-819.html', 'https://lesechappes.com/ouvrages/trenet-meconnu/');
    intro = largerImage(intro, "printemps-vignette.jpg", "affiche-printemps-a-paris.jpg", 234, 350);
    intro = presentArticlePhotos(intro, printempsParisCaptions);
    body = largerImage(body, "affiche-printemps-a-paris.jpg", "printemps-a-paris-affiche-cinema.jpg", 483, 650);
    body = largerImage(body, "trenet-couve.jpg", "biblio-trenet-meconnu.jpg", 500, 601);
    body = presentArticlePhotos(body, printempsParisCaptions, {
      "printemps-a-paris-affiche-cinema.jpg": ["Voir l’affiche dans la fiche du film", "https://www.senscritique.com/film/printemps_a_paris/393842"],
      "biblio-trenet-meconnu.jpg": ["Voir la notice de l’éditeur", "https://lesechappes.com/ouvrages/trenet-meconnu/"],
    });
    body = body
      .replace(/<p><strong>SYNOPSIS<\/strong><em><br>/i, "<h2>Synopsis</h2>\n<p><em>")
      .replace(/<p><strong>DISTRIBUTION<\/strong>\s*:<\/p>/i, "<h2>Distribution</h2>")
      .replace(/<p><strong>CHARLES TRENET : \(BREVES\) VACANCES A DOMICILE<\/strong><br>/i,
        "<h2>Charles Trenet et ses (brèves) vacances à domicile</h2>\n<p>");
    [intro, body] = presentPrintempsParis(intro, body);
  }
  if (id === 145) {
    intro = presentArticlePhotos(
      largerImage(intro, "legrand.jpg", "michel-legrand-harcourt-1953.jpg", 478, 650),
      legrandCaptions,
      { "michel-legrand-harcourt-1953.jpg": ["Source de la photographie", "https://commons.wikimedia.org/wiki/File:Michel_Legrand_Studio_Harcourt_1953.jpg"] },
    );
    body = body.replace(/<p>(<img\b[^>]*\ssrc="\/media\/legrand-trenet-grapelli\.jpg"[^>]*>)\s*<br>([\s\S]*?)<hr\s*\/?>/i,
      "<h2>Sur scène et à la télévision</h2>\n<p>$2<p>$1</p>\n<h2>Notes</h2>\n");
    body = presentArticlePhotos(
      largerImage(body, "trenet-couve.jpg", "biblio-trenet-meconnu.jpg", 500, 601),
      legrandCaptions,
      { "biblio-trenet-meconnu.jpg": ["Voir la notice de l’éditeur", "https://lesechappes.com/ouvrages/trenet-meconnu/"] },
    );
    body = presentLegrandArchives(body);
  }
  if (id === 146) {
    const programme = /<p>(<img\b[^>]*\ssrc="\/media\/programme-palais-congres\.jpg"[^>]*>)<\/p>/i.exec(intro);
    const opening = /<p>(<img\b[^>]*\ssrc="\/media\/palais-congres-1989-2\.jpg"[^>]*>)\s*<br>/i.exec(body);
    if (programme && opening) {
      intro = intro.replace(programme[0], `<p>${opening[1]}</p>`);
      body = body.replace(opening[0], "<p>")
        .replace(/(<p><img\b[^>]*\ssrc="\/media\/programme-palais-int\.jpg"[^>]*><\/p>)/i, (inside) => programme[0] + "\n" + inside);
    }
    intro = presentArticlePhotos(intro, palaisCongres1989Captions);
    body = body.replace(/<p><strong><br>(<img\b[^>]*\ssrc="\/media\/billet-entree-palais\.jpg"[^>]*>)<br>(<img\b[^>]*\ssrc="\/media\/paris-match-1989-3\.jpg"[^>]*>)\s*/i,
      "<h2>Les récitals au Palais des Congr\u00E8s</h2>\n<p>$1<br>$2<strong>")
      .replace(/<p><strong>PROLONGATIONS : TRENET RIT, SOUCHON PLEURE<\/strong>(<img\b[^>]*\ssrc="\/media\/figaroscope-1989-2\.jpg"[^>]*>\s*<img\b[^>]*\ssrc="\/media\/figaroscope-1989\.jpg"[^>]*>)<br>/i,
        "<h3>Prolongations : Trenet rit, Souchon pleure</h3>\n<p>$1<br>")
      .replace("ils tiennent compagnie, mais ce sont les projets qui font avancer. </em>&lt;", "ils tiennent compagnie, mais ce sont les projets qui font avancer. </em>");
    body = presentArticlePhotos(body, palaisCongres1989Captions, {
      "billet-entree-palais.jpg": ["Lire la chronique du Monde du 18 octobre 1989", "https://www.lemonde.fr/archives/article/1989/10/18/le-fou-toujours-chantant-charles-trenet-repris-par-le-virus-de-la-scene-revient-au-palais-des-congres-un-reve-bercy-pour-ses-quatre-vingts-ans_4134762_1819218.html"],
      "france-soir-2.jpg": ["Notice du fonds photographique de France-Soir", "https://ccfr.bnf.fr/portailccfr/jsp/index_view_direct_anonymous.jsp?record=eadcgm:EADC:a2146352"],
    });
    body = body.replace(/(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/programme-palais-int\.jpg"[\s\S]*?<\/figure>)/i,
      `$1\n${palaisCongres1989Programme}`)
      .replace(/<p><strong>LE CENTENAIRE DU MOULIN ROUGE<\/strong><br>/i, "<h2>Le centenaire du Moulin Rouge</h2>\n<p>")
      .replace(/<p><strong>SACRÉE SOIRÉE<\/strong><\/p>/i, "<h2>Sacrée Soirée</h2>");
    body = presentPalaisCongresArchives(body);
  }
  if (id === 147) {
    const captions = {
      "autoportrait-texte.jpg": "Autoportrait dessiné par Charles Trenet à douze ans, avec une dédicace à sa mère Marie-Louise.",
      "toile-20-paysages.jpg": "Nature morte aux récipients et aux reflets bleus.",
      "toile-1-paysages.jpg": "Nature morte aux fruits et aux pots.",
      "toile-3-paysages.jpg": "Une maison à toit rouge, entre les arbres et la mer.",
      "toile-4-paysages.jpg": "Un village au clocher rouge, au milieu des collines.",
      "toile-11-expo.jpg": "Coupure de presse montrant Charles Trenet en train de préparer une exposition de peinture.",
      "toile-2-paysage.jpg": "Un paysage de collines et de maisons aux toits rouges.",
      "toile-18-paysages.jpg": "Une maison claire derrière un portail vert.",
      "toile-5-utrillo.jpg": "Maurice Utrillo, Charles Trenet et Lucie Valore.",
      "toile-9-utrillo.jpg": "Charles Trenet tend des pinceaux à Maurice Utrillo.",
      "croquis-cocteau.jpg": "Jean Cocteau, croqué de profil.",
      "croquis-max-jacob.jpg": "Max Jacob, croqué de profil.",
      "son-violon-ingres-10.jpg": "Charles Trenet, palette à la main, devant un tableau.",
      "toile-1-paysage.jpg": "Vue d’un village aux toits rouges sous un ciel nuageux.",
      "toile-1-photo.jpg": "Charles Trenet peint en plein air, sur une terrasse.",
      "toile-2-photo.jpg": "Charles Trenet se penche sur une toile fleurie.",
      "toile-19-suisse.jpg": "Charles Trenet devant son chevalet en plein air.",
      "toile-15-photo.jpg": "Charles Trenet au travail devant un tableau encadré.",
      "toile-12-photo.jpg": "Charles Trenet retouche un paysage au pinceau.",
      "toile-7-photo.jpg": "Charles Trenet montre un paysage encadré.",
      "toile-6-photo.jpg": "Charles Trenet peint à La Varenne.",
      "toile-21-photo.jpg": "Charles Trenet tient sa palette et son pinceau.",
      "toile-16-photo.jpg": "Charles Trenet, assis à une table au bord d’une piscine.",
      "peinture-originale-ct.jpg": "Reproduction d’un paysage portuaire sur un document au nom de Charles Trenet.",
      "toile-10-vignette.jpg": "Charles Trenet, debout, palette et pinceau en main.",
    };
    const clips: Record<string, string> = {
      "autoportrait-texte.jpg": "inset(15% 0 0 0)",
      "toile-9-utrillo.jpg": "inset(0 1.93% 23% 0)",
      "croquis-cocteau.jpg": "inset(0 3.13% 11% 0)",
      "croquis-max-jacob.jpg": "inset(0 3.11% 11% 0)",
      "toile-6-photo.jpg": "inset(0 3% 11% 0)",
    };
    const photos = new Map(
      [...(intro + body).matchAll(/<img\b[^>]*src="\/media\/([^"]+)"[^>]*>/g)].map(([tag, name]) => [name, tag]),
    );
    const gallery = (...names: (keyof typeof captions)[]) => presentArticlePhotos("<p>" + names.map((name) => {
      const photo = photos.get(name) ?? "";
      const clip = clips[name];
      return clip ? photo.replace(/\sstyle="[^"]*"/, "").replace("<img ", '<img style="clip-path:' + clip + '" ') : photo;
    }).join("") + "</p>", captions);

    intro = intro.replace(/<p>\s*<img\b[^>]*src="\/media\/toile-10-vignette\.jpg"[^>]*>\s*<\/p>\s*/i, "");
    body = body
      .replace(/<img\b[^>]*>/g, "")
      .replace(/(?:<p>(?:\s|<br\s*\/?>)*<\/p>\s*)+/gi, "")
      .replace(/<p><em>\s*<strong>LE PETIT PEINTRE AUX MOLLETS NUS[\s\S]*?<\/p>/i,
        '<h2>Le petit peintre aux mollets nus</h2>\n<p><cite>Le Coq catalan</cite>, nº 48 du 26 novembre 1927.</p>')
      .replace(/<p>(?:\s|<br\s*\/?>)*<strong>PAYSAGES DE MEMOIRE<\/strong><\/p>/i, "<h2>Paysages de mémoire</h2>")
      .replace(/<p><strong>\s*FONS-GODAIL<\/strong><\/p>/i, "<h2>Fons-Godail et les jardins de Saint-Jacques</h2>")
      .replace(/(?=<p>Un jour d’été 1952)/i, "<h2>Une visite à Maurice Utrillo</h2>\n")
      .replace(/(une de ses dernières créations )L’âme des poètes\.(<\/p>)/i,
        '$1<em class="song-title"><a href="/chansons/l-ame-des-poetes">L’âme des poètes</a></em>.$2')
      .replace(/Le souvenir de ce vieil artiste lui inspira une chanson consacrée à ce peintre/, 'Le souvenir de ce vieil artiste lui inspira <em class="song-title"><a href="/chansons/fons-godail">Fons-Godail</a></em>, une chanson consacrée à ce peintre')
      .replace(/<p><em><em>(J’étais enfant[\s\S]*?)<\/em><\/p>\s*<p>\(Editions Raoul Breton - 1972\)<\/p>/i,
        (_, verses: string) => '<blockquote class="painting-quote"><p>' + verses.replace(/<\/em>/g, "").trim()
          + '</p><footer>Éditions Raoul Breton, 1972</footer></blockquote>')
      .replace(/(?=<p>Le 28 mai 1927)/i, () => gallery("autoportrait-texte.jpg") + "\n")
      .replace(/(?=<h2>Le petit peintre aux mollets nus)/, () => gallery("toile-20-paysages.jpg", "toile-1-paysages.jpg") + "\n")
      .replace(/(?=<p>Quelques critiques loueront le lyrisme)/i, () =>
        gallery("toile-3-paysages.jpg", "toile-4-paysages.jpg", "toile-2-paysage.jpg", "toile-18-paysages.jpg", "toile-1-paysage.jpg", "toile-11-expo.jpg")
        + '\n<p>En 2022, l’exposition <cite>Charles Trenet, peintre, poète et chanteur</cite> aux Dominicaines, à Pont-l’Évêque, a remis son travail de peintre à l’honneur. '
        + '<a href="https://www.pontleveque.fr/wp-content/uploads/2022/12/Magazine-Expression-janvier-2023-Telechargement.pdf#page=4">Voir la rétrospective de la Ville</a>.</p>\n')
      .replace(/(?=<h2>Fons-Godail et les jardins)/, () =>
        gallery("toile-5-utrillo.jpg", "toile-9-utrillo.jpg")
        + "\n<h2>Deux croquis</h2>\n" + gallery("croquis-cocteau.jpg", "croquis-max-jacob.jpg") + "\n")
      .replace(/(?=<hr\s*\/?>)/i, () => "<h2>Charles Trenet, pinceau en main</h2>\n"
        + gallery("toile-10-vignette.jpg", "toile-1-photo.jpg", "toile-2-photo.jpg", "toile-19-suisse.jpg", "toile-15-photo.jpg", "toile-12-photo.jpg",
          "toile-7-photo.jpg", "toile-6-photo.jpg", "toile-21-photo.jpg", "toile-16-photo.jpg", "peinture-originale-ct.jpg") + "\n");
    body = gallery("son-violon-ingres-10.jpg") + "\n" + body;
  }
  if (id === 148) {
    const captions = {
      "trenet-bourges-1977.jpg": "Charles Trenet au Printemps de Bourges en 1977.",
      "livre-amoroso.jpg": "Couverture du Psychiatroscope d’Henri Amoroso.",
      "henri-amoroso.jpg": "Portrait d’Henri Amoroso.",
      "cd-amoroso.jpg": "Pochette d’Italia eterna, disque d’Henri Amoroso enregistré sous la direction de Caravelli.",
    };
    const portrait = '<p><img src="/media/trenet-bourges-1977.jpg" width="431" height="468" alt="Charles Trenet souriant, vu de profil" loading="lazy" decoding="async"></p>';
    const book = /<img\b[^>]*\ssrc="\/media\/livre-amoroso\.jpg"[^>]*>/i.exec(intro)?.[0] ?? "";
    const disc = /<img\b[^>]*\ssrc="\/media\/cd-amoroso\.jpg"[^>]*>/i.exec(body)?.[0] ?? "";
    const author = /<img\b[^>]*\ssrc="\/media\/henri-amoroso\.jpg"[^>]*>/i.exec(body)?.[0] ?? "";

    intro = presentArticlePhotos(portrait, captions, {
      "trenet-bourges-1977.jpg": ["Paul kiujcom, recadrage par Gilbertus", "https://commons.wikimedia.org/wiki/File:Charles_Trenet-1977.jpg"],
    }).replace("Gilbertus</a></figcaption>",
      'Gilbertus</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.fr">CC BY-SA 3.0</a></figcaption>')
      + "\n" + intro.replace(book, "");

    const song = (slug: string, title: string) => '<em class="song-title"><a href="/chansons/' + slug + '">' + title + '</a></em>';
    body = body
      .replace(/<p>\s*<strong>CHARLES TRENET<\/strong>\s*<\/p>/i,
        '<h2>Charles Trenet dans <cite>Le Psychiatroscope</cite></h2>\n<p><em>Extrait du portrait publié en 1979 par Henri Amoroso.</em></p>\n<p>' + book + '</p>')
      .replace(/<p>\s*<strong>\s*(Un complexe d'Oedipe|Le mystère Trenet|La peur de vieillir|Mille choses en peu de mots)\s*<\/strong>\s*<\/p>/gi,
        (_, title) => '<h3>' + title + '</h3>')
      .replace(/cette chanson, comme dans la majorité/i, 'cette chanson (' + song("la-mer", "La mer") + '), comme dans la majorité')
      .replace(/<em>"?Sérénade portugaise"?<\/em>/i, song("serenade-portugaise", "Sérénade portugaise"))
      .replace(/<em>"Mes jeunes années(?:"<\/em>|<\/em>")/i, song("mes-jeunes-annees", "Mes jeunes années"))
      .replace(/<em>"Ne vends pas la maison, maman"<\/em>/i, song("maman-ne-vends-pas-la-maison", "Maman, ne vends pas la maison"))
      .replace(/le (<em>"Douce France cher pays de mon enfance"<\/em>),/i, song("douce-france", "Douce France") + ' ($1),')
      .replace(/"Je chante"/i, song("je-chante", "Je chante"))
      .replace(/<em>"\s*Où s?ont-ils donc\s*\?"<\/em>/i,
        song("ou-sont-ils-donc", "Où sont-ils donc ?"))
      .replace(/<em>"la route enchantée"\s*<\/em>\s*\?/i, song("la-route-enchantee", "La route enchantée") + ' ?')
      .replace(/<em>(?:<a href="\/chansons\/mam-zelle-clio">Mam’zelle Clio<\/a>|"Mam'zelle Clio")<\/em>/i,
        song("mam-zelle-clio", "Mam’zelle Clio"))
      .replace(/<em>(?:<a href="\/chansons\/y-a-d-la-joie">Y’a d’la joie<\/a>|"Y a d'la joie")<\/em>/i,
        song("y-a-d-la-joie", "Y’a d’la joie"))
      .replace(/<em>(?:<a href="\/chansons\/l-ane-et-le-gendarme">L’[aâ]ne et le gendarme<\/a>|"l'âne et le gendarme")<\/em>/i,
        song("l-ane-et-le-gendarme", "L’âne et le gendarme"))
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/cd-amoroso\.jpg"[^>]*>\s*<\/p>\s*/i, "")
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/henri-amoroso\.jpg"[^>]*>\s*<strong>HENRI AMOROSO<\/strong>\s*<\/p>/i,
        '<h2>Henri Amoroso</h2>\n<p>' + author + '</p>')
      .replace(/(?=<p>Du même auteur)/, () => '<p>' + disc + '</p>\n');
    body = presentArticlePhotos(body, captions);
  }
  if (id === 149) {
    const captions = {
      "marie-louise-charles.jpg": "Marie-Louise Caussat et son fils Charles Trenet.",
      "voyage-au-bout-de-la-nuit-1932.jpg": "Couverture de la première édition du roman, parue chez Denoël et Steele en 1932.",
      "voyage-original.jpg": "Double page de l’édition de 1932, avec la page de titre à droite.",
      "cartouche.jpg": "En-tête du Coq catalan, l’hebdomadaire où a paru la critique.",
    };
    const portrait = /<p>\s*<img\b[^>]*\ssrc="\/media\/marie-louise-charles\.jpg"[^>]*>\s*<\/p>/i.exec(body)?.[0] ?? "";
    const titlePage = /<img\b[^>]*\ssrc="\/media\/voyage-original\.jpg"[^>]*>/i.exec(body)?.[0] ?? "";
    const book = cover("voyage-au-bout-de-la-nuit-1932.jpg");

    intro = intro
      .replace(/<p>\s*<strong>[^<]*UNE CRITIQUE LITT[ÉE]RAIRE DE MARIE-LOUISE CAUSSAT[^<]*<\/strong>\s*<\/p>/i,
        '<p><em>Une critique littéraire de Marie-Louise Caussat, la mère de Charles Trenet.</em></p>\n' + portrait)
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/voyage-nuit\.jpg"[^>]*>\s*<\/p>\s*/i, "")
      .replace(/<em>"?(Voyage au bout de la nuit|Les Loups|Coq Catalan)"?\s*<\/em>/gi,
        (_, title) => '<cite>' + (title === "Coq Catalan" ? "Coq catalan" : title) + '</cite>')
      + "\n<p>" + book + titlePage + "</p>";
    intro = presentArticlePhotos(intro, captions, {
      "voyage-au-bout-de-la-nuit-1932.jpg": ["Librairie Camille Sourget, via Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Journey_to_the_End_of_the_Night_1932.jpg"],
    });

    body = body
      .replace(portrait, "")
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/voyage-original\.jpg"[^>]*>\s*<\/p>\s*/i, "")
      .replace(/<p>\s*(?:<em>|<strong>)*Voyage au bout de la nuit\s*(?:<\/em>|<\/strong>)*\s*<\/p>/i,
        '<h2>La critique de Marie-Louise Caussat</h2>\n<p><cite>Le Coq catalan</cite>, 31 décembre 1932.</p>');
    const signature = /<p>Marie-Louise CAUSSAT\.?\s*<\/p>/i.exec(body);
    if (signature) {
      const review = body.slice(0, signature.index)
        .replace(/<\/?em>/gi, "")
        .replace(/"?\b(Voyage au bout de la nuit|Pot-Bouille|Au bonheur des dames)"?/g, "<cite>$1</cite>")
        .replace(/<br>\s*Lisez\s*:\s*<br>\s*"?(Pudique Alcide|Dans ces moments-là)([\s\S]*?)"\s*(…)?<\/p>/g,
          (_, opening, quote, ellipsis) => '<br>Lisez&nbsp;:</p>\n<blockquote><p>' + opening + quote.trimEnd() + (ellipsis ? ' ' + ellipsis : '') + '</p></blockquote>');
      body = review + '<p><em>Marie-Louise Caussat</em></p>' + body.slice(signature.index + signature[0].length);
    }
    body = presentArticlePhotos(body, captions);
  }
  if (id === 150) {
    const vignette = /<img\b[^>]*\ssrc="\/media\/adieu2-vignette\.jpg"[^>]*>/i.exec(intro)?.[0];
    const madeleine = /<img\b[^>]*\ssrc="\/media\/adieu1\.jpg"[^>]*>/i.exec(body)?.[0];
    if (vignette && madeleine) {
      intro = intro.replace(vignette, madeleine);
      body = body.replace(madeleine, vignette);
    }
    intro = presentArticlePhotos(intro, adieuPoeteCaptions, {
      "adieu1.jpg": ["Lire le reportage du Monde sur la cérémonie parisienne", "https://www.lemonde.fr/archives/article/2001/02/23/public-et-personnalites-rendent-un-dernier-hommage-a-charles-trenet_149990_1819218.html"],
    }).replace(/<p><strong>PARIS HONORE LE DERNIER TROUBADOUR"<\/strong><\/p>/i,
      "<h2>Paris honore le dernier troubadour</h2>");

    const parisPress = /<p>((?:<img\b[^>]*\ssrc="\/media\/adieu9\.jpg"[^>]*>\s*)(?:<img\b[^>]*\ssrc="\/media\/adieu4\.jpg"[^>]*>))\s*/i.exec(body);
    if (parisPress) {
      body = body.replace(parisPress[0], "<p>")
        .replace(/<p><strong>Narbonne mon amie\s*<\/strong><\/p>/i,
          () => `<p>${parisPress[1]}</p>\n<h2>Narbonne mon amie</h2>`);
    }
    body = body.replace(/<p>La tombe est garnie de magnifiques gerbes/i,
      (paragraph) => `<p><img src="/media/obseques-charles-trenet-narbonne-2001.jpg" width="1200" height="675" alt="" loading="lazy" decoding="async"></p>\n${paragraph}`);
    body = presentArticlePhotos(body, adieuPoeteCaptions, {
      "obseques-charles-trenet-narbonne-2001.jpg": ["Lire le reportage dans La Dépêche", "https://www.ladepeche.fr/2021/02/19/mort-de-charles-trenet-lhommage-des-anonymes-lors-des-obseques-a-narbonne-9382350.php"],
    });
    [intro, body] = presentAdieuPoeteArchives(intro, body);
  }
  if (id === 152) {
    const brochure = /<p><img\b[^>]*\ssrc="\/media\/maison-trenet-narbonne\.jpg"[^>]*><\/p>/i.exec(intro)?.[0];
    if (brochure) {
      intro = intro.replace(brochure, `<p>${cover("maison-natale-charles-trenet-narbonne.jpg", "article-photo")}</p>`);
      body = body.replace(/<hr\s*\/?>/i, (rule) => `${brochure}\n${rule}`);
    }
    intro = presentArticlePhotos(intro, narbonneMonAmieCaptions, {
      "maison-natale-charles-trenet-narbonne.jpg": ["Jean-Hugues Roy, Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Charles-Trenet.jpg"],
    }).replace("Jean-Hugues Roy, Wikimedia Commons</a></figcaption>",
      'Jean-Hugues Roy, Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">CC BY-SA 4.0</a></figcaption>');

    const archive1971 = /<img\b[^>]*\ssrc="\/media\/un-poete-sur-la-2\.jpg"[^>]*>/i.exec(body)?.[0];
    const archive1974 = /<img\b[^>]*\ssrc="\/media\/trenetvision\.png"[^>]*>/i.exec(body)?.[0];
    if (archive1971 && archive1974) {
      body = body.replace(archive1974, "").replace(archive1971, archive1974)
        .replace(/<p><strong>Pour des « chansons en liberté »/i, (text) => `<p>${archive1971}</p>\n${text}`);
    }
    body = presentArticlePhotos(body, narbonneMonAmieCaptions, {
      "un-poete-sur-la-2.jpg": ["Voir la présentation de l’archive INA par LCP", "https://lcp.fr/presse/communiques-de-presse/rembob-ina-charles-trenet-un-poete-sur-la-deux-1971-mardi-11-aout-a"],
      "maison-trenet-narbonne.jpg": ["Voir la maison natale sur le site de la Ville de Narbonne", "https://www.narbonne.fr/maison-natale-charles-trenet"],
    });
    body = body
      .replace(/<p><strong>(Seulement deux concerts à Narbonne \?|Des sentiments mélangés \?|Pour des « chansons en liberté »[^<]+)<\/strong><\/p>/gi, "<h2>$1</h2>")
      .replace(/<p><strong>(Un poète sur la 2)<\/strong><\/p>/i, "<h3>$1</h3>")
      .replace(/(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/narbonne-1991-plaque\.jpg")/i,
        "<h2>L’avenue Charles Trenet en 1991</h2>\n$1");
    body = presentNarbonneConcertArchives(body);
  }
  if (id === 153) {
    const portrait = /<img\b[^>]*\ssrc="\/media\/vignette-lyon-charbonieres\.jpg"[^>]*>/i.exec(intro)?.[0];
    const aix = /<p>(<img\b[^>]*\ssrc="\/media\/france-dimanche-2\.jpg"[^>]*>)\s*<\/p>/i.exec(body);
    if (portrait && aix) {
      intro = intro.replace(portrait, aix[1]!);
      body = body.replace(aix[0], "")
        .replace(/(<strong>CHARLES TRENET À LYON-CHARBONNIÈRES[^<]*<\/strong><br><em>par Jean Séraphin<\/em><br>[^<]*<\/p>)/i,
          (_paragraph, heading) => `${heading}\n<p>${portrait}</p>`);
    }
    intro = presentArticlePhotos(intro, revuePresse1964Captions, {
      "france-dimanche-2.jpg": ["Lire le compte rendu du Monde sur la rentrée à Aix", "https://www.lemonde.fr/archives/article/1964/02/24/rentree-de-charles-trenet-a-aix-en-provence_2129662_1819218.html"],
    }).replace(/<p><strong>(CHARLES TRENET À AIX-EN-PROVENCE[^<]+)<\/strong><br>/i, "<h2>Charles Trenet à Aix-en-Provence les 21 et 22 février 1964</h2>\n<p>");
    body = largerImage(body, "casino-boulogne.jpg", "casino-boulogne-1960.jpg", 804, 478);
    body = presentArticlePhotos(body, revuePresse1964Captions, {
      "casino-lyon-charbonnieres.jpg": ["Voir l’histoire du casino de Charbonnières", "https://charbonnieres-histoire.fr/le-casino/"],
      "casino-boulogne-1960.jpg": ["Voir le dossier patrimonial de Boulogne-sur-Mer, p. 10", "https://vpah-hauts-de-france.fr/wp-content/uploads/2019/04/laissez-vous-conter-reconstruction.pdf#page=10"],
    });
    body = body
      .replace(/<em class="song-title"><a href="\/chansons\/france-dimanche">France dimanche<\/a><\/em>/, "<em>France Dimanche</em>")
      .replace(/<p><strong>CHARLES TRENET À NICE le 13 mars 1964<\/strong><br>/i, "<h2>Charles Trenet à Nice le 13 mars 1964</h2>\n<p>")
      .replace(/<p><strong>CHARLES TRENET À LYON-CHARBONNIÈRES du 14 au 22 mars 1964\s*<\/strong><br>/i, "<h2>Charles Trenet à Lyon-Charbonnières du 14 au 22 mars 1964</h2>\n<p>")
      .replace(/<p><strong>CHARLES TRENET À BOULOGNE-SUR-MER, le 28 mars 1964<\/strong><\/p>/i, "<h2>Charles Trenet à Boulogne-sur-Mer, le 28 mars 1964</h2>")
      .replace(/(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/casino-(?:lyon-charbonnieres|boulogne-1960)\.jpg"[\s\S]*?<\/figure>)\s*(<h2>[^<]+<\/h2>)/gi,
        "$2\n$1");
    [intro, body] = presentRevuePresse1964Archives(intro, body);
  }
  if (id === 154) {
    intro = intro.replace(/(<strong>LE 19 MAI 1993<\/strong>)\s*(?:&gt;|>)/i, "$1");
    const lead = /<img\b[^>]*\ssrc="\/media\/(?:opera-bastille-programme1|opera-bastille-vignette)\.jpg"[^>]*>/i.exec(intro)?.[0];
    if (lead) {
      intro = intro.replace(lead, cover("charles-trenet-bastille-1993-rtl.jpg", "article-photo"));
      body = body.replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/bastille-1993-2\.jpg"[^>]*>\s*<\/p>/i, "");
    }
    const avant = /<img\b[^>]*\ssrc="\/media\/bastille-1993-parisien\.jpg"[^>]*>/i.exec(body)?.[0];
    if (avant) {
      body = body.replace(avant, "")
        .replace(/<p><strong>"Le Parisien" : LES 80 ANS DU FOU CHANTANT<\/strong><\/p>/i,
          (heading) => `<p>${avant}</p>\n${heading}`);
    }
    body = body
      .replace(/<p>\s*<a\b[^\n]*?\ssrc="\/media\/video-generation-1993\.jpg"[^\n]*?<\/a>\s*<\/p>/i,
        () => `<p>${cover("charles-trenet-bastille-1993-ina.jpg", "article-photo")}</p>`)
      .replace(/<p>Le 18 mai il faisait la une de la presse\.<\/p>/i, (paragraph) => `<h2>Dans la presse avant le concert</h2>\n${paragraph}`)
      .replace("<p>* * *</p>", "<h2>La soirée à l’Opéra Bastille</h2>")
      .replace(/<p>\s*Les commentaires dans la presse, le lendemain, 20 mai :<\/p>/i,
        (paragraph) => `<h2>Les comptes rendus de la soirée</h2>\n${paragraph}`);
    intro = presentArticlePhotos(intro, bastille1993Captions, {
      "charles-trenet-bastille-1993-rtl.jpg": ["Photographie d’archives publiée par RTL", "https://www.rtl.fr/actu/economie-consommation/charles-trenet-en-vacances-sur-la-nationale-7-7779382127"],
    });
    body = presentArticlePhotos(body, bastille1993Captions, {
      "bastille-1993-programme.jpg": ["Voir la notice du programme à la BnF", "https://catalogue.bnf.fr/ark:/12148/cb370688837"],
      "charles-trenet-bastille-1993-ina.jpg": ["Voir le reportage de l’INA", "https://www.dailymotion.com/video/x1qwkvj"],
    });
    body = presentBastille1993Archives(body);
  }
  if (id === 155) {
    const captions = {
      "mme-trenet-benno-13.jpg": "Benno Vigny et Marie-Louise Caussat, mère de Charles Trenet.",
      "vigny-panthere.jpg": "Bois gravé de Benno Vigny pour La Panthère, paru dans Septimanie en 1925.",
      "biblio-trenet-meconnu.jpg": "Trenet méconnu, par Vincent Lisita, aux éditions Les Échappés.",
    };
    intro = largerImage(intro, "bennovigny.jpg", "mme-trenet-benno-13.jpg", 245, 365)
      .replace(/\sclass="float-right"(?=>)/i, "");
    intro = presentArticlePhotos(intro, captions);

    const engravedPlate = /<img\b[^>]*\ssrc="\/media\/vigny-panthere\.jpg"[^>]*>/i.exec(body)?.[0]
      ?.replace(/\sclass="float-left"/i, "") ?? "";
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/vigny-panthere\.jpg"[^>]*>/i, "")
      .replace(/<p>\s*<strong>La Panthère<\/strong><br\s*\/?>(?:<strong>|<em>)*par Benno Vigny(?:<\/strong>|<\/em>)*\s*<\/p>/i,
        '<h2>La Panthère</h2>\n<p><em>Par Benno Vigny</em></p>\n<p><cite>Septimanie</cite>, nº 26, décembre 1925.</p>\n<p>' + engravedPlate + '</p>')
      .replace("</em>d'une bravoure", "</em> d'une bravoure")
      .replace("<p>II dit.", "<p>Il dit.")
      .replace(/<a href="#_ftn([1-3])">\[\1\]<\/a>/g, '<a id="panthere-appel-$1" href="#panthere-note-$1">[$1]</a>')
      .replace(/<p>(<a href="#_ftnref1">[\s\S]*?)<\/p>/i, (_, notes: string) => {
        const items = [...notes.matchAll(/<a href="#_ftnref([1-3])">\[\1\]<\/a>\s*-\s*([\s\S]+?)(?=<br\s*\/?>|$)/gi)];
        return items.length === 3 ? '<h2>Notes</h2>\n<ol>'
          + items.map(([, number, note]) => '<li id="panthere-note-' + number + '">' + note
            + ' <a href="#panthere-appel-' + number + '" aria-label="Retour à l’appel de la note ' + number + '">↩</a></li>').join("\n")
          + '</ol>' : '<p>' + notes + '</p>';
      })
      .replace(/<p><strong>NOTE\s*:\s*<\/strong>[\s\S]*?(<img\b[^>]*\ssrc="\/media\/trenet-couve\.jpg"[^>]*>)[\s\S]*?<\/p>/i,
        (_, image: string) => '<h2>À propos de la transcription</h2>\n'
          + '<p>Vincent Lisita, qui nous a fait parvenir cette nouvelle, est aussi l’auteur de <a href="/bibliographie"><cite>Trenet méconnu</cite></a>, paru aux éditions Les Échappés. L’ouvrage présente des aspects moins connus de la vie de Charles Trenet et plusieurs photographies jusque-là inédites.</p>\n<p>' + image + '</p>');
    body = presentArticlePhotos(largerImage(body, "trenet-couve.jpg", "biblio-trenet-meconnu.jpg", 500, 601), captions, {
      "biblio-trenet-meconnu.jpg": ["Voir la notice de l’éditeur", "https://lesechappes.com/ouvrages/trenet-meconnu/"],
    });
  }
  if (id === 156) {
    const poster = /<img\b[^>]*\ssrc="\/media\/vignette-affiche-congres\.jpg"[^>]*>/i.exec(intro)?.[0];
    const stage = /<img\b[^>]*\ssrc="\/media\/palais-4-1993\.jpg"[^>]*>/i.exec(body)?.[0];
    if (poster && stage) {
      intro = intro.replace(poster, () => stage);
      body = body.replace(stage, "").replace(
        /<p>(?=<img\b[^>]*\ssrc="\/media\/affichage-palais-congres\.jpg")/i,
        () => `<p>${poster}</p>\n<p>`,
      );
    }
    body = largerImage(body, "cd-mon-coeur-senvole.jpg", "discographie-mon-coeur-s-envole.jpg", 500, 480);
    body = largerImage(body, "cd-recital.jpg", "recital.jpg", 265, 265);
    body = body.replace(
      /(?<=">)(?=<img\b[^>]*\ssrc="\/media\/(?:paais-presse-parisien2|palais-presse-francesoir-93|recital)\.jpg")/gi,
      "<br>",
    );
    intro = presentArticlePhotos(intro, palais1993Captions, {
      "palais-4-1993.jpg": ["Voir l’extrait du 29 octobre 1993 dans les archives de l’INA", "https://www.youtube.com/watch?v=9WuzWn1qwFA"],
    });
    body = presentArticlePhotos(body, palais1993Captions, {
      "vignette-affiche-congres.jpg": ["Voir l’annonce du récital dans Le Monde", "https://www.lemonde.fr/archives/article/1993/09/09/les-rendez-vous-culturels-de-la-rentree-chanson-jeunesse_3942077_1819218.html"],
    });
    body = presentPalais1993Archives(body);
  }
  if (id === 157) {
    const portrait = /<p>(<img\b[^>]*\ssrc="\/media\/jean-seraphin-vignette\.jpg"[^>]*>)<\/p>/i.exec(intro);
    const poster = /<p>(<img\b[^>]*\ssrc="\/media\/nuit-du-jouet-1\.jpg"[^>]*>)<\/p>/i.exec(body);
    if (portrait && poster) {
      intro = intro.replace(portrait[0], poster[0]);
      const author = largerImage(portrait[0], "jean-seraphin-vignette.jpg", "jean-seraphin-02.jpg", 133, 200)
        .replace("<img ", '<img style="clip-path:inset(0 7.6% 5.1% 0)" ');
      body = body.replace(poster[0], "").replace(/<p>(?=<strong><em>Le Gala du Jouet et la Presse)/i,
        () => `${author}\n<p>`);
    }
    const stage = /<img\b[^>]*\ssrc="\/media\/nuit-du-jouet-1963\.jpg"[^>]*>/i.exec(body)?.[0];
    if (stage) {
      body = body.replace(stage, "").replace(/<p>(?=Il a remporté auprès du public)/i,
        () => `<p>${stage}</p>\n<p>`);
    }
    intro = presentArticlePhotos(intro, nuitDuJouetCaptions);
    body = presentArticlePhotos(body, nuitDuJouetCaptions, {
      "sylvie-vartan.jpg": ["Voir la notice de la retransmission du 22 février sur son site officiel", "https://www.sylvie-vartan.com/tv-graphie/"],
    });
    body = presentNuitDuJouetArchives(body);
  }
  if (id === 158) {
    const medal = /<p><img\b[^>]*\ssrc="\/media\/distinctions-legion-honneur\.jpg"[^>]*><\/p>/i.exec(intro)?.[0];
    const ceremony = /<p><img\b[^>]*\ssrc="\/media\/distinctions-commandeur\.jpg"[^>]*><\/p>/i.exec(body)?.[0];
    if (medal && ceremony) {
      intro = intro.replace(medal, () => ceremony);
      body = body.replace(ceremony, () => medal);
    }
    body = body
      .replace("<p>LES PRIX, RECOMPENSES ET DISTINCTIONS HONORIFIQUES</p>\n<hr/>", "")
      .replace("<p>LES GRANDS PRIX DU DISQUE</p>", "<h2>Les grands prix du disque</h2>")
      .replace("<p>LES RECOMPENSES CHANSONS</p>", "<h2>Les récompenses chansons</h2>")
      .replace("<p>AUTRES RECOMPENSES</p>", "<h2>Autres récompenses</h2>")
      .replace("<p>DECORATIONS ET DISTINCTIONS HONORIFIQUES</p>", "<h2>Décorations et distinctions honorifiques</h2>")
      .replace(/(?<=">)(?=<img\b[^>]*\ssrc="\/media\/(?:distinctions-chanson-kangourou|distinctions-7-or-1975|distinctions-victoires-musique|distinctions-canet2|distinctions-palmes-academiques-2)\.jpg")/gi, "<br>");
    body = largerImage(body, "distinctions-ruban-honneur-2.jpg", "ruban-dhonneur.jpg", 458, 410)
      .replace(/<img (?=[^>]*\ssrc="\/media\/ruban-dhonneur\.jpg")/i,
        '<img style="clip-path:inset(0 1.97% 1.96% 0)" ');
    intro = presentArticlePhotos(intro, distinctionsCaptions);
    body = presentArticlePhotos(body, distinctionsCaptions, {
      "distinctions-victoires-musique-2.jpg": ["Voir la notice de la cérémonie de 1985 dans le catalogue de l’INA", "https://catalogue.ina.fr/doc/TV-RADIO/DA_CPB85104955/les-victoires-de-la-musique-1985"],
      "distinctions-beaux-arts.jpg": ["Voir sa notice à l’Académie des beaux-arts", "https://www.academiedesbeauxarts.fr/charles-trenet"],
    });
    body = presentDistinctionsArchives(body);
  }
  if (id === 159) {
    const poster = /<img\b[^>]*\ssrc="\/media\/pleyel-vignette-2017\.jpg"[^>]*>/i.exec(intro)?.[0];
    const scene = /<img\b[^>]*\ssrc="\/media\/pleyel-scene2-1999\.jpg"[^>]*>/i.exec(body)?.[0];
    if (poster && scene) {
      intro = intro.replace(poster, () => scene);
      body = body.replace(scene, "").replace(/<p>(?=<img\b[^>]*\ssrc="\/media\/pleyel-billet-1999\.jpg")/i,
        () => `<h2>Les récitals des 4, 5 et 6 novembre 1999</h2>\n<p>${poster}</p>\n<p>`);
    }
    body = largerImage(body, "pleyel-livre-jardin-extraordinaire.jpg", "oeuvres-le-jardin-extraordinaire.jpg", 311, 468);
    body = largerImage(body, "pleyel-chancel-livre-1999.jpg", "chancel-nouveau-siecle.jpg", 299, 475);
    body = largerImage(body, "pleyel-cd-1999.jpg", "discographie-a-pleyel.jpg", 312, 312);
    body = body
      .replace(/<p>(?=<img\b[^>]*\ssrc="\/media\/pleyel-programme1\.jpg")/i, "<h2>Le programme des concerts</h2>\n<p>")
      .replace(/<p>(?=<img\b[^>]*\ssrc="\/media\/pleyel-debout-1999\.jpg")/i, "<h2>Les récitals dans la presse</h2>\n<p>")
      .replace(/<p>(?=<img\b[^>]*\ssrc="\/media\/pleyel-repertoire-1999\.jpg")/i, "<h2>Les chansons du récital</h2>\n<p>");
    const recordingHeading = "<strong>SON DERNIER ENREGISTREMENT EN PUBLIC</strong>";
    if (body.includes(recordingHeading)) {
      body = body.replace(recordingHeading, "").replace(
        /<p>(?=<img\b[^>]*\ssrc="\/media\/discographie-a-pleyel\.jpg")/i,
        "<h2>Son dernier enregistrement en public</h2>\n<p>",
      );
    }
    intro = presentArticlePhotos(intro, pleyel1999Captions);
    body = presentArticlePhotos(body, pleyel1999Captions, {
      "pleyel-le-monde-1999.jpg": ["Lire la page originale du Monde du 6 novembre 1999", "https://scholar.lib.vt.edu/InterNews/LeMonde/issues/1999/lm991106.pdf#page=29"],
      "discographie-a-pleyel.jpg": ["Voir la notice du CD et la liste des titres", "https://bibliotheques.caenlamer.fr/BADTPC/doc/ORPHEE/frOr0945028372/charles-trenet-a-pleyel?_lg=fr-FR"],
    });
    body = presentPleyelRepertoire(body);
  }
  if (id === 160) {
    const book = /<p><img\b[^>]*\ssrc="\/media\/livre-canetti\.jpg"[^>]*><\/p>/i.exec(intro)?.[0];
    if (book) {
      intro = intro.replace(book, () => `<p>${cover("jacques-canetti-1960.jpg", "article-photo")}</p>`);
      body = body.replace(
        /<p><strong>L'extraordinaire Charles Trenet\s*<\/strong><br>(?=Extrait du livre)/i,
        () => `<h2>Le récit de Jacques Canetti</h2>\n${book}\n<p>`,
      );
    }
    body = body.replace("<p>* * *</p>", "<h2>Le témoignage de Jacques Chancel</h2>");
    intro = presentArticlePhotos(intro, canettiCaptions);
    body = presentArticlePhotos(body, canettiCaptions, {
      "bleustein.jpg": ["L’histoire de Radio-Cité dans les archives de Publicis", "https://www.publicisgroupe.com/fr/le-groupe/Histoire"],
      "charles-abc.jpg": ["Les débuts du Fou chantant au musée de la Sacem", "https://musee.sacem.fr/index.php/ExhibitionCMS/Chroniques/SimpleExhibitions?id=160"],
    });
    body = presentCanettiArchives(body);
  }
  if (id === 161) {
    const captions = {
      "vignette-cabu-trenet-livre.jpg": "Couverture du recueil illustrée par Cabu.",
      "biblio-la-vie-qui-va-hd.jpg": "Couverture du recueil illustrée par Cabu.",
      "trenet-ecrit.jpg": "Charles Trenet, un crayon à la main au-dessus d’un carnet.",
      "trenet-gand.jpg": "Portrait de Charles Trenet en veste à carreaux.",
      "trenet-fou-gp.jpg": "Le Fou chantant, avec son chapeau et son nœud papillon.",
      "trenet-stylo.jpg": "Charles Trenet, un stylo à la main.",
      "dodo-coq-1941.jpg": "Page manuscrite où Charles Trenet revient sur l’écriture de Dodo manières.",
      "cabu-salon-livre-2008.jpg": "Cabu au Salon du livre de Paris, en 2008.",
    };
    intro = presentArticlePhotos(intro.replace(
      /(?:<small><em>)?édition établie par Vincent Lisita, sous la direction de Jean-Paul Liégeois<br>[ÉE]ditions Robert Laffont(?:<\/em><\/small>)?/i,
      "<small><em>Édition établie par Vincent Lisita, sous la direction de Jean-Paul Liégeois<br>Éditions Robert Laffont</em></small>",
    ), captions);

    const archivePhotos = new Map(
      [...body.matchAll(/<img\b[^>]*\ssrc="\/media\/(trenet-ecrit\.jpg|trenet-gand\.jpg|trenet-fou-gp\.jpg|trenet-stylo\.jpg|dodo-coq-1941\.jpg)"[^>]*>/gi)]
        .map(([tag, name]) => [name, tag]),
    );
    const display = (...names: string[]) => "<p>" + names.map((name) => archivePhotos.get(name) ?? "").join("") + "</p>\n";
    const cabu = '<p><img src="/media/cabu-salon-livre-2008.jpg" width="1320" height="878" alt="" loading="lazy" decoding="async"></p>';
    body = body
      .replace(/<p>\s*<img\b[^>]*\ssrc="\/media\/(?:trenet-ecrit|trenet-gand|trenet-fou-gp|trenet-stylo|dodo-coq-1941|couverture-grande-trenet-cabu)\.jpg"[^>]*>\s*<\/p>\s*/gi, "")
      .replace(/(?=<p>Dès son arrivée à Paris)/, () => display("trenet-ecrit.jpg", "trenet-stylo.jpg") + "<h2>De Paris à l’Amérique</h2>\n")
      .replace(/(?=<p>Dès 1946)/, () => display("trenet-gand.jpg", "trenet-fou-gp.jpg"))
      .replace(/(?=<p>Après la guerre)/, "<h2>À la radio et à la télévision</h2>\n")
      .replace(/(<p>C'est le cas de )[\s\S]*?(?=\s*:<\/p>)/i,
        '$1<em class="song-title"><a href="/chansons/colin-maillard">Colin-Maillard</a></em>, '
        + '<em class="song-title"><a href="/chansons/enfant-ta-tante-t-attend">Enfant, ta tante t’attend</a></em> ou '
        + '<em class="song-title"><a href="/chansons/bonsoir-la-nuit">Bonsoir la nuit</a></em>')
      .replace(/(?=<p>Le dialogue de ces textes)/, () => display("dodo-coq-1941.jpg") + "<h2>Trenet sous le crayon de Cabu</h2>\n")
      .replace(/(?=<hr\s*\/?>)/i, () => cabu + '\n<p><a href="/articles/41-les-hommages-de-cabu">Lire aussi Les hommages de Cabu</a>.</p>\n')
      .replace(/<blockquote>(?!\s*<p>)([\s\S]*?)(?=<p>|<\/blockquote>)/gi, "<blockquote><p>$1</p>")
      .replace(/<br>\s*\(((?:Le Coq catalan|Ric et Rac|Joie|Samedi-Soir|Bonjour\.\.\. Bonsoir la nuit), [^<]+)\)(?:<\/p>)?<\/blockquote>/gi,
        "</p><footer>$1</footer></blockquote>");
    body = presentArticlePhotos(body, captions, {
      "cabu-salon-livre-2008.jpg": ["Georges Seguin (Okki), correction colorimétrique de Gilles Mairet, image redimensionnée", "https://commons.wikimedia.org/wiki/File:Cabu_20080318_Salon_du_livre_3.jpg"],
    }).replace("image redimensionnée</a>",
      'image redimensionnée</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>');
  }
  if (id === 162) {
    intro = intro
      .replace("<strong>Par Elisabeth Duncker</strong>", "<small><em>Par Elisabeth Duncker</em></small>")
      .replace(/<p>(<img\b[^>]*>)\s*(<strong>UN NOUVEAU CD[^<]+<\/strong><br><small><em>Par Elisabeth Duncker<\/em><\/small>)<\/p>/i,
        "<p>$2</p>\n<p>$1</p>");
    intro = intro
      .replace(/<p><em>1\. (<a href="\/chansons\/dis-moi-quel-est-ton-nom">[\s\S]*?)<\/em><\/p>/,
        (_paragraph, tracks: string) => {
          const titles = tracks.split(/\s+[–-]\s+\d+\.\s+(?:&(?:amp;)?\s+5\.\s+)?/);
          if (titles.length !== 22) return _paragraph;
          // The original list names the two versions of track 4 together.
          titles.splice(4, 0, titles[3]!);
          return `<ol class="live-paris-tracks">${titles.map((title) => `<li><em>${title}</em></li>`).join("\n")}</ol>`;
        });
    const discSource: [string, string] = ["Voir le livret et les extraits chez Frémeaux & Associés",
      "https://www.fremeaux.com/fr/6279-charles-trenet-live-in-paris-3561302574622-fa5746.html"];
    intro = presentArticlePhotos(intro, liveInParisCaptions, {
      "discographie-live-in-paris.jpg": discSource,
      "pochette-live-paris.jpg": discSource,
    });
    body = body
      .replace(/<img\b[^>]*\ssrc="\/media\/affiche-etoile-1961\.jpg"[^>]*>/i,
        (poster) => poster + cover("trenet-sur-scene-etoile-1961.jpg", "article-photo"))
      .replace(/<p>(<img\b[^>]*\ssrc="\/media\/musicorama-logo\.jpg"[^>]*>)<br><strong>(Le « Musicorama » du 27 décembre 1961)<\/strong><br>/i,
        "<h2>$2</h2>\n<p>$1</p>\n<p>")
      .replace(/<p><strong>(Pour ceux qui veulent en savoir un peu plus),\s*<\/strong><br>/i,
        "<h2>$1</h2>\n<p>")
      .replace(/(<a href="\/articles\/)119-charles-trenet-un-cru-de-grande-qualite-a-l-olympia("> LES GRANDS MOMENTS – 5)/,
        (_link, opening, label) => `${opening}121-1961-recital-a-l-etoile-le-secret-de-trenet-il-est-fou-sans-etre${label}`);
    body = presentArticlePhotos(body, liveInParisCaptions);
    [intro, body] = presentLiveInParisArchives(intro, body);
  }
  if (id === 13) {
    if (!body.includes('<div class="filmography">')) {
      if (intro.includes("<p>FILMOGRAPHIE</p>")) {
        const [lead, films] = filmography(intro);
        [intro, body] = [lead, `${films}\n${body}`];
      } else {
        const [lead, films] = filmography(body);
        [intro, body] = [intro.replace(/<\/?u>/g, ""), `${lead}\n${films}`];
      }
    }
    intro = presentArticlePhotos(
      largerImage(intro, "film-je-chante-2.jpg", "film-je-chante-2.jpg", 640, 423)
        .replace(/\sclass="float-right"(?=>)/i, ""),
      { "film-je-chante-2.jpg": "Charles Trenet dans une scène de Je chante (1938)." },
    ).replace(/<a href="\/articles\/61-a-chaque-chanson-son-film">\s*<strong>\s*l'article ici\s*<\/strong>\s*<\/a>/i,
      '<a href="/articles/61-a-chaque-chanson-son-film">À chaque chanson, son film</a>.');
    body = reviewFilmography(body);
  }
  return [intro.trim(), body.trim()];
}

const SPA_INTERVIEW = `<section aria-labelledby="interview-spa">
<h2 id="interview-spa">Entretien au Festival de la chanson française à Spa</h2>
<p><time datetime="1965-07-19">19 juillet 1965</time></p>
<p><strong>Jean-Claude.</strong> Ce soir nous sommes à Spa pour le Festival de la chanson française et nous allons retrouver Charles Trenet avec ses plus jolies chansons dans quelques minutes en direct de la grande salle. Charles Trenet, vous qui êtes un chanteur, un auteur-compositeur extraordinairement jeune, vous venez encore de prouver votre jeunesse en changeant de marque de disques. Peut-on savoir le pourquoi, vous qui, depuis vos débuts, vous trouviez chez Pathé Marconi, subitement vous voici chez Barclay.</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Oh ben, c’est parce que ça faisait tout de même 25 ans que j’étais chez Pathé Marconi, dont je n’ai pas eu à me plaindre du reste, et j’ai pensé que c’était pour changer, pour changer d’air. Il faut changer de temps en temps <em>(il rit)</em>.</p>
<p><strong>Jean-Claude.</strong> Vos voyages. Avez-vous des projets ?</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Mais oui, j’ai beaucoup de projets. Je vais partir pour les États-Unis au mois de novembre prochain et je pense d’ailleurs revenir en Belgique à mon retour de New York. Je pense que je vais passer à Bruxelles.</p>
<p><strong>Jean-Claude.</strong> Peut-on savoir où ?</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Il est question que ce soit à l’Ancienne Belgique.</p>
<p><strong>Jean-Claude.</strong> En récital ?</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Je ne sais pas encore. Peut-être avec une partie de music-hall.</p>
<p><strong>Jean-Claude.</strong> Vous êtes un chanteur ayant à votre disposition un répertoire exceptionnel : le vôtre. Nous vous avons vu un soir à Knokke-le-Zoute dans la grande salle tout d’abord. Vous avez chanté pendant 1 h 15. Puis, tour de force, vous êtes descendu à Bagatelle et vous avez refait 1 h 15, mais avec des chansons totalement différentes. Alors, peut-on savoir combien vous en avez écrit, des chansons ?</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Il y en a 400 qui sont déclarées à la Société des auteurs, mais j’en ai écrit le double, mais j’en ai déchiré beaucoup.</p>
<p><strong>Jean-Claude.</strong> Et sur les 400, s’il fallait en garder 20, quels seraient ces titres ?</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Oh, mais je crois que c’est le public qui choisit. Vous savez, moi, mes chansons, je les aime toutes, mais il est un fait que le public préfère certaines chansons, il y en a qui préfèrent <em><a href="/chansons/la-mer">La Mer</a></em> ; il semble qu’ils ne se lassent pas d’entendre <em><a href="/chansons/la-mer">La Mer</a></em> et moi je ne me lasse pas de la chanter tant que le public l’aime. Mais c’est pas la chanson que je préfère, moi.</p>
<p><strong>Jean-Claude.</strong> Alors, quelle est-elle ? On peut le savoir ?</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Ce sont des chansons justement qui n’ont pas eu beaucoup de succès que j’aime bien. Moi, j’aime bien une chanson de moi qui s’appelle <em><a href="/chansons/pigeon-vole">Pigeon vole</a></em>.</p>
<p><strong>Jean-Claude.</strong> Vous la chanterez ce soir ?</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Non, elle ne fait pas partie du programme.</p>
<p><strong>Jean-Claude.</strong> Il y a des nouvelles chansons ?</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Oui, je chante pour la première fois une chanson ce soir qui s’appelle <em><a href="/chansons/chante-le-vent">Chante le vent</a></em>.</p>
<p><strong>Jean-Claude.</strong> Je ne vous retiendrai pas plus longtemps. Dans quelques instants le public qui vous attend sera tout à vous. Une dernière question cependant. Votre pianiste est toujours le même…</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Mais oui ! Parce qu’il est excellent, il n’y a aucune raison d’en changer.</p>
<p><strong>Jean-Claude.</strong> Il a bon caractère ?</p>
<p class="interview-answer"><strong>Charles Trenet.</strong> Excellent ! <em>(Il rit)</em> Oui, très bon caractère.</p>
<p><strong>Jean-Claude.</strong> Je vous remercie… Et maintenant, voici celui sans lequel la chanson ne serait pas ce qu’elle est… voici Charles Trenet !</p>
</section>`;

const accompanistCaptions: Record<string, string> = {
  "luypaerts-remy.jpg": "Guy Luypaerts et Christian Rémy à Ostende, en 1975.",
  "leo-chauliac.jpg": "Charles Trenet et Léo Chauliac.",
  "henri-leca.jpg": "Pochette d’un disque d’Henri Leca.",
  "albert-lasry.jpg": "Albert Lasry au piano, avec Charles Trenet.",
  "norbert-glanzberg.jpg": "Affiche d’un récital de Charles Trenet.",
  "freddy-lienhart-1961.jpg": "Freddy Lienhart en 1961.",
  "christian-remy-1977-amsterdam.jpg": "Christian Rémy au piano, à Amsterdam en 1977.",
  "christian-remy-1975.jpg": "Christian Rémy et Charles Trenet sur scène, en 1975.",
  "roger-pouly-1994.jpg": "Roger Pouly en 1994.",
  "jacques-lalue.jpg": "Jacques Lalue au piano.",
  "pierre-nicolas.jpg": "Charles Trenet sur scène, avec Pierre Nicolas à la contrebasse.",
  "alphonse-masselier-1994.jpg": "Alphonse Masselier en 1994.",
  "album-spiers.jpg": "Pochette de Nos jeunes années, par Pierre Spiers et son orchestre.",
  "alhambra-03.jpg": "Pierre Spiers à l’Alhambra, en 1958.",
};

function formatAccompanistSongs(body: string): string {
  const songs = [
    ["Près de toi mon amour", "pres-de-toi-mon-amour"],
    ["Deux mots à l’oreille", "deux-mots-a-l-oreille"],
    ["La folle complainte", "la-folle-complainte"],
    ["La chanson de l’ours", "la-chanson-de-l-ours"],
    ["Liberté", "liberte"],
    ["Marie Marie", "marie-marie", "Marie-Marie"],
    ["Bonsoir, jolie madame", "bonsoir-jolie-madame", "Bonsoir jolie madame"],
    ["Que reste-t-il de nos amours ?", "que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours"],
    ["La mer", "la-mer"],
    ["La cigale et la fourmi", "la-cigale-et-la-fourmi"],
    ["Douce France", "douce-france"],
    ["Ding, dong", "ding-dong", "Ding-Dong"],
    ["France dimanche", "france-dimanche"],
    ["Revoir Paris", "revoir-paris"],
    ["Une noix", "une-noix"],
    ["N’y pensez pas trop", "n-y-pensez-pas-trop"],
    ["Ma maison", "ma-maison"],
    ["Mon vieux ciné", "mon-vieux-cine"],
    ["Boum !", "boum", "Boum !"],
    ["Une dame qui joue là-haut", "une-dame-qui-joue-la-haut"],
    ["Rome", "rome"],
    ["Rendez-vous sur la tour Eiffel", "rendez-vous-sur-la-tour-eiffel"],
    ["Rêver", ""], ["Libellule", ""], ["Métamorphose", ""], ["Monde", ""],
  ] as const;
  const titleKey = (name: string) => name.toLowerCase().replace(/'/g, "’").replace(/\s+/g, " ");
  const titles = new Map<string, string>();
  for (const [title, slug, alias] of songs) {
    const label = slug ? `<a href="/chansons/${slug}">${title}</a>` : title;
    const markup = `<em class="song-title">${label}</em>`;
    titles.set(titleKey(title), markup);
    if (alias) titles.set(titleKey(alias), markup);
  }
  const escaped = [...titles.keys()].sort((a, b) => b.length - a.length)
    .map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[\\s\\u00a0\\u202f]+").replace(/’/g, "['’]"));
  const names = new RegExp(`(?<!\\p{L})(?:${escaped.join("|")})(?!\\p{L})`, "giu");
  return body.replace(/<em>([\s\S]*?)<\/em>/gi, (original, content: string) => {
    const plain = content.replace(/<a href="\/chansons\/[^"]+">([^<]+)<\/a>/gi, "$1");
    if (/<[^>]*>/.test(plain)) return original;
    const separators = plain.replace(names, "");
    if (separators === plain || !/^[\s,.]*$/.test(separators)) return original;
    return plain.replace(names, (title) => titles.get(titleKey(title)) ?? title);
  });
}

function presentAccompanistPhotos(body: string): string {
  const christian = /<p>\s*<strong>CHRISTIAN RÉMY<\/strong>[\s\S]*?<\/p>/i;
  const image = /<img\b[^>]*\ssrc="\/media\/([^"]+)"[^>]*>/gi;
  let christianPhotos = "";
  const arranged = body.replace(/<p>([\s\S]*?)<\/p>/gi, (paragraph, content: string) => {
    const figures = new Map<string, string>();
    let text = content.replace(image, (tag, filename: string) => {
      const caption = accompanistCaptions[filename];
      if (!caption) return tag;
      const photo = filename === "leo-chauliac.jpg"
        ? cover("leo-chauliac-charles-trenet.png", "article-photo")
        : tag.replace(/\sclass="[^"]*"/, "").replace(/<img\b/i, '<img class="article-photo"');
      figures.set(filename, `<figure class="article-figure">${photo.replace('alt=""', `alt="${caption}"`)}<figcaption>${caption}</figcaption></figure>`);
      return "";
    });
    if (!figures.size) return paragraph;
    text = text.trim().replace(/^(?:<br\s*\/?>\s*)+|(?:\s*<br\s*\/?>)+$/gi, "")
      .replace(/(<br\s*\/?>)(?:\s*<br\s*\/?>)+/gi, "$1");
    const freddy = /(?:\s*<br\s*\/?>\s*)?(?=<strong>FREDDY LIENHART<\/strong>)/i.exec(text);
    if (freddy && figures.has("norbert-glanzberg.jpg") && figures.has("freddy-lienhart-1961.jpg")) {
      return `<p>${text.slice(0, freddy.index)}</p>
${figures.get("norbert-glanzberg.jpg")}
<p>${text.slice(freddy.index + freddy[0].length)}</p>
${figures.get("freddy-lienhart-1961.jpg")}`;
    }
    const items = [...figures.values()].join("\n");
    const gallery = figures.size > 1
      ? `<div class="article-book-covers accompanist-pair">\n${items}\n</div>`
      : items;
    if (figures.has("christian-remy-1975.jpg") && christian.test(body)) {
      christianPhotos = gallery;
      return `<p>${text}</p>`;
    }
    return `<p>${text}</p>\n${gallery}`;
  });
  return christianPhotos ? arranged.replace(christian, (paragraph) => `${paragraph}\n${christianPhotos}`) : arranged;
}

const olympiaCaptions: Record<string, string> = {
  "affiche-kiffer.jpg": "Affiche de Charles Kiffer pour les disques Columbia.",
  "olympia-1954.jpg": "La rentrée de Charles Trenet à l’Olympia en 1954, dans la presse.",
  "olympia-1954-premiere.jpg": "Charles Trenet, Jean-Pierre Aumont et Eddie Constantine lors de la première de 1954.",
  "programme-olympia-1954.jpg": "Programme de l’Olympia pour la rentrée parisienne de 1954.",
  "album-guylaine-guy.jpg": "Pochette du disque de Guylaine Guy chez RCA.",
  "chanson-libert-de-paris.jpg": "Partition de Liberté de Paris, avec Charles Trenet et Guylaine Guy.",
  "chanson-les-coupeurs-de-bois.jpg": "Partition des Coupeurs de bois, aux éditions Raoul Breton.",
  "manuscrit-moi-j-aime.jpg": "Manuscrit de Moi, j’aime le music-hall.",
  "olympia-1955.jpg": "Caricature de Charles Trenet, Guy Luypaerts, Guylaine Guy et Francis Blanche en 1955.",
  "programme-olympia-1955-02.jpg": "Couverture illustrée du programme de 1955.",
  "programme-olympia-1955.jpg": "Programme de 1955, avec l’orchestre de Guy Luypaerts en première partie.",
  "olympia-1956-01.jpg": "Charles Trenet au micro de l’Olympia en 1956. Photo de Bernard Vauclair.",
  "olympia-1956-05.jpg": "Charles Trenet sur scène, le chapeau à la main. Photo de Bernard Vauclair.",
  "olympia-1956-france-soir.jpg": "France Soir titre « Trenet triomphe à l’Olympia ». Article de Marcel Idzkowski.",
  "programme-olympia-1956.jpg": "Couverture du programme de l’Olympia en 1956.",
  "arts-1956.jpg": "La revue Arts annonce « Charles Trenet fait boum à l’Olympia ».",
  "album-olympia-1956-01.jpg": "Pochette du microsillon Le Tour de chant de Charles Trenet.",
  "album-olympia-1956-02.jpg": "Encart du pressage original limité à 1 000 exemplaires.",
  "discographie-olympia-1956.jpg": "Réédition du récital de 1956 dans la collection Les grands moments de l’Olympia.",
  "bruno-coquatrix-2.jpg": "Portrait de Bruno Coquatrix sur une pochette Pathé.",
  "bruno-coquatrix-1.jpg": "Bruno Coquatrix à son bureau.",
  "abbe-pierre-1954.jpg": "Charles Trenet auprès du portrait de l’abbé Pierre peint par Georges Rouault.",
  "abbe-pierre-2.jpg": "Charles Trenet et le portrait de l’abbé Pierre en couverture de Radio Cinéma Télévision.",
  "marie-besnard-par-charles.jpg": "Portrait de Marie Besnard dessiné par Charles Trenet.",
  "justice-m-besnard.jpg": "Charles Trenet et Marie Besnard en couverture de Justice Magazine.",
  "m-besnard-2.jpg": "Charles Trenet et Marie Besnard.",
  "marie-besnard-3.jpg": "Charles Trenet et Marie Besnard en conversation.",
};

const etoile1961Captions: Record<string, string> = {
  "trenet-1961.jpg": "Portrait de Charles Trenet en 1961.",
  "trenet-sur-scene-etoile-1961.jpg": "Charles Trenet sur la scène du Théâtre de l’Étoile, en 1961.",
  "ticket-etoile.jpg": "Billet du Théâtre de l’Étoile, au 35 avenue de Wagram.",
  "programme-etoile-61.jpg": "Couverture du programme du récital de 1961.",
  "article-7-minutes.jpg": "« Sept minutes d’ovations », par Jacqueline Cartier dans France Soir.",
  "article-trenet-fou.jpg": "« Le secret de Trenet », par Max Favalelli dans Paris-Presse.",
  "scene-etoile-1.jpg": "Charles Trenet en scène, devant le micro.",
  "etoile-autographe.jpg": "Charles Trenet avec son imprésario Maurice Roget.",
  "loge-etoile.jpg": "Charles Trenet dans sa loge.",
  "pochette-etoile.jpg": "Pochette du disque Récital à l’Étoile.",
  "rentree-poete.jpg": "« La rentrée d’un poète », illustrée d’un portrait en plein air.",
  "scene-etoile-4.jpg": "Charles Trenet de profil sur la scène de l’Étoile.",
  "discographie-francaise.jpg": "Couverture de La Discographie française, avec Charles Trenet.",
  "pochette-chansons-modernes.jpg": "Pochette de Chansons classiques toujours modernes.",
  "meilleur-trenet.jpg": "Pochette du disque Le Meilleur de Trenet.",
  "affiche-columbia.jpg": "Affiche de Charles Trenet pour les disques Columbia.",
  "programme-etoile-2.jpg": "Couverture d’un programme de l’Étoile avec la signature de Charles Trenet.",
  "programme-etoile-4.jpg": "Pages intérieures du programme, avec la liste des chansons.",
  "trenet-brassens-etoile.jpg": "Georges Brassens et Charles Trenet.",
  "trenet-et-brassens-1961.jpg": "Autre portrait de Charles Trenet et Georges Brassens, en 1961.",
  "loge-etoile-2.jpg": "Charles Trenet dans sa loge au Théâtre de l’Étoile.",
  "loge-etoile-3.jpg": "Charles Trenet avec Jean Nohain.",
  "facade-etoile.jpg": "La façade du Théâtre de l’Étoile, avec Charles Trenet à l’affiche.",
  "scene-etoile-2.jpg": "Charles Trenet au micro durant le récital.",
};

const epurationCaptions: Record<string, string> = {
  "vignette-epuration.jpg": "Charles Trenet, le doigt sur les lèvres.",
  "liberation-paris-hotel-de-ville-1944.jpg": "Le 25 août 1944, l’état-major des Forces françaises de l’intérieur est reçu à l’Hôtel de Ville de Paris.",
  "charles-soucieux.jpg": "Charles Trenet, penché sur des feuillets.",
  "charles-goguenard.jpg": "Charles Trenet, la main au menton.",
  "trenet-mise-au-point.jpg": "Charles Trenet, l’index levé.",
  "biblio-trenet-meconnu.jpg": "Trenet méconnu, par Vincent Lisita, aux éditions Les Échappés.",
};

const olympia1971Captions: Record<string, string> = {
  "jours-de-france-1.jpg": "Jours de France annonce le triomphe de Charles Trenet à l’Olympia.",
  "discorama.jpg": "Annonce du Discorama consacré à Charles Trenet.",
  "olympia-1971-au-bal-de-la-nuit.jpg": "45-tours Au bal de la nuit / Le Revenant, CBS 5324.",
  "olympia-1971-oiseau-des-vacances.jpg": "45-tours L’Oiseau des vacances, CBS 5014.",
  "olympia-1971-fidele.jpg": "Pochette de l’album Fidèle, CBS S 64383.",
  "peur-demode.jpg": "Coupure de presse « Charles Trenet, j’ai peur d’être démodé ».",
  "programme-olympia-71.jpg": "Programme de l’Olympia avec Charles Trenet, Caravelli et Jacqueline Boyer.",
  "programme-pub-olympia-71.jpg": "Dans le programme, publicité pour le piano Farfisa joué par Freddy Lienhart.",
  "facade-olympia-71.jpg": "Charles Trenet et Jacqueline Boyer à l’affiche de l’Olympia.",
  "billet-olympia-71.jpg": "Billet à tarif réduit pour le spectacle à l’Olympia.",
  "olympia-1971-annonce-grand-format.jpg": "Annonce du spectacle de Charles Trenet à l’Olympia.",
  "distinctions-midem-1971.jpg": "Charles Trenet avec le trophée du MIDEM, à Cannes en 1971.",
  "olympia-1971-tele-7-jours.jpg": "Charles Trenet en couverture de Télé 7 Jours, du 15 au 21 mai 1971.",
  "verre-olympia-71.jpg": "Verre illustré aux noms de Charles Trenet, Caravelli et Jacqueline Boyer.",
  "roger-couderc.jpg": "Portrait du journaliste Roger Couderc.",
  "presse-olympia.jpg": "Quatre vues de Charles Trenet sur scène à l’Olympia.",
  "journal-dimanche-1.jpg": "Charles Trenet retrouve sa mère après le spectacle, dans Le Journal du dimanche.",
  "jours-de-france-2.jpg": "Charles Trenet et sa mère, dans Jours de France.",
  "toujours-des-ailes.jpg": "Coupure de presse « Charles Trenet a toujours des ailes ».",
  "jours-de-france-3.jpg": "Charles Trenet avec Charles Aznavour et Tino Rossi.",
  "jours-de-france-4.jpg": "Charles Trenet saluant le public de l’Olympia.",
  "triomphe-qualite.jpg": "« Le triomphe de la qualité », coupure de presse illustrée d’une vue de la salle.",
  "affichage-olympia-71.jpg": "Affiche du spectacle dans les rues de Paris.",
  "elle-1.jpg": "Charles Trenet dans un jardin, photographié pour Elle.",
  "elle-2.jpg": "Portrait de Charles Trenet publié dans Elle.",
  "cabu-olympia-71.jpg": "Charles Trenet croqué par Cabu.",
};

const olympia1971Sources: Record<string, [string, string]> = {
  "olympia-1971-au-bal-de-la-nuit.jpg": ["Photo de la pochette", "https://www.ebay.fr/itm/305809800266"],
  "olympia-1971-oiseau-des-vacances.jpg": ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/14289.html"],
  "olympia-1971-fidele.jpg": ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/70726.html"],
};

const olympia1975Scans = [
  ["affichage-olympia-1975-1", 392, 480],
  ["album-la-mer-1975", 640, 340],
  ["avec-dali", 340, 480],
  ["daily-telegraph", 312, 480],
  ["en-sortant-de-lolympia", 411, 480],
  ["lame-dun-poete-tv", 350, 480],
  ["le-pelerin", 354, 480],
  ["le-soir-1975", 354, 407],
  ["olympia-1975-repertoire", 478, 480],
  ["olympia-1975-02", 312, 480],
  ["olympia-1975-04", 333, 480],
  ["olympia-1975-5", 255, 480],
  ["olympia-1975-08", 267, 480],
  ["olympia-1975-pub", 239, 480],
  ["olympia-invitation", 385, 480],
  ["presse-olympia-05", 228, 480],
  ["royal-albert-hall", 340, 480],
  ["sur-scene-03", 359, 480],
] as const;

const olympia1975Captions: Record<string, string> = {
  "sur-scene-1.jpg": "Charles Trenet chante au micro, l’œillet rouge à la boutonnière.",
  "trenet-sur-scene-olympia-1975.jpg": "Charles Trenet, le chapeau à la main, sur la scène de l’Olympia en 1975.",
  "daily-telegraph.jpg": "Coupure du Daily Telegraph sur le passage de Charles Trenet à Londres.",
  "royal-albert-hall.jpg": "Affiche du récital londonien au Royal Albert Hall.",
  "affichage-olympia-1975-1.jpg": "Affiches du spectacle sur une colonne Morris.",
  "olympia-1975-facade.jpg": "Charles Trenet à l’affiche de l’Olympia.",
  "presse-olympia-2.jpg": "France-Soir rend compte de l’avant-première à l’Olympia.",
  "olympia-1975-pub.jpg": "Annonce de la première de Charles Trenet à l’Olympia.",
  "olympia-invitation.jpg": "Invitation de Bruno Coquatrix à la générale du 10 avril 1975.",
  "avec-dali-1.jpg": "Charles Trenet pose avec Gala et Salvador Dalí.",
  "avec-dali.jpg": "Charles Trenet avec Salvador Dalí.",
  "sur-le-fil.jpg": "Charles Trenet au téléphone.",
  "sur-scene-03.jpg": "Charles Trenet sur scène, le visage tourné vers le public.",
  "dans-sa-loge.jpg": "Charles Trenet dans sa loge.",
  "en-sortant-de-lolympia.jpg": "Charles Trenet à la sortie de l’Olympia.",
  "olympia-1975-01.jpg": "Le public de l’Olympia vu depuis la scène.",
  "olympia-1975-repertoire.jpg": "Liste manuscrite des chansons du récital.",
  "programme-olympia-1975.jpg": "Programme imprimé du récital de 1975.",
  "avec-becaud.jpg": "Charles Trenet avec Gilbert Bécaud.",
  "avec-tino-rossi.jpg": "Charles Trenet avec Tino Rossi.",
  "olympia-1975-07.jpg": "Charles Trenet entouré d’invitées à l’Olympia.",
  "lame-dun-poete-tv.jpg": "Le Figaro présente le téléreportage L’Âme d’un poète.",
  "video-la-mer.jpg": "Voir la vidéo de La Mer à l’Olympia en 1975.",
  "olympia-1975-04.jpg": "Charles Trenet salue le public, bras levés.",
  "olympia-1975-5.jpg": "Charles Trenet au chant sur la scène de l’Olympia.",
  "olympia-1975-02.jpg": "Portrait en couleur de Charles Trenet.",
  "le-pelerin.jpg": "Charles Trenet en couverture du Pèlerin.",
  "presse-olympia-05.jpg": "« Trenet, oui, nous nous reverrons », par François Truffaut dans Le Point.",
  "presse-olympia-02.jpg": "« Trenet, notre prince Charles de la chanson », par Paul Carrière dans Le Figaro.",
  "presse-olympia-1975-04.jpg": "« Charles Trenet, y a toujours de la joie », dans France-Soir.",
  "presse-olympia-1975-05.jpg": "« La Révolution Trenet », par Claude Fléouter dans Le Monde.",
  "le-soir-1975.jpg": "Le Soir illustré annonce les adieux de Charles Trenet en couverture.",
  "olympia-1975-08.jpg": "Charles Trenet au bord de la scène, face au public.",
  "discographie-olympia-1975.jpg": "Pochette du disque Olympia 75, enregistré en public.",
  "album-la-mer-1975.jpg": "Deux exemplaires du disque La Mer.",
  "olympia-1975-stand-disques.jpg": "Les disques de Charles Trenet exposés dans le hall de l’Olympia.",
  "album-chanson-en-liberte.jpg": "Pochette dédicacée de l’album Chansons en liberté.",
  "olympia-1975-la-dame-au-piano.jpg": "45-tours La Dame au piano. Photo de Henri Tullio.",
};

export function presentOlympia1975Photos(body: string): string {
  const captions = { ...olympia1975Captions };
  for (const [file, width, height] of olympia1975Scans) {
    const original = file + ".jpg";
    const scan = file + "-scan.jpg";
    body = largerImage(body, original, scan, width, height);
    captions[scan] = captions[original]!;
  }
  body = presentArticlePhotos(body, captions, {
    "olympia-1975-la-dame-au-piano.jpg": ["Encyclopédisque", "https://www.encyclopedisque.fr/disque/18915.html"],
  });
  return body.replace(
    /(<figure class="article-figure"><img\b[^>]*src="\/media\/avec-dali-1\.jpg"[^>]*>[\s\S]*?<\/figure>)\s*(<figure class="article-figure"><img\b[^>]*src="\/media\/avec-dali-scan\.jpg"[^>]*>[\s\S]*?<\/figure>)/,
    '<div class="article-book-covers article-archive-photos">$1\n$2</div>',
  );
}

const rubanCaptions: Record<string, string> = {
  "ruban-1967-jean-seraphin.jpg": "Jean Séraphin, auteur du récit.",
  "le-figaro.jpg": "Le Figaro annonce l’attribution du Ruban d’honneur à Mireille Mathieu et à Charles Trenet.",
  "ruban-dhonneur.jpg": "Charles Trenet lors de la soirée du Ruban d’honneur à la salle Pleyel.",
  "avec-jean-nohain.jpg": "Charles Trenet au micro avec Jean Nohain.",
  "ruban-1967-robert-rocca.jpg": "Robert Rocca croqué par Pol Ferjac.",
  "ruban-1967-tino-rossi.jpg": "Portrait de Tino Rossi.",
  "mireille-mathieu.jpg": "Mireille Mathieu et Fernand Raynaud.",
  "dedicace-jean-seraphin.jpg": "Le coffret Toutes mes chansons, dédicacé à Jean Séraphin.",
  "texte-mireille-mathieu.jpg": "Hommage manuscrit de Charles Trenet à Mireille Mathieu.",
};

const mireilleMathieuTranscription = `<details class="article-transcription">
<summary>Lire le texte manuscrit</summary>
<blockquote>
<p>La voix et le style de Mireille Mathieu marquent déjà la chanson de notre temps. La tradition populaire est là, toujours vivante, avec l’indispensable évolution que le public souhaite toujours.</p>
<p>Grâce à Mireille Mathieu, les petits soleils noirs des disques communient avec la gloire méritée sous les grands soleils de la scène.</p>
<p><cite>Charles Trenet</cite></p>
</blockquote>
</details>`;

const album1981Captions: Record<string, string> = {
  "vignette-vrai.jpg": "Charles Trenet dans un jardin, devant une sculpture.",
  "ici-paris-1810.jpg": "Ici Paris évoque le retrait de Charles Trenet après la mort de sa mère.",
  "pascal-sevran-2.jpg": "Pascal Sevran devant des pochettes de disques.",
  "salut-trenet.jpg": "« Salut Trenet ! », la rencontre racontée par Pascal Sevran dans Les Nouvelles littéraires.",
  "ici-paris-1863.jpg": "Ici Paris annonce douze nouvelles chansons de Charles Trenet.",
  "cd-soufflez-les-bougies.jpg": "Le disque Soufflez, soufflez les bougies, enregistré à La Varenne.",
  "45t-soufflez-les-bougies-rossi.jpg": "45-tours Soufflez les bougies, interprété par Tino et Laurent Rossi.",
  "grand-echiquier-rossi.jpg": "Charles Trenet avec Tino et Laurent Rossi au Grand Échiquier.",
  "45t-sans-famille-cbs.jpg": "45-tours du générique de Sans famille, interprété par Charles Trenet.",
  "sans-famille-02.jpg": "Annonce télévisée d’un épisode de Sans famille.",
  "sans-famille-01.jpg": "Image de la série Sans famille, d’après le roman d’Hector Malot.",
  "45t-gilles-charbonnier.jpg": "Le 45-tours de Gilles Charbonnier, premier interprète de Y’a ma Kamabah.",
  "special-charles-trenet.jpg": "Coupure de presse annonçant une émission spéciale Charles Trenet.",
  "album-vrai-1981-cbs.jpg": "Pochette du 33-tours Vrai ! Vrai ! Vrai !, CBS 85038.",
  "pierre-bouteiller-1971.jpg": "Pierre Bouteiller, photographié en 1971.",
  "cd-ecologiste.jpg": "Pochette du disque L’Écologiste.",
  "ecologiste-1.jpg": "Manuscrit de L’Écologiste, feuillet numéroté 1.",
  "ecologiste-2.jpg": "Manuscrit de L’Écologiste, feuillet numéroté 4.",
  "y-a-ma-kamabah.jpg": "Texte dactylographié de Y’a ma Kamabah, annoté à la main.",
  "pierre-bouteiller-portrait.jpg": "Portrait de Pierre Bouteiller.",
};

const rondPoint1981Captions: Record<string, string> = {
  "rond-point-1981-vignette.jpg": "Charles Trenet sur scène, les bras ouverts.",
  "rond-point-presse1.jpg": "France-Soir Télé annonce le retour sur scène de Charles Trenet pour Jean-Louis Barrault.",
  "rond-point-script1.jpg": "Déroulé de la soirée, avec le pot-pourri d’ouverture de Michel Legrand.",
  "rond-point-script2.jpg": "Autre page du déroulé, avec le début de la seconde partie.",
  "rond-point1.jpg": "Annonce du « Rond-Point de la chanson », avec la soirée Charles Trenet du 29 juin.",
  "rond-point-billet.jpg": "Billet du 29 juin 1981 à 20 h 30 pour la grande salle du Théâtre du Rond-Point.",
  "rond-point5.jpg": "Charles Trenet sur scène, son chapeau à la main.",
  "rond-point7.jpg": "Charles Trenet salue les autres participants sur scène.",
  "video-debit.jpg": "Vidéo de Charles Trenet interprétant Débit de l’eau, débit de lait.",
  "rond-point6.jpg": "Charles Trenet lève son chapeau, entouré des artistes qui lui rendent hommage.",
  "rond-point4.jpg": "Vue d’ensemble des artistes réunis sur la scène du Rond-Point.",
  "video-duteil.jpg": "Vidéo d’Yves Duteil interprétant Le Serpent python.",
  "video-vaucaire.jpg": "Vidéo de Cora Vaucaire interprétant Une noix.",
  "video-debout.jpg": "Vidéo de Jean-Jacques Debout interprétant À la porte du garage.",
  "theatre-rond-point-paris-facade-2010.jpg": "La façade du Théâtre du Rond-Point à Paris, photographiée en 2010.",
  "rond-point-fukuda2.jpg": "Wasaburo Fukuda au micro.",
  "rond-point-fukuda.jpg": "Le texte manuscrit en japonais de l’hommage de Wasaburo Fukuda à Charles Trenet.",
  "rond-point-presse2.jpg": "« Chapeau, M. Trenet », coupure du Parisien.",
  "rond-point-presse3.jpg": "« Hommage à Trenet », article de Michèle Dokan dans France-Soir.",
  "rond-point-cassette.jpg": "Cassette de Radio France accompagnée d’un mot de l’équipe de José Artur.",
  "rp-jose-arthur.jpg": "José Artur devant un micro de radio.",
};

const mumm1987Captions: Record<string, string> = {
  "mumm3.jpg": "Charles Trenet adresse un salut de la main.",
  "academie-francaise.jpg": "La presse s’interroge sur une entrée de Charles Trenet à l’Académie française.",
  "giverny.jpg": "Charles Trenet sur le pont du jardin de Giverny.",
  "tv-grand-echiquier.jpg": "Le programme télévisé annonce Le Grand Échiquier.",
  "tv-chansons-sans-frontiere.jpg": "Une page de programme consacrée à Chansons sans frontières.",
  "livre-pierre-juliette-automate.jpg": "Charles Trenet présente son roman Pierre, Juliette et l’Automate.",
  "avec-gilbert-rozon.jpg": "Charles Trenet avec Gilbert Rozon.",
  "album-montreal.jpg": "Pochette du récital au Théâtre Saint-Denis de Montréal.",
  "45t-fantome-tour-eiffel-cbs.jpg": "45-tours Le Fantôme de la tour Eiffel, CBS A 2387.",
  "album-florilege.jpg": "Visuel de l’album Florilège 86 et liste de ses chansons.",
  "chance-aux-chansons.jpg": "Charles Trenet dans La Chance aux chansons, présentée par Pascal Sevran.",
  "45t-moi-je-vends-du-blues-cbs.jpg": "45-tours Moi, je vends du blues, CBS A 3441.",
  "45t-les-accordeons-cbs.jpg": "45-tours Les Accordéons, CBS A 6337.",
  "avec-dalida.jpg": "Charles Trenet avec Dalida.",
  "zenith2.jpg": "Charles Trenet et Jacques Higelin au Zénith, en présence de François Mitterrand.",
  "festival-blois.jpg": "Affiche des rencontres Littérature et chanson à Blois.",
  "nogent-rue-hoche.jpg": "Enveloppe à l’en-tête de Charles Trenet, rue Hoche à Nogent-sur-Marne.",
  "restaurant-coin-de-rue.jpg": "Le restaurant Au Coin de Rue.",
  "mumm-invitation.jpg": "Invitation au jubilé de Charles Trenet au Théâtre des Champs-Élysées.",
  "mumm-invitation2.jpg": "Billet du jubilé et du baptême de la cuvée Mumm de Mumm, le 26 septembre 1987.",
  "mumm-8.jpg": "Charles Trenet chante au micro lors du jubilé.",
  "mumm-7.jpg": "Charles Trenet salue les spectateurs, son chapeau à la main.",
  "mumm-10.jpg": "Trois vues de Charles Trenet sur la scène du Théâtre des Champs-Élysées.",
  "mumm-6.jpg": "Charles Trenet face au public du Théâtre des Champs-Élysées.",
  "album-mumm.jpg": "Pochette du Récital de Charles Trenet, édition du jubilé.",
  "mumm-cassette-vhs.jpg": "Jaquette de la cassette VHS du récital.",
  "mumm-11.jpg": "Charles Trenet, vu de dos, salue la salle.",
  "mumm-9.jpg": "Portrait de Charles Trenet au micro pendant le jubilé.",
  "jours-de-france.jpg": "« L’éternelle jeunesse de Charles Trenet », reportage de Jours de France.",
  "mumm-4.jpg": "Charles Trenet entouré de Charles Aznavour et de Sabine Azéma.",
  "cuve-mumm.jpg": "Carte remise aux invités pour un coffret de la cuvée Mumm de Mumm.",
  "theatre-champs-elysees.jpg": "La façade du Théâtre des Champs-Élysées.",
};

const hommage2001Captions: Record<string, string> = {
  "paris-match-2001.jpg": "« Trenet immortel », en couverture de Paris Match.",
  "chancel-nouveau-siecle.jpg": "Nouveau siècle, le Journal 1999–2002 de Jacques Chancel.",
  "deces-royer.jpg": "Dessin de Royer en hommage à Charles Trenet.",
  "ame-du-poete-aubret.jpg": "Pochette de L’Âme du poète, l’hommage d’Isabelle Aubret à Charles Trenet.",
  "studio-charles-trenet.jpg": "Charles Trenet dans le studio de France Inter qui porte son nom.",
  "charlie-hebdo.jpg": "Dessin de Charlie Hebdo à l’annonce de la mort de Charles Trenet.",
  "deces-le-monde.jpg": "La une du Monde du 20 février 2001.",
  "aujourdhui-en-france.jpg": "« Poète pour l’éternité », en une d’Aujourd’hui en France.",
  "libe2.jpg": "« La mort qu’on voit danser », hommage illustré de Libération.",
  "deces-nouvel-obs.jpg": "« Le mystère Trenet », en couverture du Nouvel Observateur.",
  "deces-figaro-magazine.jpg": "« Bonsoir Monsieur Trenet », en couverture du Figaro Magazine.",
  "france-soir.jpg": "« La douce France qui s’en va », en une de France-Soir.",
  "la-croix.jpg": "« Y a d’la peine… », en une de La Croix.",
  "libe.jpg": "« Y’a eu d’la joie… », en une de Libération.",
  "nord-eclair.jpg": "L’hommage à Charles Trenet en une de Nord Éclair.",
  "voix-du-nord-2.jpg": "« Ses chansons courent encore les rues », en une de La Voix du Nord.",
  "deces-figaro.jpg": "« Trenet le poète a disparu », en une du Figaro.",
  "die-welt.jpg": "Die Welt rend hommage à Charles Trenet dans son édition du 20 février 2001.",
  "brabants-dagblad.jpg": "L’hommage du quotidien néerlandais Brabants Dagblad.",
  "algemeen-dagblad.jpg": "Algemeen Dagblad annonce la mort du « Fou chantant ».",
  "de-volkskrant.jpg": "De Volkskrant salue celui qui faisait swinguer la chanson.",
  "herald-tribune.jpg": "L’International Herald Tribune annonce la mort de Charles Trenet.",
  "the-guardian.jpg": "L’article de Jon Henley dans The Guardian.",
  "westdeutsche-allgemeine.jpg": "La Westdeutsche Allgemeine Zeitung annonce la disparition du chanteur.",
  "montage-presse.jpg": "Montage de unes et de coupures parues après la disparition de Charles Trenet.",
};

const chatelet1988Captions: Record<string, string> = {
  "chatelet-vignette.jpg": "Charles Trenet sur scène.",
  "chatelet.jpg": "La façade du Théâtre du Châtelet, à Paris.",
  "stephane-lissner.jpg": "Stéphane Lissner et la salle rénovée du Châtelet dans Télé 7 Jours.",
  "affiche-programme-chatelet.jpg": "Le programme du Châtelet avec un autoportrait de Charles Trenet.",
  "idependant2.jpg": "« 75 ans, et toutes ses folies », dans L’Indépendant du 19 décembre 1988.",
  "dessin-cabu.jpg": "Le récital de Charles Trenet vu par Cabu.",
  "quotidien.jpg": "La critique d’Aurélien Ferenczi dans Le Quotidien de Paris des 17 et 18 décembre 1988.",
  "billet-chatelet-1988.jpg": "Billet du récital du vendredi 30 décembre 1988 à 20 h 30.",
  "le-parisien.jpg": "« Merci Monsieur Trenet ! », dans Le Parisien du 19 décembre 1988.",
  "le-figaro-2.jpg": "« Rendez-vous avec le bonheur », dans Le Figaro du 20 décembre 1988.",
  "jours-de-france-chatelet.jpg": "Charles Trenet à l’occasion de ses 50 ans de carrière, dans Jours de France.",
  "chatelet-1988-2.jpg": "Charles Trenet au Châtelet, en pied.",
  "chatelet-1988-1.jpg": "Charles Trenet au Châtelet, au micro.",
  "independant-chatelet-1988.jpg": "« Charles Trenet toujours fidèle », dans L’Indépendant.",
  "trenet-miterrand-sevran.jpg": "Charles Trenet avec François Mitterrand et Pascal Sevran.",
  "dans-sa-loge-chatelet.jpg": "Charles Trenet dans sa loge au Châtelet.",
  "le-figaro-chatelet2.jpg": "Charles Trenet sur scène dans la rubrique « Paris spectacle » du Figaro.",
  "france-soir-chatelet.jpg": "Charles Trenet et les Petits Chanteurs à la Croix de Bois, dans France-Soir.",
  "telerama-chatelet.jpg": "« Quand Trenet a fait boum ! », en couverture de Télérama.",
};

const dvdEditions: Record<string, { title: string; credit: string; cover?: [string, number, number, string] }> = {
  "vie-qui-va.jpg": { title: "Charles Trenet, la vie qui va", credit: "EMI Music Marketing" },
  "dvd-la-vie-qui-va-hd.jpg": { title: "Charles Trenet, la vie qui va", credit: "EMI Music Marketing" },
  "trenet-par-trenet.jpg": { title: "Trenet par Trenet, 1913–2013", credit: "LMLR · Réalisation de Jacques Pessis", cover: ["dvd-trenet-par-trenet-anniversaire.jpg", 850, 1491, "https://www.e.leclerc/fp/trenet-par-trenet-1913-2013-3700477820749"] },
  "dvd-je-chante.jpg": { title: "Je chante", credit: "Gaumont · Réalisation de Christian Stengel", cover: ["dvd-je-chante-gaumont.jpg", 850, 1491, "https://www.e.leclerc/fp/je-chante-3607483193693"] },
  "dvd-cavalcade-heures.jpg": { title: "La Cavalcade des heures", credit: "Gaumont · Réalisation d’Yvan Noé", cover: ["dvd-la-cavalcade-des-heures-gaumont.jpg", 850, 1189, "https://www.fnac.com/a4119997/La-cavalcade-des-heures-DVD-Fernandel-DVD-Zone-2"] },
  "dvd-36-chandelles.jpg": { title: "C’est arrivé à 36 chandelles", credit: "René Château Vidéo · Réalisation d’Henri Diamant-Berger", cover: ["dvd-36-chandelles-rene-chateau.jpg", 260, 463, "https://www.renechateauvideo.com/fr/article-232-cest_arrive_a_36_chandelles.php"] },
  "dvd-boum-sur-paris-2017.jpg": { title: "Boum sur Paris", credit: "LCJ Éditions · Réalisation de Maurice de Canonge" },
  "dvd-36etoiles.jpg": { title: "36 étoiles en plein jour", credit: "Éditions Montparnasse", cover: ["dvd-36-etoiles-en-plein-jour.webp", 280, 444, "https://www.ammareal.fr/dvd/377964-36-etoiles-en-plein-jour"] },
  "dvd-telechansons2.jpg": { title: "Télé-chansons, volume 2", credit: "LCJ Éditions" },
  "dvd-telechansons5.jpg": { title: "Télé-chansons, volume 5", credit: "LCJ Éditions" },
  "dvd-telechansons6.jpg": { title: "Télé-chansons, volume 6", credit: "LCJ Éditions", cover: ["dvd-tele-chansons-volume-6.jpg", 750, 1000, "https://tiendamia.com.uy/p/amz/b006lr7u7c/tele-chansons-6-les-plus-grands-noms-de-la-chanson"] },
  "dvd-25succes.jpg": { title: "Charles Trenet, 25 succès", credit: "Studio Isis", cover: ["dvd-charles-trenet-25-succes.jpg", 1071, 1500, "https://mediatheques.agglo-larochelle.fr/Default/doc/SYRACUSE/2318275/charles-trenet-le-fou-chantant-25-succes-charles-trenet-aut-comp-chant"] },
  "dvd-chanteurs-toujours-2017.jpg": { title: "Chanteurs de toujours, volumes 1 et 2", credit: "Éditions Montparnasse", cover: ["dvd-chanteurs-de-toujours-coffret.jpg", 1000, 1000, "https://i.editionsmontparnasse.fr/catalogue/products/big/3346030019887.jpg"] },
};

function presentDvdEditions(html: string): string {
  return html.replace(/<p>\s*(DVD|COMPILATIONS)\s*<\/p>\s*<hr\s*\/?>\s*([\s\S]*?)(?=<p>\s*COMPILATIONS\s*<\/p>|$)/gi,
    (_group, kind: string, entries: string) => {
      const cards = entries.replace(
        /<p>([^\n]*?)<\/p>\s*<p>\s*(<img\b[^>]*\ssrc="\/media\/([^"]+)"[^>]*>)[^<]*<\/p>([\s\S]*?)(?=<p>[^\n]*?<\/p>\s*<p>\s*<img\b|$)/gi,
        (_entry, heading: string, image: string, filename: string, copy: string) => {
          const edition = dvdEditions[filename];
          if (!edition) return _entry;
          const { title, credit, cover: replacement } = edition;
          const [originalTitle, ...formats] = heading.split(/<br\s*\/?>/i);
          const year = /\((\d{4})\)/.exec(originalTitle ?? "")?.[1];
          const photo = (replacement ? largerImage(image, filename, replacement[0], replacement[1], replacement[2]) : image)
            .replace(/\sclass="[^"]*"/, "")
            .replace(/\salt="[^"]*"/, ` alt="Jaquette de ${title}"`)
            .replace("<img ", '<img class="fiche-cover" ');
          const source = replacement ? `<a class="dvd-image-credit" href="${replacement[3]}">Source de la jaquette</a>` : "";
          const description = copy.trim()
            .replace(/<p>\s*<u>\s*SYNOPSIS\s*<\/u>\s*:\s*<\/p>/gi, "<h4>Synopsis</h4>")
            .replace(/<p>\s*<u>\s*PR[ÉE]SENTATION\s*<\/u>\s*:\s*<\/p>/gi, "<h4>Présentation</h4>")
            .replace(/<p>\s*<u>\s*DISTRIBUTION\s*<\/u>\s*:\s*<br\s*\/?>\s*([\s\S]*?)<\/p>/gi,
              "<details><summary>Distribution</summary><p>$1</p></details>")
            .replace(/<p>\s*<u>\s*(DVD [12]|CD AUDIO)([^<]*)<\/u>\s*:\s*<\/p>\s*(<p>[\s\S]*?<\/p>)/gi,
              (_discs, disc: string, label: string, tracks: string) => {
                const name = label.trim().replace(/^["«]\s*|\s*["»]$/g, "");
                const summary = name ? `${disc} – ${name.replace("d'un Fou Chantant", "d’un fou chantant")}` : "CD audio";
                return `<details><summary>${summary}</summary>${tracks}</details>`;
              });
          const descriptionLines = formats.map(item => item.trim());
          if (/ANNIVERSAIRE/i.test(originalTitle ?? "")) descriptionLines.unshift("Édition anniversaire");
          const format = descriptionLines.length ? `<p class="dvd-format">${descriptionLines.join("<br>")}</p>` : "";
          return `<section class="fiche dvd-edition">
<div class="fiche-covers dvd-cover">${photo}${source}</div>
<div class="fiche-text">
<h3 class="fiche-title">${title}</h3>
<p class="fiche-meta">${year ? year + " · " : ""}${credit}</p>
${format}
${description}
</div>
</section>
`;
        });
      return `<h2>${kind.toUpperCase() === "DVD" ? "DVD" : "Compilations"}</h2>\n<div class="fiches">\n${cards.trim()}\n</div>\n`;
    });
}

export function formatChateletInterviews(html: string): string {
  const turn = (speaker: string, text: string, role: string) =>
    `<p class="chatelet-interview-${role}"><strong>${speaker}</strong> — ${text.trim()}</p>`;
  const pair = (questioner: string, question: string, respondent: string, answer: string) =>
    '<div class="chatelet-interview-exchange">'
    + turn(questioner, question, "question") + turn(respondent, answer, "answer") + "</div>";

  return html
    .replace(/<p>(?:Jours de France|J\.D\.F\.?)\s*:\s*\.?\s*[-–]\s*([^]*?)(?:<br>\s*)?(?:Charles Trenet|C\.T\.)\s*:?\s*[-–]\s*([^]*?)<\/p>/gi,
      (_paragraph, question, answer) => pair("Jours de France", question, "Charles Trenet", answer))
    .replace(/<p>L’indépendant\s*:\s*[-–]\s*([^]*?)<br>\s*Charles Trenet\s*:\s*[-–]\s*([^]*?)<\/p>([^]*?)(?=<p>\(Propos recueillis par Henri Fabre\.\)<\/p>)/i,
      (_section, question, answer, remaining: string) =>
        pair("L’Indépendant", question, "Charles Trenet", answer)
        + remaining
          .replace(/<p><em>\s*(?:<br>\s*)?([-–][^<]+)<\/em>\s*<br>/g, "<p>$1<br>")
          .replace(/<p>\s*[-–]\s*((?:(?!<\/p>)[^])*?)<br>\s*[-–]\s*([^]*?)<\/p>/g,
            (_paragraph, nextQuestion: string, nextAnswer: string) =>
              pair("L’Indépendant", nextQuestion.replace(/\s*(?:>|&gt;)\s*$/, ""), "Charles Trenet", nextAnswer)))
    .replace(/(<h2>La première sur Europe 1<\/h2>)([^]*?)(?=<h2>Le commentaire de Pierre Bouteiller sur France Inter<\/h2>)/,
      (_section, heading, content: string) => heading + content
        .replace(/<p>[-–]\s*(M\. Trenet,[^]*?|En tous les cas ce fut[^]*?|Vous avez raconté[^]*?)<br>\s*(?:Charles\s*:\s*|[-–]\s*|(\(Charles, l’interrompant\))\s*[-–]\s*)([^]*?)<\/p>/g,
          (_paragraph, question: string, interruption: string | undefined, answer: string) =>
            pair("Christian Barbier", question, "Charles Trenet", interruption ? `<em>${interruption}</em> ${answer}` : answer))
        .replace(/<p>[-–]\s*(C’est gentil\.[^]*?)<\/p>/,
          (_paragraph, remark: string) => turn("Christian Barbier", remark, "question"))
        .replace(/<p>Christian\s*:\s*[-–]\s*(Bonsoir Monsieur le Ministre[^]*?)<br>\s*Jack Lang\s*:\s*([^]*?)<\/p>\s*<p>[-–]\s*(En tous les cas, merci[^]*?)<br>\s*[-–]\s*([^]*?)<\/p>/,
          (_paragraphs, question: string, answer: string, nextQuestion: string, nextAnswer: string) =>
            pair("Christian Barbier", question, "Jack Lang", answer) + "\n"
            + pair("Christian Barbier", nextQuestion, "Jack Lang", nextAnswer)))
    .replace(/<p><em>\s*[-–]\s*((?:Charles Trenet, vous semblez|Ce soir, c’est la fin)[^]*?)<\/em>\s*<br>\s*[-–]\s*([^]*?)<\/p>/g,
      (_paragraph, question: string, answer: string) => pair("Antenne 2", question, "Charles Trenet", answer));
}

export function presentSevranArchives(html: string): string {
  const portraits = /(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/elysees-1988\.jpg"[^>]*>[^]*?<\/figure>)\s*(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/sevran-7jours\.jpg"[^>]*>[^]*?<\/figure>)/i;
  const illustrated = html.includes('class="article-book-covers article-archive-photos sevran-portraits"')
    ? html
    : html.replace(portraits, '<div class="article-book-covers article-archive-photos sevran-portraits">$1\n$2</div>');
  return illustrated
    .replace(/(Les dix ans de La Chance aux chansons dans Télé 7 Jours, le 23 avril 1994\.)(?=<\/figcaption>)/,
      '$1<br><a href="https://www.purepeople.com/media/archives-en-france-a-paris-charles-trenet-pascal-sevran-liza-minnelli-charles-aznavour-sur-le-plateau-de-l-emission-la-chance-aux-chansons-pour-le-dixieme-anniversaire-de-l-emission-le-5-avril-1994-C-bernard-leguay-via-bestimage_m7970758">Voir la photo du plateau du 5 avril 1994, Bernard Leguay / Bestimage</a>');
}

const sevranCaptions: Record<string, string> = {
  "sevran-chance-chansons.jpg": "Pascal Sevran et Charles Trenet.",
  "pascal-sevran-defendre.jpg": "« Il faut défendre la chanson française », entretien avec Pascal Sevran dans Télé 7 Jours, le 2 juin 1984.",
  "elysees-1988.jpg": "Charles Trenet, François Mitterrand et Pascal Sevran.",
  "sevran-7jours.jpg": "Portrait de Pascal Sevran dans Télé 7 Jours.",
  "chance-chansons-10-ans.jpg": "Les dix ans de La Chance aux chansons dans Télé 7 Jours, le 23 avril 1994.",
  "andre-bernard.jpg": "André Bernard, collectionneur et programmateur de La Chance aux chansons, dans Télé 7 Jours.",
  "figaro-nov-2000.jpg": "L’entretien de Pascal Sevran sur l’arrêt de son émission dans Le Figaro, le 14 novembre 2000.",
  "cd-sevran.jpg": "Pochette et disque de Succès français, premier album de Pascal Sevran, en 1992.",
  "sevran-la-vie-sans-lui-albin-michel.jpg": "La Vie sans lui, journal de Pascal Sevran publié chez Albin Michel en 2000.",
  "sevran-des-lendemains-de-fetes-albin-michel.jpg": "Des lendemains de fêtes, deuxième volume du journal de Pascal Sevran, publié chez Albin Michel en 2001.",
  "livre-music-hall-sevran.jpg": "Le Music-Hall français, de Mayol à Julien Clerc, publié chez Olivier Orban en 1978.",
  "livre-dictionnaire.jpg": "Quatrième de couverture du Dictionnaire de la chanson française de Pascal Sevran.",
  "sevran-trenet-elysees-1988.jpg": "Pascal Sevran et Charles Trenet sur une photographie d’archives.",
};

export function presentPrintempsParis(intro: string, body: string): [string, string] {
  intro = intro.replace(/<p><em>Pascal Halbe[hn]er,[^]*?<\/em><\/p>/i,
    '<p><em>Pascal Halbener a numérisé la séquence chantée, dont les couleurs avaient viré et dont l’image était étirée par le format Cinémascope.</em> '
    + 'La bande-son de cette séquence figure dans le <a href="https://www.fremeaux.com/fr/7039-integrale-charles-trenet-vol-13-3448960209328-fa093.html">volume 13 de l’Intégrale chez Frémeaux &amp; Associés</a>.</p>');

  const cinemaPoster = /<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/printemps-a-paris-affiche-cinema\.jpg"[^>]*>[^]*?<\/figure>/i;
  const poster = body.match(cinemaPoster)?.[0];
  if (poster && !body.includes('src="/media/film-printemps-a-paris-2.jpg"')) {
    const belgianPoster = '<figure class="article-figure">'
      + '<img class="article-photo" src="/media/film-printemps-a-paris-2.jpg" width="526" height="313"'
      + ' alt="Christine Carère et Philippe Nicaud sur un document publicitaire belge de Printemps à Paris" loading="lazy" decoding="async">'
      + '<figcaption>Document publicitaire belge portant le titre <cite>Lente te Parijs</cite>.<br>'
      + '<a href="https://www.parismuseescollections.paris.fr/en/node/953052">Consulter la notice d’une affiche belge au musée Carnavalet</a></figcaption></figure>';
    body = body.replace(cinemaPoster, "").replace(/(?=<h2>Charles Trenet et ses \(brèves\) vacances à domicile<\/h2>)/,
      '<h2>Les affiches du film</h2>\n<div class="article-book-covers article-archive-photos printemps-affiches">'
      + poster + "\n" + belgianPoster + "</div>\n");
  }

  return [intro, body
    .replace(/<figcaption>Gisèle et Pierre dans le roman-photo d’Amor Films\.[^]*?<\/figcaption>/i,
      "<figcaption>Gisèle et Pierre dans le roman-photo d’<cite>Amor Films</cite>.</figcaption>")
    .replace(/<em>d'après <\/em>Amor Films<em> n°144 du 1er avril 1957<\/em>/i,
      "D’après <cite>Amor Films</cite>, n° 144 du 1er avril 1957.")
    .replace(/son film « Printemps à Paris »/i, "son film <cite>Printemps à Paris</cite>")];
}

const printempsParisCaptions: Record<string, string> = {
  "affiche-printemps-a-paris.jpg": "Charles Trenet dans Printemps à Paris, sur un document promotionnel en couleurs.",
  "printemps-roman1.jpg": "Gisèle et Pierre dans le roman-photo d’Amor Films. « Je me demande si vous êtes bien sérieux. Vous avez l’air d’aimer surtout vous amuser. » « Quelle calomnie, ma chérie ! »",
  "printemps-roman-2.jpg": "Gisèle et Pierre attablés au cabaret, dans le roman-photo d’Amor Films.",
  "printemps-roman3.jpg": "Un numéro musical au cabaret, dans le roman-photo d’Amor Films.",
  "printemps-a-paris-affiche-cinema.jpg": "Affiche de Printemps à Paris, le film de Jean-Claude Roy sorti en 1957.",
  "biblio-trenet-meconnu.jpg": "Trenet méconnu, par Vincent Lisita, aux éditions Les Échappés.",
};

export function presentLegrandArchives(body: string): string {
  return body
    .replace(/puis accompagne Claude Nougaro\.<\/p>(?=\s*<p>Le 29 décembre 1983)/i,
      'puis accompagne Claude Nougaro. <a href="/articles/136-charles-trenet-au-theatre-du-rond-point-29-juin-1981">Lire le récit de la soirée au Théâtre du Rond-Point</a>.</p>\n'
      + '<figure class="article-figure"><img class="article-photo" src="/media/rond-point-script1.jpg" width="572" height="400" '
      + 'alt="Déroulé de la soirée du 29 juin 1981 au Théâtre du Rond-Point, avec le pot-pourri d’ouverture de Michel Legrand" loading="lazy" decoding="async">'
      + '<figcaption>Le déroulé de la soirée du 29 juin 1981 annonce le pot-pourri d’ouverture de Michel Legrand.</figcaption></figure>')
    .replace(' (Note du webmaster : voir la  ci-dessous)', ' <a href="#_ftn2">Voir la note sur les enregistrements de 1954</a>.')
    .replace(/(?=<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/legrand-trenet-grapelli\.jpg")/,
      "<h2>Les retrouvailles au Midem</h2>\n")
    .replace("Dans le tome 10 de l'intégrale Frémeaux",
      'Dans le <a href="https://www.fremeaux.com/fr/3858-charles-trenet-integrale-vol-10-1949-1955-3448960209021-fa090.html">volume 10 de l’Intégrale Frémeaux &amp; Associés</a>');
}

const legrandCaptions: Record<string, string> = {
  "michel-legrand-harcourt-1953.jpg": "Michel Legrand en 1953, photographié par le Studio Harcourt.",
  "legrand-trenet-grapelli.jpg": "Michel Legrand, Charles Trenet et Stéphane Grappelli au 30ᵉ anniversaire du Midem, à Cannes en 1996.",
  "biblio-trenet-meconnu.jpg": "Trenet méconnu, par Vincent Lisita, aux éditions Les Échappés.",
};

export function presentPalaisCongresArchives(body: string): string {
  const programmeImages = /(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/programme-palais-congres\.jpg"[^>]*>[^]*?<\/figure>)\s*(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/programme-palais-int\.jpg"[^>]*>[^]*?<\/figure>)/i;
  return body
    .replace(programmeImages, '<div class="article-book-covers article-archive-photos palais-congres-programme">$1\n$2</div>')
    .replace(/(<p>A la générale du 19 octobre,[^]*?Mme Breton\.<\/p>)/i,
      '$1\n<p><a href="https://www.gettyimages.com.mx/detail/fotograf%C3%ADa-de-noticias/julien-clerc-et-francis-lalanne-avec-charles-fotograf%C3%ADa-de-noticias/967874832?slot=22">Voir la photo de Charles Trenet avec Julien Clerc et Francis Lalanne dans sa loge le 19 octobre 1989</a> (Getty Images).</p>')
    .replace(/(Vous prenez cet engagement ce soir \?<\/strong>) <em><br>/, "$1<br><em>")
    .replace(/(ou uniquement celles que tout le monde connaît \?\s*<\/strong>)\s*(<em>)/, "$1<br>$2");
}

const palaisCongres1989Captions: Record<string, string> = {
  "palais-congres-1989-2.jpg": "Un chapeau et des partitions sur le piano, à l’occasion du récital de Charles Trenet.",
  "palmes-academiques.jpg": "Charles Trenet après la remise des Palmes académiques, le 1ᵉʳ mars 1989.",
  "paris-match-1989.jpg": "La une de Paris Match du 26 octobre 1989, avec Charles Trenet.",
  "paris-match-1989-2.jpg": "Le portrait de Charles Trenet publié dans Paris Match.",
  "billet-entree-palais.jpg": "Billet du mercredi 18 octobre 1989, à 20 h 30, au Palais des Congrès de Paris.",
  "paris-match-1989-3.jpg": "Photographie publiée avec l’entretien de Jean-François Chaigneau dans Paris Match.",
  "france-soir-2.jpg": "« Le fou chantant, fou de bonheur », dans France-Soir.",
  "france-soir-1.jpg": "Charles Trenet devant le Palais des Congrès, dans France-Soir.",
  "le-parisien-1989.jpg": "« Trenet, un punch d’enfer », en une du Parisien.",
  "le-parisien2.jpg": "La critique d’Alain Morel dans Le Parisien du 17 octobre 1989.",
  "pub-palais-congres.jpg": "Annonce du récital et bulletin de réservation du Palais des Congrès.",
  "programme-palais-congres.jpg": "Couverture du programme du récital au Palais des Congrès.",
  "programme-palais-int.jpg": "L’intérieur du programme, avec les chansons des deux parties du récital.",
  "figaroscope-1989-2.jpg": "Coupure du Figaro-Scope consacrée aux prolongations de Charles Trenet et d’Alain Souchon.",
  "figaroscope-1989.jpg": "Illustration du Figaro-Scope pour l’article sur Charles Trenet et Alain Souchon.",
  "palais-congres-1989-3.jpg": "Charles Trenet sur scène, photographié pour le dossier de Paroles et Musique.",
  "palais-congres-89.jpg": "Charles Trenet au micro dans le dossier de Paroles et Musique.",
  "serge-gaingsbourg-hommage.jpg": "Hommage manuscrit de Serge Gainsbourg à Charles Trenet.",
};

const palaisCongres1989Programme = `<details class="article-transcription">
<summary>Lire la liste des chansons du programme</summary>
<div class="recital-programme">
<div>
<h4>Première partie</h4>
<ol>
<li>Revoir Paris</li>
<li>L’Ami des lendemains</li>
<li>Au bal de la nuit</li>
<li>Les Chiens loups</li>
<li>Le Revenant</li>
<li>Kangourou</li>
<li>J’ai ta main</li>
<li>La Famille musicienne</li>
<li>Douce France</li>
<li>Il y avait des arbres</li>
<li>Que reste-t-il de nos amours ?</li>
<li>Mam’zelle Clio</li>
<li>Il pleut dans ma chambre</li>
<li>Fidèle</li>
<li>Boum !</li>
</ol>
</div>
<div>
<h4>Deuxième partie</h4>
<ol>
<li>Ne cherchez pas dans les pianos</li>
<li>Cinq ans de marine</li>
<li>De la fenêtre d’en haut</li>
<li>La Java du diable</li>
<li>Où sont-ils donc ?</li>
<li>La Folle Complainte</li>
<li>Le Jardin extraordinaire</li>
<li>Le Serpent python</li>
<li>Vous oubliez votre cheval</li>
<li>Le Soleil et la Lune</li>
<li>L’Âme des poètes</li>
<li>La Mer</li>
<li>La Polka du roi</li>
<li>Je chante</li>
<li>À la porte du garage</li>
<li>Y’a d’la joie !</li>
</ol>
</div>
</div>
</details>`;

export function presentAdieuPoeteArchives(intro: string, body: string): [string, string] {
  return [
    intro.replace(/(Lire le reportage du Monde sur la cérémonie parisienne<\/a>)(?=<\/figcaption>)/,
      '$1<br><a href="https://www.purepeople.com/media/obseques-de-charles-trenet-paris-le_m562488">Voir une autre photographie des obsèques à Paris, agence Angeli</a>'),
    body.replace(/<div class="article-book-covers article-archive-photos">(?=<figure\b[^>]*><img\b[^>]*\ssrc="\/media\/adieu2-vignette\.jpg")/,
      '<div class="article-book-covers article-archive-photos adieu-madeleine-photos">'),
  ];
}

const adieuPoeteCaptions: Record<string, string> = {
  "adieu1.jpg": "La foule devant l’église de la Madeleine, à Paris, le 23 février 2001.",
  "adieu2-vignette.jpg": "Dans la foule, un portrait de Charles Trenet tenu à la main.",
  "adieu3.jpg": "Le cortège funèbre traverse la place de la Madeleine.",
  "adieu-6.jpg": "Jean Tiberi, Chantal Goya, Guy Béart et Claude Piéplu lors de l’hommage parisien.",
  "adieu7.jpg": "Le public massé devant la Madeleine. En bas, Eddie Barclay et Jack Lang.",
  "adieu-guy-lux.jpg": "Guy Lux porte un chapeau dédicacé par Charles Trenet.",
  "adieu-5.jpg": "De haut en bas, Charles Aznavour, Jean-Claude Brialy, les Petits Chanteurs à la Croix de Bois, Francis Huster et Lionel Jospin.",
  "adieu9.jpg": "« L’adieu au poète », à la une de France-Soir après la cérémonie parisienne.",
  "adieu4.jpg": "« L’adieu à Trenet », coupure de presse sur l’hommage à la Madeleine.",
  "obseques-charles-trenet-narbonne-2001.jpg": "L’hommage au cimetière de l’Ouest, à Narbonne, le 26 février 2001. Photo de Christophe Barreau, archives de L’Indépendant.",
};

export function presentNarbonneConcertArchives(body: string): string {
  const townHall = '<figure class="article-figure">'
    + '<img class="article-photo" src="/media/narbonne-hotel-de-ville-descouens.jpg" width="1280" height="1293"'
    + ' alt="Façade de l’hôtel de ville de Narbonne et tour du palais des Archevêques" loading="lazy" decoding="async">'
    + '<figcaption>Le palais des Archevêques, sur la place de l’Hôtel de Ville où se tient le gala du 7 août 1971. Photo de 2017, redimensionnée.<br>'
    + '<a href="https://commons.wikimedia.org/wiki/File:Palais_des_Archev%C3%AAques_de_Narbonne.jpg">Didier Descouens, Wikimedia Commons</a> · '
    + '<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">CC BY-SA 4.0</a></figcaption></figure>';
  return body
    .replace(/(<h2>Des sentiments mélangés \?<\/h2>)(?!\s*<figure)/, "$1\n" + townHall)
    .replace(/https:\/\/lcp\.fr\/presse\/communiques-de-presse\/rembob-ina-charles-trenet-un-poete-sur-la-deux-1971-mardi-11-aout-a/,
      "https://lcp.fr/programmes/rembob-ina/charles-trenet-un-poete-sur-la-deux-1971-430468")
    .replace(/(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/narbone-independant-annif\.jpg"[^>]*>[^]*?<\/figure>)(?!\s*<p><a)/,
      '$1\n<p><a href="https://www.youtube.com/watch?v=MGYeN40Y0bA">Voir le concert de Narbonne du 18 mai 1991</a> (film d’archives diffusé par Écran Local).</p>');
}

const narbonneMonAmieCaptions: Record<string, string> = {
  "maison-natale-charles-trenet-narbonne.jpg": "La maison natale de Charles Trenet à Narbonne, en 2014. Photo redimensionnée.",
  "narbonne-1950.jpg": "Un char décoré à l’effigie de Charles Trenet et de ses chansons.",
  "narbonne-1968.jpg": "Charles Trenet sur les toits de Narbonne en 1964, d’après la légende de la coupure.",
  "narbonne-1971.jpg": "Charles Trenet au bord d’une fontaine.",
  "narbonne-mon-amie.jpg": "Carte postale de Narbonne avec des portraits de Charles Trenet et des vues de la ville.",
  "narbonne-facade.jpg": "Une fresque narbonnaise rend hommage à Charles Trenet et à la chanson Narbonne mon amie.",
  "narbonne-presse.jpg": "Quelques titres de la presse régionale sur l’accueil réservé à Charles Trenet à Narbonne.",
  "un-poete-sur-la-2.jpg": "Coupure annonçant Un poète sur la 2, autour du récital donné à Narbonne en 1971.",
  "trenetvision.png": "Annonce d’une rediffusion de Trenetvision, le film réalisé par Jacques Ertaud.",
  "jacques-ertaud.jpg": "Jacques Ertaud, réalisateur de Trenetvision.",
  "narbonne-1991-plaque.jpg": "Charles Trenet sous la plaque de l’avenue qui porte son nom, inaugurée le 18 mai 1991.",
  "narbone-independant-annif.jpg": "Charles Trenet présente le numéro de L’Indépendant qui lui souhaite son anniversaire.",
  "maison-trenet-narbonne.jpg": "Dépliant de la Maison Charles Trenet à Narbonne.",
};

export function presentRevuePresse1964Archives(intro: string, body: string): [string, string] {
  const theatre = '<figure class="article-figure">'
    + cover("theatre-jeu-de-paume-aix-2026.jpg", "article-photo").replace('alt=""', 'alt="Façade du théâtre du Jeu de Paume, rue de l’Opéra à Aix-en-Provence"')
    + '<figcaption>Le théâtre du Jeu de Paume, ancien théâtre municipal d’Aix-en-Provence, photographié en 2026.<br>'
    + '<a href="https://commons.wikimedia.org/wiki/File:Aix-en-Provence_Rue_de_l_Opera_21_theatre.jpg">JiriMatejicek, Wikimedia Commons</a> · '
    + '<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">CC BY-SA 4.0</a> · Photo redimensionnée.</figcaption></figure>';

  return [
    intro.replace(/(<h2>Charles Trenet à Aix-en-Provence les 21 et 22 février 1964<\/h2>)(?=\s*<p>)/, "$1\n" + theatre),
    body.replace(/(?=<h2>Charles Trenet à Nice le 13 mars 1964<\/h2>)/,
      '<p><a href="https://www.memoire-sexualites.org/wp-content/uploads/2015/07/Charles-Trenet-et-Aix.pdf">Consulter le dossier de Mémoire des sexualités sur la rentrée de Trenet à Aix</a> (PDF).</p>\n'),
  ];
}

const revuePresse1964Captions: Record<string, string> = {
  "france-dimanche-2.jpg": "« Vous m’avez rendu la joie de vivre », le retour de Charles Trenet sur scène à Aix-en-Provence dans France Dimanche.",
  "france-soir-revue-presse.jpg": "« Charles Trenet, chanteur musclé », photographie et légende de France-Soir.",
  "aurore-revue-presse.jpg": "L’Aurore du 23 février 1964 souligne les nombreux rappels lors de la rentrée d’Aix-en-Provence.",
  "france-dimanche-914.jpg": "Charles Trenet au micro, dans le numéro 914 de France Dimanche.",
  "ici-paris-revue-presse.jpg": "« Charles Trenet reprend courage », coupure d’Ici Paris.",
  "casino-lyon-charbonnieres.jpg": "Façade du casino de Charbonnières-les-Bains.",
  "vignette-lyon-charbonieres.jpg": "Portrait de Charles Trenet.",
  "casino-boulogne-1960.jpg": "Le casino de Boulogne-sur-Mer inauguré en 1960. Carte postale, collection David Liaudet – Archipostcard.",
};

export function presentBastille1993Archives(body: string): string {
  const television = /(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/charles-trenet-bastille-1993-ina\.jpg"[^>]*>[^]*?<\/figure>)\s*(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/bastille-1993-france2\.jpg"[^>]*>[^]*?<\/figure>)/i;
  return body
    .replace(television, '<h3>Les images de la soirée</h3>\n<div class="article-book-covers article-archive-photos bastille-television">$1\n$2</div>\n'
      + '<p><a href="https://catalogue.bnf.fr/ark:/12148/cb38249940j">Consulter la notice de l’enregistrement de la soirée à la BnF</a>.</p>')
    .replace(/(<h2>Dans la presse avant le concert<\/h2>)(?=\s*<p>Le 18 mai il faisait la une)/,
      '$1\n<p><a href="https://www.youtube.com/watch?v=Qk58W-5W28o">Voir le journal de France 2 du 18 mai 1993</a>, qui évoque les 80 ans de Trenet (archives INA).</p>')
    .replace(/retour sur<\/em><\/p>\s*<p>scène du "Fou chantant"/,
      'retour sur scène du « Fou chantant »</em>');
}

const bastille1993Captions: Record<string, string> = {
  "charles-trenet-bastille-1993-rtl.jpg": "Charles Trenet sur scène à l’Opéra Bastille en 1993.",
  "bastille-1993-programme.jpg": "Joyeux anniversaire Charles ! Le programme de la soirée du 19 mai 1993.",
  "bastille-1993-parisien.jpg": "« Les 80 ans du Fou chantant », à la une du Parisien.",
  "bastille-1993-figaro.jpg": "Charles Trenet à la une du Figaro pour ses 80 ans.",
  "bastille-1993-voix.jpg": "La Voix du Nord annonce la soirée à l’Opéra Bastille.",
  "bastille-1993-figaroscope.jpg": "« Charles Trenet, cheveux au vent », dans le Figaroscope du 19 au 25 mai 1993.",
  "opera-bastille-programme1.jpg": "La couverture du programme de l’Opéra Bastille.",
  "opera-bastille-programme2.jpg": "France 2 souhaite un joyeux anniversaire à Charles Trenet dans le programme.",
  "bastille-1993-figaro-magazine.jpg": "« 80 ans que ça dure ! », en couverture du Figaro Magazine.",
  "bastille-1993-rozon.jpg": "Charles Trenet avec le producteur Gilbert Rozon.",
  "bastille-1993-generation.jpg": "Charles Trenet et le groupe Génération sur la scène de l’Opéra Bastille.",
  "bastille-1993-4.jpg": "Charles Trenet au micro, entouré de fleurs.",
  "bastille-1993-5.jpg": "Charles Trenet salue le public de l’Opéra Bastille.",
  "charles-trenet-bastille-1993-ina.jpg": "Charles Trenet au micro dans le reportage de l’INA sur la soirée d’anniversaire.",
  "bastille-1993-france2.jpg": "Annonce de la diffusion de Joyeux anniversaire, Monsieur Trenet ! sur France 2, le lundi 24 mai 1993.",
  "bastille-1993-figaro2.jpg": "« Trenet a 20 ans : la preuve par quatre à l’Opéra-Bastille », dans Le Figaro du 21 mai 1993.",
  "bastille-1993-liberation.jpg": "« Charles étrennes », le compte rendu de Serge Loupien dans Libération.",
  "bastille-1993-match.jpg": "Charles Trenet dans Paris Match du 27 mai 1993.",
  "bastille-1993-globe.jpg": "« Trenet a 80 ans », en couverture de Globe Hebdo.",
};

export function presentPalais1993Archives(body: string): string {
  const posters = /(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/vignette-affiche-congres\.jpg"[^>]*>[^]*?<\/figure>)\s*(<figure class="article-figure"><img\b[^>]*\ssrc="\/media\/affichage-palais-congres\.jpg"[^>]*>[^]*?<\/figure>)/i;
  return body
    .replace(posters, '<h2>Affiche et enregistrements</h2>\n<div class="article-book-covers article-archive-photos palais-1993-affiches">$1\n$2</div>')
    .replace(/(du Palais des Congrès proprement dit, le reste étant un mélange de l’Opéra Bastille, du Canada, de Nyon en Suisse\.)(?=<\/p>)/,
      '$1 <a href="https://catalogue.bnf.fr/ark:/12148/cb382976450">Consulter la notice de la vidéocassette de 1994 à la BnF</a>.')
    .replace(/(?=<p><strong><em>IL COURT, IL COURT LE TRENET)/i,
      '<p><a href="https://www.youtube.com/watch?v=K13LDfOBgQ4">Voir le reportage de l’INA du 29 octobre 1993, avec des extraits du récital et des témoignages</a>.</p>\n');
}

const palais1993Captions: Record<string, string> = {
  "palais-4-1993.jpg": "Charles Trenet sur la scène du Palais des Congrès en 1993.",
  "vignette-affiche-congres.jpg": "Affiche du récital, du 28 octobre au 21 novembre 1993.",
  "palais-statue-grevin.jpg": "Le mannequin de cire prêté par le musée Grévin, dans le hall du Palais des Congrès.",
  "palais-veste-rouge.jpg": "Charles Trenet dans sa veste rouge.",
  "palais-france-soir.jpg": "« Il court, il court, le Trenet… », dans France-Soir du 28 octobre 1993.",
  "palais-presse-parisien.jpg": "« Trenet plus fou que jamais », à la une du Parisien du 28 octobre 1993.",
  "paais-presse-parisien2.jpg": "« Y a d’la joie au Palais des Congrès », l’article d’Yves Berton dans Le Parisien.",
  "palais-presse-france-soir2.jpg": "« Trenet s’envole », le compte rendu d’Arnaud Levy dans France-Soir.",
  "palais-billet-1993.jpg": "Billet du récital du vendredi 5 novembre 1993 au Palais des Congrès.",
  "palais-presse-figaro.jpg": "« Quel bonheur ! », le compte rendu de Jean-Luc Wachthausen dans Le Figaro.",
  "palais-pub-figaro.jpg": "Annonce du récital dans Le Figaro.",
  "palais-journal-dimanche.jpg": "« Trenet : le poète ouvre son âme », dans Le Journal du Dimanche du 7 novembre 1993.",
  "palais1-1993.jpg": "Charles Trenet au micro, avec son œillet rouge à la boutonnière.",
  "palais2-1993.jpg": "Charles Trenet salue le public d’un geste de la main.",
  "palais5-1993.jpg": "Charles Trenet chante, l’index levé.",
  "palais8-1993.jpg": "Charles Trenet se penche au bord de la scène.",
  "palais-elle-93.jpg": "Le portrait qui accompagne l’entretien d’Alix de Saint-André dans Elle.",
  "palais-3-1993.jpg": "Charles Trenet au micro, avec ses musiciens à l’arrière-plan.",
  "palais-9-1993.jpg": "Portrait de Charles Trenet sur scène.",
  "palais-programme-93-1.jpg": "Le programme du Palais des Congrès, avec une dédicace manuscrite.",
  "palais-presse-francesoir-93.jpg": "Annonce des récitals du Palais des Congrès dans France-Soir.",
  "affichage-palais-congres.jpg": "La façade du Palais des Congrès pendant les récitals.",
  "discographie-mon-coeur-s-envole.jpg": "Pochette de l’album studio Mon cœur s’envole, paru en 1992.",
  "recital.jpg": "Pochette de Trenet le Récital.",
  "cd-label-recital.jpg": "Le CD de Trenet le Récital.",
};

export function presentNuitDuJouetArchives(body: string): string {
  return body
    .replace(/(<figure class="article-figure"><img [^>]+src="\/media\/45t-landru\.jpg"[^>]*>[^]*?<\/figure>)\s*(<p>Dans le hall,[^]*?<\/p>)/,
      "$2\n$1")
    .replace("<figcaption>Jean Séraphin, auteur du récit.</figcaption>",
      '<figcaption>Jean Séraphin, auteur du récit.<br><a href="/articles/112-mon-ami-jean-seraphin">Lire l’article consacré à Jean Séraphin</a></figcaption>')
    .replace("<p><strong><em>Le Gala du Jouet et la Presse :</em></strong><br>",
      "<h2>Le Gala du jouet dans la presse</h2>\n<p>");
}

const nuitDuJouetCaptions: Record<string, string> = {
  "nuit-du-jouet-1.jpg": "La Nuit du jouet à Lyon, le 20 février 1963.",
  "sylvie-vartan.jpg": "Sylvie Vartan, l’une des invitées du gala.",
  "leny-escudero.jpg": "Portrait de Leny Escudero.",
  "rika-zarai.jpg": "Portrait de Rika Zaraï.",
  "45t-landru.jpg": "Pochette du 45 tours Landru, paru chez Columbia en 1963.",
  "nuit-du-jouet-1963.jpg": "Charles Trenet sur scène à la Nuit du jouet.",
  "jean-seraphin-02.jpg": "Jean Séraphin, auteur du récit.",
};

export function presentDistinctionsArchives(body: string): string {
  const pairs = [
    ["distinctions-sept-dor-75.jpg", "distinctions-7-or-1975.jpg"],
    ["distinctions-victoires-musique-2.jpg", "distinctions-victoires-musique.jpg"],
    ["distinctions-canet.jpg", "distinctions-canet2.jpg"],
    ["distinctions-palmes-academiques.jpg", "distinctions-palmes-academiques-2.jpg"],
  ] as const;
  const figure = (name: string) =>
    `(<figure class="article-figure"><img [^>]+src="/media/${name.replace(".", "[.]")}"[^>]*>[^]*?</figure>)`;
  const grouped = pairs.reduce((html, [first, second]) =>
    html.replace(new RegExp('(?<!<div class="article-book-covers article-archive-photos">)' + figure(first) + String.raw`\s*` + figure(second)),
      '<div class="article-book-covers article-archive-photos">$1\n$2</div>'), body);
  return grouped
    .replace(/(Pochette du 45 tours Columbia réunissant notamment Où sont-ils donc \? et Rome\.)<\/figcaption>/,
      '$1<br><a href="https://catalogue.bnf.fr/ark:/12148/cb37829130h">Consulter la notice du 45 tours à la BnF</a></figcaption>')
    .replace("l’Académie des Beaux-Arts,</em> où il occupera le 55<sup>e</sup> fauteuil dans la section de composition musicale",
      "l’Académie des Beaux-Arts,</em> où il occupera le 8<sup>e</sup> fauteuil de la section de composition musicale")
    .replace(/(<p><strong>4 novembre 1982<\/strong>(?:(?!<\/p>)[^])*<\/p>)(?!\s*<p><a href="https:\/\/www.youtube.com\/watch\?v=cg6YfAlSkhY")/,
      '$1\n<p><a href="https://www.youtube.com/watch?v=cg6YfAlSkhY">Voir la remise des insignes par Jack Lang dans les archives de l’INA</a>.</p>')
    .replace("<strong>20 mai 1995</strong> : il est promu au grade de <em>Commandeur</em>.",
      '<strong>10 mai 1995</strong> : un <a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000719518">décret</a> le promeut au grade de commandeur de l’ordre national du Mérite.')
    .replace("<strong>3 mars 1998</strong> : Jacques Chirac, en sa qualité de Chef de l’Etat, l’élève au grade de <em>Commandeur.</em>",
      '<strong>3 mars 1998</strong> : Jacques Chirac lui remet les insignes de commandeur de la Légion d’honneur à l’Élysée, à la suite du <a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000387229">décret du 31 décembre 1997</a>.');
}

const distinctionsCaptions: Record<string, string> = {
  "distinctions-commandeur.jpg": "Jacques Chirac remet à Charles Trenet les insignes de commandeur de la Légion d’honneur à l’Élysée, le 3 mars 1998.",
  "distinctions-legion-honneur.jpg": "Insigne de la Légion d’honneur.",
  "distinctions-chanson-vous-qui-passez.jpg": "Partition de Vous qui passez sans me voir.",
  "distinctions-78t-vous-qui-passez.jpg": "Étiquette du 78 tours de Jean Sablon, Vous qui passez sans me voir.",
  "distinctions-chanson-boum.jpg": "Partition de Boum !",
  "distinctions-78t-boum.jpg": "Étiquette du 78 tours Columbia de Boum !",
  "distinctions-voyage-78t.jpg": "Étiquette du 78 tours Columbia de Voyage au Canada.",
  "distinctions-voyage-canada-2.jpg": "Encart Columbia présentant les succès de Charles Trenet, dont Voyage au Canada.",
  "distictions-ame-poetes.jpg": "Couverture de la partition de L’âme des poètes, avec les portraits de ses interprètes.",
  "distictions-45t-rome.jpg": "Pochette du 45 tours Columbia réunissant notamment Où sont-ils donc ? et Rome.",
  "distinctions-78t-printemps-rio.jpg": "Étiquette du 78 tours Columbia de Printemps à Rio.",
  "distinctions-kangourou-prix-scotto.jpg": "Charles Trenet avec une figurine de kangourou.",
  "distinctions-chanson-kangourou.jpg": "Partition de Kangourou.",
  "distinctions-chanson-horrible-tango.jpg": "Partition de L’horrible tango.",
  "distinctions-grand-concours-rtl.jpg": "La Mer en tête du Grand Concours RTL de la plus belle chanson du monde.",
  "distinctions-cd-mon-coeur.jpg": "Charles Trenet avec le disque d’or de Mon cœur s’envole.",
  "distinctions-django-or.jpg": "Document de la cérémonie des Django d’Or.",
  "distinctions-4-novembre-55.jpg": "Charles Trenet fête ses vingt ans chez Pathé-Marconi, le 4 novembre 1955.",
  "distinctions-abeille-dor.jpg": "Coupure de presse sur la remise de l’Abeille d’or de la poésie à la Nuit des Cadres.",
  "distinctions-rose-valstar.jpg": "Charles Trenet lors de la présentation de la rose qui porte son nom.",
  "distinctions-prestige-france.jpg": "Diplôme Prestige de la France remis à Charles Trenet en 1965.",
  "ruban-dhonneur.jpg": "Charles Trenet lors de la remise du Ruban d’honneur de la chanson française, à la salle Pleyel en 1967.",
  "distinctions-midem-1971.jpg": "Charles Trenet avec le trophée du MIDEM, à Cannes en 1971.",
  "distinctions-sept-dor-75.jpg": "Photo de groupe lors de la remise du Trophée des 7 d’Or en 1975.",
  "distinctions-7-or-1975.jpg": "Coupure de presse sur le Trophée des 7 d’Or à Rio de Janeiro.",
  "distinctions-medaille-or-sacem.jpg": "Coupure de presse annonçant la médaille d’or remise à Charles Trenet par la Sacem.",
  "distinctions-victoires-musique-2.jpg": "Coupure de presse sur les premières Victoires de la musique, en 1985.",
  "distinctions-victoires-musique.jpg": "Charles Trenet reçoit son trophée aux premières Victoires de la musique, au Moulin Rouge.",
  "distinctions-time-for-peace.jpg": "Coupure de presse sur le Time for Peace Award remis à Charles Trenet à New York.",
  "distinctions-laurent-perrier.jpg": "Coupure de presse sur le prix Grand Siècle Laurent-Perrier.",
  "distinctions-beaux-arts.jpg": "Coupure de presse annonçant l’élection de Charles Trenet à l’Académie des beaux-arts.",
  "distinctions-narbonne-avenue.jpg": "Plaque de l’avenue Charles Trenet à Narbonne.",
  "distinctions-canet.jpg": "Coupure de presse sur l’inauguration de l’avenue Charles Trenet à Canet-en-Roussillon.",
  "distinctions-canet2.jpg": "L’avenue Charles Trenet à Canet-en-Roussillon.",
  "distinctions-baume.jpg": "Inauguration de la place Charles Trenet à Baume-les-Dames.",
  "distinctions-studio-trenet.jpg": "Invitation de Radio France à l’inauguration du studio Charles Trenet.",
  "distinctions-salon-provence.jpg": "Coupure de presse sur l’inauguration de l’espace Charles Trenet à Salon-de-Provence.",
  "distinctions-palmes-academiques.jpg": "Invitation à la remise des Palmes académiques, le 1er mars 1989.",
  "distinctions-palmes-academiques-2.jpg": "Lionel Jospin remet les Palmes académiques à Charles Trenet.",
  "distinctions-ordre-national-merite.jpg": "François Mitterrand décore Charles Trenet de l’ordre national du Mérite en 1988.",
  "distinctions-ordre-national-merite2.jpg": "Charles Trenet et François Mitterrand lors de la remise de l’ordre national du Mérite.",
};

const pleyel1999Captions: Record<string, string> = {
  "pleyel-scene2-1999.jpg": "Charles Trenet au micro, à la salle Pleyel en novembre 1999.",
  "pleyel-vignette-2017.jpg": "Affiche des trois récitals de novembre 1999, dessinée par Gérard Lo Monaco.",
  "playel-1951-castans.jpg": "La chronique de Raymond Castans dans Paris Match après le récital de janvier 1951.",
  "pleyel-1951-montand.jpg": "Coupure de presse sur Charles Trenet et Yves Montand en 1951.",
  "pleyel-billet-1999.jpg": "Billet du récital du samedi 6 novembre 1999 à 20 h 30.",
  "pleyel-scene-1999.jpg": "Charles Trenet chante assis, l’index levé.",
  "pleyel-programme1.jpg": "Page du programme rendant hommage à Charles Trenet.",
  "pleyel-programme2.jpg": "Le mot manuscrit de l’affichiste, reproduit dans le programme.",
  "pleyel-programme3.jpg": "Une page du programme illustrée de pochettes de disques.",
  "pleyel-photo-livret-1999.jpg": "Charles Trenet sur scène, sur une photographie du livret de l’album.",
  "oeuvres-le-jardin-extraordinaire.jpg": "Couverture du recueil Le Jardin extraordinaire, les chansons de toute une vie.",
  "pleyel-debout-1999.jpg": "Coupure de presse titrée « Trenet a chanté assis devant Debout ».",
  "pleyel-le-monde-1999.jpg": "Le compte rendu de Sylvain Siclier dans Le Monde du 6 novembre 1999.",
  "pleyel-figaro-1999.jpg": "Le compte rendu de Bertrand Dicale dans Le Figaro du 6 novembre 1999.",
  "pleyel-repertoire-1999.jpg": "La première partie du tour de chant dans le programme.",
  "pleyel-repertoire-1999-2.jpg": "La seconde partie du tour de chant dans le programme.",
  "discographie-a-pleyel.jpg": "Pochette de Charles Trenet à Pleyel, illustrée par Gérard Lo Monaco.",
  "pleyel-labelcd-1999.jpg": "Le CD du récital de Pleyel.",
  "pleyel-cd-livret3.jpg": "Une page du livret du CD avec le piano dessiné par Gérard Lo Monaco.",
  "pleyel-cd-livret2.jpg": "La liste des titres dans le livret du CD.",
  "chancel-nouveau-siecle.jpg": "Nouveau siècle, le journal de Jacques Chancel pour les années 1999 à 2002.",
  "pleyel-plateau-1999.jpg": "Charles Trenet, vu de dos sur la scène de la salle Pleyel, face au public.",
};

export function presentPleyelRepertoire(body: string): string {
  const posterAndTicket = /(<figure class="article-figure"><img [^>]*src="\/media\/pleyel-vignette-2017\.jpg"[^]*?<\/figure>)\s*(<figure class="article-figure"><img [^>]*src="\/media\/pleyel-billet-1999\.jpg"[^]*?<\/figure>)/;
  return body
    .replace(posterAndTicket, '<div class="article-book-covers article-archive-photos pleyel-affiche-billet">$1\n$2</div>')
    .replace(/<p><em><strong>Le Figaro Magazine<\/strong>\s*:\s*[–-]\s*(.*?)\s*<\/em><br><strong>Charles<\/strong>\s*:\s*\*\s*/,
      "<p><strong>Le Figaro Magazine</strong> — <strong>$1</strong></p>\n<p><strong>Charles Trenet</strong> — ")
    .replace(/<p><em>-\s*([^]*?)\s*<\/em>\s*<br>\s*\*\s*(?=[^<])(?:(?!<\/p>)[^])*<\/p>/g,
      (exchange, question: string) => exchange.replace(/<p><em>-\s*[^]*?<\/em>\s*<br>\s*\*\s*/, () => "<p><strong>" + question + "</strong></p>\n<p>"))
    .replace(/(<figcaption>La chronique de Raymond Castans dans Paris Match après le récital de janvier 1951\.)<\/figcaption>/,
      '$1<br><a href="https://www.lemonde.fr/archives/article/1951/01/23/charles-trenet_2066463_1819218.html">Lire aussi le compte rendu du Monde du 23 janvier 1951</a></figcaption>');
}

export function presentMarieLouiseArchives(body: string): string {
  const houseAndPortrait = /(<figure class="article-figure"><img [^>]*src="\/media\/maison-natale-charles-trenet-narbonne\.jpg"[^]*?<\/figure>)\s*(<figure class="article-figure"><img [^>]*src="\/media\/mme-trenet-benno-13\.jpg"[^]*?<\/figure>)/;
  const magazineAndBook = /(<figure class="article-figure"><img [^>]*src="\/media\/radio-50-mme-trenet\.jpg"[^]*?<\/figure>)\s*(<figure class="article-figure"><img [^>]*src="\/media\/mes-jeunes-annees-laffont-1978\.webp"[^]*?<\/figure>)/;
  const gallery = '<div class="article-book-covers article-archive-photos">$1\n$2</div>';
  return largerImage(body, "maison-natale-charles-trenet-narbonne.jpg", "maison-natale-charles-trenet-narbonne.jpg", 1080, 1440)
    .replace(/(<img class="article-photo")\s*(?:style="[^"]*"\s*)?(src="\/media\/mme-trenet-elisabeth\.jpg")/,
      '$1 style="clip-path:inset(0 4.64% 14% 0)" $2')
    .replace(houseAndPortrait, gallery)
    .replace(magazineAndBook, gallery)
    .replace("<p><strong>Qui était Marie-Louise Trenet ?</strong></p>", "<h2>Qui était Marie-Louise Trenet ?</h2>")
    .replace("<p><strong>TRENET ÉCRIVAIN </strong></p>", "<h2>Trenet écrivain</h2>")
    .replace(/<p><strong>Bibliographie sommaire : <\/strong><br>(.*?)<\/p>/,
      (_paragraph, references: string) => {
        const archive = '<a href="https://www.qobuz.com/fr-fr/album/radioscopie-de-marie-louise-trenet-mere-de-charles-trenet-jacques-chancel-sentretient-avec-marie-louise-trenet/3760002141701">Entretien de Marie-Louise Trenet avec Jacques Chancel</a>, <cite>Radioscopie</cite>, 11 mai 1978, Ina Archives.';
        const items = references.split(/<br>\s*\*/).map((reference) => reference.replace(/^\*/, "").trim()
          .replace("« Mes jeunes années »", "<cite>Mes jeunes années</cite>")
          .replace("Radioscopie de Jacques Chancel - 11 mai 1978", archive));
        return "<h2>Bibliographie et archives</h2>\n<ul>" + items.map((item) => `<li>${item}</li>`).join("\n") + "</ul>";
      });
}

export function presentCentenaryPoems(intro: string, body: string): [string, string] {
  const portrait = '<figure class="article-figure"><img class="article-photo" src="/media/trenet-bourges-1977.jpg" width="431" height="468" alt="Charles Trenet souriant, vu de profil." loading="lazy" decoding="async">' +
    '<figcaption>Charles Trenet au premier Printemps de Bourges, en avril 1977.<br><a href="https://commons.wikimedia.org/wiki/File:Charles_Trenet-1977.jpg">Paul kiujcom, recadrage par Gilbertus</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></figcaption></figure>';
  intro = largerImage(intro, "pierre-delanoe-aznavour-1988.jpg", "pierre-delanoe-aznavour-1988.jpg", 1277, 906)
    .replace(/<figure class="article-figure"><img [^>]*src="\/media\/pierre-delanoe-aznavour-1988\.jpg"[^]*?<\/figure>/,
      (author) => '<div class="article-book-covers centenary-portraits">' + author.replace(/<img [^>]+>/, '<span class="delanoe-portrait">$&</span>') + "\n" + portrait + "</div>");
  body = body
    .replace(/<p>(Il n’est ni de Montmartre[^]*?)<\/p>/,
      (original, poem: string) => {
        const lines = poem.split(/<br\s*\/?>/);
        if (lines.length !== 14) return original;
        const stanzas = [[0, 4], [4, 8], [8, 11], [11, 14]];
        return '<blockquote class="centenary-poem">' +
          stanzas.map(([start, end]) => "<p>" + lines.slice(start, end).join("<br>") + "</p>").join("\n") + "</blockquote>";
      })
    .replace(/<p>(Par les lilas de mai[^]*?)<\/p>/,
      '<blockquote class="centenary-poem"><p>$1</p></blockquote>');
  return [intro, body];
}

export function presentEpurationDossier(intro: string, body: string): [string, string] {
  intro = largerImage(intro, "liberation-paris-hotel-de-ville-1944.jpg", "liberation-paris-hotel-de-ville-1944.jpg", 1280, 950);
  const films = '<cite>Romance de Paris</cite>, <cite>Frédérica</cite>, <cite>Adieu Léonard</cite> et <cite>La Cavalcade des heures</cite>';
  const poster = '<figure class="article-figure"><img class="article-photo" src="/media/film-romance-paris-affiche2-2017.jpg" width="220" height="300" alt="Affiche illustrée du film Romance de Paris." loading="lazy" decoding="async">' +
    '<figcaption>Affiche de <cite>Romance de Paris</cite>, film de Jean Boyer sorti en 1941.<br><a href="https://www.cinematheque.fr/film/47083.html">Voir la fiche du film à la Cinémathèque française</a></figcaption></figure>';
  body = body
    .replace(/(?=<p>Lorsque la France entre en guerre)/, "<h2>Charles Trenet pendant l’Occupation</h2>\n")
    .replace(/(<p>Démobilisé en août 1940[^]*?<\/p>)/, (paragraph) =>
      paragraph.replace("<em>Romance de Paris</em>, <em>Frédérica</em>, <em>Adieu Léonard</em> et <em>La Cavalcade des heures</em>", films) + "\n" + poster)
    .replace("<p><strong>LES FAITS REPROCHES</strong></p>", "<h2>Les faits reprochés</h2>")
    .replace("<p><strong>PASSE SOUS SILENCE</strong><br>", "<h2>Passé sous silence</h2>\n<p>")
    .replace("<p><strong>COUP DE THEÂTRE</strong><br>", "<h2>La décision finale</h2>\n<p>");
  return [intro, body];
}

export function presentJaminTribute(intro: string, body: string): [string, string] {
  const personalPhotos = ["canigou-enneige-daussaint.jpg", "mer-canet-daussaint.jpg"];
  for (const photo of personalPhotos) {
    body = largerImage(body, photo, photo, 1440, 1080);
  }
  const mountain = /<figure class="article-figure"><img [^>]+src="\/media\/canigou-enneige-daussaint\.jpg"[^]*?<\/figure>/;
  const portrait = /<figure class="article-figure"><img [^>]+src="\/media\/bruno1\.jpg"[^]*?<\/figure>/;
  const opening = mountain.exec(body)?.[0];
  if (opening && portrait.test(intro)) {
    intro = intro.replace(portrait, () => opening);
    body = body.replace(mountain, "").trimStart();
  }
  body = body
    .replace(/<p>(C’était en février[^]*?)<\/p>\s*<p>(J’ai versé une larme[^]*?)<\/p>/,
      (_verses, first: string, rest: string) => {
        const stanzas = rest.split(/<br>\s*(?=J’ai retrouvé une silhouette|Excuse-moi si je te dis|La tramontane est tombée|Tu sais, quand j’étais gamin|Que reste-t-il de tout cela)/);
        return '<blockquote class="jamin-poem">\n' +
          [first, ...stanzas].map((stanza) => `<p>${stanza}</p>`).join("\n") + "\n</blockquote>";
      })
    .replace(/(<figure class="article-figure"><img [^>]+src="\/media\/mer-canet-daussaint\.jpg"[^]*?<\/figure>)\s*(<figure class="article-figure"><img [^>]+src="\/media\/charles-piegons\.jpg"[^]*?<\/figure>)/,
      '<div class="article-book-covers article-archive-photos jamin-photos">$1\n$2</div>')
    .replace("<figcaption>Charles Trenet et les pigeons, illustration de l’article.</figcaption>",
      "<figcaption>Charles Trenet entouré de pigeons.</figcaption>");
  return [intro, body];
}

export function presentAlhambraArchives(body: string): string {
  const theater = /(<figure class="article-figure"><img [^>]+src="\/media\/alhambra-facade-1925\.jpg"[^]*?<\/figure>)\s*(<figure class="article-figure"><img [^>]+src="\/media\/alhambra-1958-02-1\.jpg"[^]*?<\/figure>)/;
  return largerImage(body, "alhambra-facade-1925.jpg", "alhambra-facade-1925.jpg", 474, 689)
    .replace(/(<img class="article-photo")\s*(?:style="[^"]*"\s*)?(src="\/media\/alhambra-1958-02-1\.jpg")/,
      '$1 style="clip-path:inset(0 3.25% 16.5% 0)" $2')
    .replace(theater, '<div class="article-book-covers article-archive-photos">$1\n$2</div>')
    .replace(/(<p>Au programme, une quinzaine de chansons,[^]*?<\/p>)/,
      '$1\n<p>On retrouve <a href="/chansons/le-jardin-extraordinaire">Le jardin extraordinaire</a>, enregistré à l’Alhambra, en piste 2 du premier disque du <a href="https://www.fremeaux.com/fr/7305-charles-trenet-integrale-vol-14-3448960209427-fa094.html">volume 14 de l’Intégrale Frémeaux &amp; Associés</a>.</p>')
    .replace(/<p><strong>CHARLES TRENET : Bombe au music-hall : main dans la main, le Poète et ma Pomme\.<br>Extrait de « Paris Match »<\/strong>\s*<br>/,
      "<h2>Bombe au music-hall, main dans la main, le Poète et ma Pomme</h2>\n<p><cite>Paris Match</cite></p>\n<p>")
    .replace(/<p><strong>\*\*\* LIRE PROCHAINEMENT : LE SECRET DE TRENET - IL EST FOU SANS ÊTRE DÉMENT <br>1961 - RÉCITAL À L’ÉTOILE\*\*\*<\/strong><\/p>/,
      '<p><a href="/articles/121-1961-recital-a-l-etoile-le-secret-de-trenet-il-est-fou-sans-etre">Lire aussi le récit du récital au Théâtre de l’Étoile en 1961</a>.</p>');
}

export function presentElAssidiInterview(intro: string, body: string): [string, string] {
  const opening = /<p><strong>CHARLIE HEBDO : QUE FAISIEZ-VOUS[\s\S]*$/i.exec(intro);
  if (opening) {
    intro = intro.slice(0, opening.index).trimEnd();
    body = opening[0] + "\n" + body;
  }
  const questions: Record<string, string> = {
    "CHARLIE HEBDO : QUE FAISIEZ-VOUS AVANT DE RENCONTRER CHARLES TRENET ?": "Que faisiez-vous avant de rencontrer Charles Trenet ?",
    "RACONTEZ NOUS VOTRE RENCONTRE": "Racontez-nous votre rencontre",
    "COMMENT ETES-VOUS ENTRE A SON SERVICE ?": "Comment êtes-vous entré à son service ?",
    "ON VOUS A PRIS POUR SON AMANT": "On vous a pris pour son amant",
    "QUEL A ETE VOTRE RÔLE AUPRES DE LUI ?": "Quel a été votre rôle auprès de lui ?",
    'PASCAL SEVRAN DISAIT QUE VOUS ETIEZ SON "FILS INVENTE" (*1)': "Pascal Sevran disait que vous étiez son « fils inventé »",
    "QUELLE ETAIT UNE JOURNEE TYPE AVEC CHARLES TRENET ?": "Quelle était une journée type avec Charles Trenet ?",
    "ON PARLE SOUVENT DES « ZONES D’OMBRE » DE TRENET": "On parle souvent des « zones d’ombre » de Trenet",
    "ET CES RUMEURS DE PEDOPHILIE ?": "Et ces rumeurs de pédophilie ?",
    "IL AVAIT LA REPUTATION D'ÊTRE RADIN...": "Il avait la réputation d’être radin…",
    "... ET DE MALMENER LES JOURNALISTES !": "… et de malmener les journalistes !",
    "QUE PENSEZ-VOUS DES HOMMAGES POUR SON CENTENAIRE ?": "Que pensez-vous des hommages pour son centenaire ?",
    "QU'EST-CE QUI VOUS FAIT TENIR BON ?": "Qu’est-ce qui vous fait tenir bon ?",
    "COMMENT VOYEZ-VOUS L'AVENIR ?": "Comment voyez-vous l’avenir ?",
  };
  body = body.replace(/<p><strong>([^<]+)<\/strong><\/p>([\s\S]*?)(?=<p><strong>|<p>Propos recueillis|$)/g,
    (original, question: string, answer: string) => {
      const knownQuestion = question.trim().replace(/&quot;/g, '"');
      const heading = questions[knownQuestion];
      if (!heading) return original;
      const note = knownQuestion.endsWith("(*1)") ? '<sup><a href="#note-sevran" aria-label="Note 1">1</a></sup>' : "";
      const paragraphs = answer.replace(/<p>([\s\S]*?)<\/p>/g,
        (_paragraph, text: string) => "<p>" + text.replace(/<\/?em>/g, "") + "</p>");
      return "<h2>" + heading + note + "</h2>" + paragraphs;
    })
    .replace("Georges El Assidi : J’étais", "<strong>Georges El Assidi</strong> — J’étais")
    .replace("à l’exposition (*2)", 'à l’exposition<sup><a href="#note-exposition" aria-label="Note 2">2</a></sup>')
    .replace(/<hr\s*\/?>\s*<p>1\. Sevran Pascal, <em>Des lendemains de fêtes<\/em>, Paris, Albin Michel, 2000\.\s*<br>\s*2\. <em>Trenet, le Fou chantant, de Narbonne à Paris<\/em>, du 12 avril au 30 juin 2013, Galerie des bibliothèques, 22, rue Malher, Paris IVe\.<\/p>/,
      '<h2>Notes</h2>\n<ol><li id="note-sevran">Pascal Sevran, <cite>Des lendemains de fêtes</cite>, Paris, Albin Michel, 2000.</li>\n' +
      '<li id="note-exposition"><cite>Trenet, le Fou chantant, de Narbonne à Paris</cite>, du 12 avril au 30 juin 2013 à la Galerie des bibliothèques, 22, rue Malher, Paris IVe. <a href="https://www.europe1.fr/emissions/C-est-arrive-demain/C-est-arrive-demain-28-04-13-118648">Écouter Jacques Pessis, commissaire de l’exposition, sur Europe 1</a>.</li></ol>')
    .replace(/(<figcaption>Trenet méconnu, de Vincent Lisita, aux éditions Les Échappés\.)<\/figcaption>/,
      '$1<br><a href="https://lesechappes.com/ouvrages/trenet-meconnu/">Voir la présentation du livre chez l’éditeur</a></figcaption>');
  body = largerImage(body, "trenetophiles-exposition-paris-2013.jpg", "trenetophiles-exposition-paris-2013.jpg", 580, 773);
  body = largerImage(body, "biblio-trenet-meconnu.jpg", "biblio-trenet-meconnu.jpg", 500, 601);
  return [intro, body];
}

export function presentCanettiArchives(body: string): string {
  const vocation = /<div class="article-book-covers article-archive-photos">\s*<figure[^>]*><img [^>]+src="\/media\/radio-vocation1\.jpg"[^]*?<\/div>/;
  const manuscript = vocation.exec(body)?.[0];
  const catalogue = '<figure class="article-figure"><img class="article-photo" src="/media/discographie-charles-et-johnny-1934.jpg" width="216" height="300" alt="Charles Trenet et Johnny Hess sur la couverture du catalogue Pathé d’avril 1934." loading="lazy" decoding="async">' +
    '<figcaption>Le duo Charles et Johnny en couverture du catalogue Pathé d’avril 1934.<br><a href="/articles/73-si-tu-vas-a-paris">Lire la rencontre de Charles Trenet et Johnny Hess</a></figcaption></figure>';

  if (manuscript) {
    body = body.replace(vocation, "").replace(/(<p>La Fondation de la Vocation,.*?<\/p>)/,
      (_paragraph, foundation: string) => foundation + "\n" + manuscript);
  }
  return body
    .replace(/(<img class="article-photo")\s*(?:style="[^"]*"\s*)?(src="\/media\/bleustein\.jpg")/,
      '$1 style="clip-path:inset(1.84% 2.38% 6.5% 2.86%)" $2')
    .replace(/(<p>Trenet, je l'ai d'abord connu[^<]*<\/p>)(?!\s*<figure[^>]*><img[^>]*discographie-charles-et-johnny-1934\.jpg)/,
      (_paragraph, testimony: string) => testimony + "\n" + catalogue)
    .replace(/Extrait du livre de Jacques Canetti « On cherche jeune homme aimant la musique » [-–] Calmann-Lévy [-–] 1978\./,
      'Extrait d’<cite>On cherche jeune homme aimant la musique</cite> de Jacques Canetti, Calmann-Lévy, 1978. <a href="https://jacques-canetti.com/rencontres/rencontre-avec-charles-trenet/">Lire le récit sur le site des Productions Jacques Canetti</a>.');
}

const canettiCaptions: Record<string, string> = {
  "jacques-canetti-1960.jpg": "Jacques Canetti à son bureau en 1960.",
  "livre-canetti.jpg": "On cherche jeune homme aimant la musique, les mémoires de Jacques Canetti publiés en 1978.",
  "bleustein.jpg": "Marcel Bleustein-Blanchet, fondateur de Radio-Cité.",
  "radio-vocation1.jpg": "Premier feuillet du manuscrit « Écoutez Radio Vocation », qui reprend le refrain de Y’a d’la joie.",
  "radio-vocation2.jpg": "Second feuillet du manuscrit, avec un salut à Marcel Bleustein-Blanchet.",
  "charles-abc.jpg": "Charles Trenet dans un décor de scène.",
  "livre-grand-echiquier.jpg": "Le Grand Échiquier de Jacques Chancel, publié aux Éditions du Chêne en 1983.",
};

export function presentLiveInParisArchives(intro: string, body: string): [string, string] {
  intro = largerImage(intro, "discographie-live-in-paris.jpg", "discographie-live-in-paris.jpg", 797, 697);
  const archives = /<div class="article-book-covers article-archive-photos">\s*<figure[^>]*><img [^>]+src="\/media\/affiche-etoile-1961\.jpg"[^]*?<\/div>/;
  const etoile = archives.exec(body)?.[0];
  if (etoile) {
    body = body.replace(etoile, "").replace("<h2>Pour ceux qui veulent en savoir un peu plus</h2>",
      "<h2>Les récitals au Théâtre de l’Étoile en 1961</h2>\n" + etoile);
  }
  const cover = /<figure class="article-figure"><img [^>]+src="\/media\/programme-olympia-1956\.jpg"[^]*?<\/figure>/;
  const programme = cover.exec(body)?.[0];
  if (programme) {
    const record = '<figure class="article-figure"><img class="article-photo" src="/media/album-olympia-1956-01.jpg" width="275" height="265" alt="Pochette du microsillon Le Tour de chant de Charles Trenet." loading="lazy" decoding="async">' +
      '<figcaption>Pochette du microsillon <cite>Le Tour de chant de Charles Trenet</cite>, enregistré à l’Olympia en 1956.</figcaption></figure>';
    body = body.replace(programme, "").replace(/(<p>Quant à l’Olympia [^]*?<\/p>)/,
      (_paragraph, context: string) => context + '\n<div class="article-book-covers article-archive-photos">' + programme + "\n" + record + "</div>");
  }
  body = body
    .replace(/<p>Grâce à Jean Séraphin,,qui a enregistré l’émission , nous avons une trace de la présentation:<\/p>/,
      '<p>Grâce à <a href="/articles/112-mon-ami-jean-seraphin">Jean Séraphin</a>, qui a enregistré l’émission, nous avons une trace de la présentation.</p>')
    .replace(/<p>Suivent évidemment les mêmes chansons que celles sur le CD de Frémeaux\. Sauf (.*?) qui n’y figure pas\.<\/p>/,
      "<p>Suit le tour de chant qu’on retrouve sur le CD de Frémeaux. Le disque comprend aussi $1 en piste 3.</p>");
  return [intro, body];
}

const liveInParisCaptions: Record<string, string> = {
  "discographie-live-in-paris.jpg": "Pochette du CD Charles Trenet, Live in Paris 1956–1961.",
  "pochette-live-paris.jpg": "Pochette du CD Charles Trenet, Live in Paris 1956–1961.",
  "affiche-etoile-1961.jpg": "Affiche de la rentrée de Charles Trenet au Théâtre de l’Étoile, à partir du 4 octobre 1961.",
  "trenet-sur-scene-etoile-1961.jpg": "Charles Trenet sur la scène du Théâtre de l’Étoile en 1961.",
  "musicorama-logo.jpg": "Le visuel de Musicorama, l’émission d’Europe n° 1 enregistrée à l’Olympia.",
  "programme-olympia-1956.jpg": "Couverture du programme du passage de Charles Trenet à l’Olympia en 1956.",
};

const alhambraCaptions: Record<string, string> = {
  "alhambra-1958-premiere.jpg": "Charles Trenet devant son gâteau d’anniversaire, lors de la célébration de ses vingt ans de music-hall à l’Alhambra.",
  "affiche-kiffer-01.jpg": "Affiche de Charles Kiffer pour Charles Trenet et les disques Columbia.",
  "alhambra-est-fier.jpg": "Le communiqué dans lequel l’Alhambra annonce les vingt ans de music-hall de Charles Trenet.",
  "alhambra-01.jpg": "Charles Trenet et le chef d’orchestre Pierre Spiers autour d’une partition.",
  "alhambra-03-2.jpg": "Charles Trenet et Maurice Chevalier se retrouvent à l’Alhambra.",
  "alhambra-05.jpg": "Charles Trenet et Maurice Chevalier s’embrassent.",
  "alhambra-1958-04.jpg": "Charles Trenet sur scène à l’Alhambra en 1958.",
  "alhambra-1958-06.jpg": "Charles Trenet au micro, de profil.",
  "alhambra-facade-1925.jpg": "La façade de l’Alhambra en 1925, au 50, rue de Malte à Paris.",
  "alhambra-1958-02-1.jpg": "Charles Trenet avec Jane Breteau, directrice de l’Alhambra.",
  "300-chansons-02.jpg": "Bandeau illustré du reportage « 300 chansons en vingt ans ».",
  "300-chansons-01.jpg": "Coupure du reportage « 300 chansons en vingt ans », par Jean Portelle.",
  "alhambre-1958-01.jpg": "Charles Trenet sur scène, devant l’orchestre.",
  "alhambra-05-2.jpg": "Deux vues de Charles Trenet en répétition.",
};

const marieLouiseCaptions: Record<string, string> = {
  "mme-trenet-08.jpg": "Marie-Louise Caussat-Trenet avec son fils Charles.",
  "mme-trenet-01.jpg": "Portrait de Marie-Louise Caussat-Trenet.",
  "lettre-mme-trenet.jpg": "Lettre manuscrite de Marie-Louise Trenet pour les 50 ans de Charles, publiée en mai 1963.",
  "mme-trenet-elisabeth.jpg": "Marie-Louise Trenet et Elisabeth Duncker, l’autrice de l’article.",
  "dessin-aix.jpg": "Un dessin de Marie-Louise Trenet représentant le Domaine des Esprits.",
  "domaines-des-esprits-charles.jpg": "Charles Trenet devant le Domaine des Esprits, à Aix-en-Provence.",
  "vins.jpg": "Les étiquettes des vins de Charles Trenet, Rouge de Honte, Rosé de Pudeur et Blanc de Rage.",
  "mme-trenet-10.jpg": "Marie-Louise Trenet et son fils Charles.",
  "maison-natale-charles-trenet-narbonne.jpg": "À Narbonne, la maison où sont nés Marie-Louise et Charles Trenet. Photo redimensionnée, 2014.",
  "mme-trenet-benno-13.jpg": "Marie-Louise Trenet et Benno Vigny.",
  "mme-trenet-11.jpg": "Marie-Louise et Charles Trenet posent ensemble.",
  "benno-vigny.jpg": "Portrait de Benno Vigny.",
  "mme-trenet-14.jpg": "Marie-Louise et Charles Trenet à table.",
  "mme-trenet-06.jpg": "Marie-Louise et Charles Trenet en conversation.",
  "mme-trenet-04.jpg": "Marie-Louise et Charles Trenet sur une terrasse.",
  "radio-50-mme-trenet.jpg": "Charles Trenet et sa mère en couverture de Radio 50.",
  "mes-jeunes-annees-laffont-1978.webp": "Couverture de Mes jeunes années, publié chez Robert Laffont en 1978.",
  "g-bonheur.jpg": "La chronique de Gaston Bonheur sur Mes jeunes années dans Télé 7 jours.",
};

function songComparisons(html: string): string {
  const song = (title: string, slug?: string) =>
    `<em class="song-title">${slug ? `<a href="/chansons/${slug}">${title}</a>` : title}</em>`;
  const externalTitles = new Map([
    ["Je sais", "Je sais"], ["Je sais !", "Je sais"], ["Pigalle", "Pigalle"],
    ["Ça sent si bon la France", "Ça sent si bon la France"], ["Prosper", "Prosper"],
    ["Je reviendrai à Montréal", "Je reviendrai à Montréal"], ["Ça vient sans qu’on y pense", "Ça vient sans qu’on y pense"],
    ["Ca vient sans qu’on pense", "Ça vient sans qu’on y pense"], ["Mathilde", "Mathilde"], ["Julie", "Julie"],
    ["La petite tonkinoise", "La Petite Tonkinoise"],
  ]);
  const linkedTitles = new Map([
    ["Revoir Paris", "revoir-paris"], ["Il faudrait toujours", "il-faudrait-toujours"],
    ["Pauvre Georges-André", "pauvre-georges-andre"], ["L’inquiet", "l-inquiet"],
  ]);
  const verses = (text: string) => text.replace(/<\/?a\b[^>]*>/g, "").trim();
  return html
    .replace(/(<img\b[^>]*src="\/media\/cloclo\.jpg"[^>]*?)\balt="[^"]*"/,
      '$1alt="Claude François et Charles Trenet côte à côte"')
    .replace(/<p>Extrait de\s*:\s*<br>\s*(?=<em>Un matin, Julie)/i, "<p>Extrait de <em>Julie</em> :<br>")
    .replace(/\bla\s+<em>\s*Petite Tonkinoise\s*<\/em>/i, "<em>La petite tonkinoise</em>")
    .replace(/(<p>Extrait de <em>La petite tonkinoise<\/em>\s*:\s*<br>)([^<]+)<\/p>\s*<p>([^<]+)<br>\s*<em>([\s\S]*?)<\/em><\/p>/i,
      "$1<em>$2<br>$3<br>$4</em></p>")
    .replace(/<br>\s*(Dans ce cas, l’air, plus que les paroles, peut porter à confusion\.)\s*<\/em><\/p>/i, "</em></p>\n<p>$1</p>")
    .replace(/<p><em>(Je reviendrai à Montréal<br>[\s\S]*?)<\/em><\/p>/i,
      (_paragraph, text: string) => `<blockquote><p>${verses(text)}</p></blockquote>`)
    .replace(/<a href="\/chansons\/([^"]+)">\s*<em>\s*([^<]+?)\s*<\/em>\s*<\/a>/g,
      (_link, slug: string, title: string) => song(title, slug))
    .replace(/<em>\s*<a href="\/chansons\/([^"]+)">\s*([^<]+?)\s*<\/a>\s*<\/em>/g,
      (_link, slug: string, title: string) => song(title, slug))
    .replace(/<em>\s*([^<]+?)\s*<\/em>/g, (original, title: string) => {
      const label = externalTitles.get(title);
      const slug = linkedTitles.get(title);
      return label ? song(label) : slug ? song(title, slug) : original;
    })
    .replace(/<p>Extrait de\s+(<em class="song-title">[\s\S]*?<\/em>)\s*:\s*<br>\s*<em>([\s\S]*?)<\/em>(?:\s*<br>\s*(…))?\s*<\/p>/gi,
      (_paragraph, title: string, text: string, ellipsis?: string) =>
        `<figure class="song-excerpt"><figcaption>${title}</figcaption><blockquote><p>${verses(text)}${ellipsis ? "<br>…" : ""}</p></blockquote></figure>`)
    .replace('href="/chansons/la-mer">La Mer', 'href="/chansons/la-mer">La mer')
    .replace(/l’histoire de chacune d’elles doit être aussi intéressante que celle de la Mer/i,
      `l’histoire de chacune d’elles doit être aussi intéressante que celle de ${song("La mer", "la-mer")}`)
    .replace(/(<p>La nostalgie prend place[\s\S]*?<\/p>)/i,
      '$1\n<p><img src="/media/revoir-paris-manuscrit.jpg" width="255" height="360" alt="Manuscrit de Revoir Paris signé et daté par Charles Trenet" loading="lazy" decoding="async"></p>');
}

function comicsAndSongs(html: string): string {
  const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
  const panels = [
    { after: "Dans <em>Astérix</em>, les citations", file: "asterix1.jpg", width: 120, height: 272, caption: "Obélix taille un menhir dans <cite>La Serpe d’or</cite>." },
    { after: "Dans <em>Astérix et les Goths</em>", file: "asterix2.jpg", width: 248, height: 136, caption: "La patrouille dans <cite>Astérix et les Goths</cite>." },
    { after: "Dans le même album, un autre hommage", file: "asterix3.jpg", width: 196, height: 140, caption: "Panoramix chante devant les Goths." },
    { after: "Dans <em>Astérix gladiateur</em>", file: "asterix4.jpg", width: 132, height: 136, caption: "Assurancetourix chante dans son cachot romain." },
    { after: "C’est dans <em>Astérix et les Normands</em>", file: "asterix5.jpg", width: 264, height: 128, caption: "Le barde et les Normands." },
    { after: "Un sympathique hommage", file: "asterix6.jpg", width: 304, height: 128, caption: "Un soldat romain chante dans <cite>Astérix chez les Belges</cite>." },
    { after: "Encore un hommage", file: "asterix7.jpg", width: 407, height: 124, caption: "La marche des Romains dans <cite>Astérix chez les Belges</cite>." },
    { after: "Il y a deux citations", file: "asterix8.jpg", width: 415, height: 121, caption: "Assurancetourix sous la pluie dans <cite>Astérix chez Rahàzade</cite>." },
    { after: "La seconde de", file: "asterix9.jpg", width: 550, height: 345, caption: "Assurancetourix chante en mer dans <cite>Astérix chez Rahàzade</cite>." },
    { after: "Dans <em>Le Temple du Soleil</em>", file: "tintin2.jpg", width: 155, height: 170, caption: "Haddock chante après l’éclipse dans <cite>Le Temple du Soleil</cite>." },
    { after: "Pour finir, une scène très amusante", file: "tintin1.jpg", width: 515, height: 170, caption: "Les Dupondt en voiture dans <cite>Tintin au pays de l’or noir</cite>." },
  ];
  const available = new Set<string>();
  const edited = html
    .replace(/<img\b[^>]*src="\/media\/((?:asterix[1-9]|tintin[12])\.jpg)"[^>]*>/gi,
      (_image, file: string) => { available.add(file); return ""; })
    .replace(/<p>(?:\s|<br\s*\/?>)*<\/p>/gi, "")
    .replace(/(?:\s*<br\s*\/?>)+\s*(?=<\/p>)/gi, "")
    .replace(/<a href="\/chansons\/([^"]+)">\s*<em>\s*([^<]+?)\s*<\/em>\s*<\/a>/g,
      (_title, slug: string, label: string) => song(slug, label))
    .replace(/<em>\s*(<a href="\/chansons\/[^"]+">[^<]+<\/a>)\s*<\/em>/g, '<em class="song-title">$1</em>')
    .replace('href="/chansons/a-la-porte-du-garage">A la porte', 'href="/chansons/a-la-porte-du-garage">À la porte')
    .replace(/<em>La marche des jeunes<\/em>(?=, toujours)/i, song("la-marche-des-jeunes", "La marche des jeunes"))
    .replace(/(<a href="\/chansons\/la-mer">)La Mer(?=<\/a>)/g, "$1La mer")
    .replace(/(<a href="\/chansons\/le-soleil-et-la-lune">)[^<]+<\/a>/, "$1Le soleil et la lune</a>")
    .replace(/(Boum\s*!)<\/a><\/em>\s*!/, "$1</a></em>")
    .replace(/<em>J’ai deux amours<\/em>/i, '<em class="song-title">J’ai deux amours</em>')
    .replace(/à l’<em>Air des Bijoux<\/em> de Faust/i, 'à l’<em class="song-title">Air des bijoux</em> de <cite>Faust</cite>')
    .replace(/<em>Astérix et la Serpe D[’']or<\/em>/i, "<em>La Serpe d’or</em>")
    .replace(/<em>Astérix chez les Goths<\/em>/i, "<em>Astérix et les Goths</em>")
    .replace(/Astérix chez Rah[ãà]zade/gi, "Astérix chez Rahàzade")
    .replace(/<em>dans Astérix chez les Belges<\/em>/i, "dans <em>Astérix chez les Belges</em>")
    .replace(/<em>Tintin au Pays de l’Or Noir<\/em>/i, "<em>Tintin au pays de l’or noir</em>")
    .replace(/<em>Revoir Lutèce<\/em>…\s*/i, "« Revoir Lutèce… » ")
    .replace(/<em>Menhir Montant, mais oui madame<\/em>…/i, "« Menhir Montant, mais oui madame… »")
    .replace("<em>Bil</em>l", "<em>Bill</em>")
    .replace("Un air inspir, bien sûr", "Un air inspiré, bien sûr")
    .replace("Cette album", "Cet album");

  return edited.replace(/<p>([\s\S]*?)<\/p>/g, (paragraph, wording: string) => {
    const panel = panels.find(({ after, file }) => wording.startsWith(after) && available.has(file));
    const source = panel?.file === "tintin1.jpg"
      ? '<br><a href="https://www.tintin.com/fr/albums/tintin-au-pays-de-l-or-noir">Voir l’extrait sur le site officiel de Tintin</a>'
      : "";
    const photo = panel
      ? `\n<figure class="article-figure"><img class="article-photo" src="/media/${panel.file}" width="${panel.width}" height="${panel.height}" alt="${panel.caption.replace(/<\/?cite>/g, "")}" loading="lazy" decoding="async"><figcaption>${panel.caption}${source}</figcaption></figure>`
      : "";
    const heading = wording.startsWith("En bande dessinée, une citation") ? "<h2>Boule et Bill</h2>\n"
      : wording.startsWith("Dans <em>Astérix</em>, les citations") ? "<h2>Astérix</h2>\n"
      : wording.startsWith("Passons maintenant à un autre") ? "<h2>Tintin</h2>\n"
      : "";
    return heading + paragraph + photo;
  });
}

function songsByFilm(): string {
  const song = (slug: string, title: string) => `<em class="song-title"><a href="/chansons/${slug}">${title}</a></em>`;
  const film = (title: string, year: number, songs: string[], image?: [string, number, number, string], note = "") => {
    const illustration = image
      ? `<figure class="article-figure"><img class="article-photo" src="/media/${image[0]}" width="${image[1]}" height="${image[2]}" alt="${image[3]}" loading="lazy" decoding="async"></figure>`
      : "";
    return `<section class="film-song-entry">
<h2><cite>${title}</cite> <span>(${year})</span></h2>
${illustration}
<ul>${songs.map((item) => `<li>${item}</li>`).join("")}</ul>
${note}
</section>`;
  };
  const volume3 = "https://www.fremeaux.com/fr/557-charles-trenet-integrale-vol-3-1937-1941-3700368474884-fa083.html";
  const fouChantant = "https://www.fremeaux.com/fr/551-charles-trenet-3700368474822-fa5013.html";
  const entries = [
    film("La Route enchantée", 1938, [
      song("la-route-enchantee", "La route enchantée"),
      song("il-pleut-dans-ma-chambre", "Il pleut dans ma chambre"),
      song("vous-etes-jolie", "Vous êtes jolie"),
      song("boum", "Boum !"),
    ], ["la-route-enchantee-affiche-banquet.png", 1132, 774, "Affiche de La Route enchantée, avec une scène de banquet"]),
    film("Je chante", 1938, [
      song("les-oiseaux-de-paris", "Les oiseaux de Paris"),
      song("la-vie-qui-va", "La vie qui va"),
      song("ah-dis-ah-dis-ah-bonjour", "Ah, dis, ah, dis, ah, bonjour !"),
      song("quand-j-etais-petit", "Quand j’étais petit"),
    ], ["dvd-je-chante-gaumont.jpg", 850, 1491, "Jaquette de l’édition Gaumont de Je chante"],
    `<p>Trenet ne chante pas ${song("je-chante", "Je chante")} dans le film du même nom. <a href="${volume3}">Livret du volume 3 de l’Intégrale</a>.</p>`),
    film("Une histoire en carton", 1938, [
      song("fleur-bleue", "Fleur bleue"),
      song("j-ai-ta-main", "J’ai ta main"),
      song("j-ai-connu-de-vous", "J’ai connu de vous"),
    ], undefined, '<p><a href="https://www.garance-patrimoine.fr/l/4702329">Notice du court métrage d’animation</a>.</p>'),
    film("Romance de Paris", 1941, [
      song("la-romance-de-paris", "La romance de Paris"),
      song("la-chanson-de-lormel", "La chanson de Lormel"),
      song("tout-ca-c-est-pour-nous", "Tout ça c’est pour nous") + " (dans une version différente de celle du disque)",
      song("un-rien-me-fait-chanter", "Un rien me fait chanter"),
    ], ["film-romance-paris-affiche2-2017.jpg", 220, 300, "Affiche illustrée de Romance de Paris"],
    `<p>Le <a href="${volume3}">livret de l’Intégrale</a> confirme le souvenir de l’auteur au sujet de la dernière chanson.</p>`),
    film("Frédérica", 1942, [
      song("frederica", "Frédérica"),
      song("une-noce-dans-un-carrosse", "Une noce dans un carrosse") + " (relevée par l’auteur)",
      song("marie-toi", "Marie-toi"),
      song("c-est-bon", "C’est bon"),
      song("le-bonheur-ne-passe-qu-une-fois", "Le bonheur ne passe qu’une fois"),
    ], ["film-frederica-1.jpg", 230, 300, "Affiche illustrée de Frédérica"],
    `<p>Le <a href="${fouChantant}">livret du <cite>Fou Chantant</cite></a> mentionne les deux derniers titres.</p>`),
    film("Adieu Léonard", 1943, [
      song("la-chanson-du-vitrier", "La chanson du vitrier"),
      song("quand-un-facteur-s-envole", "Quand un facteur s’envole"),
      song("je-n-y-suis-pour-personne", "Je n’y suis pour personne"),
    ], ["adieu-leonard2.jpg", 332, 450, "Affiche illustrée d’Adieu Léonard"],
    '<p>Autre titre du film : <cite>La Bourse ou la Vie</cite>. Les deux dernières chansons ont été coupées dans certains montages. <a href="https://www.marcel-carne.com/la-bande-a-carne/jacques-prevert/la-filmographie-de-pierre-prevert-photographies/">Filmographie de Pierre Prévert</a>.</p>'),
    film("La Cavalcade des heures", 1943, [
      song("debit-de-l-eau-debit-de-lait", "Débit de l’eau, débit de lait"),
      song("que-reste-t-il-de-nos-amours", "Que reste-t-il de nos amours ?"),
    ], ["cavalcade.jpg", 298, 450, "Affiche illustrée de La Cavalcade des heures"]),
    film("Bouquet de joie", 1951, [
      song("votre-visage", "Votre visage"),
      song("l-ame-des-poetes", "L’âme des poètes"),
      song("la-cite-de-carcassonne", "La cité de Carcassonne"),
      song("bouquet-de-joie", "Bouquet de joie"),
      song("les-boeufs", "Les bœufs"),
      song("au-revoir-mes-amis", "Au revoir, mes amis !"),
    ], ["bouquet-de-joie.jpg", 338, 450, "Affiche illustrée de Bouquet de joie"],
    '<p><a href="https://www.cnc.fr/professionnels/visas-et-classification/11297">Visa du CNC daté de 1951</a>. Pour les chansons, voir le <a href="https://www.fremeaux.com/en/3910-charles-trenet-integrale-vol-8-1951-1952-3448960208826-fa088.html">livret du volume 8 de l’Intégrale</a>.</p>'),
  ];
  return `${entries.join("\n")}\n<p><a href="/articles/13-toute-sa-filmographie">Voir aussi la filmographie de Charles Trenet</a>.</p>`;
}

function presentArticlePhotos(
  html: string,
  captions: Record<string, string>,
  sources: Record<string, [string, string]> = {},
): string {
  return html.replace(/<p>([\s\S]*?)<\/p>/gi, (paragraph, content: string) => {
    if (!content.includes("<img")) return paragraph;
    // Keep consecutive images together and leave a line break between separate groups.
    const fragments = content.split(/((?:(?:<a\b[^>]*>\s*<img\b[^>]*>\s*<\/a>|<img\b[^>]*>)\s*)+)/gi);
    return fragments.map((fragment, index) => {
      if (index % 2 === 0) {
        const wording = fragment.trim().replace(/^(?:<br\s*\/?>\s*)+|(?:\s*<br\s*\/?>)+$/gi, "");
        return wording ? `<p>${wording}</p>` : "";
      }
      const figures = [...fragment.matchAll(/<a\b[^>]*>\s*<img\b[^>]*>\s*<\/a>|<img\b[^>]*>/gi)].map(([item]) => {
        const filename = /\ssrc="\/media\/([^"]+)"/i.exec(item)?.[1];
        const caption = filename ? captions[filename] : undefined;
        const source = filename ? sources[filename] : undefined;
        const photo = item.replace(/\sclass="[^"]*"/, "")
          .replace("<img ", '<img class="article-photo" ')
          .replace(/alt=""/, caption ? `alt="${caption}"` : 'alt=""');
        const credit = source ? `<br><a href="${source[1]}">${source[0]}</a>` : "";
        return `<figure class="article-figure">${photo}${caption ? `<figcaption>${caption}${credit}</figcaption>` : ""}</figure>`;
      });
      return figures.length === 1 ? figures[0] : `<div class="article-book-covers article-archive-photos">${figures.join("\n")}</div>`;
    }).filter(Boolean).join("\n");
  });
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

function reviewFilmography(body: string): string {
  const filmNames = new Map([
    ["LA ROUTE ENCHANTEE - 1938", "La Route enchantée (1938)"],
    ["JE CHANTE - 1938", "Je chante (1938)"],
    ["LA ROMANCE DE PARIS - 1941", "La Romance de Paris (1941)"],
    ["FREDERICA - 1942", "Frédérica (1942)"],
    ["ADIEU LEONARD - 1943", "Adieu Léonard (1943)"],
    ["LA CAVALCADE DES HEURES - 1943", "La Cavalcade des heures (1943)"],
    ["BOUM SUR PARIS - 1954", "Boum sur Paris (1954)"],
    ["PRINTEMPS A PARIS - 1956", "Printemps à Paris (tourné en 1956)"],
    ["BOUQUET DE JOIE - 1952", "Bouquet de joie (1952)"],
    ["C'EST ARRIVE A 36 CHANDELLES - 1957", "C’est arrivé à 36 chandelles (1957)"],
  ]);
  const songTitles = new Map<string, [string, string]>([
    ["vous-etes-jolie.jpg", ["vous-etes-jolie", "Vous êtes jolie"]],
    ["chanson-boum.jpg", ["boum", "Boum !"]],
    ["chanson-route-enchantee.jpg", ["la-route-enchantee", "La route enchantée"]],
    ["quand-j-etais-petit.jpg", ["quand-j-etais-petit", "Quand j’étais petit"]],
    ["ah-dis-ah.jpg", ["ah-dis-ah-dis-ah-bonjour", "Ah, dis, ah, dis, ah, bonjour !"]],
    ["chanson-lormel.jpg", ["la-chanson-de-lormel", "La chanson de Lormel"]],
    ["bonheur-ne-passe.jpg", ["le-bonheur-ne-passe-qu-une-fois", "Le bonheur ne passe qu’une fois"]],
    ["je-n-y-suis-pour-personne.jpg", ["je-n-y-suis-pour-personne", "Je n’y suis pour personne"]],
    ["chanson-du-vitrier.jpg", ["la-chanson-du-vitrier", "La chanson du vitrier"]],
    ["quand-un-facteur.jpg", ["quand-un-facteur-s-envole", "Quand un facteur s’envole"]],
    ["debit-eau.jpg", ["debit-de-l-eau-debit-de-lait", "Débit de l’eau, débit de lait"]],
    ["au-revoir-les-amis.jpg", ["au-revoir-mes-amis", "Au revoir mes amis !"]],
  ]);
  const otherDocuments = new Set([
    "la-route-enchantee-affiche-banquet.png", "film-route-presse-2017.jpg", "film-je-chante.jpg", "film-je-chante-5.jpg",
    "romance-de-paris-2.jpg", "film-romance-de-paris-2.jpg", "film-romance-de-paris.jpg",
    "film-romance-paris-affiche-2017.jpg", "film-romance-paris-affiche2-2017.jpg",
    "frederica2.jpg", "film-frederica-1.jpg", "adieu-leonard1.jpg", "dvd-cavalcade.jpg",
    "dvd-la-cavalcade-des-heures-gaumont.jpg", "film-boum-sur-paris-5.jpg", "film-printemps-a-paris-2.jpg",
    "printemps-a-paris-affiche-cinema.jpg", "dvd-36.jpg",
  ]);
  const catalogue = new Map([
    ["LA ROUTE ENCHANTEE - 1938", "https://www.cinematheque.fr/film/47338.html"],
    ["LA ROMANCE DE PARIS - 1941", "https://www.cinematheque.fr/film/47083.html"],
  ]);
  const filmLinks: string[] = [];
  const updated = body
    .replace("</em> <em>Charles Trenet et Léo Chauliac</em>", "</em>, <em>Charles Trenet et Léo Chauliac</em>")
    .replace(/<em>Charles Trenet et Francis Blanche\s*<br>([\s\S]*?)<\/em>/i, "<em>Charles Trenet et Francis Blanche</em><br>$1")
    .replace(/<section class="film">\s*<h3>([^<]+)<\/h3>([\s\S]*?)<\/section>/g, (_section, heading: string, text: string) => {
      const title = filmNames.get(heading) ?? heading;
      const id = "film-" + (filmLinks.length + 1);
      filmLinks.push(`<li><a href="#${id}">${title}</a></li>`);
      let content = largerImage(text, "film-route-affiche-2017.jpg", "la-route-enchantee-affiche-banquet.png", 1132, 774);
      content = largerImage(content, "dvd-cavalcade.jpg", "dvd-la-cavalcade-des-heures-gaumont.jpg", 850, 1190);
      if (heading === "PRINTEMPS A PARIS - 1956") {
        content = content.replace(/(<div class="film-gallery">)/,
          '$1<img src="/media/printemps-a-paris-affiche-cinema.jpg" width="483" height="650" alt="" loading="lazy" decoding="async">');
      }
      const documents: string[] = [];
      const scenes: string[] = [];
      const partitions: string[] = [];
      const filenames = new Set<string>();
      content = content.replace(/<div class="film-gallery">([\s\S]*?)<\/div>/g, (_, gallery: string) => {
        for (const [image, filename] of gallery.matchAll(/<img\b[^>]*\ssrc="\/media\/([^"]+)"[^>]*>/gi)) {
          if (!filename || filenames.has(filename) || filename === "film-je-chante-2.jpg") continue;
          const isFirst = filenames.size === 0;
          filenames.add(filename);
          const partition = songTitles.get(filename);
          if (partition) {
            const [slug, name] = partition;
            partitions.push(`<figure class="article-figure">${image.replace('alt=""', `alt="Couverture de la partition ${name}"`)}<figcaption><em class="song-title"><a href="/chansons/${slug}">${name}</a></em></figcaption></figure>`);
          } else if (isFirst || otherDocuments.has(filename)) {
            documents.push(image.replace('alt=""', `alt="Document illustré de ${title}"`));
          } else if (filename === "cavalcade-des-heures-1.jpg") {
            const caption = "Charles Trenet et Pierrette Caillol dans La Cavalcade des heures.";
            const photo = image.replace('alt=""', `alt="${caption}"`)
              .replace("<img ", '<img class="article-photo" style="clip-path:inset(0 0 0 23.5%)" ');
            scenes.push(`<figure class="article-figure film-captioned-scene">${photo}<figcaption>${caption}</figcaption></figure>`);
          } else {
            scenes.push(image.replace('alt=""', `alt="Photographie de ${title}"`));
          }
        }
        return "";
      });
      const gallery = (label: string, images: string[]) => images.length
        ? `<h4>${label}</h4>\n<div class="film-gallery">${images.join("")}</div>\n` : "";
      const source = catalogue.get(heading);
      return `<section class="film" aria-labelledby="${id}">
<h3 id="${id}">${title}</h3>
${gallery("Affiches et documents", documents)}
${content.trim()}
${gallery("Photographies", scenes)}
${gallery("Partitions", partitions)}
${source ? `<p><a href="${source}">Voir la fiche de la Cinémathèque française</a>.</p>` : ""}
</section>`;
    });
  return updated.replace("<h2>Filmographie</h2>", () =>
    '<h2>Filmographie</h2>\n<nav class="film-index" aria-label="Accès aux fiches des films"><ul>' + filmLinks.join("") + '</ul></nav>');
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
