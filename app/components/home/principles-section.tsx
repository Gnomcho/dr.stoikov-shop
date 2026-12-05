import { cn } from "cn";
import { Crosshair, Eye, Scale, Sparkles } from "lucide-react";
import { CONTAINER } from "~/lib/layout";
import { SectionHeading } from "./section-heading";

const PRINCIPLES = [
  { Icon: Crosshair, title: "Цел", text: "Всяка формула започва с конкретна роля в ежедневието ви." },
  { Icon: Scale, title: "Доза", text: "Количеството на всяка активна съставка е посочено на етикета." },
  { Icon: Sparkles, title: "Чистота", text: "Във формулата влиза само това, за което има причина да бъде там." },
  { Icon: Eye, title: "Прозрачност", text: "Активните съставки и начинът на прием са публикувани за всеки продукт." },
];

/** How д-р Стойков builds every formula: four principles, not a sequence, so they carry no numbers. */
export function PrinciplesSection() {
  return (
    <section
      aria-labelledby="principles-heading"
      className="border-y border-gold/20 bg-[#0b0b0b] py-16 min-[900px]:py-24"
    >
      <div className={CONTAINER}>
        <SectionHeading
          id="principles-heading"
          title="Защо STOYKOVMED"
          intro="Четири правила, по които д-р Стойков създава всяка формула."
        />
        <ul className="grid gap-px bg-gold/15 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(({ Icon, title, text }) => (
            <li
              key={title}
              className={cn(
                "grid grid-cols-[2rem_1fr] gap-x-4 bg-[#0b0b0b] py-6 sm:flex sm:flex-col sm:px-6 sm:py-8 sm:odd:pl-0 lg:py-10 lg:first:pl-0! lg:odd:pl-6",
              )}
            >
              <Icon aria-hidden strokeWidth={1.25} className="row-span-2 mt-1 size-7 text-gold sm:size-8" />
              <h3 className="text-[26px] leading-none sm:mt-6 sm:text-[28px]">{title}</h3>
              <p className="mt-2 text-[15px]/relaxed text-muted-foreground sm:mt-3">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
