import "../shared.scss";

/**
 * @param {React.ReactNode} icon - Lucide icon element
 * @param {string} title
 * @param {string} description
 * @param {React.ReactNode} action - Optional CTA button/link
 */
export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="shared-empty-state">
      {icon && <div className="empty-icon">{icon}</div>}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action && action}
    </div>
  );
}
