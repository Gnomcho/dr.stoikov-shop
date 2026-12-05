import { cn } from "cn";
import type { ReactNode } from "react";
import { ArticleCards } from "~/components/blog/article-card";
import type { ArticleCard as ArticleCardData } from "~/lib/blog";
import { CONTAINER } from "~/lib/layout";
import { FREE_SHIPPING_FROM } from "~/lib/paths";
import type { Protocol } from "~/lib/protocols";
import { DeliveryFacts } from "./delivery-facts";
import { DoseLedger } from "./dose-ledger";
import { ProductPurchase } from "./product-purchase";

type PurchaseProduct = Parameters<typeof ProductPurchase>[0]["product"];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-8 text-[clamp(30px,3.4vw,44px)] leading-[1.05]">{title}</h2>
      {children}
    </section>
  );
}

/**
 * A protocol's page, in the home page's system: the jar, what it is and for whom, the price and purchase together
 * with intake and delivery, then the composition, the cautions beside delivery, and the articles on its ingredients.
 */
export function ProtocolProduct({
  product,
  protocol,
  articles,
}: {
  product: PurchaseProduct;
  protocol: Protocol;
  articles: ArticleCardData[];
}) {
  const { name, pillar, descriptor, forWhom, ingredients, dose, howTo, supply, claim, composition, otherIngredients } =
    protocol;
  const { cautions, accent, Jar } = protocol;

  return (
    <div className="bg-background text-foreground">
      <div
        className={cn(
          CONTAINER,
          // On desktop the purchase fills the first screen on its own.
          "grid items-start gap-8 py-8 min-[900px]:min-h-[calc(100svh-4rem)] min-[900px]:grid-cols-2 min-[900px]:content-center min-[900px]:gap-14 min-[900px]:py-14",
        )}
      >
        {/* Bounded on tablets so the purchase stays near the top. The jar stays at most 200px wide: the current labels
            carry wording the site doesn't claim. */}
        <div
          className={cn(
            "relative flex aspect-4/3 w-full max-w-100 items-end justify-center border-t-2 bg-ivory-deep min-[900px]:aspect-square min-[900px]:max-w-none",
            accent,
          )}
        >
          <span
            aria-hidden
            className="absolute bottom-[10%] left-1/2 h-5 w-[34%] -translate-x-1/2 rounded-[50%] bg-[#3b2f1f]/30 blur-md"
          />
          <Jar
            alt={`${name}, хранителна добавка`}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 900px) 200px, 150px"
            className="relative mb-[11%] h-[70%] max-h-90 w-auto max-w-50 object-contain"
          />
        </div>

        <div>
          <p className="text-sm text-muted-foreground">
            {pillar} · хранителна добавка, {supply}
          </p>
          <h1 className="mt-2 text-[clamp(40px,4.4vw,60px)] leading-none tracking-[0.03em]">{name}</h1>
          <p className="mt-3 text-[17px]">{descriptor}</p>
          <p className="mt-4 max-w-120 text-[17px]/relaxed text-muted-foreground">{forWhom}</p>
          <div className="mt-8">
            <ProductPurchase product={product} />
          </div>
          <dl className="mt-8 border-t text-[15px]/relaxed">
            <div className="grid gap-1 border-b py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="font-medium">Прием</dt>
              <dd className="text-muted-foreground">
                {dose}. {howTo}
              </dd>
            </div>
            <div className="grid gap-1 border-b py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="font-medium">Доставка</dt>
              <dd className="text-muted-foreground">
                1–3 работни дни, безплатна над {FREE_SHIPPING_FROM}; плащане при доставка или с карта
              </dd>
            </div>
          </dl>
          {claim && <p className="mt-4 text-sm/relaxed text-muted-foreground">{claim}*</p>}
        </div>
      </div>

      <div className={cn(CONTAINER, "py-12 min-[900px]:py-16")}>
        <Section title={composition ? `Отворената формула на ${name}` : "Състав"}>
          <div className="max-w-200">
            {composition ? (
              <>
                <p className="mb-6 text-[17px]/relaxed text-muted-foreground">Количествата в една дневна доза.</p>
                <DoseLedger ingredients={composition} other={otherIngredients ?? undefined} />
                <p className="mt-3 text-sm text-muted-foreground">РСП — референтна стойност на приема.</p>
              </>
            ) : (
              <p className="text-[17px]/relaxed">
                <span className="font-medium">Активни съставки:</span> {ingredients}.{" "}
                <span className="text-muted-foreground">Количествата са посочени на етикета.</span>
              </p>
            )}
          </div>
        </Section>
      </div>

      <div className={cn(CONTAINER, "grid gap-12 py-12 min-[900px]:py-16 lg:grid-cols-2 lg:gap-16")}>
        <Section title="Предупреждения">
          <ul className="flex list-disc flex-col gap-2 pl-5 text-[17px]/relaxed">
            {cautions.map((caution) => (
              <li key={caution}>{caution}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm/relaxed text-muted-foreground">
            {claim && "* Разрешена здравна претенция за посочената съставка. "}
            {name} е хранителна добавка. Не превишавайте препоръчителната дневна доза. Хранителните добавки не заместват
            разнообразното и балансирано хранене и здравословния начин на живот. Да се съхранява на място, недостъпно за
            деца.
          </p>
        </Section>
        <Section title="Доставка и връщане">
          <DeliveryFacts />
        </Section>
      </div>

      {articles.length > 0 && (
        <section className="mt-4 border-t bg-ivory-deep">
          <div className={cn(CONTAINER, "py-12 min-[900px]:py-16")}>
            <h2 className="mb-8 text-[clamp(30px,3.4vw,44px)] leading-[1.05]">За съставките в блога</h2>
            <ArticleCards cards={articles} />
          </div>
        </section>
      )}
    </div>
  );
}
