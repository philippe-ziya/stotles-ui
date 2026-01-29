// Plan icons for paid features

import React from "react";

type PlanIconProps = {
  color?: string;
  size?: number;
};

const PlaceholderIcon: React.FC<PlanIconProps> = ({ color = "#FFC932", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path
      d="M8 1l2.06 4.18L15 5.91l-3.5 3.41.83 4.82L8 11.77l-4.33 2.37.83-4.82L1 5.91l4.94-.73L8 1z"
      fill={color}
    />
  </svg>
);

export const paidIcons: Record<string, React.ReactNode> = {
  basic: <PlaceholderIcon />,
  growth: <PlaceholderIcon color="#4F86FA" />,
  expert: <PlaceholderIcon color="#785DC1" />,
  bidPart: <PlaceholderIcon color="#FA5766" />,
  tenderPart: <PlaceholderIcon color="#2BAB55" />,
  pipelinePart: <PlaceholderIcon color="#00CCCC" />,
  strategyPart: <PlaceholderIcon color="#2569F9" />,
};

export default PlaceholderIcon;
