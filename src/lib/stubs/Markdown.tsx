// Stub Markdown component for design environment

import React from "react";

type MarkdownProps = {
  text: string;
  targetType?: string;
};

export function Markdown({ text }: MarkdownProps): React.ReactNode {
  return <span style={{ whiteSpace: "pre-wrap" }}>{text}</span>;
}
