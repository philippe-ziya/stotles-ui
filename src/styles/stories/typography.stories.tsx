import React from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";

import { Spacer, Text } from "../utility-components";

const AllTypography = () => (
  <Wrapper>
    <Text h1>Heading 1</Text>
    <Text h2>Heading 2</Text>
    <Text h3>Heading 3</Text>
    <Spacer vertical={20} />
    <Text body>Body</Text>
    <Text body bold>
      Body (Bold)
    </Text>
    <Text description>Description</Text>
    <Text description bold>
      Description (Bold)
    </Text>
    <Spacer vertical={20} />
    <BlackBG>
      <Text white>Body (White)</Text>
    </BlackBG>
  </Wrapper>
);

const Wrapper = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

const BlackBG = styled.div({
  backgroundColor: "black",
  padding: "12px",
  borderRadius: 4,
  width: "fit-content",
});

const meta: Meta<typeof AllTypography> = {
  title: "Design System v4 / Typography",
  component: AllTypography,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof AllTypography>;

export const Typography: Story = {};
