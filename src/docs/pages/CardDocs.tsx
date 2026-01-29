// Card component documentation

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import Card from "components/card/Card";
import ComponentPreview from "../components/ComponentPreview";
import { cardExamples } from "../code-examples/card";

function CardDocs() {
  return (
    <div>
      <Text h1>Card</Text>
      <Description>
        Cards are containers for related content and actions. They can be static or
        interactive when given an onClick handler or href.
      </Description>

      <ComponentPreview title="Basic" code={cardExamples.basic}>
        <Card>
          <Text h3>Card Title</Text>
          <Text color="sysTextSecondary">
            This is a basic card with default styling.
          </Text>
        </Card>
      </ComponentPreview>

      <Section>
        <Text h2>Interactive Cards</Text>
        <Text color="sysTextSecondary">
          Cards can be made interactive with onClick handlers or href props.
        </Text>
      </Section>

      <ComponentPreview title="Clickable" code={cardExamples.clickable}>
        <Card onClick={() => alert("Card clicked!")}>
          <Text h3>Clickable Card</Text>
          <Text color="sysTextSecondary">
            Click this card to trigger an action.
          </Text>
        </Card>
      </ComponentPreview>

      <ComponentPreview title="As Link" code={cardExamples.asLink}>
        <Card href="#">
          <Text h3>Link Card</Text>
          <Text color="sysTextSecondary">
            This card navigates to another page when clicked.
          </Text>
        </Card>
      </ComponentPreview>

      <Section>
        <Text h2>Custom Width</Text>
        <Text color="sysTextSecondary">
          Cards can have fixed widths or be full-width.
        </Text>
      </Section>

      <ComponentPreview title="Fixed width" code={cardExamples.customWidth}>
        <Card width={280}>
          <Text h3>Fixed Width Card</Text>
          <Text color="sysTextSecondary">
            This card has a fixed width of 280px.
          </Text>
        </Card>
      </ComponentPreview>
    </div>
  );
}

export default CardDocs;

const Description = styled(Text)(({ theme }) => ({
  color: theme.colors.sysTextSecondary,
  marginTop: 16,
  marginBottom: 48,
  maxWidth: 600,
  lineHeight: "170%",
}));

const Section = styled.section({
  marginTop: 48,
  marginBottom: 24,

  "& h2": {
    marginBottom: 8,
  },
});
