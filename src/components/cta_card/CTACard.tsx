import styled from "@emotion/styled";

import { Flex, Text } from "styles/utility-components";
import Button from "../button/Button";

type CTACardProps = {
  title: string;
  description: string;
  buttonText: string;
  imageSrc: string;
  altText: string;
  onButtonClick: () => void;
  disabled?: boolean;
  horizontal?: boolean;
  imageStyles?: React.CSSProperties;
  height?: number;
};

export default function CTACard({
  title,
  description,
  buttonText,
  imageSrc,
  altText,
  onButtonClick,
  disabled = false,
  horizontal = false,
  imageStyles,
  height,
}: CTACardProps) {
  return (
    <Container horizontal={horizontal} height={height}>
      <IllustrationContainer horizontal={horizontal}>
        <img src={imageSrc} alt={altText} style={imageStyles} />
      </IllustrationContainer>

      <ContentContainer horizontal={horizontal}>
        <TextContainer>
          <Text body bold>
            {title}
          </Text>
          <Text description color="sysTextSecondary">
            {description}
          </Text>
        </TextContainer>
        <Button
          buttonType="secondary"
          icon="plus"
          onClick={onButtonClick}
          disabled={disabled}
          width={horizontal ? undefined : "144px"}
        >
          {buttonText}
        </Button>
      </ContentContainer>
    </Container>
  );
}

const CARD_HEIGHT = 300;

const Container = styled(Flex)<{ horizontal: boolean; height?: number }>(
  ({ theme, horizontal, height = CARD_HEIGHT }) => ({
    flex: 1,
    flexDirection: horizontal ? "row" : "column",
    overflow: "hidden",
    width: "100%",
    minWidth: 200,
    height: height ?? (horizontal ? CARD_HEIGHT : "auto"),
    minHeight: height ?? (horizontal ? CARD_HEIGHT : "auto"),

    borderRadius: 8,
    border: `1px solid ${theme.colors.sysBorderDecorative}`,
    backgroundColor: theme.colors.white,
  }),
);

const IllustrationContainer = styled(Flex)<{
  horizontal: boolean;
}>(({ theme, horizontal }) => ({
  flexShrink: 0,
  justifyContent: "center",
  alignItems: "center",
  order: horizontal ? 2 : 1,
  overflow: "hidden",
  width: horizontal ? "50%" : "100%",
  height: horizontal ? "100%" : 120,
  padding: horizontal ? 16 : 12,
  background: "linear-gradient(180deg, #FFF -47.34%, #F7F9FA 100%)",
  borderBottom: horizontal ? "none" : `1px solid ${theme.colors.sysBorderDecorative}`,
  borderLeft: horizontal ? `1px solid ${theme.colors.sysBorderDecorative}` : "none",
}));

const ContentContainer = styled(Flex)<{ horizontal: boolean }>(({ horizontal }) => ({
  flexDirection: "column",
  flex: 1,
  justifyContent: "space-between",
  order: horizontal ? 1 : 2,
  width: horizontal ? "50%" : "100%",
  padding: 24,
  minHeight: 0,
}));

const TextContainer = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: 8,
});
