import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import { crop, PORTRAIT, portrait } from "~/components/home/founder-section";
import { buttonVariants } from "~/components/ui/button";
import { storeFile } from "~/lib/images";
import { CONTAINER } from "~/lib/layout";
import { pageTitle } from "~/lib/meta";
import { SHARED_SOCIAL_META } from "~/lib/organization";
import type { Route } from "./+types/pregled";

const TITLE = "Преглед при д-р Мартин Стойков";
const DESCRIPTION = "Запазете час за преглед при д-р Мартин Стойков в Superdoc или за онлайн консултация в Healee.";

/**
 * The two ways to book, both on the platforms he uses. Only what's verified: no address, phones, hours, prices or list of
 * services until the clinic details are confirmed, and nothing that ties an examination to the shop's products.
 */
const BOOKING = [
  {
    title: "В кабинета",
    text: "Изберете свободен час в профила на д-р Стойков в Superdoc.",
    href: "https://superdoc.bg/lekar/martin-stoykov",
    action: "Запазете час в Superdoc",
  },
  {
    title: "Онлайн консултация",
    text: "Консултацията се провежда онлайн, през платформата Healee.",
    href: "https://www.healee.com/bg/274533",
    action: "Запазете онлайн консултация",
  },
];

export function loader({ request }: Route.LoaderArgs) {
  return { origin: new URL(request.url).origin };
}

export function meta({ data }: Route.MetaArgs) {
  return [
    { title: pageTitle(TITLE) },
    { name: "description", content: DESCRIPTION },
    { tagName: "link", rel: "canonical", href: `${data?.origin ?? ""}/pregled` },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    ...SHARED_SOCIAL_META,
  ];
}

export default function Pregled() {
  return (
    <div className="bg-background text-foreground">
      {/* From 900px his photograph stands beside the page; on phones and tablets the booking comes straight after the title. */}
      <div
        className={cn(
          CONTAINER,
          "grid gap-10 py-12 min-[900px]:grid-cols-[minmax(0,1fr)_22rem] min-[900px]:gap-x-14 min-[900px]:gap-y-12 min-[900px]:py-20",
        )}
      >
        <div>
          <h1 className="max-w-200 text-[clamp(38px,5vw,64px)] leading-[1.02] tracking-[-0.01em] text-balance">
            {/* „д-р“ has a hyphen a line may break at, so it stays with the name; the surname may wrap at 320px. */}
            Преглед при <span className="whitespace-nowrap">д-р Мартин</span> Стойков
          </h1>
          <p className="mt-5 max-w-170 text-[17px]/relaxed text-muted-foreground">
            Запазете час за преглед в кабинета или за онлайн консултация.
          </p>
        </div>

        {/* The same photograph as on the home page, cropped 4:5 around him. */}
        <img
          src={`${storeFile(PORTRAIT, 800)}${crop(1262, 2099)}`}
          srcSet={portrait(crop(1262, 2099), [400, 800])}
          sizes="352px"
          width={2099}
          height={2624}
          alt="Д-р Мартин Стойков"
          // Lazy, so phones, where it isn't shown, never download it.
          loading="lazy"
          decoding="async"
          className="aspect-4/5 w-full object-cover max-[899px]:hidden min-[900px]:col-start-2 min-[900px]:row-span-2 min-[900px]:row-start-1"
        />

        <div>
          <ul className="grid gap-10 min-[900px]:max-w-170">
            {BOOKING.map(({ title, text, href, action }) => (
              <li key={href} className="border-t-2 border-t-gold pt-6">
                <h2 className="text-[34px] leading-none min-[900px]:text-[40px]">{title}</h2>
                <p className="mt-4 text-[17px]/relaxed">{text}</p>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className={buttonVariants({ variant: "ink", size: "cta-sm", className: "mt-6 gap-2" })}
                >
                  {action}
                  <span className="sr-only"> (отваря се в нов прозорец)</span>
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-12 max-w-170 text-sm/relaxed text-muted-foreground">
            Прегледът не е свързан с покупка на продукти от магазина.
          </p>
        </div>
      </div>
    </div>
  );
}
