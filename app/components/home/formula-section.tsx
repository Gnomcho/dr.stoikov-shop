import { cn } from "cn";
import { Link } from "react-router";
import { buttonVariants } from "~/components/ui/button";
import { paths } from "~/lib/paths";
import { DEFLAMAX_COMPOSITION, DEFLAMAX_OTHER_INGREDIENTS, type Ingredient } from "~/lib/protocols";
import { SectionHeading } from "./section-heading";

/**
 * On phones the list is two columns, and an ingredient takes the whole row when it carries claims, or when it would
 * otherwise sit alone beside an empty cell.
 */
function fullRowOnPhones(ingredients: Ingredient[]) {
  let column = 0;
  return ingredients.map((ingredient, index) => {
    const next = ingredients[index + 1];
    const full = Boolean(ingredient.claims) || (column === 0 && (!next || Boolean(next.claims)));
    column = full ? 0 : 1 - column;
    return full;
  });
}

const FULL_ROW = fullRowOnPhones(DEFLAMAX_COMPOSITION);

export function FormulaSection() {
  return (
    <section
      id="formula"
      className="ivory scroll-mt-14 bg-background py-12 text-foreground min-[900px]:scroll-mt-16 min-[900px]:py-20"
    >
      <div className="mx-auto max-w-250 px-5">
        <SectionHeading
          eyebrow="Отворена формула"
          title="Съставът на DEFLAMAX"
          intro="9 активни съставки в една веган капсула — вашата дневна доза. Всяко количество е посочено."
        />
        {/* From 700px the list flows down two columns, so a vitamin's claims don't stretch the row beside it. */}
        <ul className="grid grid-cols-2 gap-x-5 border-t min-[700px]:block min-[700px]:columns-2 min-[700px]:gap-x-12">
          {DEFLAMAX_COMPOSITION.map(({ name, amount, detail, latin, reference, claims }, index) => (
            <li
              key={name}
              className={cn(
                "break-inside-avoid border-b py-3 min-[700px]:py-4",
                FULL_ROW[index] && "max-[699px]:col-span-2",
              )}
            >
              <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-base font-semibold min-[700px]:text-[17px]">{name}</span>
                <span className="text-base font-semibold whitespace-nowrap min-[700px]:text-[17px]">
                  {amount}
                  {reference && <span className="font-normal text-muted-foreground"> · {reference} РСП</span>}
                </span>
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground min-[700px]:text-[15px]">
                {detail}
                {detail && latin && " · "}
                {latin && <span lang="la">{latin}</span>}
              </p>
              {claims?.map((claim) => (
                <p key={claim} className="mt-1.5 text-[15px]/relaxed text-brand">
                  {claim}*
                </p>
              ))}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 text-sm/relaxed text-muted-foreground">
          <p>Други съставки: {DEFLAMAX_OTHER_INGREDIENTS}</p>
          <p>
            РСП — референтна стойност на приема. * Разрешени здравни претенции за съответния витамин. DEFLAMAX е
            хранителна добавка. Не превишавайте препоръчителната дневна доза. Хранителните добавки не заместват
            разнообразното и балансирано хранене и здравословния начин на живот. Да се съхранява на място, недостъпно за
            деца.
          </p>
        </div>
        <div className="mt-10 text-center">
          <Link to={paths.deflamax} className={buttonVariants({ variant: "ink", size: "cta-sm" })}>
            Вижте DEFLAMAX
          </Link>
        </div>
      </div>
    </section>
  );
}
