import type { Ingredient } from "~/lib/protocols";

/** „200 mg“ → ["200", "mg"]. */
const splitAmount = (amount: string) => {
  const [, figure = amount, unit = ""] = /^([\d.,]+)\s*(.*)$/.exec(amount) ?? [];
  return [figure, unit] as const;
};

/**
 * A product's composition per daily dose, set like a ledger: the brand's signature. Figures are Cormorant in lining,
 * tabular numerals, right-aligned, with the unit in a column of its own, so every amount lines up.
 */
export function DoseLedger({ ingredients, other }: { ingredients: Ingredient[]; other?: string }) {
  return (
    <div>
      <ol className="border-t">
        {ingredients.map(({ name, amount, detail, latin, reference, claims }) => {
          const [figure, unit] = splitAmount(amount);
          return (
            <li key={name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-b py-4">
              <div>
                <p className="text-[17px] font-medium">{name}</p>
                {(detail || latin) && (
                  <p className="mt-0.5 text-[15px] text-muted-foreground">
                    {detail}
                    {detail && latin && ", "}
                    {latin && <span lang="la">{latin}</span>}
                  </p>
                )}
                {claims?.map((claim) => (
                  <p key={claim} className="mt-2 text-[15px]/relaxed">
                    {claim}*
                  </p>
                ))}
              </div>
              <div className="text-right">
                <p className="whitespace-nowrap">
                  <span className="font-serif text-[clamp(26px,2.4vw,32px)] leading-none font-medium lining-nums tabular-nums">
                    {figure}
                  </span>
                  <span className="ml-1.5 inline-block w-6 text-left text-sm text-muted-foreground">{unit}</span>
                </p>
                {reference && <p className="mt-1 text-sm text-muted-foreground tabular-nums">{reference} РСП</p>}
              </div>
            </li>
          );
        })}
      </ol>
      {other && <p className="mt-6 text-sm/relaxed text-muted-foreground">Други съставки: {other}</p>}
    </div>
  );
}
