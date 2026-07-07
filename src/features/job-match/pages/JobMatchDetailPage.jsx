import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, CheckCircle2, AlertTriangle, Lightbulb, Target, Trophy, Info } from "lucide-react";
import { useJobMatch } from "../hooks/useJobMatch";
import { PageHeader } from "../../../components/ui/PageHeader";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import { EmptyState } from "../../../components/ui/EmptyState";
import { ScoreRing } from "../../../components/ui/ScoreRing";
import "../jobMatch.scss";

export default function JobMatchDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentMatch: match, loading, error, fetchJobMatchById, handleDeleteJobMatch } = useJobMatch();

  const [completedAdjustments, setCompletedAdjustments] = useState(() => {
    try {
      const saved = localStorage.getItem(`jobmatch-${id}-adjustments`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [completedProjects, setCompletedProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(`jobmatch-${id}-projects`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [completedCertifications, setCompletedCertifications] = useState(() => {
    try {
      const saved = localStorage.getItem(`jobmatch-${id}-certs`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [completedTips, setCompletedTips] = useState(() => {
    try {
      const saved = localStorage.getItem(`jobmatch-${id}-tips`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });

  useEffect(() => {
    if (id) {
      localStorage.setItem(`jobmatch-${id}-adjustments`, JSON.stringify(completedAdjustments));
    }
  }, [completedAdjustments, id]);

  useEffect(() => {
    if (id) {
      localStorage.setItem(`jobmatch-${id}-projects`, JSON.stringify(completedProjects));
    }
  }, [completedProjects, id]);

  useEffect(() => {
    if (id) {
      localStorage.setItem(`jobmatch-${id}-certs`, JSON.stringify(completedCertifications));
    }
  }, [completedCertifications, id]);

  useEffect(() => {
    if (id) {
      localStorage.setItem(`jobmatch-${id}-tips`, JSON.stringify(completedTips));
    }
  }, [completedTips, id]);

  useEffect(() => {
    fetchJobMatchById(id);
  }, [id, fetchJobMatchById]);

  const onDelete = async () => {
    if (!window.confirm("Delete this analysis? This cannot be undone.")) return;
    try {
      await handleDeleteJobMatch(id);
      navigate("/job-match");
    } catch {
      alert("Failed to delete the analysis.");
    }
  };

  const getScoreColor = (score) => {
    if (score >= 75) return "var(--color-success)";
    if (score >= 55) return "var(--color-warning)";
    return "var(--color-danger)";
  };

  if (loading) return <LoadingSpinner message="Loading match details…" />;

  if (error || !match) {
    return (
      <EmptyState
        title="Job match analysis not found"
        description={error || "This job match analysis record does not exist or you do not have permission."}
        action={
          <Link to="/job-match" className="button secondary-button">
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
        }
      />
    );
  }

  return (
    <div className="job-match-detail-page">
      <PageHeader
        eyebrow="Job Match Analysis"
        title={`${match.jobTitle} at ${match.companyName}`}
        description="Comprehensive review of compatibility, ATS matching capability, and custom resume improvements."
        actions={
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link to="/job-match" className="button secondary-button sm">
              <ArrowLeft size={15} />
              Back
            </Link>
            <button className="button danger-button sm" onClick={onDelete}>
              <Trash2 size={15} />
              Delete Report
            </button>
          </div>
        }
      />

      <div className="detail-grid">
        {/* Scores Card */}
        <section className="scores-overview-card">
          <div className="scores-left">
            <ScoreRing
              score={match.matchPercentage || 0}
              size={110}
              label="Match Score"
              color={getScoreColor(match.matchPercentage)}
            />
            <ScoreRing
              score={match.atsScore || 0}
              size={110}
              label="ATS Score"
              color={getScoreColor(match.atsScore)}
            />
          </div>
          <div className="scores-right">
            <h2>Overall Compatibility</h2>
            <p>
              {match.overallRecommendation ||
                "Analysis complete. See below for exact breakdowns of matching credentials and keyword tuning recommendation."}
            </p>
          </div>
        </section>

        {/* Skills Mapping */}
        <section className="analysis-section skills-sec full-width">
          <h3>
            <Target size={14} /> Skills and Keywords Matching
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {match.matchingSkills?.length > 0 && (
              <div>
                <div style={{ fontSize: "0.8rem", color: "var(--color-text-3)", marginBottom: "0.5rem", fontWeight: 600 }}>
                  MATCHING SKILLS & KEYWORDS
                </div>
                <div className="skills-pills">
                  {match.matchingSkills.map((s) => (
                    <span key={s} className="skill-pill match">✓ {s}</span>
                  ))}
                </div>
              </div>
            )}
            {match.missingSkills?.length > 0 && (
              <div>
                <div style={{ fontSize: "0.8rem", color: "var(--color-text-3)", marginBottom: "0.5rem", fontWeight: 600 }}>
                  MISSING KEYWORDS (ATS GAP)
                </div>
                <div className="skills-pills">
                  {match.missingSkills.map((s) => (
                    <span key={s} className="skill-pill missing">✗ {s}</span>
                  ))}
                </div>
              </div>
            )}
            {match.recommendedSkills?.length > 0 && (
              <div>
                <div style={{ fontSize: "0.8rem", color: "var(--color-text-3)", marginBottom: "0.5rem", fontWeight: 600 }}>
                  RECOMMENDED SKILLS TO GAIN
                </div>
                <div className="skills-pills">
                  {match.recommendedSkills.map((s) => (
                    <span key={s} className="skill-pill recommended">✦ {s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Strengths */}
        {match.strengths?.length > 0 && (
          <section className="analysis-section strengths-sec">
            <h3>
              <CheckCircle2 size={14} /> Profile Strengths
            </h3>
            <ul className="suggestion-list">
              {match.strengths.map((str, i) => (
                <li key={i}>{str}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Weaknesses */}
        {match.weaknesses?.length > 0 && (
          <section className="analysis-section weaknesses-sec">
            <h3>
              <AlertTriangle size={14} /> Profile Gaps / Weaknesses
            </h3>
            <ul className="suggestion-list">
              {match.weaknesses.map((wk, i) => (
                <li key={i}>{wk}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Resume Suggestions */}
        {match.resumeSuggestions?.length > 0 && (
          <section className="analysis-section rec-sec">
            <h3 style={{ color: "var(--color-warning)" }}>
              <Lightbulb size={15} style={{ color: "var(--color-warning)" }} /> Resume Adjustments
            </h3>
            <ul className="suggestion-list" style={{ listStyle: "none", padding: 0 }}>
              {match.resumeSuggestions.map((sug, i) => {
                const isDone = !!completedAdjustments[i];
                return (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      color: "var(--color-text-2)",
                      marginBottom: "0.5rem",
                      padding: "0.35rem 0.5rem",
                      borderRadius: "var(--radius-sm)",
                      background: isDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                      border: isDone ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid transparent",
                      transition: "all 0.2s ease",
                      cursor: "pointer",
                      userSelect: "none"
                    }}
                    onClick={() => setCompletedAdjustments(prev => ({ ...prev, [i]: !prev[i] }))}
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      readOnly
                      style={{
                        width: "14px",
                        height: "14px",
                        marginTop: "3px",
                        cursor: "pointer",
                        accentColor: "var(--color-warning)"
                      }}
                    />
                    <span>{sug}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Project Suggestions */}
        {match.projectSuggestions?.length > 0 && (
          <section className="analysis-section rec-sec">
            <h3 style={{ color: "var(--color-pink-light)" }}>
              <Target size={15} style={{ color: "var(--color-pink-light)" }} /> Recommended Projects
            </h3>
            <ul className="suggestion-list" style={{ listStyle: "none", padding: 0 }}>
              {match.projectSuggestions.map((proj, i) => {
                const isDone = !!completedProjects[i];
                return (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      color: "var(--color-text-2)",
                      marginBottom: "0.5rem",
                      padding: "0.35rem 0.5rem",
                      borderRadius: "var(--radius-sm)",
                      background: isDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                      border: isDone ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid transparent",
                      transition: "all 0.2s ease",
                      cursor: "pointer",
                      userSelect: "none"
                    }}
                    onClick={() => setCompletedProjects(prev => ({ ...prev, [i]: !prev[i] }))}
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      readOnly
                      style={{
                        width: "14px",
                        height: "14px",
                        marginTop: "3px",
                        cursor: "pointer",
                        accentColor: "var(--color-pink)"
                      }}
                    />
                    <span>{proj}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Certification Suggestions */}
        {match.certificationSuggestions?.length > 0 && (
          <section className="analysis-section rec-sec">
            <h3 style={{ color: "var(--color-success)" }}>
              <Trophy size={15} style={{ color: "var(--color-success)" }} /> Recommended Certifications
            </h3>
            <ul className="suggestion-list" style={{ listStyle: "none", padding: 0 }}>
              {match.certificationSuggestions.map((cert, i) => {
                const isDone = !!completedCertifications[i];
                return (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      color: "var(--color-text-2)",
                      marginBottom: "0.5rem",
                      padding: "0.35rem 0.5rem",
                      borderRadius: "var(--radius-sm)",
                      background: isDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                      border: isDone ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid transparent",
                      transition: "all 0.2s ease",
                      cursor: "pointer",
                      userSelect: "none"
                    }}
                    onClick={() => setCompletedCertifications(prev => ({ ...prev, [i]: !prev[i] }))}
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      readOnly
                      style={{
                        width: "14px",
                        height: "14px",
                        marginTop: "3px",
                        cursor: "pointer",
                        accentColor: "var(--color-success)"
                      }}
                    />
                    <span>{cert}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Interview Preparation Tips */}
        {match.interviewPreparationTips?.length > 0 && (
          <section className="analysis-section rec-sec">
            <h3 style={{ color: "var(--color-info)" }}>
              <Info size={15} style={{ color: "var(--color-info)" }} /> Interview Focus Points
            </h3>
            <ul className="suggestion-list" style={{ listStyle: "none", padding: 0 }}>
              {match.interviewPreparationTips.map((tip, i) => {
                const isDone = !!completedTips[i];
                return (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      color: "var(--color-text-2)",
                      marginBottom: "0.5rem",
                      padding: "0.35rem 0.5rem",
                      borderRadius: "var(--radius-sm)",
                      background: isDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                      border: isDone ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid transparent",
                      transition: "all 0.2s ease",
                      cursor: "pointer",
                      userSelect: "none"
                    }}
                    onClick={() => setCompletedTips(prev => ({ ...prev, [i]: !prev[i] }))}
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      readOnly
                      style={{
                        width: "14px",
                        height: "14px",
                        marginTop: "3px",
                        cursor: "pointer",
                        accentColor: "var(--color-info)"
                      }}
                    />
                    <span>{tip}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
