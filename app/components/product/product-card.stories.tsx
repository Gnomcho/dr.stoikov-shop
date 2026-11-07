import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { withRouter } from "~/test/decorators";
import catalog from "~/test/fixtures/catalog.json";
import { ProductCard, type ProductCardData } from "./product-card";

const products = catalog as unknown as ProductCardData[];
const deflamax = products.find(({ handle }) => handle === "deflamax-by-dr-stoykov")!;
const burn = products.find(({ handle }) => handle === "burn-by-dr-stoykov")!;

const meta = {
  title: "Product/ProductCard",
  component: ProductCard,
  decorators: [
    withRouter,
    (Story) => (
      <div className="max-w-[320px] p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** No compare-at price: Shopify reports it as 0.0 on price ranges, which must not read as a sale. */
export const Default: Story = {
  args: { product: deflamax },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link")).toHaveAttribute("href", "/products/deflamax-by-dr-stoykov");
    await expect(canvas.getByText("56,99 €")).toBeVisible();
    await expect(canvas.getByText("/ 111,46 лв.")).toBeVisible();
    await expect(canvas.queryByText("Разпродажба")).not.toBeInTheDocument();
  },
};

export const OnSale: Story = {
  args: { product: burn },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Разпродажба")).toBeVisible();
    await expect(canvas.getByText("29,99 €")).toBeVisible();
    await expect(canvas.getByText("49,99 €")).toBeVisible();
  },
};

export const SoldOut: Story = {
  args: { product: { ...burn, availableForSale: false } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Изчерпано")).toBeVisible();
    await expect(canvas.queryByText("Разпродажба")).not.toBeInTheDocument();
  },
};
