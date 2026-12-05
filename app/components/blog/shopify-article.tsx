import { cn } from "cn";
import { Link } from "react-router";
import { ArticleCards } from "~/components/blog/article-card";
import { YouTubeVideo } from "~/components/blog/youtube-video";
import { type ArticleCard as ArticleCardData, AUTHOR, formatDate } from "~/lib/blog";
import { resizedImage } from "~/lib/images";
import { CONTAINER } from "~/lib/layout";
import { paths } from "~/lib/paths";
import type { ArticleSegment } from "~/lib/shopify-blog.server";

/**
 * An article the team published in the Shopify admin. It has no sources, FAQ or product box of its own: those belong
 * to the repo's checked articles. Its videos play in place.
 */
export function ShopifyArticle({
  article,
  segments,
  related,
}: {
  article: ArticleCardData;
  segments: ArticleSegment[];
  related: ArticleCardData[];
}) {
  const { title, excerpt, topic, image, imageAlt, datePublished, minutes } = article;

  return (
    <article className="bg-background text-foreground">
      <header className={cn(CONTAINER, "pt-8 min-[900px]:pt-12")}>
        <nav aria-label="Навигационна пътека" className="mb-8 text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-x-2">
            <li>
              <Link to={paths.home} className="hover:text-brand">
                Начало
              </Link>
              <span aria-hidden> /</span>
            </li>
            <li>
              <Link to={paths.blog} className="hover:text-brand">
                Блог
              </Link>
            </li>
          </ol>
        </nav>
        <div className="max-w-200">
          <h1 className="text-[clamp(34px,4.6vw,58px)] leading-[1.04] tracking-[-0.01em] text-balance">{title}</h1>
          {excerpt && <p className="mt-5 text-[17px]/relaxed text-muted-foreground">{excerpt}</p>}
          <p className="mt-6 text-sm text-muted-foreground">
            <Link to={paths.editorial} className="underline underline-offset-2 hover:text-brand">
              {AUTHOR}
            </Link>
            , <time dateTime={datePublished}>{formatDate(datePublished)}</time>
            <br />
            {topic}, {minutes} мин четене
          </p>
        </div>
        {image && typeof image === "object" && (
          <img
            src={resizedImage(image.url, 1200)}
            srcSet={[480, 800, 1200, 1600].map((width) => `${resizedImage(image.url, width)} ${width}w`).join(", ")}
            sizes="(min-width: 1240px) 1160px, calc(100vw - 40px)"
            alt={imageAlt}
            fetchPriority="high"
            className="mt-10 aspect-3/2 w-full object-cover min-[900px]:aspect-21/9"
          />
        )}
      </header>

      <div className={cn(CONTAINER, "py-12 lg:py-16")}>
        <div className="max-w-170 min-w-0">
          {segments.map((segment, index) =>
            segment.kind === "video" ? (
              <YouTubeVideo key={index} id={segment.id} title={title} vertical={segment.vertical} />
            ) : (
              // Written in the Shopify admin and cleaned on the server (`cleanArticleHtml`).
              <div key={index} className="article-body" dangerouslySetInnerHTML={{ __html: segment.html }} />
            ),
          )}
          <p className="mt-10 border-t pt-6 text-sm/relaxed text-muted-foreground">
            Статията е с информационна цел и не замества съвет от лекар или фармацевт. Хранителните добавки не са
            лекарства и не са предназначени да диагностицират, лекуват или предотвратяват заболявания.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t bg-ivory-deep">
          <div className={cn(CONTAINER, "py-12 min-[900px]:py-16")}>
            <h2 id="related" className="mb-8 text-[clamp(28px,3vw,38px)] leading-tight">
              Прочетете още
            </h2>
            <ArticleCards cards={related} />
          </div>
        </section>
      )}
    </article>
  );
}
