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
    // Products by name, and the home page's sections: nothing that leads to an empty page.
    await expect(canvas.getByRole("link", { name: "SKIN PROTOCOL" })).toHaveAttribute(
      "href",
      "/products/skin-protocol-dr-stoykov",
    );
    await expect(canvas.getByRole("link", { name: "Въпроси" })).toHaveAttribute("href", "/#faq");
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
    await expect(within(drawer).getByRole("link", { name: /flamax/ })).toBeInTheDocument();
  },
};

export const MobileMenu: Story = {
  decorators: [withStore()],
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Меню" }));
    const menu = await screen.findByRole("navigation", { name: "Мобилна навигация" });
    await expect(within(menu).getByRole("link", { name: /BURN/ })).toHaveAttribute(
      "href",
      "/products/burn-by-dr-stoykov",
    );
  },
};
