import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Globe,
  Download,
} from "lucide-react";
import { useResume } from "../hooks/useResume";
import { PageHeader } from "../../../components/ui/PageHeader";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import { EmptyState } from "../../../components/ui/EmptyState";
import { exportResume } from "../../../lib/api";
import "../resume.scss";

const GithubIcon = ({ size = 14 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 14 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

function formatBulletedText(text) {
  if (!text) return "";
  const cleanText = text.replace(/\*\*/g, "");
  if (cleanText.includes("•") && !cleanText.includes("\n")) {
    return cleanText
      .split(" •")
      .join("\n•")
      .split("• ")
      .join("\n• ")
      .replace(/^\n+/, "");
  }
  return cleanText;
}const formatYearOnly = (dateString) => {
  if (!dateString) return "";
  const match = dateString.match(/\b(19|20)\d{2}\b/);
  if (match) {
    return match[0];
  }
  return dateString;
};

export default function ResumeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentResume: resume, loading, error, fetchResumeById, handleDeleteResume } = useResume();

  useEffect(() => {
    fetchResumeById(id);
  }, [id, fetchResumeById]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this resume? This cannot be undone.")) return;
    try {
      await handleDeleteResume(id);
      navigate("/resume");
    } catch {
      alert("Failed to delete.");
    }
  };

  const handleExport = async () => {
    try {
      const response = await exportResume({
        resume,
        templateName: resume.templateName || "classic",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.download = `${resume.title || "resume"}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
    } catch {
      alert("Export failed. Please try again.");
    }
  };

  if (loading) return <LoadingSpinner message="Loading resume…" />;

  if (error || !resume) {
    return (
      <EmptyState
        title="Resume not found"
        description={error || "This resume does not exist or you do not have access."}
        action={
          <Link to="/resume" className="button secondary-button">
            <ArrowLeft size={16} />
            Back to Resumes
          </Link>
        }
      />
    );
  }

  const pi = resume.personalInformation || {};

  return (
    <div className="resume-detail">
      <PageHeader
        eyebrow="Resume"
        title={resume.title}
        actions={
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link to="/resume" className="button secondary-button sm">
              <ArrowLeft size={15} />
              Back
            </Link>
            <button className="button secondary-button sm" onClick={handleExport}>
              <Download size={15} />
              Export PDF
            </button>
            <Link to={`/resume/${id}/edit`} className="button primary-button sm">
              <Edit size={15} />
              Edit
            </Link>
            <button className="button danger-button sm" onClick={handleDelete}>
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        }
      />

      <div className={`resume-preview-card template-${resume.templateName || "classic"}`} style={{ "--theme-color": "#3b82f6" }}>
        {/* Personal Info */}
        <section>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{pi.name}</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.875rem", color: "var(--color-text-2)" }}>
            {pi.email && (
              <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                <Mail size={14} /> {pi.email}
              </span>
            )}
            {pi.phone && (
              <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                <Phone size={14} /> {pi.phone}
              </span>
            )}
            {pi.address && (
              <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                <MapPin size={14} /> {pi.address}
              </span>
            )}
            {pi.linkedIn && (
              <a href={pi.linkedIn} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                <LinkedinIcon size={14} /> LinkedIn
              </a>
            )}
            {pi.github && (
              <a href={pi.github} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                <GithubIcon size={14} /> GitHub
              </a>
            )}
            {pi.portfolio && (
              <a href={pi.portfolio} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                <Globe size={14} /> Portfolio
              </a>
            )}
          </div>
        </section>

        {/* Summary */}
        {resume.professionalSummary && (
          <section>
            <div className="resume-section-heading">Professional Summary</div>
            <p style={{ color: "var(--color-text-2)", lineHeight: 1.75, fontSize: "0.9rem", whiteSpace: "pre-line" }}>
              {formatBulletedText(resume.professionalSummary)}
            </p>
          </section>
        )}

        {/* Education */}
        {resume.education?.length > 0 && (
          <section>
            <div className="resume-section-heading">Education</div>
            {resume.education.map((edu, i) => (
              <div key={i} className="edu-item">
                <div className="item-title">{edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ""}</div>
                <div className="item-subtitle">{edu.institution}</div>
                <div className="item-date">
                  {formatYearOnly(edu.startDate)} {edu.endDate ? `— ${formatYearOnly(edu.endDate)}` : ""}
                  {edu.grade ? (() => {
                    const lower = edu.grade.toLowerCase();
                    if (lower.includes("%") || lower.includes("percentage") || lower.includes("percent")) {
                      const cleanGrade = edu.grade.replace(/percentage:?\s*/i, "").replace(/percent:?\s*/i, "");
                      return ` · Percentage: ${cleanGrade}`;
                    }
                    if (lower.includes("gpa") || lower.includes("cgpa")) {
                      return ` · ${edu.grade}`;
                    }
                    return ` · Grade: ${edu.grade}`;
                  })() : ""}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Work Experience */}
        {resume.workExperience?.length > 0 && (
          <section>
            <div className="resume-section-heading">Work Experience</div>
            {resume.workExperience.map((work, i) => (
              <div key={i} className="experience-item">
                <div className="item-title">{work.position}</div>
                <div className="item-subtitle">{work.company}{work.location ? ` · ${work.location}` : ""}</div>
                <div className="item-date">{work.startDate} — {work.endDate || "Present"}</div>
                {work.responsibilities?.length > 0 && (
                  <ul>{work.responsibilities.map((r, j) => <li key={j}>{r}</li>)}</ul>
                )}
                {work.achievements?.length > 0 && (
                  <ul style={{ marginTop: "0.5rem", color: "var(--color-success)" }}>
                    {work.achievements.map((a, j) => <li key={j}>🏆 {a}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {resume.projects?.length > 0 && (
          <section>
            <div className="resume-section-heading">Projects</div>
            {resume.projects.map((proj, i) => (
              <div key={i} className="project-item">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                  <div className="item-title">{proj.name}</div>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" style={{ fontSize: "0.8rem" }}>
                      <Globe size={13} /> View
                    </a>
                  )}
                </div>
                <p style={{ fontSize: "0.875rem", color: "var(--color-text-2)", marginBottom: "0.5rem" }}>
                  {proj.description}
                </p>
                {proj.technologies?.length > 0 && (
                  <div className="skills-tags" style={{ marginTop: "0.5rem" }}>
                    {proj.technologies.map((t) => (
                      <span key={t} className="skill-tag">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {(resume.skills?.technical?.length > 0 || resume.skills?.soft?.length > 0) && (
          <section>
            <div className="resume-section-heading">Skills</div>
            {resume.skills.technical?.length > 0 && (
              <div style={{ marginBottom: "0.75rem" }}>
                <div style={{ fontSize: "0.8rem", color: "var(--color-text-3)", marginBottom: "0.5rem" }}>Technical</div>
                <div className="skills-tags">
                  {resume.skills.technical.map((s) => <span key={s} className="skill-tag">{s}</span>)}
                </div>
              </div>
            )}
            {resume.skills.soft?.length > 0 && (
              <div>
                <div style={{ fontSize: "0.8rem", color: "var(--color-text-3)", marginBottom: "0.5rem" }}>Soft Skills</div>
                <div className="skills-tags">
                  {resume.skills.soft.map((s) => <span key={s} className="skill-tag soft">{s}</span>)}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Certifications */}
        {resume.certifications?.length > 0 && (
          <section>
            <div className="resume-section-heading">Certifications</div>
            <div className="skills-tags">
              {resume.certifications.map((c) => <span key={c} className="skill-tag soft">{c}</span>)}
            </div>
          </section>
        )}

        {/* Achievements */}
        {resume.achievements?.length > 0 && (
          <section>
            <div className="resume-section-heading">Achievements</div>
            <ul style={{ listStyle: "disc inside", color: "var(--color-text-2)", fontSize: "0.875rem", lineHeight: 1.8 }}>
              {resume.achievements.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </section>
        )}

        {/* Languages */}
        {resume.languages?.length > 0 && (
          <section>
            <div className="resume-section-heading">Languages</div>
            <div className="skills-tags">
              {resume.languages.map((l) => <span key={l} className="skill-tag">{l}</span>)}
            </div>
          </section>
        )}

        {/* Interests */}
        {resume.interests?.length > 0 && (
          <section>
            <div className="resume-section-heading">Interests</div>
            <div className="skills-tags">
              {resume.interests.map((i) => <span key={i} className="skill-tag soft">{i}</span>)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
