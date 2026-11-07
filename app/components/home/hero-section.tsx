import { cn } from "cn";
import { ArrowRight, Banknote, Package, RotateCcw, Truck } from "lucide-react";
import { buttonVariants } from "~/components/ui/button";
import { PROTOCOLS } from "~/lib/protocols";

// The first two repeat the line under the call to action, which phones show instead.
const PROOF = [
  { icon: Truck, text: "Доставка за 1–3 работни дни", desktopOnly: true },
  { icon: Banknote, text: "Плащане при доставка или с карта", desktopOnly: true },
  { icon: Package, text: "Speedy — до офис или адрес" },
  { icon: RotateCcw, text: "14 дни право на отказ" },
];

const [deflamax, skinProtocol, burn] = PROTOCOLS;

/** The three jars as one still life: DEFLAMAX in front, the other two a step behind, on a gold-lit floor. */
function JarStill() {
  const reflection = "[-webkit-box-reflect:below_0_linear-gradient(transparent_82%,rgb(255_255_255/0.14))]";
  return (
    <div className="relative mx-auto flex h-56 w-full max-w-100 items-end justify-center lg:h-100 lg:max-w-130">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-gold/45 to-transparent"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 h-24 w-[90%] -translate-x-1/2 bg-[radial-gradient(50%_100%_at_50%_100%,rgb(197_160_89/0.22),transparent_70%)]"
      />
      <skinProtocol.Jar
        alt=""
        loading="eager"
        sizes="(min-width: 1024px) 150px, 95px"
        className={`relative z-0 -mr-2 h-[70%] w-auto ${reflection} lg:-mr-3`}
      />
      <deflamax.Jar
        alt="DEFLAMAX, SKIN PROTOCOL и BURN"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 190px, 120px"
        className={`relative z-10 h-[84%] w-auto ${reflection}`}
      />
      <burn.Jar
        alt=""
        loading="eager"
        sizes="(min-width: 1024px) 150px, 95px"
        className={`relative z-0 -ml-2 h-[70%] w-auto ${reflection} lg:-ml-3`}
      />
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="dark relative overflow-hidden bg-black text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_78%_62%,rgb(197_160_89/0.13),transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-360 items-center gap-8 px-5 py-8 lg:min-h-145 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:px-10 lg:py-14">
        <div className="text-center lg:text-left">
          <h1>
            <span className="mb-5 block font-sans text-[13px] font-semibold tracking-[0.14em] text-gold uppercase">
              Хранителни добавки · STOYKOVMED
            </span>
            <span className="block text-[clamp(50px,7vw,96px)] leading-[0.98] tracking-[-0.015em]">
              Прецизност <em className="text-gold">отвътре.</em>
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-135 text-[17px]/relaxed text-bone lg:mx-0 lg:text-xl/relaxed">
            Три формули, създадени от пластичния хирург д-р Мартин Стойков — с ясна цел, подбрани съставки и нищо
            излишно.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-7 lg:justify-start">
            <a href="#protocols" className={buttonVariants({ variant: "cta", size: "cta-sm" })}>
              Разгледайте протоколите
            </a>
            <a
              href="#founder"
              className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-white transition-colors hover:text-gold"
            >
              Историята на д-р Стойков
              <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>
          <p className="mt-5 text-sm text-bone lg:hidden">Доставка 1–3 работни дни · Плащане при доставка</p>
        </div>
        <JarStill />
      </div>

      <ul
        aria-label="Доставка и плащане"
        className="relative mx-auto grid max-w-360 grid-cols-2 gap-x-5 gap-y-4 border-t border-white/10 px-5 py-6 lg:grid-cols-4 lg:px-10"
      >
        {PROOF.map(({ icon: Icon, text, desktopOnly }) => (
          <li
            key={text}
            className={cn(
              "flex items-center gap-3 text-sm/snug text-bone lg:text-[15px]",
              desktopOnly && "max-lg:hidden",
            )}
          >
            <Icon aria-hidden className="size-5 shrink-0 text-gold" strokeWidth={1.5} />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
