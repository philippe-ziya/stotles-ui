// Live component preview with source code below

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import CodeBlock from "./CodeBlock";

type ComponentPreviewProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  code: string;
  darkBackground?: boolean;
};

function ComponentPreview({
  title,
  description,
  children,
  code,
  darkBackground = false,
}: ComponentPreviewProps) {
  return (
    <PreviewContainer>
      <PreviewHeader>
        <Text h3>{title}</Text>
        {description && <Text color="sysTextSecondary">{description}</Text>}
      </PreviewHeader>
      <PreviewArea darkBackground={darkBackground}>{children}</PreviewArea>
      <CodeBlock code={code} />
    </PreviewContainer>
  );
}

export default ComponentPreview;

const PreviewContainer = styled.div(({ theme }) => ({
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  borderRadius: 8,
  overflow: "hidden",
  marginBottom: 32,
}));

const PreviewHeader = styled.div(({ theme }) => ({
  padding: "16px 20px",
  borderBottom: `1px solid ${theme.colors.sysBorderDecorative}`,
  backgroundColor: theme.colors.sysBackgroundDefault,

  "& h3": {
    marginBottom: 4,
  },

  "& p": {
    fontSize: 13,
  },
}));

const PreviewArea = styled.div<{ darkBackground: boolean }>(
  ({ theme, darkBackground }) => ({
    padding: 32,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    flexWrap: "wrap",
    minHeight: 80,
    backgroundColor: darkBackground
      ? theme.colors.sysBackgroundInverse
      : theme.colors.sysBackgroundDefault,
  })
);
