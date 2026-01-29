// Stub for wouter router

import React from "react";

export const Link: React.FC<{
  href: string;
  children: React.ReactNode;
  className?: string;
}> = ({ href, children, className }) => (
  <a href={href} className={className}>
    {children}
  </a>
);

export const useLocation = () => ["/", () => {}] as const;
export const useRoute = () => [false, {}] as const;
