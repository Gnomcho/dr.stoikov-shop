import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ArticleCards } from "~/components/blog/article-card";
import type { ArticleCard as ArticleCardData } from "~/lib/blog";
import { CONTAINER } from "~/lib/layout";
import { paths } from "~/lib/paths";
import { SectionHeading } from "./section-heading";

export function BlogSection({ articles }: { articles: ArticleCardData[] }) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-labelledby="blog-heading"
      className="border-y bg-ivory-deep py-14 text-foreground min-[900px]:py-20 dark:bg-[#0b0b0b]"
    >
      <div className={CONTAINER}>
        <SectionHeading id="blog-heading" title="Съставките, обяснени" />
        <ArticleCards cards={articles} />
        <div className="mt-10">
          <Link
            to={paths.blog}
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium underline-offset-4 hover:underline"
          >
            Всички статии
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
