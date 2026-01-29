// Button component documentation

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import Button from "components/button/Button";
import ComponentPreview from "../components/ComponentPreview";
import { buttonExamples } from "../code-examples/button";

function ButtonDocs() {
  return (
    <div>
      <Text h1>Button</Text>
      <Description>
        Buttons trigger actions and link to other pages. Use the appropriate variant
        to communicate the importance of the action.
      </Description>

      {/* --- Primary buttons --- */}
      <Section>
        <Text h2>Primary</Text>
        <Text color="sysTextSecondary">
          Primary buttons are for the main action on a page. Use sparingly.
        </Text>
      </Section>

      <ComponentPreview title="Default" code={buttonExamples.primaryDefault}>
        <Button>Primary Button</Button>
      </ComponentPreview>

      <ComponentPreview title="Destructive" code={buttonExamples.primaryDestructive}>
        <Button buttonStyle="destructive">Delete</Button>
      </ComponentPreview>

      <ComponentPreview
        title="Inverse"
        description="For use on dark backgrounds"
        code={buttonExamples.primaryInverse}
        darkBackground
      >
        <Button buttonStyle="inverse">Inverse</Button>
      </ComponentPreview>

      {/* --- Secondary buttons --- */}
      <Section>
        <Text h2>Secondary</Text>
        <Text color="sysTextSecondary">
          Secondary buttons are for secondary actions. Less prominent than primary.
        </Text>
      </Section>

      <ComponentPreview title="Default" code={buttonExamples.secondaryDefault}>
        <Button buttonType="secondary">Secondary</Button>
      </ComponentPreview>

      <ComponentPreview title="Destructive" code={buttonExamples.secondaryDestructive}>
        <Button buttonType="secondary" buttonStyle="destructive">
          Delete
        </Button>
      </ComponentPreview>

      <ComponentPreview
        title="Inverse"
        description="For use on dark backgrounds"
        code={buttonExamples.secondaryInverse}
        darkBackground
      >
        <Button buttonType="secondary" buttonStyle="inverse">
          Inverse
        </Button>
      </ComponentPreview>

      {/* --- Tertiary buttons --- */}
      <Section>
        <Text h2>Tertiary</Text>
        <Text color="sysTextSecondary">
          Tertiary buttons have the lowest visual prominence. Use for less important actions.
        </Text>
      </Section>

      <ComponentPreview title="Default" code={buttonExamples.tertiaryDefault}>
        <Button buttonType="tertiary">Tertiary</Button>
      </ComponentPreview>

      <ComponentPreview title="Destructive" code={buttonExamples.tertiaryDestructive}>
        <Button buttonType="tertiary" buttonStyle="destructive">
          Delete
        </Button>
      </ComponentPreview>

      <ComponentPreview
        title="Inverse"
        description="For use on dark backgrounds"
        code={buttonExamples.tertiaryInverse}
        darkBackground
      >
        <Button buttonType="tertiary" buttonStyle="inverse">
          Inverse
        </Button>
      </ComponentPreview>

      {/* --- States --- */}
      <Section>
        <Text h2>With Icon</Text>
        <Text color="sysTextSecondary">
          Buttons can include an icon from the Untitled UI icon set.
        </Text>
      </Section>

      <ComponentPreview title="Icon button" code={buttonExamples.withIcon}>
        <Button icon="file02">With Icon</Button>
        <Button buttonType="secondary" icon="settings01">
          Settings
        </Button>
      </ComponentPreview>

      <Section>
        <Text h2>States</Text>
        <Text color="sysTextSecondary">
          Buttons can show loading and disabled states.
        </Text>
      </Section>

      <ComponentPreview title="Loading" code={buttonExamples.loading}>
        <Button loading>Loading</Button>
      </ComponentPreview>

      <ComponentPreview title="Disabled" code={buttonExamples.disabled}>
        <Button disabled>Disabled</Button>
        <Button buttonType="secondary" disabled>
          Disabled
        </Button>
        <Button buttonType="tertiary" disabled>
          Disabled
        </Button>
      </ComponentPreview>

      <Section>
        <Text h2>As Link</Text>
        <Text color="sysTextSecondary">
          Buttons can render as anchor elements for navigation.
        </Text>
      </Section>

      <ComponentPreview title="Link button" code={buttonExamples.asLink}>
        <Button as="a" href="#">
          Go to Settings
        </Button>
      </ComponentPreview>
    </div>
  );
}

export default ButtonDocs;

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
