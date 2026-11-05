import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs'

const SHIPPING_INFO = [
  {
    icon: '📦',
    title: 'Доставка: 1–3 работни дни',
    text: 'Вашата поръчка ще бъде обработена и изпратена в рамките на 24 часа.',
  },
  {
    icon: '🚚',
    title: 'Куриер: Еконт / Спиди',
    text: 'Изберете удобен за вас офис или доставка до адрес.',
  },
  {
    icon: '💰',
    title: 'Плащане при доставка или с карта онлайн',
    text: 'Приемаме наложен платеж, Visa, Mastercard и Apple Pay.',
  },
]

export function ProductInfoTabs({ descriptionHtml }: { descriptionHtml: string }) {
  return (
    <Tabs
      defaultValue={descriptionHtml ? 'description' : 'shipping'}
      className="mx-auto max-w-[800px] px-5 pb-20"
    >
      <TabsList variant="line" className="mb-6">
        {descriptionHtml && (
          <TabsTrigger value="description" className="font-serif tracking-[1px] uppercase">
            Подробности
          </TabsTrigger>
        )}
        <TabsTrigger value="shipping" className="font-serif tracking-[1px] uppercase">
          Доставка
        </TabsTrigger>
      </TabsList>
      {descriptionHtml && (
        <TabsContent value="description">
          {/* Authored by the merchant in the Shopify admin. */}
          <div className="rte" dangerouslySetInnerHTML={{ __html: descriptionHtml }} />
        </TabsContent>
      )}
      <TabsContent value="shipping">
        <ul className="flex flex-col gap-6">
          {SHIPPING_INFO.map(({ icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span aria-hidden className="text-2xl">
                {icon}
              </span>
              <div>
                <p className="mb-1 font-semibold">{title}</p>
                <p className="text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </TabsContent>
    </Tabs>
  )
}
