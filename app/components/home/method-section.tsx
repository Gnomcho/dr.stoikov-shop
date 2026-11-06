import { SectionHeading } from "./section-heading";

const STEPS = [
  {
    title: "Цел",
    text: "Всяка формула започва с ясен въпрос: каква роля ще има в ежедневието ви.",
  },
  {
    title: "Доза",
    text: "Всяка съставка е включена в точно определено количество, а не заради звучното си име.",
  },
  {
    title: "Чистота",
    text: "Във формулата влиза само това, за което има причина да бъде там.",
  },
  {
    title: "Прозрачност",
    text: "Публикуваме пълния състав на всеки продукт — съставка по съставка.",
  },
];

export function MethodSection() {
  return (
    <section className="dark bg-black py-20 text-white min-[900px]:py-28">
      <div className="mx-auto max-w-300 px-5">
        <SectionHeading
          eyebrow="Методът"
          title="Как създаваме всяка формула"
          intro="Така, както работи хирург: с ясна цел, точни мерки и нищо излишно."
        />
        <ol className="grid gap-px bg-white/10 min-[600px]:grid-cols-2 min-[1000px]:grid-cols-4">
          {STEPS.map(({ title, text }, index) => (
            <li key={title} className="bg-black px-1 py-6 min-[600px]:px-7 min-[600px]:py-9">
              <span aria-hidden className="mb-3 block font-sans text-sm tracking-[2px] text-gold min-[600px]:mb-6">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-3 text-xl tracking-[1px]">{title}</h3>
              <p className="text-sm/relaxed font-light text-[#aaa]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
