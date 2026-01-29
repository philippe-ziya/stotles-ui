// UIcon - Untitled UI icon component
// Icons based on Untitled UI free icon set

import React from "react";

// Standard Untitled UI icons
type StandardIconName =
  | "xClose"
  | "chevronDown"
  | "chevronUp"
  | "chevronLeft"
  | "chevronRight"
  | "checkCircle"
  | "infoCircle"
  | "checkOutlined"
  | "check"
  | "lock01"
  | "alertCircle"
  | "arrowUpRight"
  | "folderPlus"
  | "file02"
  | "filePlus02"
  | "settings01"
  | "xCircle"
  | "slashCircle01"
  | "spinner"
  | "wallet02"
  | "user01"
  | "user"
  | "link01"
  | "image04"
  | "reverseLeft"
  | "reverseRight"
  | "paywallStar"
  | "star01"
  | "plus"
  | "minus"
  | "search"
  | "edit02"
  | "trash01"
  | "copy01"
  | "download01"
  | "upload01"
  | "eye"
  | "eyeOff"
  | "calendar";

// Custom icons (plan icons, etc.)
export type CustomIconKey =
  | "bidPart"
  | "growth"
  | "expert"
  | "basic"
  | "tenderPart"
  | "pipelinePart"
  | "strategyPart"
  | string;

export type IconProps = {
  icon?: StandardIconName | CustomIconKey;
  svg?: React.ReactNode;
  size?: number;
  color?: string;
  fill?: string;
  className?: string;
};

export type UIconProps = IconProps;

// SVG path data for icons (from Untitled UI)
const iconPaths: Record<string, { path: string; viewBox?: string; fill?: boolean }> = {
  xClose: { path: "M18 6L6 18M6 6l12 12" },
  chevronDown: { path: "M6 9l6 6 6-6" },
  chevronUp: { path: "M18 15l-6-6-6 6" },
  chevronLeft: { path: "M15 18l-6-6 6-6" },
  chevronRight: { path: "M9 18l6-6-6-6" },
  checkCircle: { path: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3" },
  infoCircle: { path: "M12 16v-4m0-4h.01M22 12a10 10 0 11-20 0 10 10 0 0120 0z" },
  checkOutlined: { path: "M20 6L9 17l-5-5" },
  check: { path: "M20 6L9 17l-5-5" },
  lock01: { path: "M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zM7 11V7a5 5 0 0110 0v4" },
  alertCircle: { path: "M12 8v4m0 4h.01M22 12a10 10 0 11-20 0 10 10 0 0120 0z" },
  arrowUpRight: { path: "M7 17L17 7M17 7H7m10 0v10" },
  folderPlus: { path: "M12 10v6m-3-3h6M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" },
  file02: { path: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6" },
  filePlus02: { path: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6M12 18v-6M9 15h6" },
  settings01: { path: "M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" },
  xCircle: { path: "M15 9l-6 6m0-6l6 6m7-3a10 10 0 11-20 0 10 10 0 0120 0z" },
  slashCircle01: { path: "M4.93 4.93l14.14 14.14M22 12a10 10 0 11-20 0 10 10 0 0120 0z" },
  wallet02: { path: "M21 4H3a2 2 0 00-2 2v12a2 2 0 002 2h18a2 2 0 002-2V6a2 2 0 00-2-2zM1 10h22M7 15h.01M11 15h2" },
  user01: { path: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" },
  user: { path: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" },
  link01: { path: "M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" },
  image04: { path: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M8 10a2 2 0 100-4 2 2 0 000 4zM4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" },
  reverseLeft: { path: "M1 4v6h6M3.51 15a9 9 0 102.13-9.36L1 10" },
  reverseRight: { path: "M23 4v6h-6M20.49 15a9 9 0 11-2.12-9.36L23 10" },
  paywallStar: { path: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" },
  star01: { path: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" },
  plus: { path: "M12 5v14m-7-7h14" },
  minus: { path: "M5 12h14" },
  search: { path: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" },
  edit02: { path: "M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" },
  trash01: { path: "M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6" },
  copy01: { path: "M8 4H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2v-2M16 4h2a2 2 0 012 2v4M8 4a2 2 0 012-2h4a2 2 0 012 2M8 4a2 2 0 002 2h4a2 2 0 002-2" },
  download01: { path: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" },
  upload01: { path: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" },
  eye: { path: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z" },
  eyeOff: { path: "M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" },
  calendar: { path: "M21 10H3M16 2v4M8 2v4M7.8 22h8.4c1.68 0 2.52 0 3.162-.327a3 3 0 001.311-1.311C21 19.72 21 18.88 21 17.2V8.8c0-1.68 0-2.52-.327-3.162a3 3 0 00-1.311-1.311C18.72 4 17.88 4 16.2 4H7.8c-1.68 0-2.52 0-3.162.327a3 3 0 00-1.311 1.311C3 6.28 3 7.12 3 8.8v8.4c0 1.68 0 2.52.327 3.162a3 3 0 001.311 1.311C5.28 22 6.12 22 7.8 22z" },
};

const UIcon: React.FC<IconProps> = ({
  icon,
  svg,
  size = 16,
  color = "currentColor",
  fill = "none",
  className,
}) => {
  // If SVG is passed directly, clone and apply size
  if (svg) {
    return React.cloneElement(svg as React.ReactElement, {
      width: size,
      height: size,
      className,
    });
  }

  // Spinner has special animation
  if (icon === "spinner") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        style={{ animation: "spin 1s linear infinite" }}
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke={color}
          strokeWidth="2"
          opacity="0.25"
        />
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const iconData = icon ? iconPaths[icon] : undefined;

  if (!iconData) {
    // Placeholder for unknown icons
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="2"
          stroke={color}
          strokeWidth="2"
        />
        <text x="12" y="14" fontSize="8" textAnchor="middle" fill={color}>
          {icon?.slice(0, 2) || "?"}
        </text>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={iconData.viewBox || "0 0 24 24"}
      fill={iconData.fill ? color : fill}
      stroke={iconData.fill ? "none" : color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={iconData.path} />
    </svg>
  );
};

export default UIcon;
