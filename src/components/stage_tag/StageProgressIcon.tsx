// Circular progress indicator for stage tags

interface StageProgressIconProps {
  /** Progress value from 0 to 1 */
  progress: number;
  /** Color of the progress ring and fill */
  color: string;
  /** Size in pixels (default 12) */
  size?: number;
}

export const StageProgressIcon = ({ progress, color, size = 12 }: StageProgressIconProps) => {
  const radius = size / 2 - 1;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);
  const center = size / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Background ring */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="1"
        opacity="0.3"
      />
      {/* Progress arc */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${center} ${center})`}
      />
      {/* Center dot */}
      <circle cx={center} cy={center} r={radius - 2} fill={color} />
    </svg>
  );
};

export type { StageProgressIconProps };
