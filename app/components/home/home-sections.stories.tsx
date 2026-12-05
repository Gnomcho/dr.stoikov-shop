import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { StoreProviders, withRouter } from "~/test/decorators";
import homeProtocols from "~/test/fixtures/home-protocols.json";
import { FaqSection } from "./faq-section";
import { FormulaSection } from "./formula-section";
import { FounderSection } from "./founder-section";
import { HeroSection } from "./hero-section";
import { PackageBand } from "./package-band";
import { ProtocolsSection, toProtocolCards } from "./protocols-section";

const meta = {
  title: "Home/Sections",
  decorators: [withRouter],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const protocols = toProtocolCards(homeProtocols);

/** The rendered distance in px from the end of the first text node `before` to the first `after` in the last one. */
function renderedGap(element: HTMLElement, before: string, after: string) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  const [first, last] = [nodes[0], nodes.at(-1)!];
  const range = document.createRange();
  range.setStart(first, first.data.indexOf(before) + before.length - 1);
  range.setEnd(first, first.data.indexOf(before) + before.length);
  const end = range.getBoundingClientRect().right;
  range.setStart(last, last.data.indexOf(after));
  range.setEnd(last, last.data.indexOf(after) + after.length);
  return range.getBoundingClientRect().left - end;
}

export const Hero: Story = { render: () => <HeroSection /> };

export const Protocols: Story = {
  render: () => (
    <StoreProviders>
      <ProtocolsSection protocols={protocols} />
    </StoreProviders>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual([
      "Тяло",
      "Кожа",
      "Дълголетие",
    ]);
    const add = canvas.getByRole("button", { name: "Добавете DEFLAMAX в количката" });
    await expect(add).toBeEnabled();
    // A visible space between „Добавете“ and „в количката“: as loose text in the flex button, the second part lost it.
    await expect(renderedGap(add, "Добавете", "в")).toBeGreaterThan(2);
    await expect(canvas.getByRole("link", { name: "Тяло: BURN" })).toHaveAttribute(
      "href",
      "/products/burn-by-dr-stoykov",
    );
    // „Дълголетие“ is only a label: the B2 claim travels with it. The package stays off until its intake is decided.
    await expect(canvas.getByText("Витамин B2 допринася за защитата на клетките от оксидативен стрес.*")).toBeVisible();
    await expect(canvas.queryByRole("heading", { name: "Цялостен пакет" })).not.toBeInTheDocument();
    // Prices in the Bulgarian format, and the authorised claim beside DEFLAMAX.
    // Rendered twice: beside the jar on phones and above the buttons on wider screens.
    await expect(canvas.getAllByText("56,99 €").some((price) => price.checkVisibility())).toBe(true);
    await expect(canvas.getByText("Витамин А допринася за нормалната функция на имунната система.*")).toBeVisible();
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
export const Formula: Story = { render: () => <FormulaSection /> };
export const Faq: Story = { render: () => <FaqSection /> };

/**
 * „Цялостен пакет“, off the live site until д-р Стойков decides how the two astaxanthin products are taken
 * (`PACKAGE_PUBLISHED`). Here it can be reviewed: the sum of the three prices, no saving, the same-day rule.
 */
export const Package: Story = {
  render: () => (
    <StoreProviders>
      <div className="mx-auto max-w-300 p-5">
        <PackageBand cards={protocols} />
      </div>
    </StoreProviders>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { level: 3, name: "Цялостен пакет" })).toBeVisible();
    await expect(canvas.getByText("116,97 €")).toBeVisible();
    await expect(canvas.getByText(/DEFLAMAX и SKIN PROTOCOL съдържат астаксантин/)).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Добавете трите в количката" })).toBeEnabled();
  },
};
