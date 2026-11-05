import type { Decorator } from "@storybook/react-vite";
import type { ComponentProps, ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { CartDrawerProvider } from "~/components/cart/cart-drawer-context";
import { CartProvider } from "~/lib/cart";
import cartEmpty from "./fixtures/cart-empty.json";
import cartWithLine from "./fixtures/cart-with-line.json";

type CartData = ComponentProps<typeof CartProvider>["initialData"];

export const emptyCart = cartEmpty as unknown as CartData;
export const filledCart = cartWithLine as unknown as CartData;

export function StoreProviders({ cart = emptyCart, children }: { cart?: CartData; children: ReactNode }) {
  return (
    <CartProvider initialData={cart}>
      <CartDrawerProvider>{children}</CartDrawerProvider>
    </CartProvider>
  );
}

/** For components that render links. */
export const withRouter: Decorator = (Story) => (
  <MemoryRouter>
    <Story />
  </MemoryRouter>
);

/** For components that also read the cart. */
export const withStore =
  (cart?: CartData): Decorator =>
  (Story) => (
    <MemoryRouter>
      <StoreProviders cart={cart}>
        <Story />
      </StoreProviders>
    </MemoryRouter>
  );
