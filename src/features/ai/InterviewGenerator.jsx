import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lightbulb, MessageSquare, ArrowLeft } from "lucide-react";
import { generateInterviewReport } from "../../lib/api";
import { PageHeader } from "../../components/ui/PageHeader";
import "./interview.scss";

const InterviewGenerator = () => {
  const navigate = useNavigate();

  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!jobDescription.trim() || !resumeText.trim()) {
      setError("Job Description and Resume Text are required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await generateInterviewReport({
        jobDescription,
        resumeText,
        selfDescription,
      });

      if (data?.success) {
        navigate("/report", { state: { report: data.report } });
      } else {
        setError(data?.message || "Failed to generate interview report.");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="interview-gen-page">
      <PageHeader
        eyebrow="Interview Prep"
        title="Generate Interview Report"
        description="Paste your job description and resume to get tailored questions, skill gaps, and a 7-day prep plan."
        actions={
          <Link to="/interview" className="button secondary-button sm">
            <ArrowLeft size={15} />
            My Reports
          </Link>
        }
      />

      <div className="gen-tip">
        <Lightbulb size={18} style={{ flexShrink: 0, marginTop: "0.1rem" }} />
        <span>
          For the best results, paste the full job description and your complete resume text.
          The AI will generate customized questions and answers based on your background.
        </span>
      </div>

      <form className="gen-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="jobDescription">
            Job Description <span style={{ color: "var(--color-danger)" }}>*</span>
          </label>
          <textarea
            id="jobDescription"
            rows={7}
            value={jobDescription}
            onChange={(e) => { setJobDescription(e.target.value); setError(""); }}
            placeholder="Paste the full job description here — role requirements, responsibilities, qualifications…"
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="resumeText">
            Resume Text <span style={{ color: "var(--color-danger)" }}>*</span>
          </label>
          <textarea
            id="resumeText"
            rows={8}
            value={resumeText}
            onChange={(e) => { setResumeText(e.target.value); setError(""); }}
            placeholder="Paste your complete resume content here — experience, skills, education, projects…"
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="selfDescription">
            Self Description{" "}
            <span style={{ fontSize: "0.8rem", color: "var(--color-text-3)", fontWeight: 400 }}>
              (optional)
            </span>
          </label>
          <textarea
            id="selfDescription"
            rows={4}
            value={selfDescription}
            onChange={(e) => setSelfDescription(e.target.value)}
            placeholder="Describe yourself — your unique strengths, what makes you stand out, your career goals…"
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
          id="generate-interview-btn"
          className="button primary-button lg"
          type="submit"
          disabled={loading}
          style={{ alignSelf: "flex-start" }}
        >
          <MessageSquare size={18} />
          {loading ? "Generating Report…" : "Generate Interview Report"}
        </button>
      </form>
    </div>
  );
};

export default InterviewGenerator;
