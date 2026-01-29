// TextInput component documentation

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import TextInput from "components/text_input/TextInput";
import ComponentPreview from "../components/ComponentPreview";
import { textInputExamples } from "../code-examples/text-input";

function TextInputDocs() {
  return (
    <div>
      <Text h1>TextInput</Text>
      <Description>
        A styled text input for collecting user data. Supports helper text,
        error states, and icons. Wrap with a Field component for labels.
      </Description>

      <ComponentPreview title="Default" code={textInputExamples.default}>
        <TextInput placeholder="Enter text..." style={{ width: 240 }} />
      </ComponentPreview>

      <Section>
        <Text h2>Helper Text</Text>
        <Text color="sysTextSecondary">
          Provide additional context or instructions below the input.
        </Text>
      </Section>

      <ComponentPreview title="With helper text" code={textInputExamples.withHelperText}>
        <TextInput
          placeholder="Enter password"
          type="password"
          helperText="Must be at least 8 characters"
          style={{ width: 240 }}
        />
      </ComponentPreview>

      <Section>
        <Text h2>Error State</Text>
        <Text color="sysTextSecondary">
          Display validation errors with the error variant and error message.
        </Text>
      </Section>

      <ComponentPreview title="Error state" code={textInputExamples.withError}>
        <TextInput
          variant="error"
          errorMessage="Please enter a valid email address"
          defaultValue="invalid-email"
          style={{ width: 240 }}
        />
      </ComponentPreview>

      <Section>
        <Text h2>With Icons</Text>
        <Text color="sysTextSecondary">
          Add icons at the start or end of the input for visual context.
        </Text>
      </Section>

      <ComponentPreview title="Icons" code={textInputExamples.withIcons}>
        <PreviewRow>
          <TextInput placeholder="Search..." iconStart="search-md" style={{ width: 240 }} />
          <TextInput placeholder="Enter email" iconEnd="mail-01" style={{ width: 240 }} />
        </PreviewRow>
      </ComponentPreview>

      <Section>
        <Text h2>Disabled</Text>
        <Text color="sysTextSecondary">
          Prevent user interaction with a disabled input.
        </Text>
      </Section>

      <ComponentPreview title="Disabled" code={textInputExamples.disabled}>
        <TextInput placeholder="Cannot edit" disabled style={{ width: 240 }} />
      </ComponentPreview>

      </div>
  );
}

export default TextInputDocs;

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

const PreviewRow = styled.div({
  display: "flex",
  gap: 16,
  flexWrap: "wrap",
});
