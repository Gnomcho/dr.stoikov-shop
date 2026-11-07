import { createHash } from "node:crypto";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp, { type Sharp } from "sharp";
import type { Plugin } from "vite";

/**
 * `import Hero, { image } from "@assets/images/hero.png?optimized"`
 *
 * Encodes the image with sharp as AVIF, WebP and a PNG (or JPEG) fallback at several widths, and turns the import
 * into a React component that renders them as a responsive `<picture>` (see `app/components/ui/picture.tsx`). `image`
 * holds the same data, e.g. for a preload link.
 *
 * Widths default to the steps below that fit the source, plus the source width itself. Pick others with
 * `?widths=400;800&optimized` (keep `optimized` last, so the type declaration matches).
 *
 * Encoded files are cached in `node_modules/.cache/optimized-images`, keyed by the source's contents and the
 * settings, so only new or changed images are encoded. The build emits them as hashed assets; dev serves them
 * straight from the cache.
 */

const DEFAULT_WIDTHS = [320, 480, 640, 960, 1280, 1920, 2560];
const DEV_PREFIX = "/@optimized-image/";

// Bump to re-encode everything after changing these settings.
const ENCODER_VERSION = 1;
const ENCODERS = {
  avif: { mime: "image/avif", encode: (image: Sharp) => image.avif({ quality: 55, effort: 4 }) },
  webp: { mime: "image/webp", encode: (image: Sharp) => image.webp({ quality: 80, alphaQuality: 90, effort: 5 }) },
  png: { mime: "image/png", encode: (image: Sharp) => image.png({ compressionLevel: 9, effort: 8 }) },
  jpg: { mime: "image/jpeg", encode: (image: Sharp) => image.jpeg({ quality: 82, mozjpeg: true }) },
} satisfies Record<string, { mime: string; encode: (image: Sharp) => Sharp }>;

type Format = keyof typeof ENCODERS;

interface Options {
  /** The component the import renders: it receives the image data as an `image` prop. */
  component: string;
}

export function optimizedImages({ component }: Options): Plugin {
  const cacheDir = path.resolve("node_modules/.cache/optimized-images");
  let isBuild = false;
  let base = "/";

  async function encode(source: Buffer, format: Format, width: number) {
    const key = createHash("sha256")
      .update(source)
      .update(`${ENCODER_VERSION}:${format}:${width}`)
      .digest("hex")
      .slice(0, 16);
    const file = path.join(cacheDir, `${key}.${format}`);
    try {
      return { key, file, buffer: await readFile(file) };
    } catch {
      const buffer = await ENCODERS[format].encode(sharp(source).resize({ width })).toBuffer();
      await mkdir(cacheDir, { recursive: true });
      await writeFile(file, buffer);
      return { key, file, buffer };
    }
  }

  return {
    name: "optimized-images",
    enforce: "pre",

    configResolved(config) {
      isBuild = config.command === "build";
      base = config.base;
    },

    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const name = req.url?.startsWith(DEV_PREFIX) && path.basename(req.url.slice(DEV_PREFIX.length));
        const format = name && (path.extname(name).slice(1) as Format);
        if (!name || !format || !(format in ENCODERS)) return next();
        try {
          const file = path.join(cacheDir, name);
          await stat(file);
          res.setHeader("Content-Type", ENCODERS[format].mime);
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          res.end(await readFile(file));
        } catch {
          next();
        }
      });
    },

    async load(id) {
      const [file, query] = id.split("?", 2);
      if (!file || !query) return null;
      const params = new URLSearchParams(query);
      if (!params.has("optimized")) return null;

      this.addWatchFile(file);
      const source = await readFile(file);
      const {
        width: sourceWidth,
        height: sourceHeight,
        hasAlpha,
        format: sourceFormat,
      } = await sharp(source).metadata();
      if (!sourceWidth || !sourceHeight) throw new Error(`optimized-images: can't read the size of ${file}`);

      const requested = params.get("widths")?.split(/[;,]/).map(Number) ?? [...DEFAULT_WIDTHS, sourceWidth];
      const widths = [...new Set(requested.map((width) => Math.min(width, sourceWidth)))]
        .filter((width) => width > 0)
        .sort((a, b) => a - b);
      const fallback: Format = hasAlpha || sourceFormat === "png" ? "png" : "jpg";
      const name = path.basename(file, path.extname(file));

      const srcSets = await Promise.all(
        (["avif", "webp", fallback] as const).map(async (format) => {
          const renditions = await Promise.all(
            widths.map(async (width) => {
              const { key, buffer } = await encode(source, format, width);
              const url = isBuild
                ? `__VITE_ASSET__${this.emitFile({ type: "asset", name: `${name}-${width}.${format}`, source: buffer })}__`
                : `${base}${DEV_PREFIX.slice(1)}${key}.${format}`;
              return { url, width };
            }),
          );
          return { type: ENCODERS[format].mime, renditions };
        }),
      );

      const toSrcSet = (renditions: { url: string; width: number }[]) =>
        renditions.map(({ url, width }) => `${url} ${width}w`).join(", ");
      const largest = widths.at(-1)!;
      const image = {
        width: largest,
        height: Math.round((sourceHeight * largest) / sourceWidth),
        sources: srcSets.slice(0, 2).map(({ type, renditions }) => ({ type, srcSet: toSrcSet(renditions) })),
        fallback: {
          type: srcSets[2]!.type,
          src: srcSets[2]!.renditions.at(-1)!.url,
          srcSet: toSrcSet(srcSets[2]!.renditions),
        },
      };

      return [
        `import { createElement } from "react";`,
        `import { Picture } from ${JSON.stringify(component)};`,
        `export const image = ${JSON.stringify(image)};`,
        `export default function OptimizedImage(props) { return createElement(Picture, { ...props, image }); }`,
      ].join("\n");
    },
  };
}
