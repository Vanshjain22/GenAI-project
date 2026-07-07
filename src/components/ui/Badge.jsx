import "../shared.scss";

/**
 * Severity badge: "low" | "medium" | "high"
 * Type badge: "success" | "warning" | "danger" | "info" | "accent" | "pink"
 */
export function Badge({ children, severity, type, className = "" }) {
  const cls = severity
    ? `badge-${severity}`
    : type
    ? `badge-${type}`
    : "badge-info";

  return (
    <span className={`shared-badge ${cls} ${className}`}>
      {children}
    </span>
  );
}
