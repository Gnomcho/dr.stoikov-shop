// `?optimized` image imports (see vite/optimized-images.ts). Put `optimized` last when adding other parameters,
// e.g. `hero.png?widths=400;800&optimized`, so one of these patterns matches.

declare module "*?optimized" {
  const OptimizedImage: import("~/components/ui/picture").OptimizedImage;
  export const image: import("~/components/ui/picture").OptimizedImageData;
  export default OptimizedImage;
}

declare module "*&optimized" {
  const OptimizedImage: import("~/components/ui/picture").OptimizedImage;
  export const image: import("~/components/ui/picture").OptimizedImageData;
  export default OptimizedImage;
}
