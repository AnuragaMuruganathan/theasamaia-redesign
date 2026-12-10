import manifest from "./img-manifest.json";

type Entry = { w: number[]; r: number; single?: boolean };
const M = manifest as Record<string, Entry>;

export type ImgSlug = keyof typeof manifest;

export function imgSource(slug: ImgSlug) {
  const e = M[slug];
  if (!e) throw new Error(`Unknown image: ${slug}`);
  if (e.single) {
    return { src: `/img/${slug}.webp`, srcSet: undefined, width: e.w[0], height: Math.round(e.w[0] / e.r) };
  }
  const largest = e.w[e.w.length - 1];
  return {
    src: `/img/${slug}-${largest}.webp`,
    srcSet: e.w.map((w) => `/img/${slug}-${w}.webp ${w}w`).join(", "),
    width: largest,
    height: Math.round(largest / e.r),
  };
}
