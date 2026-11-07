import { contact } from "~/lib/paths";

/** The shop's operator as a schema.org node, for every page that names it as publisher or author. */
export const organizationJsonLd = (origin: string) => ({
  "@type": "Organization",
  "@id": `${origin}/#organization`,
  name: "STOYKOVMED",
  legalName: "Стойковмед ЕООД",
  url: `${origin}/`,
  email: contact.email,
  telephone: contact.phone.label,
  vatID: "BG208615035",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. „Хан Крум“ 13, ет. 3, ап. 9",
    postalCode: "5800",
    addressLocality: "Плевен",
    addressCountry: "BG",
  },
  founder: { "@type": "Person", name: "д-р Мартин Стойков", jobTitle: "Пластичен хирург" },
});

/** Open Graph and Twitter tags every page shares. */
export const SHARED_SOCIAL_META = [
  { property: "og:site_name", content: "STOYKOVMED" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "robots", content: "max-image-preview:large" },
];
