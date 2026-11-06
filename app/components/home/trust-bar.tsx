import { HandCoins, MapPin, Signature, Truck } from "lucide-react";

const ITEMS = [
  { icon: Signature, text: "Формулирано от д-р Мартин Стойков" },
  { icon: Truck, text: "Доставка за 1–3 работни дни" },
  { icon: HandCoins, text: "Плащане при доставка или с карта" },
  { icon: MapPin, text: "Еконт и Спиди — до офис или адрес" },
];

export function TrustBar() {
  return (
    <section aria-label="Защо STOYKOVMED" className="dark border-y border-gold/20 bg-[#0b0b0b] text-white">
      <ul className="mx-auto grid max-w-350 grid-cols-2 gap-x-6 gap-y-5 px-5 py-7 lg:grid-cols-4 lg:px-10">
        {ITEMS.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3 text-[13px] leading-snug text-[#d0d0d0] sm:text-sm">
            <Icon aria-hidden className="size-5 shrink-0 text-gold" strokeWidth={1.5} />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
