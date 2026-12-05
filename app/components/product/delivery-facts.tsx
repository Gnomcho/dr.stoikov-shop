import { Banknote, RotateCcw, Truck } from "lucide-react";
import { Link } from "react-router";
import { paths } from "~/lib/paths";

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

/** Delivery, payment and returns, with links to the policies. */
export function DeliveryFacts() {
  return (
    <div>
      <ul className="flex flex-col gap-6">
        {SHIPPING_INFO.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-4">
            <Icon aria-hidden className="mt-0.5 size-6 shrink-0 text-muted-foreground" strokeWidth={1.5} />
            <div>
              <p className="mb-1 font-medium">{title}</p>
              <p className="text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
        <Link to={paths.shipping} className="font-medium underline underline-offset-4">
          Условия за доставка
        </Link>
        <Link to={paths.returns} className="font-medium underline underline-offset-4">
          Правила за връщане
        </Link>
      </p>
    </div>
  );
}
