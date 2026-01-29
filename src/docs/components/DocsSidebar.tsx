// Navigation sidebar for documentation site

import { NavLink } from "react-router-dom";
import styled from "@emotion/styled";

// Components listed alphabetically
const componentItems = [
  { path: "/alert", label: "Alert" },
  { path: "/avatar", label: "Avatar" },
  { path: "/badge", label: "Badge" },
  { path: "/button", label: "Button" },
  { path: "/card", label: "Card" },
  { path: "/date-picker", label: "DatePicker" },
  { path: "/modal", label: "Modal" },
  { path: "/select", label: "Select" },
  { path: "/stage-tag", label: "StageTag" },
  { path: "/tabs", label: "Tabs" },
  { path: "/text-input", label: "TextInput" },
];

function DocsSidebar() {
  return (
    <SidebarWrapper>
      <Logo>Stotles Design</Logo>
      <Nav>
        <StyledNavLink to="/" end>
          Introduction
        </StyledNavLink>
        <StyledNavLink to="/colors">
          Colors
        </StyledNavLink>
        <NavDivider />
        <NavSectionLabel>Components</NavSectionLabel>
        {componentItems.map((item) => (
          <StyledNavLink key={item.path} to={item.path}>
            {item.label}
          </StyledNavLink>
        ))}
      </Nav>
    </SidebarWrapper>
  );
}

export default DocsSidebar;

const SidebarWrapper = styled.aside(({ theme }) => ({
  position: "fixed",
  left: 0,
  top: 0,
  width: 220,
  height: "100vh",
  borderRight: `1px solid ${theme.colors.sysBorderDecorative}`,
  backgroundColor: theme.colors.sysBackgroundDefault,
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
}));

const Logo = styled.div(({ theme }) => ({
  padding: "24px 24px 16px",
  fontSize: 16,
  fontWeight: 600,
  color: theme.colors.sysTextDefault,
  fontFamily: "Inter, sans-serif",
}));

const Nav = styled.nav({
  display: "flex",
  flexDirection: "column",
  padding: "8px 0",
});

const NavDivider = styled.div(({ theme }) => ({
  height: 1,
  backgroundColor: theme.colors.sysBorderDecorative,
  margin: "12px 24px",
}));

const NavSectionLabel = styled.div(({ theme }) => ({
  padding: "8px 24px 4px",
  fontSize: 11,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  color: theme.colors.sysTextSecondary,
  fontFamily: "Inter, sans-serif",
}));

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  display: "block",
  padding: "10px 24px",
  color: theme.colors.sysTextSecondary,
  textDecoration: "none",
  fontSize: 14,
  fontWeight: 400,
  fontFamily: "Inter, sans-serif",
  borderLeft: "2px solid transparent",
  transition: "all 0.15s ease",

  "&:hover": {
    color: theme.colors.sysPrimaryDefault,
    backgroundColor: theme.colors.sysPrimarySubtle,
  },

  "&.active": {
    color: theme.colors.sysPrimaryDefault,
    backgroundColor: theme.colors.sysPrimarySubtle,
    fontWeight: 500,
    borderLeftColor: theme.colors.sysPrimaryDefault,
  },
}));
