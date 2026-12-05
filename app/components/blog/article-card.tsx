import { cn } from "cn";
import { Link } from "react-router";
import { type ArticleCard as ArticleCardData, articleImage } from "~/lib/blog";
import { resizedImage } from "~/lib/images";
import { paths } from "~/lib/paths";

interface ArticleCardProps {
  card: ArticleCardData;
  /** `row`: image beside the text, for compact lists. */
  layout?: "stacked" | "row";
  headingLevel?: "h2" | "h3";
  className?: string;
}

export function ArticleCard({ card, layout = "stacked", headingLevel: Heading = "h3", className }: ArticleCardProps) {
  const { slug, title, excerpt, topic, image, minutes } = card;
  const Image = typeof image === "string" ? articleImage(image)?.default : undefined;
  const url = paths.article(slug);
  const row = layout === "row";
  const sizes = row ? "160px" : "(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw";
  const photoClass =
    "size-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.02]";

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
        className={cn("block overflow-hidden bg-ivory-deep dark:bg-[#111]", row ? "aspect-square" : "aspect-3/2")}
      >
        {Image ? (
          <Image alt="" sizes={sizes} className={photoClass} />
        ) : (
          // An article published in Shopify: its image comes from Shopify's CDN at the widths the cards use.
          image &&
          typeof image === "object" && (
            <img
              src={resizedImage(image.url, 800)}
              srcSet={[320, 480, 800, 1200].map((width) => `${resizedImage(image.url, width)} ${width}w`).join(", ")}
              sizes={sizes}
              alt=""
              loading="lazy"
              decoding="async"
              className={photoClass}
            />
          )
        )}
      </Link>
      <div className={row ? "" : "mt-4"}>
        <p className="text-sm text-muted-foreground">
          {topic}, {minutes} мин четене
        </p>
        <Heading className={cn("mt-2 font-serif leading-tight", row ? "text-xl" : "text-2xl")}>
          <Link to={url} className="decoration-1 underline-offset-4 hover:underline">
            {title}
          </Link>
        </Heading>
        {!row && <p className="mt-2 text-[15px]/relaxed text-muted-foreground">{excerpt}</p>}
      </div>
    </article>
  );
}

/** A short list of articles: compact rows on phones, three cards across from `sm` up. */
export function ArticleCards({ cards }: { cards: ArticleCardData[] }) {
  return (
    <>
      <div className="flex flex-col gap-6 sm:hidden">
        {cards.map((card) => (
          <ArticleCard key={card.slug} card={card} layout="row" />
        ))}
      </div>
      <div className="hidden gap-7 sm:grid sm:grid-cols-3">
        {cards.map((card) => (
          <ArticleCard key={card.slug} card={card} />
        ))}
      </div>
    </>
  );
}
