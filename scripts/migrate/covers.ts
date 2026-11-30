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
