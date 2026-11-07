import { storeFile } from "~/lib/images";
import { Eyebrow } from "./eyebrow";

// 3936×2624 in the store's Files, cropped square by Shopify's CDN. On desktop the crop keeps the diploma on the wall
// and the laptop he's looking at; on phones it moves right to centre on him.
const PORTRAIT = "Dr_Botox-3.jpg";
const crop = (left: number, width: number) =>
  `&crop=region&crop_left=${left}&crop_top=0&crop_width=${width}&crop_height=2624`;
const portrait = (cropParams: string, widths: number[]) =>
  widths.map((width) => `${storeFile(PORTRAIT, width)}${cropParams} ${width}w`).join(", ");

const STEPS = [
  { title: "Цел", text: "Всяка формула започва с конкретна роля в ежедневието ви." },
  { title: "Доза", text: "Количеството на всяка активна съставка е посочено на етикета." },
  { title: "Чистота", text: "Във формулата влиза само това, за което има причина да бъде там." },
  { title: "Прозрачност", text: "Активните съставки и начинът на прием са публикувани за всеки продукт." },
];

export function FounderSection() {
  return (
    <section id="founder" className="dark scroll-mt-14 bg-[#0b0b0b] text-white min-[900px]:scroll-mt-16">
      <div className="mx-auto grid max-w-300 gap-10 px-5 pt-12 min-[900px]:grid-cols-2 min-[900px]:items-center min-[900px]:gap-16 min-[900px]:pt-20">
        <picture>
          <source
            media="(min-width: 900px)"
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
            className="aspect-square w-full object-cover"
          />
        </picture>
        <div>
          <Eyebrow>Човекът зад STOYKOVMED</Eyebrow>
          <h2 className="text-[clamp(34px,4.2vw,56px)] leading-[1.05]">Д-р Мартин Стойков</h2>
          <p className="mt-3 text-[15px] font-medium text-gold">Пластичен хирург · основател и автор на формулите</p>
          <div className="mt-7 flex flex-col gap-4 text-[17px]/relaxed text-bone">
            <p>
              Израства в кабинета на своята майка, общопрактикуващ лекар. През 2019 г. открива науката за дълголетието и
              започва да гледа на здравето като на система от ежедневни навици.
            </p>
            <p>
              Като хирург работи с прецизност всеки ден. STOYKOVMED пренася този подход в хранителните добавки: ясна
              цел, подбрани съставки и нищо излишно.
            </p>
          </div>
          <blockquote className="mt-8 border-l-2 border-gold pl-6 font-serif text-[26px]/snug text-white">
            „Създадох формулите, които бих искал да имат моите близки.“
          </blockquote>
          {/* Stands in for his handwritten signature until we have a scan of it. */}
          <p aria-hidden className="mt-5 pl-6 font-serif text-3xl text-gold italic">
            Мартин Стойков
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-300 px-5 pt-10 pb-12 min-[900px]:pt-16 min-[900px]:pb-20">
        <h3 className="mb-6 font-sans text-[13px] font-semibold tracking-[0.14em] text-gold uppercase">
          Как създава всяка формула
        </h3>
        <ol className="grid gap-px bg-white/10 lg:grid-cols-4">
          {STEPS.map(({ title, text }, index) => (
            // On phones each step runs in as one paragraph; from lg up the title sits above its text.
            <li key={title} className="bg-[#0b0b0b] py-3.5 lg:px-6 lg:py-7 lg:first:pl-0">
              <p className="mr-2 inline-flex items-baseline gap-3 lg:mr-0 lg:mb-2 lg:flex">
                <span aria-hidden className="text-sm font-semibold text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[17px] font-semibold lg:text-lg">{title}</span>
              </p>
              <p className="inline text-[15px]/relaxed text-muted-foreground lg:block">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
