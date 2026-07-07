import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, RefreshCw, Wand2, Copy, Check, Building, User, Calendar } from "lucide-react";
import { useCoverLetter } from "../hooks/useCoverLetter";
import { PageHeader } from "../../../components/ui/PageHeader";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import { EmptyState } from "../../../components/ui/EmptyState";
import { Badge } from "../../../components/ui/Badge";
import "../coverLetter.scss";

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default function CoverLetterDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    currentLetter: letter,
    loading,
    aiLoading,
    error,
    fetchCoverLetterById,
    handleDelete,
    handleRegenerate,
    handleImprove,
  } = useCoverLetter();

  const [copied, setCopied] = useState(false);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    fetchCoverLetterById(id);
  }, [id, fetchCoverLetterById]);

  const onDelete = async () => {
    if (!window.confirm("Delete this cover letter?")) return;
    try {
      await handleDelete(id);
      navigate("/cover-letter");
    } catch {
      setActionError("Failed to delete.");
    }
  };

  const onRegenerate = async () => {
    setActionError("");
    try {
      await handleRegenerate(id);
    } catch (err) {
      setActionError(err.message);
    }
  };

  const onImprove = async () => {
    setActionError("");
    try {
      await handleImprove(id);
    } catch (err) {
      setActionError(err.message);
    }
  };

  const onCopy = () => {
    if (letter?.coverLetterContent) {
      navigator.clipboard.writeText(letter.coverLetterContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) return <LoadingSpinner message="Loading cover letter…" />;

  if (error || !letter) {
    return (
      <EmptyState
        title="Cover letter not found"
        description={error || "This cover letter does not exist."}
        action={
          <Link to="/cover-letter" className="button secondary-button">
            <ArrowLeft size={16} />
            Back
          </Link>
        }
      />
    );
  }

  return (
    <div className="cl-detail-page">
      <PageHeader
        eyebrow="Cover Letter"
        title={`${letter.jobTitle} at ${letter.companyName}`}
        actions={
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link to="/cover-letter" className="button secondary-button sm">
              <ArrowLeft size={15} />
              Back
            </Link>
            <button className="button secondary-button sm" onClick={onCopy} disabled={aiLoading}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "Copied!" : "Copy"}
            </button>
            <button className="button secondary-button sm" onClick={onImprove} disabled={aiLoading}>
              <Wand2 size={15} />
              {aiLoading ? "Improving…" : "Improve"}
            </button>
            <button className="button primary-button sm" onClick={onRegenerate} disabled={aiLoading}>
              <RefreshCw size={15} />
              {aiLoading ? "Regenerating…" : "Regenerate"}
            </button>
            <button className="button danger-button sm" onClick={onDelete} disabled={aiLoading}>
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        }
      />

      {actionError && (
        <div style={{ padding: "0.75rem 1rem", background: "var(--color-danger-dim)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "var(--radius)", color: "var(--color-danger)", fontSize: "0.875rem", marginBottom: "0.5rem" }}>
          {actionError}
        </div>
      )}

      {aiLoading && (
        <LoadingSpinner message="AI is working on your cover letter…" />
      )}

      {!aiLoading && (
        <div className="cl-detail-grid">
          {/* Letter Content */}
          <div className="cl-content-card">
            <p className="cl-body-text">{letter.coverLetterContent || "No content available."}</p>
          </div>

          {/* Sidebar */}
          <div className="cl-sidebar">
            <div className="cl-meta-card">
              <h3>Details</h3>
              <div className="meta-row">
                <span className="meta-label">
                  <Building size={12} style={{ marginRight: "0.3rem" }} />
                  Company
                </span>
                <span className="meta-value">{letter.companyName}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Role</span>
                <span className="meta-value">{letter.jobTitle}</span>
              </div>
              {letter.hiringManager && (
                <div className="meta-row">
                  <span className="meta-label">
                    <User size={12} style={{ marginRight: "0.3rem" }} />
                    Hiring Manager
                  </span>
                  <span className="meta-value">{letter.hiringManager}</span>
                </div>
              )}
              <div className="meta-row">
                <span className="meta-label">Tone</span>
                <Badge type="success">{letter.tone || "Professional"}</Badge>
              </div>
              <div className="meta-row">
                <span className="meta-label">
                  <Calendar size={12} style={{ marginRight: "0.3rem" }} />
                  Generated
                </span>
                <span className="meta-value">{formatDate(letter.generatedAt || letter.createdAt)}</span>
              </div>
            </div>

            {/* Keywords */}
            {letter.keywordsUsed?.length > 0 && (
              <div className="cl-meta-card">
                <h3>Keywords Used</h3>
                <div className="keywords-list">
                  {letter.keywordsUsed.map((kw) => (
                    <span key={kw} className="kw">{kw}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
