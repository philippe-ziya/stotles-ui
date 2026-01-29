// Syntax highlighted code display with copy button

import styled from "@emotion/styled";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import CopyButton from "./CopyButton";

type CodeBlockProps = {
  code: string;
  language?: string;
};

function CodeBlock({ code, language = "tsx" }: CodeBlockProps) {
  return (
    <CodeWrapper>
      <CopyButtonWrapper>
        <CopyButton text={code} />
      </CopyButtonWrapper>
      <SyntaxHighlighter
        language={language}
        style={oneLight}
        customStyle={{
          margin: 0,
          padding: "16px",
          paddingRight: "80px",
          fontSize: "13px",
          lineHeight: "160%",
          fontFamily: "Monaco, Consolas, 'Courier New', monospace",
          backgroundColor: "transparent",
        }}
      >
        {code.trim()}
      </SyntaxHighlighter>
    </CodeWrapper>
  );
}

export default CodeBlock;

const CodeWrapper = styled.div(({ theme }) => ({
  position: "relative",
  backgroundColor: theme.colors.sysBackgroundAlternative,
  borderRadius: "0 0 8px 8px",
  overflow: "auto",
}));

const CopyButtonWrapper = styled.div({
  position: "absolute",
  top: 12,
  right: 12,
});
