import StageBurn from "@assets/images/home/stage-burn.jpg?widths=480;800;1200;1600&optimized";
import StageDeflamax from "@assets/images/home/stage-deflamax.jpg?widths=480;800;1200;1600&optimized";
import StageSkin from "@assets/images/home/stage-skin.jpg?widths=480;800;1200;1600&optimized";
import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "~/components/ui/button";
import type { OptimizedImage } from "~/components/ui/picture";
import { CONTAINER } from "~/lib/layout";
import { paths } from "~/lib/paths";
import { type ProtocolKey, PROTOCOLS } from "~/lib/protocols";
import { SectionHeading } from "./section-heading";

/** A generated scene of each product's ingredients, with its real jar standing in the empty middle. */
const STAGES: Record<ProtocolKey, { Stage: OptimizedImage; floor: string; contact: string; soft: string }> = {
  burn: { Stage: StageBurn, floor: "bottom-[19%]", contact: "bottom-[18.5%]", soft: "bottom-[16%]" },
  // The silk scene's floor starts lower in the frame.
  skinProtocol: { Stage: StageSkin, floor: "bottom-[11%]", contact: "bottom-[10.5%]", soft: "bottom-[8%]" },
  deflamax: { Stage: StageDeflamax, floor: "bottom-[19%]", contact: "bottom-[18.5%]", soft: "bottom-[16%]" },
};

/**
 * One row per product, image and text alternating sides: the pillar, the name, what it is, its active ingredients,
 * how it's taken and its authorised claims. Facts from `PROTOCOLS` only.
 */
export function ProductRows() {
  return (
    <section aria-labelledby="formulas-heading" className="bg-black py-16 text-white min-[900px]:py-24">
      <div className={CONTAINER}>
        <SectionHeading
          id="formulas-heading"
          title="Формулите"
          intro="Какво съдържа всяка от трите хранителни добавки и как се приема."
        />
        <ul className="flex flex-col gap-16 min-[900px]:gap-24">
          {PROTOCOLS.map((protocol, index) => {
            const { key, name, pillar, descriptor, forWhom, ingredients, dose, howTo, handle, Jar } = protocol;
            const { Stage, floor, contact, soft } = STAGES[key];
            const claims = [protocol.pillarClaim, protocol.claim].filter((claim) => claim !== null);
            return (
              <li key={key} className="grid items-center gap-8 min-[900px]:grid-cols-2 min-[900px]:gap-16">
                <div
                  className={cn(
                    "relative aspect-4/3 overflow-hidden bg-[#111]",
                    index % 2 === 1 && "min-[900px]:order-2",
                  )}
                >
                  <Stage
                    alt=""
                    sizes="(min-width: 1200px) 560px, (min-width: 900px) 46vw, 100vw"
                    className="size-full object-cover"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-1/2 h-6 w-[30%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-md",
                      soft,
                    )}
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-1/2 h-2.5 w-[15%] -translate-x-1/2 rounded-[50%] bg-black/90 blur-[3px]",
                      contact,
                    )}
                  />
                  <Jar
                    alt={`${name}, хранителна добавка`}
                    sizes="(min-width: 900px) 180px, 120px"
                    className={cn(
                      "absolute left-1/2 h-[52%] w-auto -translate-x-1/2 brightness-[0.94] contrast-[1.04] drop-shadow-[0_14px_22px_rgb(0_0_0/0.75)]",
                      floor,
                    )}
                  />
                </div>
                <div>
                  <p className="text-[15px] font-medium tracking-[0.08em] text-gold">{pillar}</p>
                  <h3 className="mt-3 text-[clamp(36px,4vw,52px)] leading-none tracking-[0.01em]">{name}</h3>
                  <p className="mt-3 text-lg text-bone">{descriptor}</p>
                  <p className="mt-5 text-[17px]/relaxed text-muted-foreground">{forWhom}</p>
                  <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-gold/20 pt-6 text-[15px] sm:gap-x-6">
                    {ingredients.split(", ").map((ingredient) => (
                      <li key={ingredient} className="flex gap-3">
                        <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-gold" />
                        {ingredient.charAt(0).toUpperCase() + ingredient.slice(1)}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[15px]/relaxed">
                    <span className="font-medium">{dose}.</span> <span className="text-muted-foreground">{howTo}</span>
                  </p>
                  {claims.map((claim) => (
                    <p key={claim} className="mt-2 text-sm/relaxed text-muted-foreground">
                      {claim}*
                    </p>
                  ))}
                  <Link
                    to={paths.product(handle)}
                    className={buttonVariants({ variant: "gold-outline", size: "cta-sm", className: "mt-8 gap-2" })}
                  >
                    Научете повече<span className="sr-only"> за {name}</span>
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
