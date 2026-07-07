import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Map, Plus, Calendar, Trash2, Eye } from "lucide-react";
import { useRoadmap } from "../hooks/useRoadmap";
import { PageHeader } from "../../../components/ui/PageHeader";
import { EmptyState } from "../../../components/ui/EmptyState";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import "../roadmap.scss";

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default function RoadmapListPage() {
  const { roadmaps, loading, error, fetchRoadmaps, handleDelete } = useRoadmap();

  useEffect(() => {
    fetchRoadmaps();
  }, [fetchRoadmaps]);

  const onDelete = async (id) => {
    if (!window.confirm("Delete this career roadmap?")) return;
    try {
      await handleDelete(id);
    } catch {
      alert("Failed to delete.");
    }
  };

  return (
    <div className="roadmap-page">
      <PageHeader
        eyebrow="Career Roadmap"
        title="My Career Roadmaps"
        description="AI-generated learning paths toward your target roles."
        actions={
          <Link to="/career-roadmap/new" className="button primary-button">
            <Plus size={16} />
            New Roadmap
          </Link>
        }
      />

      {loading && <LoadingSpinner message="Loading roadmaps…" />}

      {!loading && error && (
        <div style={{ padding: "1rem", background: "var(--color-danger-dim)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "var(--radius)", color: "var(--color-danger)" }}>
          {error}
        </div>
      )}

      {!loading && !error && roadmaps.length === 0 && (
        <EmptyState
          icon={<Map size={28} />}
          title="No career roadmaps yet"
          description="Generate a personalized learning path toward your target role."
          action={
            <Link to="/career-roadmap/new" className="button primary-button">
              <Plus size={16} />
              Generate Roadmap
            </Link>
          }
        />
      )}

      {!loading && roadmaps.length > 0 && (
        <div className="roadmap-grid">
          {roadmaps.map((roadmap) => (
            <div key={roadmap.id} className="roadmap-card">
              <div className="rc-top">
                <div className="rc-icon">
                  <Map size={20} />
                </div>
                <div className="rc-role">{roadmap.targetRole}</div>
              </div>

              {roadmap.missingSkills?.length > 0 && (
                <div className="rc-skills-preview">
                  {roadmap.missingSkills.slice(0, 3).map((skill) => (
                    <span key={skill} className="skill-chip">{skill}</span>
                  ))}
                  {roadmap.missingSkills.length > 3 && (
                    <span className="more-chip">+{roadmap.missingSkills.length - 3} more</span>
                  )}
                </div>
              )}

              <div className="rc-meta">
                <Calendar size={12} />
                {formatDate(roadmap.createdAt)}
                {roadmap.estimatedTimeline && (
                  <>
                    <span>·</span>
                    {roadmap.estimatedTimeline}
                  </>
                )}
              </div>

              <div className="rc-footer">
                <Link to={`/career-roadmap/${roadmap.id}`} className="button secondary-button sm">
                  <Eye size={14} />
                  View
                </Link>
                <button className="button danger-button sm" onClick={() => onDelete(roadmap.id)}>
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
