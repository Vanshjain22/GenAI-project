import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Plus, Calendar, Trash2, Eye, Building } from "lucide-react";
import { useJobMatch } from "../hooks/useJobMatch";
import { PageHeader } from "../../../components/ui/PageHeader";
import { EmptyState } from "../../../components/ui/EmptyState";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import { Badge } from "../../../components/ui/Badge";
import "../jobMatch.scss";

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
  if (score >= 55) return "var(--color-warning)";
  return "var(--color-danger)";
}

export default function JobMatchListPage() {
  const { jobMatches, loading, error, fetchJobMatches, handleDeleteJobMatch } = useJobMatch();

  useEffect(() => {
    fetchJobMatches();
  }, [fetchJobMatches]);

  const onDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm("Delete this job match analysis?")) return;
    try {
      await handleDeleteJobMatch(id);
    } catch {
      alert("Failed to delete the job match report.");
    }
  };

  return (
    <div className="job-match-page">
      <PageHeader
        eyebrow="Job Match"
        title="ATS & Job Compatibility Analyses"
        description="See how well your resumes align with target job roles and optimize your ATS scoring."
        actions={
          <Link to="/job-match/new" className="button primary-button">
            <Plus size={16} />
            Analyze Job Match
          </Link>
        }
      />

      {loading && <LoadingSpinner message="Loading job matches…" />}

      {!loading && error && (
        <div
          style={{
            padding: "1rem",
            background: "var(--color-danger-dim)",
            border: "1px solid rgba(239, 68, 68, 0.25)",
            borderRadius: "var(--radius)",
            color: "var(--color-danger)",
            marginBottom: "1rem",
          }}
        >
          {error}
        </div>
      )}

      {!loading && !error && jobMatches.length === 0 && (
        <EmptyState
          icon={<Briefcase size={28} />}
          title="No analyses yet"
          description="Upload or enter a job description to compare it against one of your resumes."
          action={
            <Link to="/job-match/new" className="button primary-button">
              <Plus size={16} />
              New Job Match Analysis
            </Link>
          }
        />
      )}

      {!loading && jobMatches.length > 0 && (
        <div className="job-match-grid">
          {jobMatches.map((match) => (
            <div key={match.id} className="job-match-card">
              <div className="jmc-header">
                <div className="jmc-scores">
                  <div className="jmc-score-item">
                    <span
                      className="score-val"
                      style={{ color: getScoreColor(match.matchPercentage) }}
                    >
                      {match.matchPercentage || 0}%
                    </span>
                    <span className="score-lbl">Match</span>
                  </div>
                  <div className="jmc-score-item">
                    <span
                      className="score-val"
                      style={{ color: getScoreColor(match.atsScore) }}
                    >
                      {match.atsScore || 0}%
                    </span>
                    <span className="score-lbl">ATS</span>
                  </div>
                </div>
                <button
                  className="button icon-button sm danger-button"
                  title="Delete analysis"
                  onClick={(e) => onDelete(e, match.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="jmc-body">
                <div className="jmc-company">
                  <Building size={12} style={{ marginRight: "0.25rem", verticalAlign: "middle" }} />
                  {match.companyName}
                </div>
                <div className="jmc-title">{match.jobTitle}</div>
                {match.overallRecommendation && (
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--color-text-2)",
                      lineHeight: 1.5,
                      marginTop: "0.5rem",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {match.overallRecommendation}
                  </p>
                )}
              </div>

              <div className="jmc-meta">
                <Calendar size={12} />
                <span>{formatDate(match.generatedAt || match.createdAt)}</span>
              </div>

              <div className="jmc-footer">
                <Link to={`/job-match/${match.id}`} className="button primary-button sm">
                  <Eye size={14} />
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
