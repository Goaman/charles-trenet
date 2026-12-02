import { seeded } from "../format.ts";

type Photo = readonly [file: string, width: number, height: number, caption: string, article: number];

// Fixed slots keep the collage balanced while the photos change. Each slot
// draws from a different part of Trenet's career and links to the source article.
const slots: { x: number; y: number; size: number; ratio: number; tilt: number; photos: Photo[] }[] = [
  { x: 0, y: 1, size: 50, ratio: 1.6, tilt: -4, photos: [
    ["charles-piano-1936.jpg", 503, 312, "1936, au piano", 107],
    ["trenet46.jpg", 224, 178, "1946, La Mer", 12],
  ] },
  { x: 57, y: 0, size: 30, ratio: .69, tilt: 4, photos: [
    ["charles-abc.jpg", 319, 490, "1938, l’ABC", 160],
    ["trenet-1938.jpg", 237, 250, "1938, l’ABC", 115],
    ["trenet-gand.jpg", 377, 619, "Trenet jeune", 161],
  ] },
  { x: 1, y: 32, size: 28, ratio: .72, tilt: 3, photos: [
    ["olympia-1956-01.jpg", 260, 360, "1956, l’Olympia", 119],
    ["olympia-1956-05.jpg", 280, 360, "1956, l’Olympia", 119],
    ["alhambra-1958-04.jpg", 195, 365, "1958, l’Alhambra", 120],
    ["alhambra-1958-06.jpg", 162, 365, "1958, l’Alhambra", 120],
  ] },
  { x: 31, y: 32, size: 27, ratio: .8, tilt: -3, photos: [
    ["bobino-1966-scene1.jpg", 245, 310, "1966, Bobino", 125],
    ["bobino-1966-scene3.jpg", 240, 312, "1966, Bobino", 125],
    ["scheveningen-02-1961.jpg", 160, 164, "1961, Pays-Bas", 101],
    ["trenet-brassens-etoile.jpg", 330, 310, "Avec Brassens", 121],
    ["narbonne-1968.jpg", 278, 360, "1968, à Narbonne", 152],
  ] },
  { x: 64, y: 43, size: 29, ratio: .7, tilt: 4, photos: [
    ["palais1-1993.jpg", 261, 400, "1993, le Palais des Congrès", 156],
    ["palais2-1993.jpg", 285, 400, "1993, le Palais des Congrès", 156],
    ["chatelet-1988-2.jpg", 212, 292, "1988, le Châtelet", 141],
    ["palais-congres-1989-3.jpg", 331, 490, "1989, le Palais des Congrès", 146],
  ] },
  { x: 0, y: 67, size: 41, ratio: 1.23, tilt: -2, photos: [
    ["narbonne-1971.jpg", 480, 390, "1971, à Narbonne", 152],
    ["olympia-1975-01.jpg", 302, 250, "1975, l’Olympia", 131],
    ["olympia-1975-07.jpg", 253, 250, "1975, à l’Olympia", 131],
  ] },
  { x: 64, y: 79, size: 31, ratio: 1.65, tilt: 3, photos: [
    ["pleyel-scene2-1999.jpg", 386, 260, "1999, Pleyel", 159],
    ["pleyel-plateau-1999.jpg", 560, 358, "1999, Pleyel", 159],
    ["palais-3-1993.jpg", 510, 358, "1993, le Palais des Congrès", 156],
    ["palais-4-1993.jpg", 510, 334, "1993, le Palais des Congrès", 156],
  ] },
];

export function weeklyHomePhotos(dayKey: string) {
  // January 6, 1970 was a Tuesday. dayKey is already the Paris calendar date.
  const week = Math.floor((Date.parse(dayKey) / 86_400_000 - 5) / 7);
  const parity = Math.abs(week % 2);
  return slots.map(({ photos, ...slot }, i) => {
    // Alternate between two pools so every slot changes at the start of the week.
    const pool = photos.filter((_, index) => index % 2 === parity);
    const photo = pool[seeded(`collage-${week}-${i}`, pool.length)]!;
    return { ...slot, photo };
  });
}
