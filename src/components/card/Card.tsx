import styled from "@emotion/styled";
import { Flex } from "styles/utility-components";

type Props = {
  width?: number;
  height?: number;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
  fullWidth?: boolean;
  backgroundColor?: string;
  borderRadius?: number;
  href?: string;
  padding?: number;
};

function Card({ children, onClick, href, ...rest }: Props) {
  const onClickHandler = onClick
    ? (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        onClick(e);
        if (!href) {
          e.preventDefault();
        }
        e.stopPropagation();
      }
    : undefined;
  return (
    <CardContainer
      as={href ? "a" : "div"}
      onClick={onClickHandler}
      tabIndex={0}
      href={href}
      {...rest}
    >
      {children}
    </CardContainer>
  );
}

export default Card;

const CardContainer = styled(Flex)<Omit<Props, "children">>(
  ({ theme, width, height, fullWidth, onClick, backgroundColor, padding, borderRadius, href }) => ({
    width: fullWidth ? "100%" : width,
    height,
    backgroundColor: backgroundColor ?? theme.colors.sysBackgroundDefault,
    flexDirection: "column",
    cursor: onClick || href ? "pointer" : "auto",
    borderRadius: borderRadius ?? 4,
    border: `1px solid ${theme.colors.sysBorderDecorative}`,
    padding: padding ?? 16,
    gap: 8,
    ...((onClick || href) && {
      transition: "background-color 0.2s, border-color 0.2s",

      // Exclude elements with cardHoverDisable class from triggering hover styles
      "&:hover:not(:has(.cardHoverDisable:hover))": {
        backgroundColor: theme.colors.sysPrimarySubtle,
        borderColor: theme.colors.sysPrimaryHover,
      },
      "&:focus": {
        borderColor: theme.colors.sysPrimaryPressed,
        backgroundColor: theme.colors.sysPrimarySubtleAlt,
      },
    }),
  }),
);
