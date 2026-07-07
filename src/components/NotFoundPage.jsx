import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#07070f",
      color: "#fff",
      gap: "1.5rem",
      padding: "2rem",
      textAlign: "center",
    }}>
      <div style={{
        fontSize: "6rem",
        fontWeight: 900,
        background: "linear-gradient(135deg, #9d5cf6 0%, #e0267a 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        lineHeight: 1,
      }}>
        404
      </div>
      <h1 style={{ fontSize: "1.75rem", fontWeight: 800, margin: 0 }}>
        Page Not Found
      </h1>
      <p style={{ color: "rgba(255,255,255,0.55)", maxWidth: "400px", margin: 0, lineHeight: 1.6 }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/dashboard"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          background: "#9d5cf6",
          color: "#fff",
          borderRadius: "10px",
          padding: "0.75rem 1.75rem",
          fontWeight: 700,
          textDecoration: "none",
          fontSize: "0.95rem",
        }}
      >
        ← Back to Dashboard
      </Link>
    </div>
  );
}
