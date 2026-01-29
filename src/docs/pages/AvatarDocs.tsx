// Avatar component documentation

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import Avatar from "components/avatar/Avatar";
import ComponentPreview from "../components/ComponentPreview";
import { avatarExamples } from "../code-examples/avatar";

function AvatarDocs() {
  return (
    <div>
      <Text h1>Avatar</Text>
      <Description>
        Avatars represent users or entities. They display a profile image or
        initials derived from the user's name as a fallback.
      </Description>

      <ComponentPreview title="With initials" code={avatarExamples.default}>
        <Avatar name="John Doe" />
      </ComponentPreview>

      <ComponentPreview title="With image" code={avatarExamples.withImage}>
        <Avatar
          src="https://i.pravatar.cc/150?img=3"
          alt="User profile"
          name="John Doe"
        />
      </ComponentPreview>

      <Section>
        <Text h2>Sizes</Text>
        <Text color="sysTextSecondary">
          Avatars come in small (24px), medium (32px), and large (40px) sizes.
        </Text>
      </Section>

      <ComponentPreview title="Size variants" code={avatarExamples.sizes}>
        <Row>
          <Avatar name="John Doe" size="small" />
          <Avatar name="John Doe" size="medium" />
          <Avatar name="John Doe" size="large" />
        </Row>
      </ComponentPreview>

      <Section>
        <Text h2>Status Indicator</Text>
        <Text color="sysTextSecondary">
          Add a status indicator to show user availability.
        </Text>
      </Section>

      <ComponentPreview title="Status variants" code={avatarExamples.status}>
        <Row>
          <Avatar name="Online User" status="online" />
          <Avatar name="Busy User" status="busy" />
          <Avatar name="Offline User" status="offline" />
        </Row>
      </ComponentPreview>
    </div>
  );
}

export default AvatarDocs;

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

const Row = styled.div({
  display: "flex",
  alignItems: "center",
  gap: 16,
});
