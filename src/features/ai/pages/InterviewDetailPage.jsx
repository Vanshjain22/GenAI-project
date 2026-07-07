import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Target, MessageSquare, AlertTriangle, Calendar } from "lucide-react";
import { useInterview } from "../hooks/useInterview";
import { ScoreRing } from "../../../components/ui/ScoreRing";
import { PageHeader } from "../../../components/ui/PageHeader";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import { EmptyState } from "../../../components/ui/EmptyState";
import "../interview.scss";

export default function InterviewDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentReport: report, loading, error, fetchReportById, handleDeleteReport } =
    useInterview();

  useEffect(() => {
    fetchReportById(id);
  }, [id, fetchReportById]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this interview report?")) return;
    try {
      await handleDeleteReport(id);
      navigate("/interview");
    } catch {
      alert("Failed to delete.");
    }
  };

  const getScoreColor = (score) => {
    if (score >= 75) return "var(--color-success)";
    if (score >= 50) return "var(--color-warning)";
    return "var(--color-danger)";
  };

  if (loading) return <LoadingSpinner message="Loading report…" />;

  if (error || !report) {
    return (
      <EmptyState
        icon={<MessageSquare size={28} />}
        title="Report not found"
        description={error || "This report does not exist."}
        action={
          <Link to="/interview" className="button secondary-button">
            <ArrowLeft size={16} />
            Back to Reports
          </Link>
        }
      />
    );
  }

  return (
    <div className="report-view">
      <PageHeader
        eyebrow="Interview Report"
        title="Interview Preparation Report"
        actions={
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <Link to="/interview" className="button secondary-button sm">
              <ArrowLeft size={15} />
              All Reports
            </Link>
            <button className="button danger-button sm" onClick={handleDelete}>
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        }
      />

      {/* Hero */}
      <section className="report-hero">
        <ScoreRing
          score={report.matchScore || 0}
          size={110}
          label="Match Score"
          color={getScoreColor(report.matchScore)}
        />
        <div className="report-hero-info">
          <h2>Job Description</h2>
          <p>{report.jobDescription || "—"}</p>
          {report.selfDescription && (
            <p style={{ marginTop: "0.5rem", color: "var(--color-text-3)", fontSize: "0.8rem" }}>
              {report.selfDescription}
            </p>
          )}
        </div>
      </section>

      {/* Technical Questions */}
      {report.technicalQuestions?.length > 0 && (
        <section>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1.25rem", fontSize: "1rem", fontWeight: 600 }}>
            <Target size={18} style={{ color: "var(--color-accent-light)" }} />
            Technical Questions
          </div>
          <div className="questions-list">
            {report.technicalQuestions.map((item, index) => (
              <div key={index} className="question-card">
                <div className="q-question">
                  <span style={{ color: "var(--color-accent-light)", marginRight: "0.5rem" }}>Q{index + 1}.</span>
                  {item.question}
                </div>
                {item.intention && (
                  <div className="q-intention">
                    <Target size={12} /> Intent: {item.intention}
                  </div>
                )}
                {item.answer && (
                  <div className="q-answer">
                    <strong style={{ color: "var(--color-success)", fontSize: "0.75rem", display: "block", marginBottom: "0.35rem" }}>
                      ✓ Suggested Answer
                    </strong>
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Behavioral Questions */}
      {report.behavioralQuestions?.length > 0 && (
        <section>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1.25rem", fontSize: "1rem", fontWeight: 600 }}>
            <MessageSquare size={18} style={{ color: "var(--color-pink-light)" }} />
            Behavioral Questions
          </div>
          <div className="questions-list">
            {report.behavioralQuestions.map((item, index) => (
              <div key={index} className="question-card">
                <div className="q-question">
                  <span style={{ color: "var(--color-pink-light)", marginRight: "0.5rem" }}>Q{index + 1}.</span>
                  {item.question}
                </div>
                {item.intention && (
                  <div className="q-intention" style={{ color: "var(--color-pink-light)" }}>
                    <MessageSquare size={12} /> Intent: {item.intention}
                  </div>
                )}
                {item.answer && (
                  <div className="q-answer">
                    <strong style={{ color: "var(--color-success)", fontSize: "0.75rem", display: "block", marginBottom: "0.35rem" }}>
                      ✓ Suggested Answer
                    </strong>
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skill Gaps */}
      {report.skillGaps?.length > 0 && (
        <section>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1.25rem", fontSize: "1rem", fontWeight: 600 }}>
            <AlertTriangle size={18} style={{ color: "var(--color-warning)" }} />
            Skill Gaps
          </div>
          <div className="report-pills">
            {report.skillGaps.map((gap, index) => (
              <div key={index} className="skill-pill">
                {gap.skill}
                <span className={`pill-severity ${gap.severity}`}>{gap.severity}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Preparation Plan */}
      {report.preparationPlan?.length > 0 && (
        <section>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1.25rem", fontSize: "1rem", fontWeight: 600 }}>
            <Calendar size={18} style={{ color: "var(--color-success)" }} />
            7-Day Preparation Plan
          </div>
          <div className="plan-grid">
            {report.preparationPlan.map((item, index) => (
              <div key={index} className="plan-day-card">
                <div className="day-header">
                  <div className="day-number">{item.day}</div>
                  <div className="day-focus">{item.focus}</div>
                </div>
                <ul>
                  {item.tasks?.map((task, taskIndex) => (
                    <li key={taskIndex}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
