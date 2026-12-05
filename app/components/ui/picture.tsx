import type { ComponentProps, JSX } from "react";
import { preload } from "react-dom";

/** What an `?optimized` image import holds (see `vite/optimized-images.ts`). */
export interface OptimizedImageData {
  /** Size of the largest rendition, for the width and height attributes. */
  width: number;
  height: number;
  /** AVIF, then WebP: the browser takes the first type it supports. */
  sources: { type: string; srcSet: string }[];
  /** PNG for images with transparency, otherwise JPEG. */
  fallback: { type: string; src: string; srcSet: string };
}

export type OptimizedImageProps = Omit<ComponentProps<"img">, "src" | "srcSet" | "width" | "height" | "alt"> & {
  /** Required. Use "" for decorative images. */
  alt: string;
  /** Styles the `<picture>`. Without it, the wrapper is `display: contents` and the `<img>` is what's laid out. */
  pictureClassName?: string;
};

export type OptimizedImage = (props: OptimizedImageProps) => JSX.Element;

/** A responsive `<picture>`: AVIF and WebP sources over a PNG or JPEG `<img>`. Lazy unless told otherwise. */
export function Picture({
  image,
  sizes,
  pictureClassName = "contents",
  loading = "lazy",
  decoding = "async",
  ...imgProps
}: OptimizedImageProps & { image: OptimizedImageData }) {
  // React preloads a high-priority <img> by itself, but not one inside a <picture>. This does the same for the best
  // format, so the image is requested from the head along with the fonts rather than queued behind the scripts.
  if (imgProps.fetchPriority === "high") {
    const [best = image.fallback] = image.sources;
    preload(image.fallback.src, {
      as: "image",
      type: best.type,
      imageSrcSet: best.srcSet,
      imageSizes: sizes,
      fetchPriority: "high",
    });
  }

  return (
    <picture className={pictureClassName}>
      {image.sources.map(({ type, srcSet }) => (
        <source key={type} type={type} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={image.fallback.src}
        srcSet={image.fallback.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        loading={loading}
        decoding={decoding}
        {...imgProps}
      />
    </picture>
  );
}
