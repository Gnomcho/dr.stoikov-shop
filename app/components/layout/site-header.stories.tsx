import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, within } from "storybook/test";
import { CartDrawer } from "~/components/cart/cart-drawer";
import { filledCart, withStore } from "~/test/decorators";
import { SiteHeader } from "./site-header";

const meta = {
  title: "Layout/SiteHeader",
  component: SiteHeader,
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [withStore()],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: /Количка, артикули: 0/ })).toHaveAttribute("href", "/cart");
    await expect(canvas.getByRole("link", { name: "Новини" })).toHaveAttribute("href", "/blogs/новини");
  },
};

/** Without JavaScript the link goes to /cart; once hydrated it opens the drawer instead. */
export const CartLinkOpensDrawer: Story = {
  decorators: [withStore(filledCart)],
  render: () => (
    <>
      <SiteHeader />
      <CartDrawer />
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: /Количка, артикули: 2/ });
    await expect(link).toHaveTextContent("€113,98");

    await userEvent.click(link);

    const drawer = await screen.findByRole("dialog", { name: "Количка" });
    await expect(within(drawer).getByRole("link", { name: /flamax/ })).toBeInTheDocument();
  },
};

export const MobileMenu: Story = {
  decorators: [withStore()],
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Отвори менюто" }));
    await expect(await screen.findByRole("link", { name: "Начало" })).toHaveAttribute("href", "/");
  },
};
