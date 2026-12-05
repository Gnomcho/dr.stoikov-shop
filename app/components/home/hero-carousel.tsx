import HeroBody from "@assets/images/home/hero-body.jpg?optimized";
import HeroSkin from "@assets/images/home/hero-skin.jpg?optimized";
import HeroStage from "@assets/images/home/hero-stage.jpg?optimized";
import { cn } from "cn";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { buttonVariants } from "~/components/ui/button";
import type { OptimizedImage } from "~/components/ui/picture";
import { formatMoney } from "~/lib/format";
import { CONTAINER } from "~/lib/layout";
import { paths } from "~/lib/paths";
import { type ProtocolKey, PROTOCOLS } from "~/lib/protocols";

const protocolOf = (key: ProtocolKey) => PROTOCOLS.find((protocol) => protocol.key === key)!;
const [skin, deflamax, burn] = (["skinProtocol", "deflamax", "burn"] as const).map(protocolOf);

/**
 * The three real jars, DEFLAMAX in front. From lg up they stand on the generated plinth; on phones they stand centred
 * in the upper part of the slide on a pool of gold light, above the text. DEFLAMAX stays under about 140px wide: the
 * current labels carry wording the site doesn't claim, and shouldn't be legible.
 */
function Jars({ placement }: { placement: "plinth" | "stage" }) {
  const plinth = placement === "plinth";
  const cluster = (
    <div className={cn("relative flex items-end", plinth ? "h-full" : "h-32")}>
      {/* Contact shadow under the three jars only, so they rest on the surface rather than float above it. */}
      <span
        aria-hidden
        className="absolute -bottom-1 left-1/2 h-3 w-[110%] -translate-x-1/2 rounded-[50%] bg-black/85 blur-[6px]"
      />
      <skin.Jar
        alt=""
        loading="eager"
        sizes={plinth ? "130px" : "70px"}
        className="relative -mr-3 h-[78%] w-auto drop-shadow-[0_10px_14px_rgb(0_0_0/0.7)]"
      />
      <deflamax.Jar
        alt=""
        loading="eager"
        fetchPriority={plinth ? "high" : undefined}
        sizes={plinth ? "160px" : "85px"}
        className="relative z-10 h-full w-auto drop-shadow-[0_18px_24px_rgb(0_0_0/0.6)]"
      />
      <burn.Jar
        alt=""
        loading="eager"
        sizes={plinth ? "130px" : "70px"}
        className="relative -ml-3 h-[78%] w-auto drop-shadow-[0_10px_14px_rgb(0_0_0/0.7)]"
      />
    </div>
  );

  return plinth ? (
    <div aria-hidden className="absolute right-[13%] bottom-[26.5%] hidden h-[min(34%,15rem)] lg:block">
      {cluster}
    </div>
  ) : (
    <div
      aria-hidden
      className="absolute inset-x-0 top-0 flex h-[33svh] items-center justify-center bg-[radial-gradient(ellipse_55%_45%_at_50%_68%,rgb(197_160_89/0.32),transparent_70%)] lg:hidden max-lg:[@media(max-height:760px)]:h-[25svh]"
    >
      {cluster}
    </div>
  );
}

interface Slide {
  key: string;
  label: string;
  Background: OptimizedImage;
  /** Where the photo's subject sits on phones: the face stays in the upper half, above the text. */
  mobilePosition: string;
  content: (headingLevel: "h1" | "h2") => ReactNode;
  overlay?: ReactNode;
}

const headingClass =
  "max-w-[15ch] text-[clamp(36px,7vw,76px)] leading-[1.04] tracking-[-0.02em] text-balance text-white";
const textClass =
  "mt-5 max-lg:[@media(max-height:760px)]:mt-4 max-w-120 text-[17px]/relaxed text-bone lg:text-lg/relaxed";
const claimClass = "mt-5 max-lg:[@media(max-height:760px)]:mt-3.5 max-w-96 text-sm/relaxed text-bone/80";
const eyebrowClass = "text-[15px] font-medium tracking-[0.08em] text-gold";

function slides(fromPrice?: { amount: string }): Slide[] {
  return [
    {
      key: "brand",
      label: "STOYKOVMED",
      Background: HeroStage,
      mobilePosition: "object-[78%_50%]",
      overlay: (
        <>
          <Jars placement="plinth" />
          <Jars placement="stage" />
        </>
      ),
      content: (Heading) => (
        <>
          <p className={eyebrowClass}>Д-р Мартин Стойков</p>
          <Heading className={cn(headingClass, "mt-3")}>Външен вид, който не изчезва с времето.</Heading>
          <p className={textClass}>
            Подходът на д-р Мартин Стойков: преглед, ежедневни навици и три хранителни добавки — Тяло, Кожа и
            Дълголетие.
            {fromPrice && <> От {formatMoney(fromPrice)} за 30 дни.</>}
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7 max-lg:[@media(max-height:760px)]:mt-6">
            <a href="#protocols" className={buttonVariants({ variant: "cta", size: "cta-sm" })}>
              Разгледайте продуктите
            </a>
            {/* On phones the booking link waits for the menu and the founder section, so the first screen holds. */}
            <Link
              to={paths.pregled}
              className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-white transition-colors duration-150 hover:text-gold max-sm:hidden"
            >
              Запазете час за преглед
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          {/* The line above is a general promise, so an authorised claim stands right under it (Reg. 1924/2006, art. 10(3)). */}
          <p className={claimClass}>
            Витамин А в DEFLAMAX допринася за поддържането на нормалното състояние на кожата.
          </p>
        </>
      ),
    },
    {
      key: "skin",
      label: skin.name,
      Background: HeroSkin,
      mobilePosition: "object-[95%_50%]",
      content: (Heading) => (
        <>
          <p className={eyebrowClass}>{skin.pillar}</p>
          <Heading className={cn(headingClass, "mt-3")}>{skin.descriptor}.</Heading>
          <p className={textClass}>
            {skin.name}, хранителна добавка. {skin.ingredients}.
          </p>
          <Link
            to={paths.product(skin.handle)}
            className={buttonVariants({ variant: "cta", size: "cta-sm", className: "mt-8" })}
          >
            Вижте {skin.name}
          </Link>
          <p className={claimClass}>{skin.claim}</p>
        </>
      ),
    },
    {
      key: "body",
      label: burn.name,
      Background: HeroBody,
      mobilePosition: "object-[96%_50%]",
      content: (Heading) => (
        <>
          <p className={eyebrowClass}>{burn.pillar}</p>
          <Heading className={cn(headingClass, "mt-3")}>За активни хора.</Heading>
          <p className={textClass}>
            {burn.name}, хранителна добавка {burn.descriptor.toLowerCase()}. {burn.dose},{" "}
            {burn.howTo.charAt(0).toLowerCase() + burn.howTo.slice(1)}
          </p>
          <Link
            to={paths.product(burn.handle)}
            className={buttonVariants({ variant: "cta", size: "cta-sm", className: "mt-8" })}
          >
            Вижте {burn.name}
          </Link>
        </>
      ),
    },
  ];
}

/**
 * The first screen: three full-bleed slides — the brand with the three jars, then SKIN PROTOCOL and BURN. A
 * scroll-snap track, so it swipes on phones and works without JavaScript; the arrows and dots move it once hydrated.
 * It never moves by itself. Only the first slide carries the page's H1.
 */
export function HeroCarousel({ fromPrice }: { fromPrice?: { amount: string } }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const items = slides(fromPrice);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root: element, threshold: 0.6 },
    );
    for (const slide of element.children) observer.observe(slide);
    return () => observer.disconnect();
  }, []);

  const go = (index: number) => {
    const element = track.current;
    if (!element) return;
    const target = (index + items.length) % items.length;
    element.scrollTo({ left: target * element.clientWidth, behavior: "smooth" });
  };

  return (
    <section aria-roledescription="carousel" aria-label="Представяне" className="relative bg-black text-white">
      <div
        ref={track}
        className="flex snap-x snap-mandatory scrollbar-none overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {items.map(({ key, label, Background, mobilePosition, overlay, content }, index) => (
          <div
            key={key}
            data-index={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} от ${items.length}: ${label}`}
            inert={index !== active ? true : undefined}
            className="relative flex min-h-[calc(100svh-4rem)] w-full shrink-0 snap-start items-start lg:min-h-[min(calc(100svh-4rem),56rem)] lg:items-start"
          >
            <Background
              alt=""
              // On phones the landscape photo is cropped to the screen's height, so it's drawn much wider than the screen.
              sizes="(min-width: 1024px) 100vw, 160vh"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : undefined}
              className={cn("absolute inset-0 size-full object-cover lg:object-center", mobilePosition)}
            />
            {/* Keeps the text legible over the photo: dark from the left on desktop, from the bottom on phones. */}
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-black from-55% via-black/65 via-68% to-black/0 lg:bg-linear-to-r lg:from-black/95 lg:from-0% lg:via-black/60 lg:via-45% lg:to-black/0"
            />
            {overlay}
            {/* The plinth and portraits dissolve into the black below instead of ending on a hard line. */}
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black to-transparent" />
            <div
              className={cn(
                CONTAINER,
                "relative pt-[33svh] pb-20 lg:pt-[max(6rem,17vh)] lg:pb-24 max-lg:[@media(max-height:760px)]:pt-[25svh] max-lg:[@media(max-height:760px)]:pb-16",
              )}
            >
              {content(index === 0 ? "h1" : "h2")}
            </div>
          </div>
        ))}
      </div>

      <div
        className={cn(CONTAINER, "pointer-events-none absolute inset-x-0 bottom-6 flex items-center justify-between")}
      >
        <div className="pointer-events-auto -ml-1.5 flex gap-1">
          {items.map(({ key, label }, index) => (
            <button
              key={key}
              type="button"
              onClick={() => go(index)}
              aria-label={`Слайд ${index + 1}: ${label}`}
              aria-current={index === active ? "true" : undefined}
              className="group flex h-11 items-center px-1.5"
            >
              <span
                className={cn(
                  "block h-0.5 transition-[width,background-color] duration-300",
                  index === active ? "w-10 bg-gold" : "w-6 bg-white/40 group-hover:bg-white/70",
                )}
              />
            </button>
          ))}
        </div>
        <div className="pointer-events-auto hidden gap-2 sm:flex">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Предишен слайд"
            className="flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Следващ слайд"
            className="flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
