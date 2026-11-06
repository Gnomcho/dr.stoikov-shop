import { Link } from "react-router";
import { buttonVariants } from "~/components/ui/button";
import { paths } from "~/lib/paths";
import { SectionHeading } from "./section-heading";

// Amounts per daily dose go here once the label figures are confirmed.
const INGREDIENTS = [
  { name: "Куркума", detail: "Curcuma longa · 95% куркуминоиди" },
  { name: "Босвелия", detail: "Boswellia serrata · 65% босвелиеви киселини" },
  { name: "Кверцетин", detail: "Кверцетин дихидрат" },
  { name: "Ресвератрол", detail: "trans-Ресвератрол · 98%" },
  { name: "Астаксантин", detail: "От микроводорасли Haematococcus pluvialis" },
  { name: "Ехинацея", detail: "Echinacea purpurea" },
  { name: "Левзея", detail: "Маралов корен · Rhaponticum carthamoides" },
  { name: "Витамин А", detail: "Ретинол" },
  { name: "Витамин B2", detail: "Рибофлавин" },
];

// Authorised EU health claims, worded as on the product page. They belong to the vitamins, not the botanicals.
const CLAIMS = [
  "Витамин А допринася за нормалната функция на имунната система.",
  "Витамин А допринася за поддържането на нормална кожа.",
  "Рибофлавинът (витамин B2) допринася за защитата на клетките от оксидативен стрес.",
];

export function FormulaSection() {
  return (
    <section className="dark bg-[#080808] py-20 text-white min-[900px]:py-28">
      <div className="mx-auto max-w-300 px-5">
        <SectionHeading
          eyebrow="Отворена формула"
          title="Какво има в DEFLAMAX"
          intro="9 активни съставки. Без скрити смеси и без съставки „за етикета“."
        />
        <ul className="mb-14 grid gap-px bg-white/10 min-[600px]:grid-cols-2 min-[900px]:grid-cols-3">
          {INGREDIENTS.map(({ name, detail }) => (
            <li key={name} className="bg-[#080808] px-1 py-4 min-[600px]:px-7 min-[600px]:py-6">
              <h3 className="mb-1 text-sm font-semibold tracking-[1.5px] text-gold uppercase">{name}</h3>
              <p className="text-sm text-muted-foreground italic">{detail}</p>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-200 border border-gold/25 bg-gold/5 px-7 py-8">
          <ul className="mb-5 flex flex-col gap-2 text-base/relaxed">
            {CLAIMS.map((claim) => (
              <li key={claim}>{claim}</li>
            ))}
          </ul>
          <p className="text-xs/relaxed text-muted-foreground">
            DEFLAMAX е хранителна добавка и не замества разнообразното и балансирано хранене и здравословния начин на
            живот. Не превишавайте препоръчителната дневна доза.
          </p>
        </div>
        <div className="mt-12 text-center">
          <Link to={paths.deflamax} className={buttonVariants({ variant: "gold-outline", size: "cta-sm" })}>
            Вижте DEFLAMAX
          </Link>
        </div>
      </div>
    </section>
  );
}
