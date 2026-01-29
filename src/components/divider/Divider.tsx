import styled from "@emotion/styled";

import { ColorProp, getColorFromTheme } from "styles/themes";

type DividerProps = {
  color?: ColorProp;
  margin?: string;
  type?: "horizontal";
};

const Divider = styled.div<DividerProps>(({ theme, color, margin, type = "horizontal" }) => ({
  backgroundColor: getColorFromTheme(color, theme) ?? theme.colors.sysBorderDecorative,
  ...(type === "horizontal" && {
    width: "100%",
    height: 1,
    margin: margin ?? "8px 0",
  }),
}));

export default Divider;
