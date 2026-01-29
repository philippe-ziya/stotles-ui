import React from "react";
import styled from "@emotion/styled";

type SidebarProps = {
  open: boolean;
  offsetTop?: number;
  children?: React.ReactNode;
};

function Sidebar({ open, offsetTop = 0, children }: SidebarProps) {
  return (
    <SidebarWrapper open={open} offsetTop={offsetTop}>
      <SidebarContent>{children}</SidebarContent>
    </SidebarWrapper>
  );
}

const SidebarContent = styled.div({
  flex: 1,
  overflowY: "auto",
  minHeight: 0,
});

const SidebarWrapper = styled.div<{ open: boolean; offsetTop: number }>(
  ({ theme, open, offsetTop }) => ({
    position: "sticky",
    top: offsetTop,
    width: open ? "350px" : "0px",
    minWidth: 0,
    height: `calc(100vh - ${offsetTop}px)`,
    maxHeight: `calc(100vh - ${offsetTop}px)`,
    backgroundColor: theme.colors.sysBackgroundDefault,
    overflow: "hidden",
    transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    display: "flex",
    flexDirection: "column",
    borderRight: open ? `1px solid ${theme.colors.sysBorderDecorative}` : 0,
    borderBottom: open ? `1px solid ${theme.colors.sysBorderDecorative}` : 0,
  }),
);

export default Sidebar;
