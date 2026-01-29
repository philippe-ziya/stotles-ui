// Badge component documentation

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import Badge from "components/badge/Badge";
import ComponentPreview from "../components/ComponentPreview";
import { badgeExamples } from "../code-examples/badge";

function BadgeDocs() {
  return (
    <div>
      <Text h1>Badge</Text>
      <Description>
        Badges display status information or counts. They are typically used to indicate
        the number of unread items or to label content.
      </Description>

      <ComponentPreview title="Primary" code={badgeExamples.primary}>
        <Badge>Primary</Badge>
      </ComponentPreview>

      <ComponentPreview title="Secondary" code={badgeExamples.secondary}>
        <Badge badgeType="secondary">Secondary</Badge>
      </ComponentPreview>

      <Section>
        <Text h2>With Numbers</Text>
        <Text color="sysTextSecondary">
          Badges commonly display notification counts or quantities.
        </Text>
      </Section>

      <ComponentPreview title="Numeric badges" code={badgeExamples.withNumber}>
        <Badge>5</Badge>
        <Badge>12</Badge>
        <Badge>99+</Badge>
        <Badge badgeType="secondary">3</Badge>
      </ComponentPreview>
    </div>
  );
}

export default BadgeDocs;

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
