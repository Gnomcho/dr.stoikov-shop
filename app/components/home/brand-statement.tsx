import Berberine from "@assets/images/blog/berberin.jpg?widths=480;800;1200&optimized";
import Astaxanthin from "@assets/images/home/ingredient-astaxanthin.jpg?widths=480;800;1200&optimized";
import Collagen from "@assets/images/home/ingredient-collagen.jpg?widths=480;800;1200&optimized";
import { cn } from "cn";
import { CONTAINER } from "~/lib/layout";

const PHOTOS = [
  { Photo: Berberine, caption: "Берберин" },
  { Photo: Collagen, caption: "Колаген" },
  { Photo: Astaxanthin, caption: "Астаксантин" },
];

/** The brand idea in a sentence, its story in two short paragraphs, and three of the ingredients behind it. */
export function BrandStatement() {
  return (
    <section aria-labelledby="statement-heading" className="bg-black py-16 text-white min-[900px]:py-24">
      <div className={cn(CONTAINER, "grid gap-10 min-[900px]:grid-cols-[1fr_1.1fr] min-[900px]:gap-16")}>
        <h2
          id="statement-heading"
          className="text-[clamp(40px,5.4vw,72px)] leading-[1.02] tracking-[-0.02em] text-balance text-gold"
        >
          Прецизност отвътре.
        </h2>
        <div className="flex flex-col gap-4 text-[17px]/relaxed text-bone min-[900px]:pt-3 min-[900px]:text-lg/relaxed">
          <p>
            STOYKOVMED е марка хранителни добавки, създадени от д-р Мартин Стойков с прецизността, с която работи като
            лекар.
          </p>
          <p>
            Всяка формула има ясна роля в ежедневието, всяка съставка — посочено количество. Нищо скрито и нищо излишно.
          </p>
        </div>
      </div>
      <ul className={cn(CONTAINER, "mt-12 grid grid-cols-3 gap-2 min-[900px]:mt-16 min-[900px]:gap-6")}>
        {PHOTOS.map(({ Photo, caption }) => (
          <li key={caption}>
            <figure>
              <div className="aspect-4/5 overflow-hidden bg-[#111] ring-1 ring-white/10 ring-inset">
                <Photo alt="" sizes="(min-width: 1200px) 370px, 32vw" className="size-full object-cover" />
              </div>
              <figcaption className="mt-3 text-[11px] tracking-[0.08em] text-gold/80 uppercase sm:text-[13px] sm:tracking-[0.12em]">
                {caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
