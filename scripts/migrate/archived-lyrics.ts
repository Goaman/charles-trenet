import type { Database } from "bun:sqlite";
import { decodeEntities } from "./text.ts";

export function restoreArchivedLyrics(db: Database) {
  db.transaction(() => {
    // The catalogue used to redirect away from the only copy of damepiano.html.
    db.run(`UPDATE songs SET see_also_id=NULL, see_also_title=NULL, year=1975, publisher='Raoul Breton'
      WHERE slug='la-dame-au-piano'`);
    db.run(`UPDATE texts SET credits='Paroles et musique : Charles Trenet' WHERE legacy_file='damepiano.html'`);
    db.run(`UPDATE search SET meta='1975' WHERE url='/chansons/la-dame-au-piano'`);
    for (const [alias, target] of [
      ["une-dame-qui-joue-la-haut", "la-dame-au-piano"],
      ["lundi-au-lit", "bruits-de-paris-les-lundi-au-lit"],
      ["o-tropeiro", "dansa-copoeira-o-tropeiro"],
    ] as const) {
      const song = db.query<{id:number; title:string}, [string]>(
        "SELECT id, title FROM songs WHERE slug=? AND text_id IS NOT NULL AND see_also_id IS NULL"
      ).get(target);
      if (!song) throw new Error(target);
      db.run("UPDATE songs SET see_also_id=?, see_also_title=?, year=NULL, publisher=NULL WHERE slug=?",
        [song.id, song.title, alias]);
      db.run("UPDATE search SET body=?, meta='' WHERE url=?", [song.title, "/chansons/" + alias]);
    }

    // Only the stanzas from Duncker’s public contribution, excluding greeting and credits.
    const post = db.query<{body_html:string}, []>("SELECT body_html FROM posts WHERE id=1773 AND author='Duncker'").get();
    const stanzas = post?.body_html.match(/^<p>Pour répondre à Jeannette voici le texte\.<br>([\s\S]+)<\/p>\s*<p>Paroles &amp; Musique : C\.Trenet<br>Editions Pathé Marconi - 1957<\/p>$/)?.[1];
    if (!stanzas || /</.test(stanzas.replace(/<\/?p>|<br>/g, ""))) throw new Error("Check forum post 1773");
    const plain = decodeEntities(stanzas.replace(/<br>/g, "\n").replace(/<\/p>\s*<p>/g, "\n\n"));
    const slug = "les-filles-de-chez-nous";
    db.run(`INSERT INTO texts (slug,legacy_file,kind,title,author,credits,copyright,body_html,plain)
      SELECT slug,'forum-1773','chanson',title,'Charles Trenet','Paroles et musique : Charles Trenet',
        '1957 - Pathé Marconi',?,? FROM songs WHERE slug=? AND text_id IS NULL`,
      ["<p>" + stanzas + "</p>", plain, slug]);
    db.run("UPDATE songs SET text_id=(SELECT id FROM texts WHERE legacy_file='forum-1773') WHERE slug=? AND text_id IS NULL", [slug]);
    db.run("UPDATE search SET body=? WHERE url=?", [plain, "/chansons/" + slug]);
  })();
}
