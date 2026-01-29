// Shell layout: fixed sidebar + main content area

import { Outlet } from "react-router-dom";
import styled from "@emotion/styled";
import DocsSidebar from "./DocsSidebar";

function DocsLayout() {
  return (
    <LayoutWrapper>
      <DocsSidebar />
      <MainContent>
        <Outlet />
      </MainContent>
    </LayoutWrapper>
  );
}

export default DocsLayout;

const LayoutWrapper = styled.div({
  display: "flex",
  minHeight: "100vh",
});

const MainContent = styled.main(({ theme }) => ({
  marginLeft: 220,
  flex: 1,
  padding: "48px 64px",
  backgroundColor: theme.colors.sysBackgroundDefault,
}));
