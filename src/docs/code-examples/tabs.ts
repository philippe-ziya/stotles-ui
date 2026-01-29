// Tabs component code examples

export const tabsExamples = {
  primary: `import Tabs from 'components/tabs/Tabs';

function Example() {
  return (
    <Tabs
      defaultValue="tab1"
      items={[
        { key: 'tab1', label: 'Account', children: <p>Account settings</p> },
        { key: 'tab2', label: 'Security', children: <p>Security settings</p> },
        { key: 'tab3', label: 'Notifications', children: <p>Notification preferences</p> },
      ]}
    />
  );
}`,

  secondary: `import Tabs from 'components/tabs/Tabs';

function Example() {
  return (
    <Tabs
      defaultValue="tab1"
      variant="secondary"
      items={[
        { key: 'tab1', label: 'Overview', children: <p>Overview content</p> },
        { key: 'tab2', label: 'Details', children: <p>Details content</p> },
        { key: 'tab3', label: 'History', children: <p>History content</p> },
      ]}
    />
  );
}`,

  withIcons: `import Tabs from 'components/tabs/Tabs';

function Example() {
  return (
    <Tabs
      defaultValue="tab1"
      items={[
        { key: 'tab1', label: 'Home', icon: 'home02', children: <p>Home</p> },
        { key: 'tab2', label: 'Settings', icon: 'settings01', children: <p>Settings</p> },
        { key: 'tab3', label: 'Files', icon: 'file02', children: <p>Files</p> },
      ]}
    />
  );
}`,

  withBadges: `import Tabs from 'components/tabs/Tabs';

function Example() {
  return (
    <Tabs
      defaultValue="tab1"
      items={[
        { key: 'tab1', label: 'Inbox', badge: '5', children: <p>Inbox content</p> },
        { key: 'tab2', label: 'Sent', children: <p>Sent content</p> },
        { key: 'tab3', label: 'Drafts', badge: '2', children: <p>Drafts content</p> },
      ]}
    />
  );
}`,

  fullWidth: `import Tabs from 'components/tabs/Tabs';

function Example() {
  return (
    <Tabs
      defaultValue="tab1"
      fullWidth
      items={[
        { key: 'tab1', label: 'First', children: <p>First tab content</p> },
        { key: 'tab2', label: 'Second', children: <p>Second tab content</p> },
        { key: 'tab3', label: 'Third', children: <p>Third tab content</p> },
      ]}
    />
  );
}`,

  controlled: `import { useState } from 'react';
import Tabs from 'components/tabs/Tabs';

function Example() {
  const [activeTab, setActiveTab] = useState('tab1');

  return (
    <Tabs
      value={activeTab}
      onChange={setActiveTab}
      items={[
        { key: 'tab1', label: 'One', children: <p>Tab one content</p> },
        { key: 'tab2', label: 'Two', children: <p>Tab two content</p> },
      ]}
    />
  );
}`,
};
