import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Text } from "styles/utility-components";
import CollapseGroup from "./CollapseGroup";

const meta: Meta<typeof CollapseGroup> = {
  title: "Design System v4 / Collapse Group",
  component: CollapseGroup,
  decorators: [
    (Story) => (
      <div style={{ width: 500 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;

const items = [
  {
    key: "1",
    header: <Text h2>Header 1</Text>,
    content: (
      <div style={{ margin: 24 }}>
        <Text>
          This is some content that should be really quite long but I don't really know what to
          write so this will have to do. But you could put anything in here really, doesn't have to
          be text
        </Text>
      </div>
    ),
  },
  {
    key: "2",
    header: <Text h2>Header 2</Text>,
    content: (
      <div style={{ margin: 24 }}>
        <Text>
          Why did the scarecrow win an award? Because he was outstanding in his field! 🌾😄
        </Text>
      </div>
    ),
  },
  {
    key: "3",
    header: <Text h2>Header 3</Text>,
    content: (
      <div style={{ margin: 24 }}>
        <Text>
          Why did the chicken join a band? Because it had the drumsticks! But that’s just the
          beginning. You see, the chicken was tired of crossing the road without a purpose. So, it
          decided to pursue its dream of becoming a rock star. It practiced day and night, clucking
          out tunes and perfecting its dance moves. Soon enough, it was the lead singer of "The
          Cluckin' Band," and they were booked for the biggest concert in the barnyard! 🐔🎶
        </Text>
      </div>
    ),
  },
  {
    key: "4",
    header: <Text h2>Don't click me...</Text>,
    content: (
      <div style={{ margin: 24 }}>
        <Text h1>Never gonna give you up!</Text>
        <img
          src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGxrYTc1dHFhY2RucWRyNmptbXpiaDBnaGFxbnlkeGp0OXozMTF2NiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Ju7l5y9osyymQ/giphy.webp"
          alt="Rick Roll"
        />
      </div>
    ),
  },
];

type Story = StoryObj<typeof CollapseGroup>;

export const Default: Story = {
  args: {
    items,
    showDivider: true,
    showFullBorder: false,
  },
};
