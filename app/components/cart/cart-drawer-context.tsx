import { createContext, type ReactNode, useContext, useMemo, useState } from "react";

interface CartDrawerState {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

const CartDrawerContext = createContext<CartDrawerState | null>(null);

export function CartDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const value = useMemo(() => ({ isOpen, setOpen }), [isOpen]);
  return <CartDrawerContext.Provider value={value}>{children}</CartDrawerContext.Provider>;
}

export function useCartDrawer() {
  const value = useContext(CartDrawerContext);
  if (!value) throw new Error("useCartDrawer must be used inside <CartDrawerProvider>");
  return value;
}
