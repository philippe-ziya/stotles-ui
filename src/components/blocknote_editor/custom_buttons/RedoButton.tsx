import { useBlockNoteEditor, useComponentsContext } from "@blocknote/react";

import UIcon from "lib/icons/untitled_ui/UIcon";

export default function RedoButton() {
  const editor = useBlockNoteEditor();
  const Components = useComponentsContext();

  const handleRedo = () => {
    editor.redo();
  };

  if (!Components) {
    return <></>;
  }

  return (
    <Components.FormattingToolbar.Button
      label=""
      icon={<UIcon icon="reverseRight" />}
      mainTooltip="Redo"
      onClick={handleRedo}
    />
  );
}
