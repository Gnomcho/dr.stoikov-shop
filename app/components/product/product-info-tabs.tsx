import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { DeliveryFacts } from "./delivery-facts";

const tabClass = "font-sans text-[15px] font-medium";

/** Description and delivery tabs for products other than the protocols, which have their own page. */
export function ProductInfoTabs({ descriptionHtml }: { descriptionHtml: string }) {
  return (
    <Tabs defaultValue={descriptionHtml ? "description" : "shipping"} className="mx-auto max-w-200 px-5 pb-20">
      <TabsList variant="line" className="mb-6">
        {descriptionHtml && (
          <TabsTrigger value="description" className={tabClass}>
            Подробности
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
      <TabsContent value="shipping">
        <DeliveryFacts />
      </TabsContent>
    </Tabs>
  );
}
