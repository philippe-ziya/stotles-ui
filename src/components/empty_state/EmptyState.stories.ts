import type { Meta, StoryObj } from "@storybook/react";

import EmptyState from "./EmptyState";

const meta: Meta<typeof EmptyState> = {
  title: "Design System v4 / EmptyState",
  component: EmptyState,
  parameters: {
    layout: "centered",
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const notifications: Story = {
  args: {
    size: "large",
    type: "notifications",
    heading: "You're All Caught Up!",
    description:
      "No new notifications at the moment. Check back later for updates, or explore more to stay in the loop!",
  },
};

export const noResults: Story = {
  args: {
    size: "large",
    type: "noResults",
    heading: "No results found",
    description: "Try adjusting your search or filter to find what you're looking for.",
  },
};

export const noDocuments: Story = {
  args: {
    size: "large",
    type: "noDocuments",
    heading: "No documents found",
    description: "Try adjusting your search or filter to find what you're looking for.",
  },
};

export const startingState: Story = {
  args: {
    size: "large",
    type: "startingState",
    heading: "No documents found",
    description: "Try adjusting your search or filter to find what you're looking for.",
  },
};

export const loadError: Story = {
  args: {
    size: "large",
    type: "loadError",
    heading: "Something went wrong",
    description: "Please try again later.",
  },
};

export const userRequiredContent: Story = {
  args: {
    size: "large",
    type: "userRequiredContent",
    heading: "User required content",
    description: "Please add content to your signal to see results.",
  },
};

export const success: Story = {
  args: {
    size: "large",
    type: "success",
    heading: "Success!",
    description: "Your action has been completed successfully.",
  },
};

export const download: Story = {
  args: {
    size: "large",
    type: "download",
    heading: "Download",
    description: "Your download is ready to be picked up.",
  },
};
