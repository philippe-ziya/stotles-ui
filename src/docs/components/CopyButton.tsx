// Copy to clipboard button

import { useState } from "react";
import styled from "@emotion/styled";

type CopyButtonProps = {
  text: string;
};

function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <StyledButton onClick={handleCopy} type="button">
      {copied ? "Copied!" : "Copy"}
    </StyledButton>
  );
}

export default CopyButton;

const StyledButton = styled.button(({ theme }) => ({
  all: "unset",
  padding: "6px 12px",
  fontSize: 12,
  fontWeight: 500,
  fontFamily: "Inter, sans-serif",
  color: theme.colors.sysTextSecondary,
  backgroundColor: theme.colors.sysBackgroundDefault,
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  borderRadius: 4,
  cursor: "pointer",
  transition: "all 0.15s ease",

  "&:hover": {
    color: theme.colors.sysTextDefault,
    borderColor: theme.colors.sysBorderFunctional,
  },
}));
