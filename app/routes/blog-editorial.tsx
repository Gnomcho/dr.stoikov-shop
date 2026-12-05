import { cn } from "cn";
import { Link } from "react-router";
import { CONTAINER } from "~/lib/layout";
import { pageTitle } from "~/lib/meta";
import { organizationJsonLd, SHARED_SOCIAL_META } from "~/lib/organization";
import { contact, paths } from "~/lib/paths";
import type { Route } from "./+types/blog-editorial";

const TITLE = "Как пишем статиите";
const DESCRIPTION =
  "Кой пише статиите в блога на STOYKOVMED, как проверяваме всеки факт по първоизточници, какво не твърдим и как да ни съобщите за грешка.";

export function loader({ request }: Route.LoaderArgs) {
  return { origin: new URL(request.url).origin };
}

export function meta({ data }: Route.MetaArgs) {
  const origin = data?.origin ?? "";
  const url = `${origin}${paths.editorial}`;
  return [
    { title: pageTitle(TITLE) },
    { name: "description", content: DESCRIPTION },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    ...SHARED_SOCIAL_META,
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          organizationJsonLd(origin),
          {
            "@type": "WebPage",
            "@id": url,
            name: TITLE,
            description: DESCRIPTION,
            url,
            inLanguage: "bg",
            publisher: { "@id": `${origin}/#organization` },
          },
        ],
      },
    },
  ];
}

// Every statement here must stay true: update it when the process changes, e.g. once a doctor reviews the articles.
const SECTIONS = [
  {
    title: "Кой ги пише",
    body: [
      "Статиите се пишат от редакционния екип на STOYKOVMED, марката за хранителни добавки на „Стойковмед“ ЕООД, основана от д-р Мартин Стойков.",
      "Когато статия е прегледана от лекар, името му и датата на прегледа се показват под заглавието ѝ.",
    ],
  },
  {
    title: "Как ги пишем и проверяваме",
    body: [
      "Черновите се подготвят с помощта на инструменти с изкуствен интелект. Всяко число, доза и твърдение се проверява по първоизточник: становища на Европейския орган за безопасност на храните (EFSA), монографии на Европейската агенция по лекарствата (EMA), регламенти на ЕС в EUR-Lex, систематични прегледи и мета-анализи в PubMed.",
      "Източниците са посочени в края на всяка статия, а най-важните са свързани и в самия текст. Отбелязваме и колко силни са доказателствата: едно проучване не е равно на мета-анализ.",
    ],
  },
  {
    title: "Какво не твърдим",
    body: [
      "Хранителните добавки не са лекарства. Не обещаваме резултати и не пишем, че съставка или продукт лекува или предотвратява заболяване.",
      "За витамините и минералите използваме само здравните претенции, разрешени в ЕС, с дословния им текст от Регламент (ЕС) № 432/2012. За останалите съставки, сред тях растителните, колагенът и хиалуроновата киселина, в ЕС няма разрешени претенции и го казваме изрично в съответните статии.",
    ],
  },
  {
    title: "Конфликт на интереси",
    body: [
      "STOYKOVMED продава хранителни добавки. Когато статия описва съставка, която се съдържа в наш продукт, го казваме открито, заедно с количеството, когато е публикувано, и с предупрежденията за продукта. Статиите не препращат към продукт, за който в ЕС няма разрешена здравна претенция.",
    ],
  },
  {
    title: "Актуализации и корекции",
    body: [
      "Преглеждаме статиите, когато се появят нови становища, регламенти или важни изследвания. Датата на последната проверка е под заглавието на всяка статия.",
    ],
  },
];

export default function BlogEditorial() {
  return (
    <div className="bg-background text-foreground">
      <div className={cn(CONTAINER, "py-12 min-[900px]:py-20")}>
        <nav aria-label="Навигационна пътека" className="mb-8 text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-x-2">
            <li>
              <Link to={paths.home} className="hover:text-brand">
                Начало
              </Link>
              <span aria-hidden> /</span>
            </li>
            <li>
              <Link to={paths.blog} className="hover:text-brand">
                Блог
              </Link>
              <span aria-hidden> /</span>
            </li>
            <li aria-current="page" className="text-foreground">
              {TITLE}
            </li>
          </ol>
        </nav>
        <h1 className="max-w-200 text-[clamp(38px,5vw,60px)] leading-[1.04] tracking-[-0.01em]">{TITLE}</h1>
        <p className="mt-5 max-w-170 text-[17px]/relaxed text-muted-foreground min-[900px]:text-lg/relaxed">
          {DESCRIPTION}
        </p>

        <div className="article-body mt-10 max-w-170">
          {SECTIONS.map(({ title, body }) => (
            <section key={title}>
              <h2>{title}</h2>
              {body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <h2>Открихте грешка?</h2>
          <p>
            Пишете ни на <a href={`mailto:${contact.email}`}>{contact.email}</a> с линк към статията и източника си.
            Поправяме потвърдените грешки и обновяваме датата на проверка.
          </p>
        </div>
      </div>
    </div>
  );
}
