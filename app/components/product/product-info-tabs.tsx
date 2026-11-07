import { Banknote, RotateCcw, Truck } from "lucide-react";
import { Link } from "react-router";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { paths } from "~/lib/paths";
import type { Protocol } from "~/lib/protocols";

// As in the shipping and refund policies in the Shopify admin.
const SHIPPING_INFO = [
  {
    icon: Truck,
    title: "Доставка за 1–3 работни дни със Speedy",
    text: "До офис 3 €, до адрес 5 €, безплатно при поръчка над 100 €. Изпращаме до 24 часа в работни дни.",
  },
  {
    icon: Banknote,
    title: "Плащане при доставка или с карта онлайн",
    text: "Приемаме наложен платеж, Visa, Mastercard и Apple Pay.",
  },
  {
    icon: RotateCcw,
    title: "14 дни право на отказ",
    text: "Можете да се откажете от покупката в 14-дневен срок от получаването ѝ.",
  },
];

const tabClass = "font-sans font-semibold tracking-[0.06em] uppercase";

function Composition({ protocol }: { protocol: Protocol }) {
  const { name, ingredients, dose, howTo, supply, claim, composition, cautions } = protocol;
  const rows = [
    { label: "Препоръчителен прием", value: `${dose}. ${howTo}` },
    { label: "Опаковка", value: supply },
  ];

  return (
    <div className="flex flex-col gap-6">
      {composition ? (
        <table className="w-full border-t text-left">
          <caption className="mb-3 text-left font-semibold">Състав в 1 капсула (дневна доза)</caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Съставка</th>
              <th scope="col">Количество</th>
            </tr>
          </thead>
          <tbody>
            {composition.map(({ name: ingredient, amount, detail, reference }) => (
              <tr key={ingredient} className="border-b">
                <th scope="row" className="py-3 pr-4 font-normal">
                  <span className="font-semibold">{ingredient}</span>
                  {detail && <span className="block text-sm text-muted-foreground">{detail}</span>}
                </th>
                <td className="py-3 text-right whitespace-nowrap">
                  {amount}
                  {reference && <span className="block text-sm text-muted-foreground">{reference} РСП</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>
          <span className="font-semibold">Активни съставки: </span>
          <span className="text-muted-foreground">{ingredients}. Количествата са посочени на етикета.</span>
        </p>
      )}
      <dl className="flex flex-col border-t">
        {rows.map(({ label, value }) => (
          <div key={label} className="grid gap-1 border-b py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
            <dt className="font-semibold">{label}</dt>
            <dd className="text-muted-foreground">{value}</dd>
          </div>
        ))}
      </dl>
      {claim && <p className="text-base/relaxed">{claim}*</p>}
      <div>
        <p className="mb-2 font-semibold">Предупреждения</p>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground">
          {cautions.map((caution) => (
            <li key={caution}>{caution}</li>
          ))}
        </ul>
      </div>
      <p className="text-sm/relaxed text-muted-foreground">
        {composition && "РСП — референтна стойност на приема. "}
        {claim && "* Разрешена здравна претенция за посочената съставка. "}
        {name} е хранителна добавка. Не превишавайте препоръчителната дневна доза. Хранителните добавки не заместват
        разнообразното и балансирано хранене и здравословния начин на живот. Да се съхранява на място, недостъпно за
        деца.
      </p>
    </div>
  );
}

export function ProductInfoTabs({ protocol, ...props }: { descriptionHtml: string; protocol?: Protocol }) {
  // The protocols' descriptions in the Shopify admin still make weight and skin claims the EU doesn't authorise, so
  // their pages show the site's composition tab instead until the merchant rewrites them.
  const descriptionHtml = protocol ? "" : props.descriptionHtml;
  const defaultTab = descriptionHtml ? "description" : protocol ? "composition" : "shipping";

  return (
    <Tabs defaultValue={defaultTab} className="mx-auto max-w-200 px-5 pb-20">
      <TabsList variant="line" className="mb-6">
        {descriptionHtml && (
          <TabsTrigger value="description" className={tabClass}>
            Подробности
          </TabsTrigger>
        )}
        {protocol && (
          <TabsTrigger value="composition" className={tabClass}>
            Състав и прием
          </TabsTrigger>
        )}
        <TabsTrigger value="shipping" className={tabClass}>
          Доставка
        </TabsTrigger>
      </TabsList>
      {descriptionHtml && (
        <TabsContent value="description">
          {/* Authored by the merchant in the Shopify admin. */}
          <div className="rte" dangerouslySetInnerHTML={{ __html: descriptionHtml }} />
        </TabsContent>
      )}
      {protocol && (
        <TabsContent value="composition">
          <Composition protocol={protocol} />
        </TabsContent>
      )}
      <TabsContent value="shipping">
        <ul className="flex flex-col gap-6">
          {SHIPPING_INFO.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon aria-hidden className="mt-0.5 size-6 shrink-0 text-gold-ink" strokeWidth={1.5} />
              <div>
                <p className="mb-1 font-semibold">{title}</p>
                <p className="text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link to={paths.shipping} className="font-semibold text-gold-ink underline underline-offset-4">
            Условия за доставка
          </Link>
          {" · "}
          <Link to={paths.returns} className="font-semibold text-gold-ink underline underline-offset-4">
            Правила за връщане
          </Link>
        </p>
      </TabsContent>
    </Tabs>
  );
}
