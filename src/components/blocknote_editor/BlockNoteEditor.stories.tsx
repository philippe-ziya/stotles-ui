import { useRef } from "react";
import { PartialBlock } from "@blocknote/core";
import type { Meta, StoryObj } from "@storybook/react";

import Button from "../button/Button";
import { BlockNoteEditor, BlockNoteEditorRef } from "./BlockNoteEditor";

const meta: Meta<typeof BlockNoteEditor> = {
  title: "Design System v4 / BlockNoteEditor",
  component: BlockNoteEditor,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    theme: {
      control: { type: "radio" },
      options: ["light", "dark"],
    },
    editable: {
      control: { type: "boolean" },
    },
    sideMenu: {
      control: { type: "boolean" },
    },
    staticFormattingToolbar: {
      control: { type: "boolean" },
    },
    minHeight: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    theme: "light",
    editable: true,
    sideMenu: false,
    staticFormattingToolbar: false,
    minHeight: "400px",
  },
};

export const WithInitialContent: Story = {
  args: {
    ...Default.args,
    initialContent: [
      {
        type: "heading",
        props: { level: 1 },
        content: "Welcome to BlockNote Editor",
      },
      {
        type: "paragraph",
        content: "This is a paragraph with some **bold** and *italic* text.",
      },
      {
        type: "bulletListItem",
        content: "First item in a bullet list",
      },
      {
        type: "bulletListItem",
        content: "Second item in a bullet list",
      },
      {
        type: "paragraph",
        content: "You can add links, format text, and create various block types.",
      },
    ],
  },
};

export const ReadOnly: Story = {
  args: {
    ...WithInitialContent.args,
    editable: false,
  },
};

export const WithSideMenu: Story = {
  args: {
    ...Default.args,
    sideMenu: true,
  },
};

export const DarkTheme: Story = {
  args: {
    ...Default.args,
    theme: "dark",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

export const SmallHeight: Story = {
  args: {
    ...Default.args,
    minHeight: "200px",
  },
};

export const WithOnChange: Story = {
  args: {
    ...Default.args,
    onChange: (content: PartialBlock[]) => {
      console.log("Content changed:", content);
    },
  },
};

export const WithRef: Story = {
  render: () => {
    const Component = () => {
      const editorRef = useRef<BlockNoteEditorRef>(null);

      const handleGetContent = () => {
        if (editorRef.current) {
          const content = editorRef.current.getContent();
          console.log("Current content:", content);
          alert("Content logged to console!");
        }
      };

      const handleClearContent = () => {
        if (editorRef.current) {
          editorRef.current.clearContent();
        }
      };

      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", gap: "8px" }}>
            <Button onClick={handleGetContent}>Get Content</Button>
            <Button onClick={handleClearContent} buttonType="secondary">
              Clear Content
            </Button>
          </div>
          <BlockNoteEditor
            ref={editorRef}
            initialContent={[
              {
                type: "paragraph",
                content: "This editor has a ref attached. Try the buttons above!",
              },
            ]}
          />
        </div>
      );
    };

    return <Component />;
  },
};

export const WithStaticToolbar: Story = {
  args: {
    ...Default.args,
    staticFormattingToolbar: true,
    minHeight: "500px",
    initialContent: [
      {
        type: "heading",
        props: { level: 2 },
        content: "Static Formatting Toolbar",
      },
      {
        type: "paragraph",
        content: "This editor has a static formatting toolbar that stays visible at the top.",
      },
    ],
  },
};

export const FullFeatured: Story = {
  args: {
    theme: "light",
    editable: true,
    sideMenu: true,
    staticFormattingToolbar: true,
    minHeight: "500px",
    initialContent: [
      {
        type: "heading",
        props: { level: 2 },
        content: "Full Featured Editor",
      },
      {
        type: "paragraph",
        content:
          "This editor has all features enabled including the side menu and static formatting toolbar.",
      },
    ],
    onChange: (content: PartialBlock[]) => {
      console.log("Content updated:", content);
    },
  },
};
