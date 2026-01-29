// Modal component code examples

export const modalExamples = {
  basic: `import { useState } from 'react';
import Modal from 'components/modal/Modal';
import Button from 'components/button/Button';

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal open={open} onOpenChange={setOpen}>
        <h2>Modal Title</h2>
        <p>This is the modal content.</p>
        <Button onClick={() => setOpen(false)}>Close</Button>
      </Modal>
    </>
  );
}`,

  topPosition: `import { useState } from 'react';
import Modal from 'components/modal/Modal';
import Button from 'components/button/Button';

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal open={open} onOpenChange={setOpen} position="top-center">
        <h2>Top Positioned Modal</h2>
        <p>This modal appears near the top of the screen.</p>
      </Modal>
    </>
  );
}`,

  noCloseButton: `import { useState } from 'react';
import Modal from 'components/modal/Modal';
import Button from 'components/button/Button';

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        showCloseButton={false}
      >
        <h2>Modal Without Close Button</h2>
        <p>This modal doesn't have a close button in the corner.</p>
        <Button onClick={() => setOpen(false)}>Dismiss</Button>
      </Modal>
    </>
  );
}`,
};
