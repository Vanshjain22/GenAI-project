import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Map, ArrowLeft, Lightbulb } from "lucide-react";
import { generateCareerRoadmap, getAllResumes } from "../../../lib/api";
import { PageHeader } from "../../../components/ui/PageHeader";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import "../roadmap.scss";

const EXPERIENCE_LEVELS = ["Beginner", "Junior", "Mid-Level", "Senior", "Lead", "Principal"];

export default function RoadmapGeneratePage() {
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loadingResumes, setLoadingResumes] = useState(true);

  const [formData, setFormData] = useState({
    resumeId: "",
    currentRole: "",
    targetRole: "",
    currentSkills: "",
    experienceLevel: "Junior",
    learningStyle: "",
    availableHoursPerWeek: "",
  });
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllResumes()
      .then((data) => setResumes(data.resumes || []))
      .catch(() => setResumes([]))
      .finally(() => setLoadingResumes(false));
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.resumeId || !formData.targetRole || !formData.currentSkills) {
      setError("Resume, Target Role and Current Skills are required.");
      return;
    }

    setGenerating(true);
    setError("");

    try {
      const payload = {
        resumeId: formData.resumeId,
        currentRole: formData.currentRole,
        targetRole: formData.targetRole,
        skills: formData.currentSkills.split(",").map((s) => s.trim()).filter(Boolean),
        experienceLevel: formData.experienceLevel,
        learningStyle: formData.learningStyle,
        availableHoursPerWeek: formData.availableHoursPerWeek
          ? Number(formData.availableHoursPerWeek)
          : undefined,
      };

      const data = await generateCareerRoadmap(payload);
      navigate(`/career-roadmap/${data.careerRoadmap.id}`);
    } catch (err) {
      setError(err?.response?.data?.message || "Generation failed. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="roadmap-generate-page">
      <PageHeader
        eyebrow="Career Roadmap"
        title="Generate Career Roadmap"
        description="Tell us where you are and where you want to be. AI will chart your path."
        actions={
          <Link to="/career-roadmap" className="button secondary-button sm">
            <ArrowLeft size={15} />
            Back
          </Link>
        }
      />

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "0.75rem",
          padding: "0.875rem 1rem",
          background: "var(--color-warning-dim)",
          border: "1px solid rgba(245,158,11,0.2)",
          borderRadius: "var(--radius)",
          fontSize: "0.875rem",
          color: "var(--color-warning)",
          marginBottom: "0.5rem",
          lineHeight: 1.6,
        }}
      >
        <Lightbulb size={18} style={{ flexShrink: 0, marginTop: "0.1rem" }} />
        <span>
          Be specific about your target role and list your current skills separated by commas.
          The more detail you provide, the more personalized your roadmap will be.
        </span>
      </div>

      <form className="gen-form" onSubmit={handleSubmit}>
        {/* Resume Selector */}
        <div className="input-group">
          <label htmlFor="resumeId">
            Select Resume <span style={{ color: "var(--color-danger)" }}>*</span>
          </label>
          {loadingResumes ? (
            <LoadingSpinner message="Loading resumes…" size="sm" />
          ) : resumes.length === 0 ? (
            <div
              style={{
                padding: "0.875rem",
                background: "var(--color-warning-dim)",
                border: "1px solid rgba(245, 158, 11, 0.25)",
                borderRadius: "var(--radius)",
                color: "var(--color-warning)",
                fontSize: "0.875rem",
              }}
            >
              No resumes found.{" "}
              <Link to="/resume/new" style={{ color: "inherit", textDecoration: "underline" }}>
                Create one first.
              </Link>
            </div>
          ) : (
            <select
              id="resumeId"
              name="resumeId"
              value={formData.resumeId}
              onChange={handleChange}
              required
            >
              <option value="">Choose a resume to map roadmap from…</option>
              {resumes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} — {r.personalInformation?.name || ""}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="form-row">
          <div className="input-group">
            <label htmlFor="currentRole">Current Role</label>
            <input
              id="currentRole"
              type="text"
              name="currentRole"
              value={formData.currentRole}
              onChange={handleChange}
              placeholder="Frontend Developer, Student…"
            />
          </div>
          <div className="input-group">
            <label htmlFor="targetRole">
              Target Role <span style={{ color: "var(--color-danger)" }}>*</span>
            </label>
            <input
              id="targetRole"
              type="text"
              name="targetRole"
              value={formData.targetRole}
              onChange={handleChange}
              placeholder="Senior Full-Stack Engineer, ML Engineer…"
              required
            />
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="currentSkills">
            Current Skills <span style={{ color: "var(--color-danger)" }}>*</span>{" "}
            <span style={{ fontSize: "0.8rem", color: "var(--color-text-3)", fontWeight: 400 }}>
              (comma separated)
            </span>
          </label>
          <textarea
            id="currentSkills"
            name="currentSkills"
            value={formData.currentSkills}
            onChange={handleChange}
            placeholder="React, JavaScript, CSS, Git, REST APIs…"
            rows={3}
            required
          />
        </div>

        <div className="form-row">
          <div className="input-group">
            <label htmlFor="experienceLevel">Experience Level</label>
            <select
              id="experienceLevel"
              name="experienceLevel"
              value={formData.experienceLevel}
              onChange={handleChange}
            >
              {EXPERIENCE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label htmlFor="availableHoursPerWeek">Hours Available per Week</label>
            <input
              id="availableHoursPerWeek"
              type="number"
              name="availableHoursPerWeek"
              value={formData.availableHoursPerWeek}
              onChange={handleChange}
              placeholder="10"
              min="1"
              max="80"
            />
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="learningStyle">
            Learning Style{" "}
            <span style={{ fontSize: "0.8rem", color: "var(--color-text-3)", fontWeight: 400 }}>
              (optional)
            </span>
          </label>
          <input
            id="learningStyle"
            type="text"
            name="learningStyle"
            value={formData.learningStyle}
            onChange={handleChange}
            placeholder="Video courses, hands-on projects, reading docs…"
          />
        </div>

        {error && (
          <div
            style={{
              padding: "0.75rem 1rem",
              background: "var(--color-danger-dim)",
              border: "1px solid rgba(239,68,68,0.25)",
              borderRadius: "var(--radius)",
              color: "var(--color-danger)",
              fontSize: "0.875rem",
            }}
            role="alert"
          >
            {error}
          </div>
        )}

        <button
          id="generate-roadmap-btn"
          type="submit"
          className="button primary-button lg"
          disabled={generating}
          style={{ alignSelf: "flex-start" }}
        >
          <Map size={18} />
          {generating ? "Generating Roadmap…" : "Generate Career Roadmap"}
        </button>
      </form>
    </div>
  );
}
