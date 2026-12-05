export const paths = {
  home: "/",
  catalog: "/collections/all",
  deflamax: "/products/deflamax-by-dr-stoykov",
  product: (handle: string) => `/products/${handle}`,
  formula: "/pages/formula",
  mission: "/pages/our-mission",
  contact: "/pages/contact",
  terms: "/pages/terms-and-conditions",
  privacy: "/policies/privacy-policy",
  shipping: "/policies/shipping-policy",
  returns: "/policies/refund-policy",
  pregled: "/pregled",
  nauka: "/nauka",
  /** A pillar's card in the catalog, such as „Кожа“; `/kozha` and the like redirect here for clips. */
  pillar: (anchor: string) => `/collections/all#${anchor}`,
  blog: "/blog",
  article: (slug: string) => `/blog/${slug}`,
  editorial: "/blog/kak-pishem",
  // Sections of the home page, which work as links from any page.
  founder: "/#founder",
  faq: "/#faq",
};

/** The shop's contact details, as published in the terms and policies. */
export const contact = {
  email: "martinstoykovmd@drstoykov.org",
  phone: { href: "tel:+359888204009", label: "+359 888 204 009" },
};

/** The free-shipping threshold in euros, as in the shipping policy; checkout applies the real rule. */
export const FREE_SHIPPING_THRESHOLD = 100;
export const FREE_SHIPPING_FROM = `${FREE_SHIPPING_THRESHOLD} €`;
