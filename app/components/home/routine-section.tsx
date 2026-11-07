import { ArrowRight } from "lucide-react";
import { PROTOCOLS } from "~/lib/protocols";
import { Eyebrow } from "./eyebrow";

/** How each protocol is taken, as on its label and product page. */
export function RoutineSection() {
  return (
    <section
      id="routine"
      className="dark scroll-mt-14 bg-[radial-gradient(circle_at_top_left,#1a160e_0%,#000_60%)] py-12 text-white min-[900px]:scroll-mt-16 min-[900px]:py-20"
    >
      <div className="mx-auto grid max-w-300 gap-10 px-5 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <Eyebrow>Протокол, не хапче</Eyebrow>
          <h2 className="text-[clamp(34px,4.2vw,56px)] leading-[1.05]">Как се приемат</h2>
          <p className="mt-5 text-[17px]/relaxed text-muted-foreground">
            Всяка опаковка съдържа 30 дневни дози. Приемайте ги всеки ден, по едно и също време. Не превишавайте
            препоръчителната дневна доза.
          </p>
          <a
            href="#protocols"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-gold hover:underline"
          >
            Изберете своя протокол
            <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
        <ul className="border-t border-gold/25">
          {PROTOCOLS.map(({ key, name, dose, howTo }) => (
            <li
              key={key}
              className="grid gap-x-8 gap-y-1 border-b border-gold/25 py-5 sm:grid-cols-[8.5rem_12.5rem_1fr] sm:items-baseline"
            >
              <p className="font-sans text-[13px] font-semibold tracking-[0.14em] text-gold uppercase">{name}</p>
              <p className="font-serif text-[26px]/tight whitespace-nowrap">{dose}</p>
              <p className="text-[15px]/relaxed text-bone">{howTo}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
