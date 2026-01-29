// Alert component code examples

export const alertExamples = {
  info: `import Alert from 'components/alert/Alert';

function Example() {
  return (
    <Alert type="info">
      This is an informational message.
    </Alert>
  );
}`,

  warning: `import Alert from 'components/alert/Alert';

function Example() {
  return (
    <Alert type="warning">
      Please review your changes before saving.
    </Alert>
  );
}`,

  error: `import Alert from 'components/alert/Alert';

function Example() {
  return (
    <Alert type="error">
      Something went wrong. Please try again.
    </Alert>
  );
}`,
};
