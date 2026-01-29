import { useBlockNoteEditor, useComponentsContext } from "@blocknote/react";

import UIcon from "lib/icons/untitled_ui/UIcon";

export default function UndoButton() {
  const editor = useBlockNoteEditor();
  const Components = useComponentsContext();

  const handleUndo = () => {
    editor.undo();
  };

  if (!Components) {
    return <></>;
  }

  return (
    <Components.FormattingToolbar.Button
      label=""
      icon={<UIcon icon="reverseLeft" />}
      mainTooltip="Undo"
      onClick={handleUndo}
    />
  );
}
