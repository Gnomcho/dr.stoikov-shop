import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { emptyCart, filledCart, withStore } from "~/test/decorators";
import { CartContents } from "./cart-contents";

const meta = {
  title: "Cart/CartContents",
  component: CartContents,
  decorators: [
    (Story) => (
      <div className="flex max-w-100 flex-col">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CartContents>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  decorators: [withStore(emptyCart)],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Количката е празна.")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Към продуктите" })).toHaveAttribute("href", "/collections/all");
  },
};

/**
 * Display only: quantity changes go through Shopify's runtime script, which only loads
 * in the full app, so they aren't exercised here.
 */
export const WithItems: Story = {
  decorators: [withStore(filledCart)],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "DEFLAMAX" })).toHaveAttribute(
      "href",
      "/products/deflamax-by-dr-stoykov",
    );
    await expect(canvas.getByRole("textbox", { name: /^Количество на/ })).toHaveValue("2");
    await expect(canvas.getAllByText("113,98 €")).toHaveLength(2);
    await expect(canvas.queryByText("Default Title")).not.toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Завършете поръчката" })).toHaveAttribute(
      "href",
      expect.stringContaining("/checkout"),
    );
  },
};
