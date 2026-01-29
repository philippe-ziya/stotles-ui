// Card component code examples

export const cardExamples = {
  basic: `import Card from 'components/card/Card';

function Example() {
  return (
    <Card>
      <p>This is a basic card with default styling.</p>
    </Card>
  );
}`,

  clickable: `import Card from 'components/card/Card';

function Example() {
  return (
    <Card onClick={() => console.log('Card clicked')}>
      <h3>Clickable Card</h3>
      <p>Click this card to trigger an action.</p>
    </Card>
  );
}`,

  asLink: `import Card from 'components/card/Card';

function Example() {
  return (
    <Card href="/details">
      <h3>Link Card</h3>
      <p>This card navigates to another page when clicked.</p>
    </Card>
  );
}`,

  customWidth: `import Card from 'components/card/Card';

function Example() {
  return (
    <Card width={300}>
      <h3>Fixed Width Card</h3>
      <p>This card has a fixed width of 300px.</p>
    </Card>
  );
}`,
};
