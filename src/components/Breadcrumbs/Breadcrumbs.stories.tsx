import type { Meta, StoryObj } from "@storybook/react-vite";
import { Breadcrumbs } from "./Breadcrumbs";

const meta: Meta<typeof Breadcrumbs> = {
  component: Breadcrumbs,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/nDMmtufafdieSbg65UwpzU/Foundry-Serendie-System-Work-In-progress?node-id=625-8548&m=dev",
    },
    controls: {
      expanded: true,
    },
  },
  argTypes: {
    dividerType: {
      control: { type: "radio" },
      options: ["dot", "slash", "arrow"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Breadcrumbs>;

const items = [
  { label: "Breadcrumb", href: "#" },
  { label: "Breadcrumb", href: "#" },
  { label: "Breadcrumb" },
];

// ドット区切り
export const Dot: Story = {
  args: {
    dividerType: "dot",
    items,
  },
};

// スラッシュ区切り
export const Slash: Story = {
  args: {
    dividerType: "slash",
    items,
  },
};

// 矢印区切り
export const Arrow: Story = {
  args: {
    dividerType: "arrow",
    items,
  },
};

// 5階層
export const FiveLevels: Story = {
  args: {
    dividerType: "arrow",
    items: [
      { label: "Breadcrumb", href: "#" },
      { label: "Breadcrumb", href: "#" },
      { label: "Breadcrumb", href: "#" },
      { label: "Breadcrumb", href: "#" },
      { label: "Breadcrumb" },
    ],
  },
};
