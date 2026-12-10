/* eslint-disable @next/next/no-img-element */
// Images are pre-sized to WebP at build-asset time (public/img/<slug>-<w>.webp),
// so a native <img srcset> gives responsive delivery without the Vercel optimizer quota.
import { imgSource, type ImgSlug } from "@/lib/images";

type Props = {
  slug: ImgSlug;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  position?: string;
};

export default function Img({ slug, alt, sizes = "100vw", priority = false, className = "img-cover", position }: Props) {
  const s = imgSource(slug);
  // "{r}" in sizes is replaced by the image's aspect ratio, so cover-fit images can ask for
  // max(box width, box height × ratio) and the browser picks a file sharp enough for the crop.
  const r = (s.width / s.height).toFixed(3);
  sizes = sizes.replaceAll("{r}", r);
  return (
    <img
      src={s.src}
      srcSet={s.srcSet}
      sizes={s.srcSet ? sizes : undefined}
      width={s.width}
      height={s.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
