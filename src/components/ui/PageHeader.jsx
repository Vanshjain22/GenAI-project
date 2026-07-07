import "../shared.scss";

/**
 * @param {string} eyebrow - Small label above the title
 * @param {string} title
 * @param {string} description
 * @param {React.ReactNode} actions - Buttons/links to render on the right
 */
export function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="shared-page-header">
      <div className="page-header-left">
        {eyebrow && <span className="page-header-eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p className="page-header-description">{description}</p>}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  );
}
