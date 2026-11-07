import { cn } from "cn";
import { Link } from "react-router";
import { type ArticleCard as ArticleCardData, articleImage, TOPICS } from "~/lib/blog";
import { paths } from "~/lib/paths";

interface ArticleCardProps {
  card: ArticleCardData;
  /** `row`: image beside the text, for compact lists. */
  layout?: "stacked" | "row";
  headingLevel?: "h2" | "h3";
  className?: string;
}

export function ArticleCard({ card, layout = "stacked", headingLevel: Heading = "h3", className }: ArticleCardProps) {
  const { slug, title, excerpt, product, image, minutes } = card;
  const Image = articleImage(image)?.default;
  const url = paths.article(slug);
  const row = layout === "row";

  return (
    <article
      className={cn(
        "group",
        row ? "grid grid-cols-[7.5rem_1fr] gap-4 sm:grid-cols-[10rem_1fr]" : "flex flex-col",
        className,
      )}
    >
      {/* The title is the link for keyboards and screen readers; the image repeats it for pointers. */}
      <Link
        to={url}
        tabIndex={-1}
        aria-hidden
        className={cn("block overflow-hidden bg-ivory-deep", row ? "aspect-square" : "aspect-3/2")}
      >
        {Image && (
          <Image
            alt=""
            sizes={row ? "160px" : "(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </Link>
      <div className={row ? "" : "mt-4"}>
        <p className="text-[13px] font-semibold tracking-[0.12em] text-brand uppercase">
          {TOPICS[product]} · {minutes} мин
        </p>
        <Heading className={cn("mt-2 font-serif leading-tight", row ? "text-xl" : "text-2xl")}>
          <Link to={url} className="transition-colors hover:text-brand">
            {title}
          </Link>
        </Heading>
        {!row && <p className="mt-2 text-[15px]/relaxed text-muted-foreground">{excerpt}</p>}
      </div>
    </article>
  );
}
