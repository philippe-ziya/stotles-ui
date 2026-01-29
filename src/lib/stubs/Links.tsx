// Stub Links components for design environment

import React, { forwardRef } from "react";

export type TargetType = "new-tab" | "same-tab";

type TextLinkProps = {
  to: string;
  targetType?: TargetType;
  ellipsis?: boolean;
  children: React.ReactNode;
};

export const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(
  ({ to, targetType, ellipsis, children }, ref) => {
    return (
      <a
        ref={ref}
        href={to}
        target={targetType === "new-tab" ? "_blank" : undefined}
        rel={targetType === "new-tab" ? "noopener noreferrer" : undefined}
        style={ellipsis ? { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } : undefined}
      >
        {children}
      </a>
    );
  }
);

TextLink.displayName = "TextLink";
