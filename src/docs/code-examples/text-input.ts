// TextInput code examples

export const textInputExamples = {
  default: `import TextInput from 'components/text_input/TextInput';

function Example() {
  return <TextInput placeholder="Enter text..." />;
}`,

  withHelperText: `import TextInput from 'components/text_input/TextInput';

function Example() {
  return (
    <TextInput
      placeholder="Enter password"
      type="password"
      helperText="Must be at least 8 characters"
    />
  );
}`,

  withError: `import TextInput from 'components/text_input/TextInput';

function Example() {
  return (
    <TextInput
      variant="error"
      errorMessage="Please enter a valid email address"
      defaultValue="invalid-email"
    />
  );
}`,

  withIcons: `import TextInput from 'components/text_input/TextInput';

function Example() {
  return (
    <>
      <TextInput
        placeholder="Search..."
        iconStart="search-md"
      />
      <TextInput
        placeholder="Enter email"
        iconEnd="mail-01"
      />
    </>
  );
}`,

  disabled: `import TextInput from 'components/text_input/TextInput';

function Example() {
  return (
    <TextInput
      placeholder="Cannot edit"
      disabled
    />
  );
}`,
};
