// Introduction page for the documentation site

import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { Text, Flex } from "styles/utility-components";

const components = [
  { name: "Button", path: "/button", description: "Trigger actions and link to other pages" },
  { name: "Badge", path: "/badge", description: "Display status or counts" },
  { name: "Alert", path: "/alert", description: "Inform users about important information" },
  { name: "Card", path: "/card", description: "Container for related content" },
  { name: "Modal", path: "/modal", description: "Overlay dialogs for focused interactions" },
  { name: "Tabs", path: "/tabs", description: "Organize content into switchable panels" },
];

function Introduction() {
  return (
    <div>
      <Text h1>Stotles Design System</Text>
      <Description>
        A collection of reusable UI components designed and owned by the Stotles design team.
        These components follow consistent patterns and are built with React, TypeScript, and Emotion.
      </Description>

      <Section>
        <Text h2>Components</Text>
        <ComponentGrid>
          {components.map((component) => (
            <ComponentCard key={component.path} to={component.path}>
              <Text h3>{component.name}</Text>
              <Text color="sysTextSecondary">{component.description}</Text>
            </ComponentCard>
          ))}
        </ComponentGrid>
      </Section>

      <Section>
        <Text h2>Usage</Text>
        <Text color="sysTextSecondary">
          Import components from their respective paths:
        </Text>
        <CodeExample>
          {`import Button from 'components/button/Button';
import Badge from 'components/badge/Badge';
import Alert from 'components/alert/Alert';`}
        </CodeExample>
      </Section>
    </div>
  );
}

export default Introduction;

const Description = styled(Text)(({ theme }) => ({
  color: theme.colors.sysTextSecondary,
  marginTop: 16,
  marginBottom: 48,
  maxWidth: 600,
  lineHeight: "170%",
}));

const Section = styled.section({
  marginBottom: 48,
});

const ComponentGrid = styled.div({
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: 16,
  marginTop: 24,
});

const ComponentCard = styled(Link)(({ theme }) => ({
  display: "block",
  padding: 20,
  borderRadius: 8,
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  textDecoration: "none",
  transition: "all 0.15s ease",

  "&:hover": {
    borderColor: theme.colors.sysPrimaryDefault,
    backgroundColor: theme.colors.sysPrimarySubtle,
  },

  "& h3": {
    marginBottom: 4,
  },
}));

const CodeExample = styled.pre(({ theme }) => ({
  backgroundColor: theme.colors.sysBackgroundAlternative,
  padding: 16,
  borderRadius: 8,
  marginTop: 16,
  fontFamily: "Monaco, Consolas, monospace",
  fontSize: 13,
  lineHeight: "160%",
  overflow: "auto",
}));
