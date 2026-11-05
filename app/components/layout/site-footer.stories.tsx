import type { Meta, StoryObj } from "@storybook/react-vite";
import { withRouter } from "~/test/decorators";
import { SiteFooter } from "./site-footer";

const meta = {
  title: "Layout/SiteFooter",
  component: SiteFooter,
  decorators: [withRouter],
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
