"use client";

interface DaylightArcProps {
  progress: number; // 0–1
  isDaytime: boolean;
}

export function DaylightArc({ progress, isDaytime }: DaylightArcProps) {
  const width = 200;
  const height = 60;
  const cx = width / 2;
  const cy = height - 4;
  const rx = 88;
  const ry = 44;

  // Arc from left to right (semicircle above baseline)
  const startX = cx - rx;
  const startY = cy;
  const endX = cx + rx;
  const endY = cy;

  // Position of sun dot along the arc
  const angle = Math.PI * (1 - progress); // PI to 0
  const dotX = cx + rx * Math.cos(angle);
  const dotY = cy - ry * Math.sin(angle);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="transition-opacity duration-1000"
      style={{ opacity: isDaytime ? 0.6 : 0.2 }}
    >
      {/* Arc path */}
      <path
        d={`M ${startX} ${startY} A ${rx} ${ry} 0 0 1 ${endX} ${endY}`}
        fill="none"
        stroke="var(--muted)"
        strokeWidth="1"
        opacity="0.4"
      />

      {/* Progress arc */}
      {isDaytime && progress > 0 && (
        <>
          {/* Filled portion of arc */}
          <path
            d={`M ${startX} ${startY} A ${rx} ${ry} 0 0 1 ${dotX} ${dotY}`}
            fill="none"
            stroke="var(--sun-gold)"
            strokeWidth="1.5"
            opacity="0.7"
          />

          {/* Sun dot */}
          <circle
            cx={dotX}
            cy={dotY}
            r="3"
            fill="var(--sun-gold)"
          />
        </>
      )}

      {/* Baseline */}
      <line
        x1={startX}
        y1={cy}
        x2={endX}
        y2={cy}
        stroke="var(--muted)"
        strokeWidth="0.5"
        opacity="0.2"
      />
    </svg>
  );
}
