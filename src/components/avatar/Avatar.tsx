// Avatar component for displaying user images or initials

import { forwardRef, ComponentPropsWithoutRef, useState, useCallback } from "react";
import styled from "@emotion/styled";
import { smoothTransition } from "styles/animations";

// --- Types ---

type AvatarSize = "small" | "medium" | "large";
type AvatarStatus = "online" | "offline" | "busy";

export interface AvatarProps extends ComponentPropsWithoutRef<"div"> {
  /** Image source URL */
  src?: string;
  /** Alt text for the image */
  alt?: string;
  /** User name for generating initials fallback */
  name?: string;
  /** Size variant */
  size?: AvatarSize;
  /** Online status indicator */
  status?: AvatarStatus;
}

// --- Helpers ---

const SIZE_MAP = {
  small: 24,
  medium: 32,
  large: 40,
} as const;

const STATUS_SIZE_MAP = {
  small: 8,
  medium: 10,
  large: 12,
} as const;

const FONT_SIZE_MAP = {
  small: 10,
  medium: 12,
  large: 14,
} as const;

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

// --- Component ---

const AvatarInternal = (
  { src, alt, name, size = "medium", status, ...rest }: AvatarProps,
  ref: React.Ref<HTMLDivElement>
) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  const showImage = src && !imageError;
  const initials = name ? getInitials(name) : "";

  return (
    <Wrapper ref={ref} $size={size} {...rest}>
      <AvatarContent $size={size}>
        {showImage ? (
          <Image src={src} alt={alt || name || "Avatar"} onError={handleImageError} />
        ) : (
          <Initials $size={size}>{initials}</Initials>
        )}
      </AvatarContent>
      {status && <StatusIndicator $size={size} $status={status} />}
    </Wrapper>
  );
};

// --- Styled Components ---

interface WrapperProps {
  $size: AvatarSize;
}

const Wrapper = styled.div<WrapperProps>(({ $size }) => ({
  position: "relative",
  display: "inline-flex",
  width: SIZE_MAP[$size],
  height: SIZE_MAP[$size],
  flexShrink: 0,
}));

const AvatarContent = styled.div<WrapperProps>(({ theme, $size }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: SIZE_MAP[$size],
  height: SIZE_MAP[$size],
  borderRadius: "50%",
  backgroundColor: theme.colors.sysPrimarySubtle,
  overflow: "hidden",
  transition: smoothTransition,
}));

const Image = styled.img({
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

interface InitialsProps {
  $size: AvatarSize;
}

const Initials = styled.span<InitialsProps>(({ theme, $size }) => ({
  color: theme.colors.sysPrimaryDefault,
  fontSize: FONT_SIZE_MAP[$size],
  fontWeight: 600,
  fontFamily: theme.font.fontFamily,
  lineHeight: 1,
  userSelect: "none",
}));

interface StatusIndicatorProps {
  $size: AvatarSize;
  $status: AvatarStatus;
}

const StatusIndicator = styled.span<StatusIndicatorProps>(({ theme, $size, $status }) => ({
  position: "absolute",
  bottom: 0,
  right: 0,
  width: STATUS_SIZE_MAP[$size],
  height: STATUS_SIZE_MAP[$size],
  borderRadius: "50%",
  border: `2px solid ${theme.colors.sysBackgroundDefault}`,
  boxSizing: "border-box",
  ...($status === "online" && {
    backgroundColor: theme.colors.sysSuccessDefault,
  }),
  ...($status === "offline" && {
    backgroundColor: theme.colors.sysTextInactive,
  }),
  ...($status === "busy" && {
    backgroundColor: theme.colors.sysDestructiveDefault,
  }),
}));

const Avatar = forwardRef(AvatarInternal);
Avatar.displayName = "Avatar";

export default Avatar;
