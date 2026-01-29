// Alert component documentation

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import Alert from "components/alert/Alert";
import ComponentPreview from "../components/ComponentPreview";
import { alertExamples } from "../code-examples/alert";

function AlertDocs() {
  return (
    <div>
      <Text h1>Alert</Text>
      <Description>
        Alerts inform users about important information. Use the appropriate type to
        communicate the severity of the message.
      </Description>

      <ComponentPreview title="Info" code={alertExamples.info}>
        <Alert type="info">This is an informational message.</Alert>
      </ComponentPreview>

      <ComponentPreview title="Warning" code={alertExamples.warning}>
        <Alert type="warning">Please review your changes before saving.</Alert>
      </ComponentPreview>

      <ComponentPreview title="Error" code={alertExamples.error}>
        <Alert type="error">Something went wrong. Please try again.</Alert>
      </ComponentPreview>
    </div>
  );
}

export default AlertDocs;

const Description = styled(Text)(({ theme }) => ({
  color: theme.colors.sysTextSecondary,
  marginTop: 16,
  marginBottom: 48,
  maxWidth: 600,
  lineHeight: "170%",
}));
