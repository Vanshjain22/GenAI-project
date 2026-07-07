import { useState, useEffect } from "react";
import { useLocation, Link, useNavigate, useParams } from "react-router-dom";
import { MessageSquare, Target, AlertTriangle, Calendar, CheckCircle, ArrowLeft, ChevronDown, ChevronUp, CheckSquare, Square, Award, Sparkles, Trash2 } from "lucide-react";
import { ScoreRing } from "../../components/ui/ScoreRing";
import { PageHeader } from "../../components/ui/PageHeader";
import { EmptyState } from "../../components/ui/EmptyState";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { getInterviewReportById, deleteInterviewReport } from "../../lib/api";
import "./interview.scss";

const ReportPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [report, setReport] = useState(location.state?.report || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (location.state?.report) {
      setReport(location.state.report);
      return;
    }
    if (id) {
      setLoading(true);
      setError(null);
      getInterviewReportById(id)
        .then((data) => {
          if (data?.report) {
            setReport(data.report);
          } else {
            setError("Report data not found.");
          }
        })
        .catch((err) => {
          setError(err?.response?.data?.message || "Failed to load interview report.");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id, location.state?.report]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this interview report?")) return;
    try {
      setLoading(true);
      await deleteInterviewReport(id || report?._id);
      navigate("/interview");
    } catch {
      alert("Failed to delete.");
    } finally {
      setLoading(false);
    }
  };

  const [preparedTech, setPreparedTech] = useState({});
  const [preparedBehavioral, setPreparedBehavioral] = useState({});
  const [expandedTech, setExpandedTech] = useState({});
  const [expandedBehavioral, setExpandedBehavioral] = useState({});
  const [completedTasks, setCompletedTasks] = useState({});

  const getDifficulty = (index) => {
    const diffs = [
      { text: "Medium", color: "var(--color-warning)", bg: "var(--color-warning-dim)" },
      { text: "Easy", color: "var(--color-success)", bg: "var(--color-success-dim)" },
      { text: "Hard", color: "var(--color-danger)", bg: "var(--color-danger-dim)" }
    ];
    return diffs[index % 3];
  };

  const getTopicTag = (questionText) => {
    const text = questionText.toLowerCase();
    if (text.includes("react") || text.includes("component") || text.includes("state")) return "React / Frontend";
    if (text.includes("node") || text.includes("express") || text.includes("api") || text.includes("rest")) return "Node / Backend";
    if (text.includes("mongo") || text.includes("database") || text.includes("schema")) return "Database / Schema";
    if (text.includes("performance") || text.includes("bottleneck") || text.includes("optimize") || text.includes("debug")) return "Performance & Debugging";
    if (text.includes("gemini") || text.includes("llm") || text.includes("ai")) return "GenAI Integration";
    if (text.includes("scale") || text.includes("architecture")) return "Architecture & Scale";
    return "Core Engineering";
  };

  const getBehavioralTag = (questionText) => {
    const text = questionText.toLowerCase();
    if (text.includes("conflict") || text.includes("disagree") || text.includes("argument")) return "Conflict Resolution";
    if (text.includes("team") || text.includes("collaborate") || text.includes("together") || text.includes("peer")) return "Collaboration / Teamwork";
    if (text.includes("pressure") || text.includes("tight") || text.includes("deadline") || text.includes("stress")) return "Pressure Handling";
    if (text.includes("failure") || text.includes("mistake") || text.includes("failed")) return "Ownership & Resilience";
    if (text.includes("lead") || text.includes("mentor") || text.includes("initiative")) return "Leadership / Ownership";
    return "Problem Solving";
  };

  if (loading) return <LoadingSpinner message="Loading report…" />;

  if (error) {
    return (
      <EmptyState
        icon={<MessageSquare size={28} />}
        title="Report not found"
        description={error}
        action={
          <Link to="/interview" className="button secondary-button">
            <ArrowLeft size={16} />
            Back to Reports
          </Link>
        }
      />
    );
  }

  if (!report) {
    return (
      <EmptyState
        icon={<MessageSquare size={28} />}
        title="No report to display"
        description="Generate an interview report first to view your personalized preparation plan."
        action={
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
            <Link to="/interview/new" className="button primary-button">
              Generate Report
            </Link>
            <Link to="/interview" className="button secondary-button">
              View Saved Reports
            </Link>
          </div>
        }
      />
    );
  }

  const getScoreColor = (score) => {
    if (score >= 75) return "var(--color-success)";
    if (score >= 50) return "var(--color-warning)";
    return "var(--color-danger)";
  };

  return (
    <div className="report-view">
      <PageHeader
        eyebrow="Interview Report"
        title="Your Interview Preparation Report"
        description="AI-generated questions, skill gaps, and a 7-day preparation plan tailored to your background."
        actions={
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <Link to="/interview" className="button secondary-button sm">
              <ArrowLeft size={15} />
              All Reports
            </Link>
            {(id || report?._id) && (
              <button className="button danger-button sm" onClick={handleDelete} style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                <Trash2 size={14} />
                Delete
              </button>
            )}
            <Link to="/interview/new" className="button primary-button sm">
              New Report
            </Link>
          </div>
        }
      />

      {/* Hero — Score + Job Description */}
      <section className="report-hero">
        <div className="score-wrapper" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <ScoreRing
            score={report.matchScore || 0}
            size={110}
            label="Match Score"
            color={getScoreColor(report.matchScore)}
          />
          <div className="match-badge" style={{
            marginTop: "0.75rem",
            fontSize: "0.75rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            padding: "0.25rem 0.6rem",
            borderRadius: "999px",
            textAlign: "center",
            background: report.matchScore >= 75 ? "rgba(16,185,129,0.12)" : report.matchScore >= 50 ? "rgba(245,158,11,0.12)" : "rgba(239,68,68,0.12)",
            color: getScoreColor(report.matchScore),
            border: `1px solid ${report.matchScore >= 75 ? "rgba(16,185,129,0.2)" : report.matchScore >= 50 ? "rgba(245,158,11,0.2)" : "rgba(239,68,68,0.2)"}`
          }}>
            {report.matchScore >= 75 ? "Excellent Fit" : report.matchScore >= 50 ? "Good Fit" : "Needs Prep"}
          </div>
        </div>
        <div className="report-hero-info">
          <h2>Job Description Overview</h2>
          <p>{report.jobDescription || "No job description provided."}</p>
          {report.selfDescription && (
            <div style={{ marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid var(--glass-border)", color: "var(--color-text-3)", fontSize: "0.8rem", display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              <strong style={{ color: "var(--color-text-2)" }}>Candidate Profile Context:</strong>
              <span>{report.selfDescription}</span>
            </div>
          )}
        </div>
      </section>

      {/* Technical Questions */}
      {report.technicalQuestions?.length > 0 && (
        <section>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.625rem",
              marginBottom: "1.25rem",
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
            <Target size={18} style={{ color: "var(--color-accent-light)" }} />
            Technical Questions
            <span
              style={{
                fontSize: "0.75rem",
                padding: "0.2rem 0.6rem",
                background: "var(--color-accent-dim)",
                color: "var(--color-accent-light)",
                borderRadius: "999px",
              }}
            >
              {report.technicalQuestions.length}
            </span>
          </div>
          <div className="questions-list">
            {report.technicalQuestions.map((item, index) => {
              const difficulty = getDifficulty(index);
              const topic = getTopicTag(item.question);
              const isPrepared = !!preparedTech[index];
              const isExpanded = !!expandedTech[index];

              return (
                <div key={index} className={`question-card ${isPrepared ? 'prepared' : ''}`} style={{
                  borderLeft: isPrepared ? "3px solid var(--color-success)" : "1px solid var(--glass-border)",
                  transition: "var(--transition)",
                  background: isPrepared ? "rgba(16, 185, 129, 0.02)" : "var(--color-surface-2)"
                }}>
                  <div className="card-top-meta" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "0.875rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                      <span className="badge-topic" style={{
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        padding: "0.15rem 0.5rem",
                        borderRadius: "999px",
                        background: "rgba(124, 58, 237, 0.1)",
                        color: "var(--color-accent-light)",
                        border: "1px solid rgba(124, 58, 237, 0.2)"
                      }}>
                        {topic}
                      </span>
                      <span className="badge-difficulty" style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        padding: "0.15rem 0.5rem",
                        borderRadius: "999px",
                        background: difficulty.bg,
                        color: difficulty.color,
                        border: `1px solid ${difficulty.color}25`
                      }}>
                        {difficulty.text}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreparedTech(prev => ({ ...prev, [index]: !prev[index] }))}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        fontSize: "0.75rem",
                        color: isPrepared ? "var(--color-success)" : "var(--color-text-3)",
                        transition: "var(--transition)"
                      }}
                    >
                      {isPrepared ? <CheckSquare size={14} style={{ color: "var(--color-success)" }} /> : <Square size={14} />}
                      <span>{isPrepared ? "Prepared" : "Mark as Prepared"}</span>
                    </button>
                  </div>

                  <div className="q-question" style={{ fontSize: "0.95rem", color: "var(--color-text)", fontWeight: 600, marginBottom: "0.5rem" }}>
                    <span style={{ color: "var(--color-accent-light)", marginRight: "0.5rem" }}>
                      Q{index + 1}.
                    </span>
                    {item.question}
                  </div>

                  {item.intention && (
                    <div className="q-intention" style={{ marginTop: "0.5rem", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.8rem", color: "var(--color-accent-light)" }}>
                      <Target size={12} />
                      <span><strong>Intent:</strong> {item.intention}</span>
                    </div>
                  )}

                  {item.answer && (
                    <div className="q-answer-container" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "0.625rem", marginTop: "0.75rem" }}>
                      <button
                        type="button"
                        onClick={() => setExpandedTech(prev => ({ ...prev, [index]: !prev[index] }))}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.25rem",
                          fontSize: "0.8rem",
                          color: "var(--color-text-2)",
                          fontWeight: 500,
                          padding: "0.25rem 0",
                          width: "100%",
                          textAlign: "left"
                        }}
                      >
                        {isExpanded ? <ChevronUp size={14} style={{ color: "var(--color-accent)" }} /> : <ChevronDown size={14} style={{ color: "var(--color-accent)" }} />}
                        <span style={{ color: isExpanded ? "var(--color-text)" : "var(--color-text-2)" }}>
                          {isExpanded ? "Hide Suggested Answer" : "View Suggested Answer"}
                        </span>
                      </button>
                      
                      {isExpanded && (
                        <div className="q-answer" style={{ marginTop: "0.625rem", animation: "fadeIn 0.2s ease-out" }}>
                          <strong style={{ color: "var(--color-success)", fontSize: "0.75rem", display: "block", marginBottom: "0.35rem" }}>
                            ✓ Suggested Answer
                          </strong>
                          <p style={{ margin: 0, whiteSpace: "pre-line", fontSize: "0.875rem", color: "var(--color-text-2)", lineHeight: "1.7" }}>
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Behavioral Questions */}
      {report.behavioralQuestions?.length > 0 && (
        <section>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.625rem",
              marginBottom: "1.25rem",
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
            <MessageSquare size={18} style={{ color: "var(--color-pink-light)" }} />
            Behavioral Questions
            <span
              style={{
                fontSize: "0.75rem",
                padding: "0.2rem 0.6rem",
                background: "var(--color-pink-dim)",
                color: "var(--color-pink-light)",
                borderRadius: "999px",
              }}
            >
              {report.behavioralQuestions.length}
            </span>
          </div>
          <div className="questions-list">
            {report.behavioralQuestions.map((item, index) => {
              const difficulty = getDifficulty(index + 1); // offset offset difficulty sequence slightly
              const topic = getBehavioralTag(item.question);
              const isPrepared = !!preparedBehavioral[index];
              const isExpanded = !!expandedBehavioral[index];

              return (
                <div key={index} className={`question-card ${isPrepared ? 'prepared' : ''}`} style={{
                  borderLeft: isPrepared ? "3px solid var(--color-success)" : "1px solid var(--glass-border)",
                  transition: "var(--transition)",
                  background: isPrepared ? "rgba(16, 185, 129, 0.02)" : "var(--color-surface-2)"
                }}>
                  <div className="card-top-meta" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "0.875rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                      <span className="badge-topic" style={{
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        padding: "0.15rem 0.5rem",
                        borderRadius: "999px",
                        background: "rgba(244, 63, 94, 0.1)",
                        color: "var(--color-pink-light)",
                        border: "1px solid rgba(244, 63, 94, 0.2)"
                      }}>
                        {topic}
                      </span>
                      <span className="badge-difficulty" style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        padding: "0.15rem 0.5rem",
                        borderRadius: "999px",
                        background: difficulty.bg,
                        color: difficulty.color,
                        border: `1px solid ${difficulty.color}25`
                      }}>
                        {difficulty.text}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreparedBehavioral(prev => ({ ...prev, [index]: !prev[index] }))}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        fontSize: "0.75rem",
                        color: isPrepared ? "var(--color-success)" : "var(--color-text-3)",
                        transition: "var(--transition)"
                      }}
                    >
                      {isPrepared ? <CheckSquare size={14} style={{ color: "var(--color-success)" }} /> : <Square size={14} />}
                      <span>{isPrepared ? "Prepared" : "Mark as Prepared"}</span>
                    </button>
                  </div>

                  <div className="q-question" style={{ fontSize: "0.95rem", color: "var(--color-text)", fontWeight: 600, marginBottom: "0.5rem" }}>
                    <span style={{ color: "var(--color-pink-light)", marginRight: "0.5rem" }}>
                      Q{index + 1}.
                    </span>
                    {item.question}
                  </div>

                  {item.intention && (
                    <div className="q-intention" style={{ marginTop: "0.5rem", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.8rem", color: "var(--color-pink-light)" }}>
                      <MessageSquare size={12} />
                      <span><strong>Intent:</strong> {item.intention}</span>
                    </div>
                  )}

                  {item.answer && (
                    <div className="q-answer-container" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "0.625rem", marginTop: "0.75rem" }}>
                      <button
                        type="button"
                        onClick={() => setExpandedBehavioral(prev => ({ ...prev, [index]: !prev[index] }))}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.25rem",
                          fontSize: "0.8rem",
                          color: "var(--color-text-2)",
                          fontWeight: 500,
                          padding: "0.25rem 0",
                          width: "100%",
                          textAlign: "left"
                        }}
                      >
                        {isExpanded ? <ChevronUp size={14} style={{ color: "var(--color-pink)" }} /> : <ChevronDown size={14} style={{ color: "var(--color-pink)" }} />}
                        <span style={{ color: isExpanded ? "var(--color-text)" : "var(--color-text-2)" }}>
                          {isExpanded ? "Hide Suggested Answer" : "View Suggested Answer"}
                        </span>
                      </button>
                      
                      {isExpanded && (
                        <div className="q-answer" style={{ marginTop: "0.625rem", animation: "fadeIn 0.2s ease-out" }}>
                          <strong style={{ color: "var(--color-success)", fontSize: "0.75rem", display: "block", marginBottom: "0.35rem" }}>
                            ✓ Suggested Answer
                          </strong>
                          <p style={{ margin: 0, whiteSpace: "pre-line", fontSize: "0.875rem", color: "var(--color-text-2)", lineHeight: "1.7" }}>
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Skill Gaps */}
      {report.skillGaps?.length > 0 && (
        <section>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.625rem",
              marginBottom: "1.25rem",
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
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

      {/* 7-Day Preparation Plan */}
      {report.preparationPlan?.length > 0 && (
        <section>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.625rem",
              marginBottom: "1.25rem",
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
            <Calendar size={18} style={{ color: "var(--color-success)" }} />
            7-Day Preparation Plan
          </div>
          <div className="plan-grid">
            {report.preparationPlan.map((item, dayIdx) => (
              <div key={dayIdx} className="plan-day-card" style={{ transition: "var(--transition)" }}>
                <div className="day-header" style={{ borderBottom: "1px solid var(--glass-border)", paddingBottom: "0.5rem", marginBottom: "0.75rem" }}>
                  <div className="day-number" style={{ background: "rgba(16, 185, 129, 0.12)", color: "var(--color-success)", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
                    D{dayIdx + 1}
                  </div>
                  <div className="day-focus" style={{ fontSize: "0.875rem", fontWeight: 700 }}>{item.focus}</div>
                </div>
                <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
                  {item.tasks?.map((task, taskIdx) => {
                    const taskKey = `${dayIdx}-${taskIdx}`;
                    const isDone = !!completedTasks[taskKey];

                    return (
                      <li key={taskIdx} style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.5rem",
                        fontSize: "0.8rem",
                        color: "var(--color-text-2)",
                        marginBottom: "0.5rem",
                        padding: "0.35rem 0.5rem",
                        borderRadius: "var(--radius-sm)",
                        background: isDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                        border: isDone ? "1px solid rgba(16, 185, 129, 0.25)" : "1px solid transparent",
                        transition: "all 0.2s ease",
                        cursor: "pointer",
                        userSelect: "none"
                      }}
                      onClick={() => setCompletedTasks(prev => ({ ...prev, [taskKey]: !prev[taskKey] }))}
                      >
                        <input
                          type="checkbox"
                          checked={isDone}
                          readOnly
                          style={{
                            width: "14px",
                            height: "14px",
                            marginTop: "2px",
                            cursor: "pointer",
                            accentColor: "var(--color-success)"
                          }}
                        />
                        <span>{task}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ReportPage;
