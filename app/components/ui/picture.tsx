import type { ComponentProps, JSX } from "react";
import type { LinkDescriptor } from "react-router";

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

/** A preload link for the image's best format, for a route's `links`. Give it the same `sizes` as the component. */
export function preloadImage(image: OptimizedImageData, { sizes, media }: { sizes: string; media?: string }) {
  const [best] = image.sources;
  return {
    rel: "preload",
    as: "image",
    type: best?.type ?? image.fallback.type,
    imageSrcSet: best?.srcSet ?? image.fallback.srcSet,
    imageSizes: sizes,
    ...(media ? { media } : {}),
  } satisfies LinkDescriptor;
}
