import articleCovers from "../../content/article-covers.json";
import { clipFrames } from "./frames.ts";
import { escapeHtml } from "./text.ts";

type SizeOf = (url: string) => { width?: number | null; height?: number | null } | undefined;
const illustratedArticles = new Map(articleCovers.map((entry) => [entry.id, entry]));

/** Use the first illustration from the cleaned article, in reading order. */
export function articleCover(intro: string, body: string) {
  const image = /<img\b[^>]*>/i.exec(intro + body)?.[0];
  const url = image && /\ssrc="([^"]+)"/i.exec(image)?.[1];
  const width = image && /\swidth="([1-9]\d*)"/i.exec(image)?.[1];
  const height = image && /\sheight="([1-9]\d*)"/i.exec(image)?.[1];
  return {
    cover_url: url || null,
    cover_width: width ? Number(width) : null,
    cover_height: height ? Number(height) : null,
  };
}

export function articleIllustration(id: number, intro: string, body: string, sizeOf: SizeOf) {
  const choice = illustratedArticles.get(id);
  const first = articleCover(intro, body);
  const cover_url = choice ? `/media/${choice.cover}` : first.cover_url;
  const dimensions = cover_url ? sizeOf(cover_url) : undefined;
  const cover_width = dimensions?.width ?? first.cover_width;
  const cover_height = dimensions?.height ?? first.cover_height;

  if (choice?.lead && cover_url && dimensions?.width && dimensions.height) {
    const { from, alt } = choice.lead;
    const { width, height } = dimensions;
    const displayWidth = Math.min(width, 300, Math.round(width * 365 / height));
    const displayHeight = Math.round(displayWidth * height / width);
    const replace = (fragment: string) => fragment.replace(/<img\b[^>]*>/g, (tag) => {
      if (!tag.includes(`src="/media/${from}"`)) return tag;
      return clipFrames(
        tag.replace(/\s(?:style|src|width|height|alt)="[^"]*"/g, "")
          .replace(/<img\b/, `<img src="${escapeHtml(cover_url)}" width="${displayWidth}" height="${displayHeight}" alt="${escapeHtml(alt)}"`),
        () => ({ width, height }),
      );
    });
    intro = replace(intro);
    body = replace(body);
    if (id === 161) {
      // The former cover thumbnail and the scan further down show the same page.
      body = body.replace(/<p>\s*<img\b[^>]*src="\/media\/couverture-grande-trenet-cabu\.jpg"[^>]*>\s*<\/p>\s*/, "");
    }
  }
  if (choice?.credit) {
    const { source, label, license, licenseLabel } = choice.credit;
    const attribution = `<a href="${escapeHtml(source)}">${escapeHtml(label)}</a>`;
    const rights = license && licenseLabel ? ` · <a href="${escapeHtml(license)}">${escapeHtml(licenseLabel)}</a>` : "";
    body += `\n<p class="cover-credit">Image de couverture · ${attribution}${rights}</p>`;
  }
  return { intro_html: intro, body_html: body, cover_url, cover_width, cover_height };
}
