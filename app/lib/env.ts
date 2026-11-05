import { createContext } from "react-router";

export type Env = {
  PUBLIC_STORE_DOMAIN?: string;
  PRIVATE_STOREFRONT_API_TOKEN?: string;
  PUBLIC_STOREFRONT_ID?: string;
};

export const envContext = createContext<Env>();
