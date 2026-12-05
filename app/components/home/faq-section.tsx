import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { CONTAINER } from "~/lib/layout";
import { contact, paths } from "~/lib/paths";
import { SectionHeading } from "./section-heading";

const linkClass = "font-medium text-foreground underline underline-offset-4";

// Delivery and returns follow the shop's policies in the Shopify admin; the warnings follow the product pages.
const QUESTIONS: { question: string; answer: ReactNode }[] = [
  {
    question: "Колко струва доставката и кога ще пристигне?",
    answer: (
      <>
        Изпращаме със Speedy до 24 часа в работни дни, а пратката пристига за 1–3 работни дни. Доставката до офис струва
        3 €, до адрес — 5 €, а при поръчка над 100 € е безплатна. Доставяме и до 25 държави от ЕС.{" "}
        <Link to={paths.shipping} className={linkClass}>
          Условия за доставка
        </Link>
      </>
    ),
  },
  {
    question: "Как мога да платя?",
    answer: "С карта онлайн (Visa, Mastercard, Apple Pay) или в брой при доставка.",
  },
  {
    question: "Кой не бива да ги приема?",
    answer:
      "Не се препоръчват за деца и при бременност и кърмене. Ако приемате лекарства, например за разреждане на кръвта, или имате хронично заболяване или проблеми с жлъчката, консултирайте се с лекар преди прием. Ако ви предстои планова операция, спрете DEFLAMAX 7 дни преди нея. DEFLAMAX и SKIN PROTOCOL съдържат астаксантин, затова не ги приемайте в един и същ ден. BURN съдържа кофеин и екстракт от зелен чай: не го приемайте на гладно, нито в един ден с други продукти със зелен чай. Пълните предупреждения са на опаковката и в страницата на всеки продукт.",
  },
  {
    question: "Защо на опаковката пише DR. STOYKOV?",
    answer:
      "STOYKOVMED е марката, под която д-р Мартин Стойков създава своите формули. Опаковките от първите партиди носят името DR. STOYKOV — съставът е същият.",
  },
  {
    question: "Мога ли да върна поръчка?",
    answer: (
      <>
        Да, имате право да се откажете от покупката в 14-дневен срок от получаването ѝ.{" "}
        <Link to={paths.returns} className={linkClass}>
          Правила за връщане
        </Link>
      </>
    ),
  },
  {
    question: "Как да се свържа с вас?",
    answer: (
      <>
        Пишете ни на{" "}
        <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>
          {contact.email}
        </a>{" "}
        или се обадете на{" "}
        <a href={contact.phone.href} className={linkClass}>
          {contact.phone.label}
        </a>
        . Отговаряме в работни дни до 48 часа.
      </>
    ),
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-16 bg-background py-14 text-foreground min-[900px]:py-20">
      <div
        className={cn(
          CONTAINER,
          "min-[900px]:grid min-[900px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] min-[900px]:items-start min-[900px]:gap-16",
        )}
      >
        <SectionHeading title="Често задавани въпроси" className="min-[900px]:sticky min-[900px]:top-24" />
        <div className="max-w-200 border-t">
          {QUESTIONS.map(({ question, answer }) => (
            // Native disclosure: opens and closes without JavaScript.
            <details key={question} className="group border-b">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-open:rotate-180"
                />
              </summary>
              <p className="pb-6 text-[17px]/relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
