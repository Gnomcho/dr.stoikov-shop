import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { paths } from "~/lib/paths";
import { SectionHeading } from "./section-heading";

const QUESTIONS: { question: string; answer: ReactNode }[] = [
  {
    question: "Как се приемат протоколите?",
    answer:
      "Следвайте препоръчителния прием, посочен на опаковката и в страницата на всеки продукт. Не превишавайте препоръчителната дневна доза.",
  },
  {
    question: "Кога да очаквам резултат?",
    answer:
      "Хранителните добавки действат като част от режима, а не за една нощ. Препоръчваме пълен курс от 3 месеца. Резултатите са индивидуални.",
  },
  {
    question: "Кой не бива да ги приема?",
    answer:
      "Не са предназначени за деца и не се препоръчват при бременност и кърмене. Ако приемате лекарства, например антикоагуланти, или имате хронично или автоимунно заболяване, консултирайте се с лекар преди прием. Вижте и указанията на опаковката.",
  },
  {
    question: "Как и кога ще получа поръчката си?",
    answer:
      "Поръчките се обработват до 24 часа и пристигат за 1–3 работни дни с Еконт или Спиди — до офис или до адрес. Плащате с карта онлайн или в брой при доставка. Доставката е безплатна за поръчки над 100 €.",
  },
  {
    question: "Мога ли да върна поръчка?",
    answer: (
      <>
        Да, имате право да се откажете от поръчката в 14-дневен срок. Условията и изключенията са описани в{" "}
        <Link to={paths.terms} className="text-gold underline underline-offset-4">
          Общите условия
        </Link>
        .
      </>
    ),
  },
  {
    question: "Кой стои зад STOYKOVMED?",
    answer: "STOYKOVMED е марка на „Стойковмед“ ЕООД. Формулите са създадени от пластичния хирург д-р Мартин Стойков.",
  },
];

export function FaqSection() {
  return (
    <section className="dark border-t border-white/5 bg-[#0b0b0b] py-20 text-white min-[900px]:py-28">
      <div className="mx-auto max-w-200 px-5">
        <SectionHeading eyebrow="Въпроси" title="Често задавани въпроси" />
        <div className="border-t border-white/10">
          {QUESTIONS.map(({ question, answer }) => (
            // Native disclosure: opens and closes without JavaScript.
            <details key={question} className="group border-b border-white/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="pb-6 text-base/relaxed font-light text-[#bbb]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
