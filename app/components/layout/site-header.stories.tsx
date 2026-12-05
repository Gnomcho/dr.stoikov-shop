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
    await expect(canvas.getByRole("link", { name: "Количка, празна" })).toHaveAttribute("href", "/cart");
    // The sections, and nothing that leads to an empty page: no coaching, and no science page until it's reviewed.
    await expect(canvas.getByRole("link", { name: "Продукти" })).toHaveAttribute("href", "/collections/all");
    await expect(canvas.getByRole("link", { name: "Преглед" })).toHaveAttribute("href", "/pregled");
    await expect(canvas.getByRole("link", { name: "Д-р Стойков" })).toHaveAttribute("href", "/#founder");
    await expect(canvas.queryByRole("link", { name: "Наука" })).not.toBeInTheDocument();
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
    const link = canvas.getByRole("link", { name: "Количка, 2 артикула" });

    await userEvent.click(link);

    const drawer = await screen.findByRole("dialog", { name: "Количка" });
    await expect(within(drawer).getByRole("link", { name: "DEFLAMAX" })).toBeInTheDocument();
  },
};

export const MobileMenu: Story = {
  decorators: [withStore()],
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Меню" }));
    const menu = await screen.findByRole("navigation", { name: "Мобилна навигация" });
    // The pillar, then its product, as one readable name.
    await expect(within(menu).getByRole("link", { name: "Тяло BURN" })).toHaveAttribute(
      "href",
      "/products/burn-by-dr-stoykov",
    );
  },
};
