import type { Meta, StoryObj } from "@storybook/react";
import { StageProgressIcon } from "./StageProgressIcon";

const meta: Meta<typeof StageProgressIcon> = {
  title: "Design System v4 / StageTag / StageProgressIcon",
  component: StageProgressIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    progress: {
      control: { type: "range", min: 0, max: 1, step: 0.1 },
      description: "Progress value from 0 to 1",
    },
    color: {
      control: { type: "color" },
      description: "Color of the progress ring",
    },
    size: {
      control: { type: "number" },
      description: "Size in pixels",
    },
  },
};

export default meta;
type Story = StoryObj<typeof StageProgressIcon>;

export const Playground: Story = {
  args: {
    progress: 0.5,
    color: "#0070E0",
    size: 24,
  },
};

export const ProgressVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.25} color="#00DFDF" size={24} />
        <div style={{ fontSize: 10, marginTop: 4 }}>25%</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.5} color="#9E01FF" size={24} />
        <div style={{ fontSize: 10, marginTop: 4 }}>50%</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.75} color="#FFCA09" size={24} />
        <div style={{ fontSize: 10, marginTop: 4 }}>75%</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={1} color="#0070E0" size={24} />
        <div style={{ fontSize: 10, marginTop: 4 }}>100%</div>
      </div>
    </div>
  ),
};

export const SizeVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.5} color="#0070E0" size={12} />
        <div style={{ fontSize: 10, marginTop: 4 }}>12px</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.5} color="#0070E0" size={16} />
        <div style={{ fontSize: 10, marginTop: 4 }}>16px</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.5} color="#0070E0" size={24} />
        <div style={{ fontSize: 10, marginTop: 4 }}>24px</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.5} color="#0070E0" size={32} />
        <div style={{ fontSize: 10, marginTop: 4 }}>32px</div>
      </div>
    </div>
  ),
};
