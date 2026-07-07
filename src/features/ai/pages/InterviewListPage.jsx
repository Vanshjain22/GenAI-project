import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MessageSquare, Plus, Calendar, Trash2, Eye } from "lucide-react";
import { useInterview } from "../hooks/useInterview";
import { PageHeader } from "../../../components/ui/PageHeader";
import { EmptyState } from "../../../components/ui/EmptyState";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import "../interview.scss";

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getScoreColor(score) {
  if (score >= 75) return "var(--color-success)";
  if (score >= 50) return "var(--color-warning)";
  return "var(--color-danger)";
}

export default function InterviewListPage() {
  const { reports, loading, error, fetchReports, handleDeleteReport, handleDeleteAll } =
    useInterview();

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this interview report?")) return;
    try {
      await handleDeleteReport(id);
    } catch {
      alert("Failed to delete report.");
    }
  };

  const handleDeleteAllReports = async () => {
    if (!window.confirm("Delete ALL interview reports? This cannot be undone.")) return;
    try {
      await handleDeleteAll();
    } catch {
      alert("Failed to delete all reports.");
    }
  };

  return (
    <div className="interview-page">
      <PageHeader
        eyebrow="Interview Prep"
        title="Interview Reports"
        description="All your AI-generated interview preparation reports."
        actions={
          <div style={{ display: "flex", gap: "0.75rem" }}>
            {reports.length > 0 && (
              <button
                className="button danger-button sm"
                onClick={handleDeleteAllReports}
              >
                <Trash2 size={14} />
                Clear All
              </button>
            )}
            <Link to="/interview/new" className="button primary-button">
              <Plus size={16} />
              New Report
            </Link>
          </div>
        }
      />

      {loading && <LoadingSpinner message="Loading reports…" />}

      {!loading && error && (
        <div
          style={{
            padding: "1rem",
            background: "var(--color-danger-dim)",
            border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: "var(--radius)",
            color: "var(--color-danger)",
          }}
        >
          {error}
        </div>
      )}

      {!loading && !error && reports.length === 0 && (
        <EmptyState
          icon={<MessageSquare size={28} />}
          title="No interview reports yet"
          description="Generate your first interview report to get tailored questions and a prep plan."
          action={
            <Link to="/interview/new" className="button primary-button">
              <Plus size={16} />
              Generate Report
            </Link>
          }
        />
      )}

      {!loading && reports.length > 0 && (
        <div className="interview-grid">
          {reports.map((report) => (
            <div key={report._id} className="interview-card">
              <div className="ic-header">
                <div className="ic-score">
                  <div
                    className="score-val"
                    style={{ color: getScoreColor(report.matchScore) }}
                  >
                    {report.matchScore || 0}%
                  </div>
                  <div className="score-lbl">Match</div>
                </div>
                <div className="ic-body">
                  <div className="ic-title">
                    {report.jobDescription?.slice(0, 80) || "Interview Report"}
                    {report.jobDescription?.length > 80 ? "…" : ""}
                  </div>
                  <div className="ic-meta">
                    <Calendar size={12} />
                    {formatDate(report.createdAt)}
                  </div>
                </div>
              </div>

              <div className="ic-stats">
                <div className="stat">
                  <div className="val">{report.technicalQuestions?.length || 0}</div>
                  <div className="lbl">Technical</div>
                </div>
                <div className="stat">
                  <div className="val">{report.behavioralQuestions?.length || 0}</div>
                  <div className="lbl">Behavioral</div>
                </div>
                <div className="stat">
                  <div className="val">{report.skillGaps?.length || 0}</div>
                  <div className="lbl">Skill Gaps</div>
                </div>
              </div>

              <div className="ic-footer">
                <Link to={`/interview/${report._id}`} className="button secondary-button sm">
                  <Eye size={14} />
                  View
                </Link>
                <button
                  className="button danger-button sm"
                  onClick={() => handleDelete(report._id)}
                >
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
