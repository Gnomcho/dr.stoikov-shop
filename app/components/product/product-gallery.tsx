import { cn } from "cn";
import { useState } from "react";
import { resizedImage } from "~/lib/images";

interface GalleryImage {
  url: string;
  altText?: string | null;
}

export function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = images[selectedIndex];

  if (!selected) return <div className="aspect-square bg-muted" />;

  return (
    <div>
      <div className="mb-5 overflow-hidden bg-[#f9f9f9]">
        <img
          src={resizedImage(selected.url, 1200)}
          alt={selected.altText ?? ""}
          fetchPriority="high"
          className="block h-auto w-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <ul className="grid grid-cols-4 gap-3.75">
          {images.map((image, index) => (
            <li key={image.url}>
              <button
                type="button"
                aria-label={`Покажи снимка ${index + 1}`}
                aria-current={index === selectedIndex}
                onClick={() => setSelectedIndex(index)}
                className={cn(
                  "block w-full overflow-hidden rounded-[4px] border-2 border-transparent opacity-90 transition hover:opacity-100",
                  index === selectedIndex && "border-gold opacity-100",
                )}
              >
                <img
                  src={resizedImage(image.url, 300)}
                  alt=""
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
