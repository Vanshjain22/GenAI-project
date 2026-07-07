import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, Plus, Calendar, Trash2, Eye, Building } from "lucide-react";
import { useCoverLetter } from "../hooks/useCoverLetter";
import { PageHeader } from "../../../components/ui/PageHeader";
import { EmptyState } from "../../../components/ui/EmptyState";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import { Badge } from "../../../components/ui/Badge";
import "../coverLetter.scss";

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default function CoverLetterListPage() {
  const { coverLetters, loading, error, fetchCoverLetters, handleDelete } = useCoverLetter();

  useEffect(() => {
    fetchCoverLetters();
  }, [fetchCoverLetters]);

  const onDelete = async (id) => {
    if (!window.confirm("Delete this cover letter?")) return;
    try {
      await handleDelete(id);
    } catch {
      alert("Failed to delete.");
    }
  };

  return (
    <div className="cover-letter-page">
      <PageHeader
        eyebrow="Cover Letter"
        title="My Cover Letters"
        description="AI-generated cover letters tailored to each job application."
        actions={
          <Link to="/cover-letter/new" className="button primary-button">
            <Plus size={16} />
            New Cover Letter
          </Link>
        }
      />

      {loading && <LoadingSpinner message="Loading cover letters…" />}

      {!loading && error && (
        <div style={{ padding: "1rem", background: "var(--color-danger-dim)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "var(--radius)", color: "var(--color-danger)" }}>
          {error}
        </div>
      )}

      {!loading && !error && coverLetters.length === 0 && (
        <EmptyState
          icon={<Mail size={28} />}
          title="No cover letters yet"
          description="Generate a tailored cover letter for any job in seconds."
          action={
            <Link to="/cover-letter/new" className="button primary-button">
              <Plus size={16} />
              Generate Cover Letter
            </Link>
          }
        />
      )}

      {!loading && coverLetters.length > 0 && (
        <div className="cl-grid">
          {coverLetters.map((cl) => (
            <div key={cl.id} className="cl-card">
              <div className="cl-top">
                <div className="cl-icon">
                  <Mail size={20} />
                </div>
                <div className="cl-info">
                  <div className="cl-company">
                    <Building size={14} style={{ marginRight: "0.35rem", verticalAlign: "middle" }} />
                    {cl.companyName}
                  </div>
                  <div className="cl-role">{cl.jobTitle}</div>
                </div>
              </div>

              <div className="cl-meta">
                <Badge type="success">{cl.tone || "Professional"}</Badge>
                <Calendar size={12} />
                {formatDate(cl.createdAt)}
              </div>

              {cl.coverLetterContent && (
                <p className="cl-preview">{cl.coverLetterContent}</p>
              )}

              <div className="cl-footer">
                <Link to={`/cover-letter/${cl.id}`} className="button secondary-button sm">
                  <Eye size={14} />
                  View
                </Link>
                <button className="button danger-button sm" onClick={() => onDelete(cl.id)}>
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
