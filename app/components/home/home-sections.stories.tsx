import type { Meta, StoryObj } from "@storybook/react-vite";
import { storeFile } from "~/lib/images";
import { withRouter } from "~/test/decorators";
import { BenefitSection } from "./benefit-section";
import { DoctorAuthoritySection } from "./doctor-authority-section";
import { DoctorQuoteSection } from "./doctor-quote-section";
import { HeroSection } from "./hero-section";
import { ReviewsSection } from "./reviews-section";
import { ScienceSection } from "./science-section";
import { TrustSection } from "./trust-section";

const meta = {
  title: "Home/Sections",
  decorators: [withRouter],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const benefit = {
  eyebrow: "Имунитет и защита",
  title: "Инвестиция в твоето здраве.",
  description: "Вашият имунитет е най-важната бариера.",
  bullets: ["Подсилва имунната система срещу патогени"],
  image: storeFile("product_longevity.png", 1200),
  imageAlt: "Deflamax Longevity Effect",
};

export const Hero: Story = { render: () => <HeroSection /> };
export const DoctorAuthority: Story = { render: () => <DoctorAuthoritySection /> };
export const Science: Story = { render: () => <ScienceSection /> };
export const Benefit: Story = { render: () => <BenefitSection {...benefit} /> };
export const BenefitReversed: Story = { render: () => <BenefitSection {...benefit} reverse /> };
export const Trust: Story = { render: () => <TrustSection /> };
export const DoctorQuote: Story = { render: () => <DoctorQuoteSection /> };
export const Reviews: Story = { render: () => <ReviewsSection /> };
