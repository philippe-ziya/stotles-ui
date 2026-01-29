// Tabs component documentation

import { useState } from "react";
import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import Tabs from "components/tabs/Tabs";
import ComponentPreview from "../components/ComponentPreview";
import { tabsExamples } from "../code-examples/tabs";

function TabsDocs() {
  const [controlledTab, setControlledTab] = useState("tab1");

  return (
    <div>
      <Text h1>Tabs</Text>
      <Description>
        Tabs organize content into multiple sections that users can navigate between.
        Built on Radix UI for robust accessibility and keyboard navigation.
      </Description>

      <ComponentPreview title="Primary" code={tabsExamples.primary}>
        <TabsWrapper>
          <Tabs
            defaultValue="tab1"
            items={[
              { key: "tab1", label: "Account", children: <TabContent>Account settings content</TabContent> },
              { key: "tab2", label: "Security", children: <TabContent>Security settings content</TabContent> },
              { key: "tab3", label: "Notifications", children: <TabContent>Notification preferences content</TabContent> },
            ]}
          />
        </TabsWrapper>
      </ComponentPreview>

      <Section>
        <Text h2>Secondary Variant</Text>
        <Text color="sysTextSecondary">
          A more subtle variant for secondary navigation.
        </Text>
      </Section>

      <ComponentPreview title="Secondary" code={tabsExamples.secondary}>
        <TabsWrapper>
          <Tabs
            defaultValue="tab1"
            variant="secondary"
            items={[
              { key: "tab1", label: "Overview", children: <TabContent>Overview content</TabContent> },
              { key: "tab2", label: "Details", children: <TabContent>Details content</TabContent> },
              { key: "tab3", label: "History", children: <TabContent>History content</TabContent> },
            ]}
          />
        </TabsWrapper>
      </ComponentPreview>

      <Section>
        <Text h2>With Icons</Text>
        <Text color="sysTextSecondary">
          Tabs can include icons from the Untitled UI icon set.
        </Text>
      </Section>

      <ComponentPreview title="Icons" code={tabsExamples.withIcons}>
        <TabsWrapper>
          <Tabs
            defaultValue="tab1"
            items={[
              { key: "tab1", label: "Home", icon: "home02", children: <TabContent>Home content</TabContent> },
              { key: "tab2", label: "Settings", icon: "settings01", children: <TabContent>Settings content</TabContent> },
              { key: "tab3", label: "Files", icon: "file02", children: <TabContent>Files content</TabContent> },
            ]}
          />
        </TabsWrapper>
      </ComponentPreview>

      <Section>
        <Text h2>With Badges</Text>
        <Text color="sysTextSecondary">
          Badges can indicate counts or status on tabs.
        </Text>
      </Section>

      <ComponentPreview title="Badges" code={tabsExamples.withBadges}>
        <TabsWrapper>
          <Tabs
            defaultValue="tab1"
            items={[
              { key: "tab1", label: "Inbox", badge: "5", children: <TabContent>Inbox content</TabContent> },
              { key: "tab2", label: "Sent", children: <TabContent>Sent content</TabContent> },
              { key: "tab3", label: "Drafts", badge: "2", children: <TabContent>Drafts content</TabContent> },
            ]}
          />
        </TabsWrapper>
      </ComponentPreview>

      <Section>
        <Text h2>Full Width</Text>
        <Text color="sysTextSecondary">
          Tabs can stretch to fill the available width.
        </Text>
      </Section>

      <ComponentPreview title="Full Width" code={tabsExamples.fullWidth}>
        <TabsWrapper>
          <Tabs
            defaultValue="tab1"
            fullWidth
            items={[
              { key: "tab1", label: "First", children: <TabContent>First tab content</TabContent> },
              { key: "tab2", label: "Second", children: <TabContent>Second tab content</TabContent> },
              { key: "tab3", label: "Third", children: <TabContent>Third tab content</TabContent> },
            ]}
          />
        </TabsWrapper>
      </ComponentPreview>

      <Section>
        <Text h2>Controlled</Text>
        <Text color="sysTextSecondary">
          Tabs can be controlled externally via value and onChange props.
        </Text>
      </Section>

      <ComponentPreview title="Controlled" code={tabsExamples.controlled}>
        <TabsWrapper>
          <Tabs
            value={controlledTab}
            onChange={setControlledTab}
            items={[
              { key: "tab1", label: "One", children: <TabContent>Tab one content</TabContent> },
              { key: "tab2", label: "Two", children: <TabContent>Tab two content</TabContent> },
            ]}
          />
        </TabsWrapper>
      </ComponentPreview>
    </div>
  );
}

export default TabsDocs;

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

const TabsWrapper = styled.div({
  width: "100%",
});

const TabContent = styled.div({
  padding: "16px 0",
});
