// Button component code examples

export const buttonExamples = {
  // --- Primary buttons ---
  primaryDefault: `import Button from 'components/button/Button';

function Example() {
  return <Button>Primary Button</Button>;
}`,

  primaryDestructive: `import Button from 'components/button/Button';

function Example() {
  return <Button buttonStyle="destructive">Delete</Button>;
}`,

  primaryInverse: `import Button from 'components/button/Button';

function Example() {
  return <Button buttonStyle="inverse">Inverse</Button>;
}`,

  // --- Secondary buttons ---
  secondaryDefault: `import Button from 'components/button/Button';

function Example() {
  return <Button buttonType="secondary">Secondary</Button>;
}`,

  secondaryDestructive: `import Button from 'components/button/Button';

function Example() {
  return (
    <Button buttonType="secondary" buttonStyle="destructive">
      Delete
    </Button>
  );
}`,

  secondaryInverse: `import Button from 'components/button/Button';

function Example() {
  return (
    <Button buttonType="secondary" buttonStyle="inverse">
      Inverse
    </Button>
  );
}`,

  // --- Tertiary buttons ---
  tertiaryDefault: `import Button from 'components/button/Button';

function Example() {
  return <Button buttonType="tertiary">Tertiary</Button>;
}`,

  tertiaryDestructive: `import Button from 'components/button/Button';

function Example() {
  return (
    <Button buttonType="tertiary" buttonStyle="destructive">
      Delete
    </Button>
  );
}`,

  tertiaryInverse: `import Button from 'components/button/Button';

function Example() {
  return (
    <Button buttonType="tertiary" buttonStyle="inverse">
      Inverse
    </Button>
  );
}`,

  // --- States ---
  withIcon: `import Button from 'components/button/Button';

function Example() {
  return <Button icon="file02">With Icon</Button>;
}`,

  loading: `import Button from 'components/button/Button';

function Example() {
  return <Button loading>Loading</Button>;
}`,

  disabled: `import Button from 'components/button/Button';

function Example() {
  return <Button disabled>Disabled</Button>;
}`,

  asLink: `import Button from 'components/button/Button';

function Example() {
  return (
    <Button as="a" href="/settings">
      Go to Settings
    </Button>
  );
}`,
};
