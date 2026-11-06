import { buttonVariants } from "~/components/ui/button";
import { storeFile } from "~/lib/images";

const HERO_IMAGE = "product-hero.png";
const HERO_WIDTHS = [800, 1200, 2000];

export function HeroSection() {
  return (
    <section className="dark relative overflow-hidden bg-black text-white">
      <div className="relative z-10 mx-auto flex max-w-350 items-center px-5 pt-14 pb-6 lg:min-h-[78vh] lg:px-10 lg:py-24">
        <div className="mx-auto max-w-160 animate-in text-center duration-700 slide-in-from-bottom-5 fade-in lg:mx-0 lg:text-left">
          <p className="mb-6 text-[11px] font-semibold tracking-[3px] text-gold uppercase sm:text-xs">
            STOYKOVMED · Формулирано от д-р Мартин Стойков
          </p>
          <h1 className="mb-7 text-[clamp(46px,7vw,92px)] leading-[0.95] font-normal tracking-[-0.02em]">
            Прецизност <span className="text-gold italic">отвътре.</span>
          </h1>
          <p className="mx-auto mb-10 max-w-135 text-[clamp(17px,1.4vw,20px)] leading-relaxed font-light text-[#e0e0e0] lg:mx-0">
            Хранителни добавки, формулирани от пластичния хирург д-р Мартин Стойков — с ясна цел, подбрани съставки и
            нищо излишно.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#protocols" className={buttonVariants({ variant: "cta", size: "cta-sm" })}>
              Разгледайте протоколите
            </a>
            <a href="#founder" className={buttonVariants({ variant: "gold-outline", size: "cta-sm" })}>
              Историята на д-р Стойков
            </a>
          </div>
        </div>
      </div>

      {/* Under the text on mobile, so nothing overlaps; behind it on desktop. */}
      <img
        src={storeFile(HERO_IMAGE, 1200)}
        srcSet={HERO_WIDTHS.map((width) => `${storeFile(HERO_IMAGE, width)} ${width}w`).join(", ")}
        sizes="100vw"
        width={2000}
        height={1417}
        alt=""
        fetchPriority="high"
        className="block h-auto w-full lg:absolute lg:inset-0 lg:size-full lg:object-cover lg:object-[65%_center]"
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-linear-to-r from-black via-black/70 to-transparent lg:block"
      />
    </section>
  );
}
