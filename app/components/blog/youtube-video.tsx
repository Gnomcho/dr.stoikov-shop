import { cn } from "cn";
import { Play } from "lucide-react";
import { useState } from "react";

/**
 * A YouTube video that loads nothing from Google until it's played: a still with a play button, swapped on click for
 * the privacy-enhanced player. Shorts are vertical, so they get a 9:16 frame no taller than the screen.
 */
export function YouTubeVideo({ id, title, vertical = false }: { id: string; title: string; vertical?: boolean }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={cn("my-10", vertical && "mx-auto w-full max-w-[min(100%,calc(80svh*9/16))]")}>
      <div className={cn("relative overflow-hidden bg-black", vertical ? "aspect-9/16" : "aspect-video")}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center text-white"
          >
            <span className="flex size-16 items-center justify-center rounded-full border border-white/50 transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:border-gold group-hover:bg-gold group-hover:text-black">
              <Play aria-hidden className="ml-0.5 size-6" strokeWidth={1.5} />
            </span>
            <span className="max-w-120 font-serif text-xl/snug text-balance">
              <span className="sr-only">Пуснете видеото: </span>
              {title}
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-sm text-muted-foreground">При пускане видеото се зарежда от YouTube.</figcaption>
    </figure>
  );
}
