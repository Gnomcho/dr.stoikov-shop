import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { storeFile } from "~/lib/images";
import { CONTAINER } from "~/lib/layout";
import { paths } from "~/lib/paths";

// 3936×2624 in the store's Files, cropped square by Shopify's CDN. On desktop the crop keeps the diploma on the wall
// and the laptop he's looking at; on phones it moves right to centre on him.
export const PORTRAIT = "Dr_Botox-3.jpg";
export const crop = (left: number, width: number) =>
  `&crop=region&crop_left=${left}&crop_top=0&crop_width=${width}&crop_height=2624`;
export const portrait = (cropParams: string, widths: number[]) =>
  widths.map((width) => `${storeFile(PORTRAIT, width)}${cropParams} ${width}w`).join(", ");

export function FounderSection() {
  return (
    <section id="founder" className="dark scroll-mt-16 border-y border-gold/20 bg-[#0b0b0b] text-white">
      <div
        className={cn(
          CONTAINER,
          // Side by side from tablets up, so the portrait doesn't fill the screen before the story starts.
          "grid gap-10 py-14 min-[900px]:gap-16 min-[900px]:py-20 md:grid-cols-[0.8fr_1fr] md:items-center md:gap-8",
        )}
      >
        {/* A daylight photo on a dark page: toned warmer and darker, with a fade into the background at the foot. */}
        <picture className="relative block overflow-hidden border border-gold/20 after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_at_45%_35%,transparent_45%,rgb(11_11_11/0.75)_100%)]">
          <source
            media="(min-width: 768px)"
            srcSet={portrait(crop(800, 2624), [600, 900, 1200])}
            sizes="(min-width: 1200px) 568px, 46vw"
          />
          <img
            src={`${storeFile(PORTRAIT, 800)}${crop(1000, 2624)}`}
            srcSet={portrait(crop(1000, 2624), [400, 600, 800, 1200, 1600])}
            sizes="calc(100vw - 40px)"
            width={2624}
            height={2624}
            alt="Д-р Мартин Стойков в кабинета си"
            loading="lazy"
            decoding="async"
            className="aspect-4/5 w-full object-cover object-[42%_30%] brightness-[0.8] contrast-[1.08] saturate-[0.5] sepia-[0.18]"
          />
        </picture>
        <div>
          <h2 className="text-[clamp(34px,4.2vw,56px)] leading-[1.05]">Д-р Мартин Стойков</h2>
          <p className="mt-3 text-[15px] font-medium tracking-[0.06em] text-gold">
            Лекар, основател и автор на формулите
          </p>
          <div className="mt-7 flex flex-col gap-4 text-[17px]/relaxed text-bone">
            <p>
              Израства в кабинета на своята майка, общопрактикуващ лекар. През 2019 г. открива науката за дълголетието и
              започва да гледа на здравето като на система от ежедневни навици.
            </p>
            <p>
              Като лекар работи с прецизност всеки ден. STOYKOVMED пренася този подход в хранителните добавки: ясна цел,
              подбрани съставки и нищо излишно.
            </p>
          </div>
          <blockquote className="mt-8 border-l-2 border-gold/60 pl-6 font-serif text-[26px]/snug text-white">
            „Създадох формулите, които бих искал да имат моите близки.“
          </blockquote>
          {/* Stands in for his handwritten signature until we have a scan of it. */}
          <p aria-hidden className="mt-4 pl-6 font-serif text-2xl text-gold/85 italic">
            Мартин Стойков
          </p>
          <Link
            to={paths.pregled}
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-white underline-offset-4 hover:underline"
          >
            Запазете час за преглед
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
