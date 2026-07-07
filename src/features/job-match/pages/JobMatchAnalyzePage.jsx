import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Briefcase, ArrowLeft, Lightbulb } from "lucide-react";
import { getAllResumes } from "../../../lib/api";
import { useJobMatch } from "../hooks/useJobMatch";
import { PageHeader } from "../../../components/ui/PageHeader";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import "../jobMatch.scss";

export default function JobMatchAnalyzePage() {
  const navigate = useNavigate();
  const { runJobMatchAnalysis, loading: analyzing } = useJobMatch();

  const [resumes, setResumes] = useState([]);
  const [loadingResumes, setLoadingResumes] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    resumeId: "",
    companyName: "",
    jobTitle: "",
    jobDescription: "",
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.resumeId || !formData.companyName || !formData.jobTitle || !formData.jobDescription) {
      setError("All fields are required.");
      return;
    }

    setError("");

    try {
      const match = await runJobMatchAnalysis(formData);
      navigate(`/job-match/${match.id}`);
    } catch (err) {
      setError(err?.response?.data?.message || "Job match analysis failed. Please try again.");
    }
  };

  return (
    <div className="job-match-analyze-page">
      <PageHeader
        eyebrow="Job Match"
        title="Analyze Job Match & ATS Score"
        description="Select a resume and provide a target job description to get scoring, keyword gap analysis, and tailored CV improvement suggestions."
        actions={
          <Link to="/job-match" className="button secondary-button sm">
            <ArrowLeft size={15} />
            Back
          </Link>
        }
      />

      <div className="tip-box" style={{ marginBottom: "1rem" }}>
        <Lightbulb size={18} style={{ flexShrink: 0, marginTop: "0.1rem" }} />
        <span>
          The AI will run an ATS simulation comparing your resume's experience, certifications, and projects against the requirements of the job. You'll receive actionable resume adjustments.
        </span>
      </div>

      <form className="analyze-form" onSubmit={handleSubmit}>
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
              <option value="">Choose a resume to analyze…</option>
              {resumes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} — {r.personalInformation?.name || ""}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Company + Job Title */}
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
              placeholder="e.g. Google, Stripe, Vercel"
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
              placeholder="e.g. Frontend Developer"
              required
            />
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
            rows={8}
            value={formData.jobDescription}
            onChange={handleChange}
            placeholder="Paste the full job description or requirements section here…"
            required
          />
        </div>

        {error && (
          <div
            style={{
              padding: "0.75rem 1rem",
              background: "var(--color-danger-dim)",
              border: "1px solid rgba(239, 68, 68, 0.25)",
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
          id="analyze-job-match-btn"
          type="submit"
          className="button primary-button lg"
          disabled={analyzing || loadingResumes || resumes.length === 0}
          style={{ alignSelf: "flex-start" }}
        >
          <Briefcase size={18} />
          {analyzing ? "Analyzing Match…" : "Run Match Analysis"}
        </button>
      </form>
    </div>
  );
}
