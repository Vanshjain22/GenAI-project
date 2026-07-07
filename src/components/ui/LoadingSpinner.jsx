import "../shared.scss";

export function LoadingSpinner({ message = "Loading...", fullPage = false, size = "md" }) {
  return (
    <div className={`shared-loading-spinner ${fullPage ? "full-page" : ""} ${size === "sm" ? "sm" : ""}`}>
      <div className="spinner-ring" />
      {message && <span>{message}</span>}
    </div>
  );
}
