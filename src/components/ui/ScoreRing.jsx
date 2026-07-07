import "../shared.scss";

/**
 * Circular SVG score ring.
 * @param {number} score - 0–100
 * @param {number} size - SVG size in px (default 96)
 * @param {string} label - Text below the ring
 * @param {string} color - Stroke colour
 */
export function ScoreRing({
  score = 0,
  size = 96,
  label = "Score",
  color,
}) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.max(0, Math.min(100, score));
  const offset = circumference - (clampedScore / 100) * circumference;

  const getColor = () => {
    if (color) return color;
    if (clampedScore >= 75) return "var(--color-success)";
    if (clampedScore >= 50) return "var(--color-warning)";
    return "var(--color-danger)";
  };

  return (
    <div className="score-ring-wrapper">
      <svg
        className="score-ring-svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={6}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getColor()}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)" }}
        />
        {/* Text — rotate back */}
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          fill="var(--color-text)"
          fontSize={size * 0.2}
          fontWeight="700"
          fontFamily="Outfit, sans-serif"
          style={{ transform: "rotate(90deg)", transformOrigin: "center", transformBox: "fill-box" }}
        >
          {clampedScore}%
        </text>
      </svg>
      <span className="score-ring-label">{label}</span>
    </div>
  );
}
