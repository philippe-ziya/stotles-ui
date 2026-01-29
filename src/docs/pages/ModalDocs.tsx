// Modal component documentation

import { useState } from "react";
import styled from "@emotion/styled";
import { Text, Flex } from "styles/utility-components";
import Modal from "components/modal/Modal";
import Button from "components/button/Button";
import ComponentPreview from "../components/ComponentPreview";
import { modalExamples } from "../code-examples/modal";

function ModalDocs() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [topOpen, setTopOpen] = useState(false);
  const [noCloseOpen, setNoCloseOpen] = useState(false);

  return (
    <div>
      <Text h1>Modal</Text>
      <Description>
        Modals overlay the page content to focus user attention on a specific task
        or piece of information. They block interaction with the rest of the page.
      </Description>

      <ComponentPreview title="Basic" code={modalExamples.basic}>
        <Button onClick={() => setBasicOpen(true)}>Open Modal</Button>
        <Modal open={basicOpen} onOpenChange={setBasicOpen}>
          <ModalContent>
            <Text h2>Modal Title</Text>
            <Text color="sysTextSecondary">
              This is the modal content. You can put any content here.
            </Text>
            <Flex gap={12} style={{ marginTop: 24 }}>
              <Button buttonType="secondary" onClick={() => setBasicOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setBasicOpen(false)}>Confirm</Button>
            </Flex>
          </ModalContent>
        </Modal>
      </ComponentPreview>

      <Section>
        <Text h2>Position</Text>
        <Text color="sysTextSecondary">
          Modals can be positioned in the center or near the top of the screen.
        </Text>
      </Section>

      <ComponentPreview title="Top Position" code={modalExamples.topPosition}>
        <Button onClick={() => setTopOpen(true)}>Open Top Modal</Button>
        <Modal open={topOpen} onOpenChange={setTopOpen} position="top-center">
          <ModalContent>
            <Text h2>Top Positioned Modal</Text>
            <Text color="sysTextSecondary">
              This modal appears near the top of the screen.
            </Text>
            <Button onClick={() => setTopOpen(false)} style={{ marginTop: 24 }}>
              Close
            </Button>
          </ModalContent>
        </Modal>
      </ComponentPreview>

      <Section>
        <Text h2>Without Close Button</Text>
        <Text color="sysTextSecondary">
          The corner close button can be hidden when you want to control dismissal differently.
        </Text>
      </Section>

      <ComponentPreview title="No Close Button" code={modalExamples.noCloseButton}>
        <Button onClick={() => setNoCloseOpen(true)}>Open Modal</Button>
        <Modal
          open={noCloseOpen}
          onOpenChange={setNoCloseOpen}
          showCloseButton={false}
        >
          <ModalContent>
            <Text h2>Modal Without Close Button</Text>
            <Text color="sysTextSecondary">
              This modal doesn't have a close button in the corner.
            </Text>
            <Button onClick={() => setNoCloseOpen(false)} style={{ marginTop: 24 }}>
              Dismiss
            </Button>
          </ModalContent>
        </Modal>
      </ComponentPreview>
    </div>
  );
}

export default ModalDocs;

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

const ModalContent = styled.div({
  minWidth: 400,
  "& h2": {
    marginBottom: 12,
  },
});
