import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { StoreProviders, withRouter } from "~/test/decorators";
import homeProtocols from "~/test/fixtures/home-protocols.json";
import { FaqSection } from "./faq-section";
import { FormulaSection } from "./formula-section";
import { FounderSection } from "./founder-section";
import { HeroSection } from "./hero-section";
import { MethodSection } from "./method-section";
import { ProtocolsSection, toProtocolCards } from "./protocols-section";
import { RoutineSection } from "./routine-section";
import { TrustBar } from "./trust-bar";

const meta = {
  title: "Home/Sections",
  decorators: [withRouter],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const protocols = toProtocolCards(homeProtocols);

export const Hero: Story = { render: () => <HeroSection /> };
export const Trust: Story = { render: () => <TrustBar /> };

export const Protocols: Story = {
  render: () => (
    <StoreProviders>
      <ProtocolsSection protocols={protocols} />
    </StoreProviders>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual([
      "DEFLAMAX",
      "SKIN PROTOCOL",
      "BURN",
    ]);
    await expect(canvas.getByRole("button", { name: "Добави DEFLAMAX в количката" })).toBeEnabled();
    await expect(canvas.getByRole("link", { name: "Виж протокола BURN" })).toHaveAttribute(
      "href",
      "/products/burn-by-dr-stoykov",
    );
  },
};

/** A sold-out protocol keeps its card but can't be added from the home page. */
export const ProtocolSoldOut: Story = {
  render: () => (
    <StoreProviders>
      <ProtocolsSection
        protocols={toProtocolCards({
          ...homeProtocols,
          burn: {
            ...homeProtocols.burn,
            availableForSale: false,
            variants: {
              nodes: homeProtocols.burn.variants.nodes.map((variant) => ({ ...variant, availableForSale: false })),
            },
          },
        })}
      />
    </StoreProviders>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Изчерпано")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: /BURN/ })).not.toBeInTheDocument();
  },
};

export const Founder: Story = { render: () => <FounderSection /> };
export const Method: Story = { render: () => <MethodSection /> };
export const Formula: Story = { render: () => <FormulaSection /> };
export const Routine: Story = { render: () => <RoutineSection /> };
export const Faq: Story = { render: () => <FaqSection /> };
