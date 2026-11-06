import { buttonVariants } from "~/components/ui/button";
import { SectionHeading } from "./section-heading";

const STAGES = [
  {
    days: "Ден 1–30",
    title: "Ритуал",
    text: "Приемайте препоръчителната дневна доза всеки ден, по едно и също време.",
  },
  {
    days: "Ден 31–60",
    title: "Постоянство",
    text: "Редовността е по-важна от количеството. Не превишавайте препоръчителната дневна доза.",
  },
  {
    days: "Ден 61–90",
    title: "Пълен курс",
    text: "Препоръчваме курс от 3 месеца, след който да оцените как се чувствате.",
  },
];

export function RoutineSection() {
  return (
    <section className="dark bg-[radial-gradient(circle_at_top,#1a160e_0%,#000_65%)] py-20 text-white min-[900px]:py-28">
      <div className="mx-auto max-w-300 px-5">
        <SectionHeading
          eyebrow="Протокол, не хапче"
          title="Резултатът идва с постоянството."
          intro="Хранителните добавки не действат за една нощ. Затова всяка формула е създадена като курс с ясен ритъм."
        />
        <div className="relative mb-14">
          {/* The timeline joining the three dots on desktop. */}
          <div
            aria-hidden
            className="absolute inset-x-[16%] top-2 hidden h-px bg-linear-to-r from-gold/0 via-gold/60 to-gold/0 min-[900px]:block"
          />
          <ol className="grid gap-10 min-[900px]:grid-cols-3 min-[900px]:gap-8">
            {STAGES.map(({ days, title, text }) => (
              <li key={days} className="relative text-center">
                <span aria-hidden className="mx-auto mb-6 block size-4 rounded-full border-2 border-gold bg-black" />
                <p className="mb-2 font-sans text-xs tracking-[2px] text-gold uppercase">{days}</p>
                <h3 className="mb-3 text-2xl">{title}</h3>
                <p className="mx-auto max-w-75 text-sm/relaxed font-light text-[#bbb]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="text-center">
          <a href="#protocols" className={buttonVariants({ variant: "cta", size: "cta-sm" })}>
            Изберете своя протокол
          </a>
          <p className="mx-auto mt-8 max-w-160 text-xs/relaxed text-muted-foreground">
            Резултатите са индивидуални. Хранителните добавки не заместват разнообразното и балансирано хранене и
            здравословния начин на живот. Да се съхраняват на място, недостъпно за деца.
          </p>
        </div>
      </div>
    </section>
  );
}
