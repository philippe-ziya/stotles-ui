// Avatar component code examples

export const avatarExamples = {
  default: `import Avatar from 'components/avatar/Avatar';

function Example() {
  return <Avatar name="John Doe" />;
}`,

  withImage: `import Avatar from 'components/avatar/Avatar';

function Example() {
  return (
    <Avatar
      src="https://example.com/avatar.jpg"
      alt="User profile"
      name="John Doe"
    />
  );
}`,

  sizes: `import Avatar from 'components/avatar/Avatar';

function Example() {
  return (
    <>
      <Avatar name="John Doe" size="small" />
      <Avatar name="John Doe" size="medium" />
      <Avatar name="John Doe" size="large" />
    </>
  );
}`,

  status: `import Avatar from 'components/avatar/Avatar';

function Example() {
  return (
    <>
      <Avatar name="John Doe" status="online" />
      <Avatar name="John Doe" status="busy" />
      <Avatar name="John Doe" status="offline" />
    </>
  );
}`,
};
