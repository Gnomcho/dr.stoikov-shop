import { storeFile } from "~/lib/images";
import { Eyebrow } from "./eyebrow";

const PORTRAIT = "Dr_Botox-3.jpg";

export function FounderSection() {
  return (
    <section id="founder" className="dark scroll-mt-32 overflow-hidden bg-[#0b0b0b] text-white">
      <div className="mx-auto grid max-w-350 items-stretch min-[900px]:min-h-160 min-[900px]:grid-cols-2">
        <div className="relative h-90 overflow-hidden min-[900px]:h-auto">
          <img
            src={storeFile(PORTRAIT, 1200)}
            srcSet={`${storeFile(PORTRAIT, 800)} 800w, ${storeFile(PORTRAIT, 1200)} 1200w`}
            sizes="(min-width: 900px) 50vw, 100vw"
            alt="Д-р Мартин Стойков в кабинета си"
            loading="lazy"
            className="block size-full object-cover object-[70%_center]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-b from-transparent from-50% to-[#0b0b0b] min-[900px]:bg-linear-to-r min-[900px]:from-60%"
          />
        </div>
        <div className="flex flex-col justify-center px-6 pt-8 pb-16 min-[900px]:py-20 min-[900px]:pr-16 min-[900px]:pl-12">
          <Eyebrow className="tracking-[3px]">Човекът зад STOYKOVMED</Eyebrow>
          <h2 className="mb-2 text-[clamp(30px,4vw,48px)] leading-[1.1] font-normal">Д-р Мартин Стойков</h2>
          <p className="mb-8 text-[11px] tracking-[2px] text-muted-foreground uppercase">
            Пластичен хирург · Основател и автор на формулите
          </p>
          <div className="mb-8 flex flex-col gap-4 text-base leading-[1.8] font-light text-[#c4c4c4]">
            <p>
              Израства в кабинета на своята майка — общопрактикуващ лекар. Там за първи път вижда парадокса на
              съвременната медицина: лекуват се симптомите, а не причините.
            </p>
            <p>
              През 2019 г. открива науката за дълголетието и започва да гледа на здравето като на система, която започва
              от клетката.
            </p>
            <p>
              Като пластичен хирург всеки ден вижда отвътре как тъканите се възстановяват. STOYKOVMED е начинът този
              поглед да стане ежедневна грижа: формули с ясна цел, точни съставки и нищо излишно.
            </p>
          </div>
          <blockquote className="mb-6 border-l-2 border-gold pl-6 text-xl/snug text-white italic">
            „Истинската младост започва от клетката.“
          </blockquote>
          {/* Stands in for his handwritten signature until we have a scan of it. */}
          <p aria-hidden className="font-serif text-3xl text-gold italic">
            Мартин Стойков
          </p>
        </div>
      </div>
    </section>
  );
}
