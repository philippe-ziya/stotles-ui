import { useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";

import { normaliseMarkdownText } from "lib/utils";
import { createUseDebounce } from "lib/debounce";
import { Markdown } from "lib/stubs/Markdown";

interface EditableMarkdownTextProps {
  initialValue?: string;
  placeholder?: string;
  onSave?: (value: string) => void;
  hasEditAccess: boolean;
  padding?: string;
}

export default function EditableMarkdownText({
  initialValue = "",
  placeholder = "Click to edit",
  onSave,
  hasEditAccess,
  padding = "8px",
}: EditableMarkdownTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState<string>(initialValue);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [inputWidth, setInputWidth] = useState<number>();

  const useDebounce500 = createUseDebounce(500);
  const debouncedSave = useDebounce500((textToSave: string) => {
    if (textToSave !== initialValue && textToSave.length > 0) {
      onSave?.(textToSave);
    }
  });

  // Set input width to match container width
  useEffect(() => {
    if (containerRef.current) {
      setInputWidth(containerRef.current.offsetWidth);
    }
  }, [isEditing]);

  const handleBlur = async () => {
    setIsEditing(false);
    debouncedSave(text);
  };

  const textVal = () => {
    if (text === "") {
      return placeholder;
    }
    return text;
  };

  return (
    <Container
      ref={containerRef}
      padding={padding}
      onClick={() => {
        if (hasEditAccess) {
          setIsEditing(true);
        }
      }}
    >
      {isEditing ? (
        <StyledTextArea
          style={{ width: inputWidth }}
          placeholder={placeholder}
          value={text.replace(/\\n/g, "\n")}
          onBlur={handleBlur}
          onChange={(e) => {
            setText(e.target.value);
          }}
          autoFocus
        />
      ) : (
        <Markdown text={normaliseMarkdownText(textVal())} targetType="new-tab" />
      )}
    </Container>
  );
}

const Container = styled.div<{ padding: string }>(({ padding }) => ({
  cursor: "pointer",
  padding,
  borderRadius: "4px",
  transition: "all 0.2s ease-in-out",

  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.02)",
  },
}));

const StyledTextArea = styled.textarea({
  width: "100%",
  minHeight: "100px",
  padding: "8px",
  border: "1px solid #d9d9d9",
  borderRadius: "4px",
  fontSize: "14px",
  lineHeight: "1.5",
  resize: "vertical",
  fontFamily: "inherit",

  "&:focus": {
    outline: "none",
    borderColor: "#2569F9",
    boxShadow: "0 0 0 2px rgba(37, 105, 249, 0.2)",
  },
});
