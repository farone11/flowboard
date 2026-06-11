interface MiniChartProps {
  data: number[];
  color?: string;
  height?: number;
  filled?: boolean;
}

/**
 * Inline SVG sparkline for stat cards.
 */
export default function MiniChart({ data, color = '#d4941a', height = 40, filled = true }: MiniChartProps) {
  if (!data || data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 120;
  const padY = 2;

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = padY + ((max - v) / range) * (height - padY * 2);
    return `${x},${y}`;
  });

  const polyline = points.join(' ');
  const fillPath = `M ${points[0]} L ${points.slice(1).join(' L ')} L ${width},${height} L 0,${height} Z`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      {filled && (
        <path
          d={fillPath}
          fill={color}
          fillOpacity={0.08}
        />
      )}
      <polyline
        points={polyline}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Last point dot */}
      <circle
        cx={points[points.length - 1].split(',')[0]}
        cy={points[points.length - 1].split(',')[1]}
        r={2.5}
        fill={color}
      />
    </svg>
  );
}
