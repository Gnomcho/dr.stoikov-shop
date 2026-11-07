import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Button, buttonVariants } from "./button";

const meta = {
  title: "UI/Button",
  component: Button,
  args: { children: "Добави в количката" },
  decorators: [
    (Story) => (
      <div className="dark bg-black p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Cta: Story = { args: { variant: "cta", size: "cta", children: "Поръчай Deflamax сега" } };
export const GoldOutline: Story = {
  args: { variant: "gold-outline", size: "cta-sm", children: "Купи Deflamax" },
};

/** Most CTAs are links styled with buttonVariants: variant classes must beat the base classes. */
export const VariantsOnLinks: Story = {
  render: () => (
    <div className="flex gap-4">
      <a href="#outline" className={buttonVariants({ variant: "gold-outline", size: "cta-sm" })}>
        Купи Deflamax
      </a>
      <a href="#cta" className={buttonVariants({ variant: "cta", size: "cta" })}>
        Поръчай Deflamax сега
      </a>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "Купи Deflamax" })).toHaveStyle({
      borderColor: "rgb(197, 160, 89)",
    });
    await expect(canvas.getByRole("link", { name: "Поръчай Deflamax сега" })).toHaveStyle({
      fontWeight: "600",
      fontSize: "14px",
    });
  },
};

/** Keyboard focus draws a solid outline. Tailwind's `outline-none` once hid it on every button. */
export const KeyboardFocus: Story = {
  args: { variant: "cta", size: "cta-sm", children: "Разгледайте протоколите" },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Разгледайте протоколите" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(getComputedStyle(button).outlineStyle).toBe("solid");
    await expect(Number.parseFloat(getComputedStyle(button).outlineWidth)).toBeGreaterThanOrEqual(2);
  },
};
