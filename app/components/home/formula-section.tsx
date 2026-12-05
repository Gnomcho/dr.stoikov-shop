import { cn } from "cn";
import { Link } from "react-router";
import { DoseLedger } from "~/components/product/dose-ledger";
import { buttonVariants } from "~/components/ui/button";
import { CONTAINER } from "~/lib/layout";
import { paths } from "~/lib/paths";
import { DEFLAMAX_COMPOSITION, DEFLAMAX_OTHER_INGREDIENTS } from "~/lib/protocols";
import { SectionHeading } from "./section-heading";

/** DEFLAMAX's full composition per daily dose: the page's one rich moment. */
export function FormulaSection() {
  return (
    <section id="formula" className="scroll-mt-16 bg-background py-14 text-foreground min-[900px]:py-20">
      <div
        className={cn(
          CONTAINER,
          "min-[900px]:grid min-[900px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] min-[900px]:items-start min-[900px]:gap-16",
        )}
      >
        <div className="min-[900px]:sticky min-[900px]:top-24">
          <SectionHeading
            title="Отворената формула на DEFLAMAX"
            intro="9 активни съставки в една веган капсула — вашата дневна доза. Всяко количество е посочено."
            className="min-[900px]:mb-8"
          />
          <Link
            to={paths.deflamax}
            className={buttonVariants({
              variant: "ink",
              size: "cta-sm",
              className: "mb-10 max-[899px]:hidden dark:bg-gold dark:text-black dark:hover:bg-[#d6b56f]",
            })}
          >
            Вижте DEFLAMAX
          </Link>
        </div>
        <div>
          <DoseLedger ingredients={DEFLAMAX_COMPOSITION} other={DEFLAMAX_OTHER_INGREDIENTS} />
          <p className="mt-3 text-sm/relaxed text-muted-foreground">
            РСП — референтна стойност на приема. * Разрешени здравни претенции за съответния витамин. DEFLAMAX е
            хранителна добавка. Не превишавайте препоръчителната дневна доза. Хранителните добавки не заместват
            разнообразното и балансирано хранене и здравословния начин на живот. Да се съхранява на място, недостъпно за
            деца.
          </p>
          <Link
            to={paths.deflamax}
            className={buttonVariants({
              variant: "ink",
              size: "cta-sm",
              className:
                "mt-8 min-[900px]:hidden dark:border-gold dark:bg-transparent dark:text-gold dark:hover:bg-gold dark:hover:text-black",
            })}
          >
            Вижте DEFLAMAX
          </Link>
        </div>
      </div>
    </section>
  );
}
