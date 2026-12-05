import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "~/components/ui/button";
import { formatMoney } from "~/lib/format";
import { CONTAINER } from "~/lib/layout";
import { paths } from "~/lib/paths";
import { type ProtocolKey, PROTOCOLS } from "~/lib/protocols";

const jarOf = (key: ProtocolKey) => PROTOCOLS.find((protocol) => protocol.key === key)!.Jar;
const [SkinJar, DeflamaxJar, BurnJar] = (["skinProtocol", "deflamax", "burn"] as const).map(jarOf);

/**
 * The three jars as one still life, DEFLAMAX in front, on a thin gold line. Kept under about 200px wide each:
 * the current labels carry wording the site doesn't claim.
 */
function JarStill() {
  return (
    <div className="relative mx-auto flex h-56 w-full max-w-100 items-end justify-center lg:h-100 lg:max-w-130">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gold/50" />
      <SkinJar
        alt=""
        loading="eager"
        sizes="(min-width: 1024px) 150px, 95px"
        className="relative z-0 -mr-2 h-[70%] w-auto lg:-mr-3"
      />
      <DeflamaxJar
        alt="DEFLAMAX, SKIN PROTOCOL и BURN"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 190px, 120px"
        className="relative z-10 h-[84%] w-auto"
      />
      <BurnJar
        alt=""
        loading="eager"
        sizes="(min-width: 1024px) 150px, 95px"
        className="relative z-0 -ml-2 h-[70%] w-auto lg:-ml-3"
      />
    </div>
  );
}

/**
 * The first screen: д-р Стойков's line, his approach, the two ways in, and the products. The line is a general promise,
 * so an authorised claim stands right under it (Reg. 1924/2006, art. 10(3)); it stays out of the page's metadata, where
 * nothing could stand beside it.
 */
export function HeroSection({ fromPrice }: { fromPrice?: { amount: string } }) {
  return (
    <section className="dark flex flex-col bg-black text-white lg:min-h-[calc(100svh-4rem)]">
      <div
        className={cn(
          CONTAINER,
          "grid flex-1 items-center gap-10 pt-14 pb-12 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:py-24",
        )}
      >
        <div>
          <h1 className="text-[clamp(40px,7.4vw,80px)] leading-[1.04] tracking-[-0.02em] text-balance sm:max-w-[15ch] lg:max-w-none lg:text-[clamp(56px,5.6vw,80px)]">
            Външен вид, който не изчезва с времето.
          </h1>
          <p className="mt-7 max-w-135 text-[17px]/relaxed text-bone lg:text-xl/relaxed">
            Подходът на д-р Мартин Стойков: преглед, ежедневни навици и три хранителни добавки — Тяло, Кожа и
            Дълголетие.
            {fromPrice && <> От {formatMoney(fromPrice)} за 30 дни.</>}
          </p>
          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7">
            <a
              href="#protocols"
              className={buttonVariants({ variant: "cta", size: "cta-sm", className: "w-full sm:w-auto" })}
            >
              Разгледайте продуктите
            </a>
            <Link
              to={paths.pregled}
              className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-white transition-colors duration-150 hover:text-gold"
            >
              Запазете час за преглед
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <p className="mt-6 max-w-120 text-sm/relaxed text-bone">
            Витамин А в DEFLAMAX допринася за поддържането на нормалното състояние на кожата.
          </p>
        </div>
        <JarStill />
      </div>
    </section>
  );
}
