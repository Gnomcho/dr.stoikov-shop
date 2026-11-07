import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ArticleCard } from "~/components/blog/article-card";
import type { ArticleCard as ArticleCardData } from "~/lib/blog";
import { paths } from "~/lib/paths";
import { SectionHeading } from "./section-heading";

export function BlogSection({ articles }: { articles: ArticleCardData[] }) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-labelledby="blog-heading"
      className="ivory border-b bg-ivory-deep py-12 text-foreground min-[900px]:py-20"
    >
      <div className="mx-auto max-w-300 px-5">
        <SectionHeading
          eyebrow="Блог"
          title={<span id="blog-heading">Съставките, обяснени</span>}
          intro="Какво е всяка съставка, какво показват изследванията и как да четете етикета."
        />
        {/* Compact rows on phones, cards from sm up. */}
        <div className="flex flex-col gap-6 sm:hidden">
          {articles.map((card) => (
            <ArticleCard key={card.slug} card={card} layout="row" />
          ))}
        </div>
        <div className="hidden gap-7 sm:grid sm:grid-cols-3">
          {articles.map((card) => (
            <ArticleCard key={card.slug} card={card} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to={paths.blog}
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-foreground hover:text-brand"
          >
            Всички статии
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
