import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, FileText } from "lucide-react";
import { useResume } from "../hooks/useResume";
import { ResumeCard } from "../components/ResumeCard";
import { PageHeader } from "../../../components/ui/PageHeader";
import { EmptyState } from "../../../components/ui/EmptyState";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import "../resume.scss";

export default function ResumeListPage() {
  const { resumes, loading, error, fetchResumes, handleDeleteResume } = useResume();
  const navigate = useNavigate();

  useEffect(() => {
    fetchResumes();
  }, [fetchResumes]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resume?")) return;
    try {
      await handleDeleteResume(id);
    } catch {
      alert("Failed to delete resume. Please try again.");
    }
  };

  return (
    <div className="resume-page">
      <PageHeader
        eyebrow="Resume Builder"
        title="My Resumes"
        description="Create and manage your professional resumes with AI assistance."
        actions={
          <Link to="/resume/new" className="button primary-button">
            <Plus size={16} />
            New Resume
          </Link>
        }
      />

      {loading && <LoadingSpinner message="Loading resumes…" />}

      {!loading && error && (
        <div
          style={{
            padding: "1rem",
            background: "var(--color-danger-dim)",
            border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: "var(--radius)",
            color: "var(--color-danger)",
            marginBottom: "1rem",
          }}
        >
          {error}
        </div>
      )}

      {!loading && !error && resumes.length === 0 && (
        <EmptyState
          icon={<FileText size={28} />}
          title="No resumes yet"
          description="Create your first resume and let AI help you write every section."
          action={
            <Link to="/resume/new" className="button primary-button">
              <Plus size={16} />
              Create Resume
            </Link>
          }
        />
      )}

      {!loading && resumes.length > 0 && (
        <div className="resume-grid">
          {resumes.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
