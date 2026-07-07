import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, ArrowLeft, Lightbulb, Building } from "lucide-react";
import { generateCoverLetter, getAllResumes } from "../../../lib/api";
import { PageHeader } from "../../../components/ui/PageHeader";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import "../coverLetter.scss";

const TONES = ["Professional", "Formal", "Friendly", "Confident"];

export default function CoverLetterGeneratePage() {
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loadingResumes, setLoadingResumes] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    resumeId: "",
    companyName: "",
    jobTitle: "",
    hiringManager: "",
    jobDescription: "",
    tone: "Professional",
  });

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

  const handleTone = (tone) => {
    setFormData((prev) => ({ ...prev, tone }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.resumeId || !formData.companyName || !formData.jobTitle || !formData.jobDescription) {
      setError("Resume, Company Name, Job Title, and Job Description are required.");
      return;
    }

    setGenerating(true);
    setError("");

    try {
      const data = await generateCoverLetter(formData);
      navigate(`/cover-letter/${data.coverLetter.id}`);
    } catch (err) {
      setError(err?.response?.data?.message || "Generation failed. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="cl-generate-page">
      <PageHeader
        eyebrow="Cover Letter"
        title="Generate Cover Letter"
        description="Select your resume and fill in the job details to generate a tailored cover letter."
        actions={
          <Link to="/cover-letter" className="button secondary-button sm">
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
          background: "var(--color-success-dim)",
          border: "1px solid rgba(16,185,129,0.2)",
          borderRadius: "var(--radius)",
          fontSize: "0.875rem",
          color: "var(--color-success)",
          marginBottom: "0.5rem",
        }}
      >
        <Lightbulb size={18} style={{ flexShrink: 0, marginTop: "0.1rem" }} />
        <span>
          Your resume data is automatically used to personalize the cover letter. The more complete your resume, the better the result.
        </span>
      </div>

      <form className="cl-form" onSubmit={handleSubmit}>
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
                border: "1px solid rgba(245,158,11,0.25)",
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
              <option value="">Choose a resume…</option>
              {resumes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} — {r.personalInformation?.name || ""}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Company + Role */}
        <div className="form-row">
          <div className="input-group">
            <label htmlFor="companyName">
              Company Name <span style={{ color: "var(--color-danger)" }}>*</span>
            </label>
            <input
              id="companyName"
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Google, Stripe, Notion…"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="jobTitle">
              Job Title <span style={{ color: "var(--color-danger)" }}>*</span>
            </label>
            <input
              id="jobTitle"
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
              placeholder="Senior Frontend Engineer"
              required
            />
          </div>
        </div>

        {/* Hiring Manager */}
        <div className="input-group">
          <label htmlFor="hiringManager">
            Hiring Manager Name{" "}
            <span style={{ fontSize: "0.8rem", color: "var(--color-text-3)", fontWeight: 400 }}>
              (optional)
            </span>
          </label>
          <input
            id="hiringManager"
            type="text"
            name="hiringManager"
            value={formData.hiringManager}
            onChange={handleChange}
            placeholder="Jane Smith"
          />
        </div>

        {/* Tone */}
        <div className="input-group">
          <label>Tone</label>
          <div className="tone-grid">
            {TONES.map((tone) => (
              <button
                key={tone}
                type="button"
                className={`tone-btn ${formData.tone === tone ? "active" : ""}`}
                onClick={() => handleTone(tone)}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>

        {/* Job Description */}
        <div className="input-group">
          <label htmlFor="jobDescription">
            Job Description <span style={{ color: "var(--color-danger)" }}>*</span>
          </label>
          <textarea
            id="jobDescription"
            name="jobDescription"
            rows={7}
            value={formData.jobDescription}
            onChange={handleChange}
            placeholder="Paste the full job description here…"
            required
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
          id="generate-cover-letter-btn"
          type="submit"
          className="button primary-button lg"
          disabled={generating || loadingResumes || resumes.length === 0}
          style={{ alignSelf: "flex-start" }}
        >
          <Mail size={18} />
          {generating ? "Generating…" : "Generate Cover Letter"}
        </button>
      </form>
    </div>
  );
}
