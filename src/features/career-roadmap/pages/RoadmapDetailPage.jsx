import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Map, Clock, BookOpen, Target, Layers, AlertTriangle, Calendar, CheckSquare, Square, CheckCircle, Circle, Check } from "lucide-react";
import { useRoadmap } from "../hooks/useRoadmap";
import { PageHeader } from "../../../components/ui/PageHeader";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import { EmptyState } from "../../../components/ui/EmptyState";
import "../roadmap.scss";

export default function RoadmapDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentRoadmap: roadmap, loading, error, fetchRoadmapById, handleDelete } = useRoadmap();

  const [completedMilestones, setCompletedMilestones] = useState(() => {
    try {
      const saved = localStorage.getItem(`roadmap-${id}-milestones`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [completedTasks, setCompletedTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(`roadmap-${id}-tasks`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [completedProjects, setCompletedProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(`roadmap-${id}-projects`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [completedResources, setCompletedResources] = useState(() => {
    try {
      const saved = localStorage.getItem(`roadmap-${id}-resources`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [completedDSA, setCompletedDSA] = useState(() => {
    try {
      const saved = localStorage.getItem(`roadmap-${id}-dsa`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [completedSystemDesign, setCompletedSystemDesign] = useState(() => {
    try {
      const saved = localStorage.getItem(`roadmap-${id}-sysdesign`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [completedPrep, setCompletedPrep] = useState(() => {
    try {
      const saved = localStorage.getItem(`roadmap-${id}-prep`);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [activePrepTab, setActivePrepTab] = useState("dsa");

  useEffect(() => {
    if (id) {
      localStorage.setItem(`roadmap-${id}-milestones`, JSON.stringify(completedMilestones));
    }
  }, [completedMilestones, id]);

  useEffect(() => {
    if (id) {
      localStorage.setItem(`roadmap-${id}-tasks`, JSON.stringify(completedTasks));
    }
  }, [completedTasks, id]);

  useEffect(() => {
    if (id) {
      localStorage.setItem(`roadmap-${id}-projects`, JSON.stringify(completedProjects));
    }
  }, [completedProjects, id]);

  useEffect(() => {
    if (id) {
      localStorage.setItem(`roadmap-${id}-resources`, JSON.stringify(completedResources));
    }
  }, [completedResources, id]);

  useEffect(() => {
    if (id) {
      localStorage.setItem(`roadmap-${id}-dsa`, JSON.stringify(completedDSA));
    }
  }, [completedDSA, id]);

  useEffect(() => {
    if (id) {
      localStorage.setItem(`roadmap-${id}-sysdesign`, JSON.stringify(completedSystemDesign));
    }
  }, [completedSystemDesign, id]);

  useEffect(() => {
    if (id) {
      localStorage.setItem(`roadmap-${id}-prep`, JSON.stringify(completedPrep));
    }
  }, [completedPrep, id]);

  useEffect(() => {
    fetchRoadmapById(id);
  }, [id, fetchRoadmapById]);

  const onDelete = async () => {
    if (!window.confirm("Delete this career roadmap?")) return;
    try {
      await handleDelete(id);
      navigate("/career-roadmap");
    } catch {
      alert("Failed to delete.");
    }
  };

  if (loading) return <LoadingSpinner message="Loading roadmap…" />;

  if (error || !roadmap) {
    return (
      <EmptyState
        title="Roadmap not found"
        description={error || "This roadmap does not exist."}
        action={
          <Link to="/career-roadmap" className="button secondary-button">
            <ArrowLeft size={16} />
            Back
          </Link>
        }
      />
    );
  }  return (
    <div className="roadmap-detail-page">
      <PageHeader
        eyebrow="Career Roadmap"
        title={`Road to ${roadmap.targetRole}`}
        description={roadmap.estimatedTimeline ? `Estimated timeline: ${roadmap.estimatedTimeline}` : undefined}
        actions={
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <Link to="/career-roadmap" className="button secondary-button sm">
              <ArrowLeft size={15} />
              Back
            </Link>
            <button className="button danger-button sm" onClick={onDelete}>
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        }
      />

      <div className="roadmap-detail-grid">
        {/* LEFT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Missing Skills */}
          {roadmap.missingSkills?.length > 0 && (
            <div className="roadmap-section">
              <h3 style={{ color: "var(--color-warning)" }}>
                <AlertTriangle size={15} style={{ color: "var(--color-warning)" }} />
                Skills to Learn
              </h3>
              <div className="chip-list">
                {roadmap.missingSkills.map((skill) => (
                  <span key={skill} className="chip chip-warning">{skill}</span>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Technologies */}
          {roadmap.recommendedTechnologies?.length > 0 && (
            <div className="roadmap-section">
              <h3 style={{ color: "var(--color-info)" }}>
                <BookOpen size={15} style={{ color: "var(--color-info)" }} />
                Recommended Technologies
              </h3>
              <div className="chip-list">
                {roadmap.recommendedTechnologies.map((tech) => (
                  <span key={tech} className="chip chip-info">{tech}</span>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Certifications */}
          {roadmap.recommendedCertifications?.length > 0 && (
            <div className="roadmap-section">
              <h3 style={{ color: "var(--color-accent-light)" }}>
                <Layers size={15} style={{ color: "var(--color-accent-light)" }} />
                Recommended Certifications
              </h3>
              <div className="chip-list">
                {roadmap.recommendedCertifications.map((cert) => (
                  <span key={cert} className="chip chip-accent">{cert}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Current Skills */}
          {roadmap.currentSkills?.length > 0 && (
            <div className="roadmap-section">
              <h3 style={{ color: "var(--color-success)" }}>
                <Layers size={15} style={{ color: "var(--color-success)" }} />
                Your Current Skills
              </h3>
              <div className="chip-list">
                {roadmap.currentSkills.map((skill) => (
                  <span key={skill} className="chip chip-success">{skill}</span>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Projects */}
          {roadmap.recommendedProjects?.length > 0 && (
            <div className="roadmap-section">
              <h3 style={{ color: "var(--color-pink-light)" }}>
                <Target size={15} style={{ color: "var(--color-pink-light)" }} />
                Recommended Projects
              </h3>
              <ul className="bullet-list" style={{ listStyle: "none", padding: 0 }}>
                {roadmap.recommendedProjects.map((proj, i) => {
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
            </div>
          )}

          {/* Interview Preparation Hub (Tabbed + Scrollable Checklist) */}
          {((roadmap.recommendedDSATopics?.length > 0) || 
            (roadmap.recommendedSystemDesignTopics?.length > 0) || 
            (roadmap.interviewPreparationPlan?.length > 0)) && (
            <div className="roadmap-section">
              <h3 style={{ color: "var(--color-info)", marginBottom: "0.875rem" }}>
                <Layers size={15} style={{ color: "var(--color-info)" }} />
                Interview Preparation Hub
              </h3>

              {/* Tab Headers */}
              <div 
                className="prep-tab-headers" 
                style={{ 
                  display: "flex", 
                  gap: "0.35rem", 
                  background: "var(--color-surface-2)", 
                  padding: "0.25rem", 
                  borderRadius: "var(--radius-sm)", 
                  marginBottom: "1rem",
                  border: "1px solid var(--glass-border)"
                }}
              >
                {roadmap.recommendedDSATopics?.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActivePrepTab("dsa")}
                    style={{
                      flex: 1,
                      padding: "0.4rem 0.5rem",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      borderRadius: "calc(var(--radius-sm) - 2px)",
                      border: "none",
                      cursor: "pointer",
                      background: activePrepTab === "dsa" ? "var(--glass-bg-hover)" : "transparent",
                      color: activePrepTab === "dsa" ? "var(--color-info)" : "var(--color-text-3)",
                      transition: "var(--transition)",
                      borderBottom: activePrepTab === "dsa" ? "2px solid var(--color-info)" : "none"
                    }}
                  >
                    DSA Topics
                  </button>
                )}
                {roadmap.recommendedSystemDesignTopics?.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActivePrepTab("system-design")}
                    style={{
                      flex: 1,
                      padding: "0.4rem 0.5rem",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      borderRadius: "calc(var(--radius-sm) - 2px)",
                      border: "none",
                      cursor: "pointer",
                      background: activePrepTab === "system-design" ? "var(--glass-bg-hover)" : "transparent",
                      color: activePrepTab === "system-design" ? "var(--color-info)" : "var(--color-text-3)",
                      transition: "var(--transition)",
                      borderBottom: activePrepTab === "system-design" ? "2px solid var(--color-info)" : "none"
                    }}
                  >
                    System Design
                  </button>
                )}
                {roadmap.interviewPreparationPlan?.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActivePrepTab("checklist")}
                    style={{
                      flex: 1,
                      padding: "0.4rem 0.5rem",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      borderRadius: "calc(var(--radius-sm) - 2px)",
                      border: "none",
                      cursor: "pointer",
                      background: activePrepTab === "checklist" ? "var(--glass-bg-hover)" : "transparent",
                      color: activePrepTab === "checklist" ? "var(--color-info)" : "var(--color-text-3)",
                      transition: "var(--transition)",
                      borderBottom: activePrepTab === "checklist" ? "2px solid var(--color-info)" : "none"
                    }}
                  >
                    Prep Checklist
                  </button>
                )}
              </div>

              {/* Scrollable Tab Content */}
              <div 
                className="prep-tab-content custom-scrollbar" 
                style={{ 
                  maxHeight: "250px", 
                  overflowY: "auto", 
                  paddingRight: "0.35rem"
                }}
              >
                {activePrepTab === "dsa" && roadmap.recommendedDSATopics?.length > 0 && (
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {roadmap.recommendedDSATopics.map((topic, i) => {
                      const isDone = !!completedDSA[i];
                      return (
                        <li
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.4rem",
                            fontSize: "0.8rem",
                            color: "var(--color-text-2)",
                            marginBottom: "0.35rem",
                            padding: "0.25rem 0.4rem",
                            borderRadius: "var(--radius-sm)",
                            background: isDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                            border: isDone ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid transparent",
                            transition: "all 0.2s ease",
                            cursor: "pointer",
                            userSelect: "none"
                          }}
                          onClick={() => setCompletedDSA(prev => ({ ...prev, [i]: !prev[i] }))}
                        >
                          <input
                            type="checkbox"
                            checked={isDone}
                            readOnly
                            style={{
                              width: "12px",
                              height: "12px",
                              marginTop: "2px",
                              cursor: "pointer",
                              accentColor: "var(--color-info)"
                            }}
                          />
                          <span>{topic}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {activePrepTab === "system-design" && roadmap.recommendedSystemDesignTopics?.length > 0 && (
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {roadmap.recommendedSystemDesignTopics.map((topic, i) => {
                      const isDone = !!completedSystemDesign[i];
                      return (
                        <li
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.4rem",
                            fontSize: "0.8rem",
                            color: "var(--color-text-2)",
                            marginBottom: "0.35rem",
                            padding: "0.25rem 0.4rem",
                            borderRadius: "var(--radius-sm)",
                            background: isDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                            border: isDone ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid transparent",
                            transition: "all 0.2s ease",
                            cursor: "pointer",
                            userSelect: "none"
                          }}
                          onClick={() => setCompletedSystemDesign(prev => ({ ...prev, [i]: !prev[i] }))}
                        >
                          <input
                            type="checkbox"
                            checked={isDone}
                            readOnly
                            style={{
                              width: "12px",
                              height: "12px",
                              marginTop: "2px",
                              cursor: "pointer",
                              accentColor: "var(--color-info)"
                            }}
                          />
                          <span>{topic}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {activePrepTab === "checklist" && roadmap.interviewPreparationPlan?.length > 0 && (
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {roadmap.interviewPreparationPlan.map((prepItem, i) => {
                      const isDone = !!completedPrep[i];
                      return (
                        <li
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.4rem",
                            fontSize: "0.8rem",
                            color: "var(--color-text-2)",
                            marginBottom: "0.35rem",
                            padding: "0.25rem 0.4rem",
                            borderRadius: "var(--radius-sm)",
                            background: isDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                            border: isDone ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid transparent",
                            transition: "all 0.2s ease",
                            cursor: "pointer",
                            userSelect: "none"
                          }}
                          onClick={() => setCompletedPrep(prev => ({ ...prev, [i]: !prev[i] }))}
                        >
                          <input
                            type="checkbox"
                            checked={isDone}
                            readOnly
                            style={{
                              width: "12px",
                              height: "12px",
                              marginTop: "2px",
                              cursor: "pointer",
                              accentColor: "var(--color-warning)"
                            }}
                          />
                          <span>{prepItem}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Learning Milestones / Roadmap Steps */}
        {roadmap.learningRoadmap?.length > 0 && (
          <div className="roadmap-section full-width">
            <h3 style={{ color: "var(--color-accent-light)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Map size={15} style={{ color: "var(--color-accent-light)" }} />
                Learning Milestones
              </span>
              <span style={{ fontSize: "0.75rem", textTransform: "none", color: "var(--color-text-3)", fontWeight: 400 }}>
                Click milestone dot to mark completed
              </span>
            </h3>
            <div className="roadmap-steps">
              {roadmap.learningRoadmap.map((stepStr, i) => {
                const isMilestoneDone = !!completedMilestones[i];
                return (
                  <div key={i} className={`step ${isMilestoneDone ? 'completed' : ''}`} style={{ opacity: isMilestoneDone ? 0.75 : 1, transition: "var(--transition)" }}>
                    <div
                      className="step-dot"
                      style={{
                        background: isMilestoneDone ? "var(--color-success-dim)" : "var(--color-warning-dim)",
                        borderColor: isMilestoneDone ? "var(--color-success)" : "var(--color-warning)",
                        color: isMilestoneDone ? "var(--color-success)" : "var(--color-warning)",
                        cursor: "pointer"
                      }}
                      onClick={() => setCompletedMilestones(prev => ({ ...prev, [i]: !prev[i] }))}
                    >
                      {isMilestoneDone ? <Check size={14} /> : i + 1}
                    </div>
                    <div className="step-content" style={{ cursor: "pointer" }} onClick={() => setCompletedMilestones(prev => ({ ...prev, [i]: !prev[i] }))}>
                      <div className="step-phase" style={{
                        color: "var(--color-text)",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        padding: "0.25rem 0.5rem",
                        borderRadius: "var(--radius-sm)",
                        background: isMilestoneDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                        border: isMilestoneDone ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid transparent",
                        transition: "all 0.2s ease"
                      }}>
                        {stepStr}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Weekly Plan */}
        {roadmap.weeklyLearningPlan?.length > 0 && (
          <div className="roadmap-section full-width">
            <h3 style={{ color: "var(--color-success)" }}>
              <Calendar size={15} style={{ color: "var(--color-success)" }} />
              Weekly Learning Schedule
            </h3>
            <div className="weekly-plan-grid" style={{ gridTemplateColumns: "1fr" }}>
              <div className="week-card" style={{ padding: "1.25rem" }}>
                <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
                  {roadmap.weeklyLearningPlan.map((planItem, idx) => {
                    const isTaskDone = !!completedTasks[idx];
                    return (
                      <li
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.5rem",
                          fontSize: "0.875rem",
                          color: "var(--color-text-2)",
                          cursor: "pointer",
                          marginBottom: "0.625rem",
                          padding: "0.35rem 0.5rem",
                          borderRadius: "var(--radius-sm)",
                          background: isTaskDone ? "rgba(16, 185, 129, 0.05)" : "transparent",
                          border: isTaskDone ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid transparent",
                          transition: "all 0.2s ease",
                          userSelect: "none"
                        }}
                        onClick={() => setCompletedTasks(prev => ({ ...prev, [idx]: !prev[idx] }))}
                      >
                        <input
                          type="checkbox"
                          checked={isTaskDone}
                          readOnly
                          style={{
                            width: "14px",
                            height: "14px",
                            marginTop: "3px",
                            cursor: "pointer",
                            accentColor: "var(--color-warning)"
                          }}
                        />
                        <span>{planItem}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
