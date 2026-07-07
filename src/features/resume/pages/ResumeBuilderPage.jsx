import { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  User,
  GraduationCap,
  Briefcase,
  Code2,
  Layers,
  Award,
  Globe,
  Heart,
  Star,
  Plus,
  Trash2,
  Save,
  ArrowLeft,
  X,
} from "lucide-react";
import { useResume } from "../hooks/useResume";
import { AiAssistPanel } from "../components/AiAssistPanel";
import { PageHeader } from "../../../components/ui/PageHeader";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import "../resume.scss";

const TABS = [
  { key: "personal", label: "Personal", icon: User },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "work", label: "Work", icon: Briefcase },
  { key: "projects", label: "Projects", icon: Code2 },
  { key: "skills", label: "Skills", icon: Layers },
  { key: "extra", label: "Extra", icon: Star },
];

const defaultEdu = () => ({
  institution: "",
  degree: "",
  fieldOfStudy: "",
  startDate: "",
  endDate: "",
  grade: "",
  description: "",
});

const defaultWork = () => ({
  company: "",
  position: "",
  location: "",
  startDate: "",
  endDate: "",
  responsibilities: [],
  achievements: [],
});

const defaultProject = () => ({
  name: "",
  description: "",
  link: "",
  technologies: [],
});

const defaultFormData = {
  title: "",
  personalInformation: {
    name: "",
    email: "",
    phone: "",
    address: "",
    linkedIn: "",
    github: "",
    portfolio: "",
  },
  professionalSummary: "",
  education: [],
  workExperience: [],
  projects: [],
  skills: { technical: [], soft: [] },
  certifications: [],
  achievements: [],
  languages: [],
  interests: [],
  templateName: "classic",
  themeColor: "#3b82f6",
};

const DegreeSuggestionInput = ({ value, onChange, placeholder, required }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filtered, setFiltered] = useState([]);
  const wrapperRef = useRef(null);

  const DEGREES_LIST = [
    "Bachelor of Technology (B.Tech)",
    "Bachelor of Engineering (B.E.)",
    "Bachelor of Computer Applications (BCA)",
    "Master of Technology (M.Tech)",
    "Master of Computer Applications (MCA)",
    "Bachelor of Science (B.Sc)",
    "Master of Science (M.Sc)",
    "Bachelor of Commerce (B.Com)",
    "Master of Commerce (M.Com)",
    "Bachelor of Business Administration (BBA)",
    "Master of Business Administration (MBA)",
    "Bachelor of Arts (B.A.)",
    "Master of Arts (M.A.)",
    "Senior Secondary School",
    "Secondary School",
    "Intermediate (PCM)",
    "Intermediate (PCB)",
    "Intermediate (Commerce)",
    "Intermediate (Arts)",
    "Doctor of Philosophy (Ph.D.)"
  ];

  useEffect(() => {
    if (!value) {
      setFiltered(DEGREES_LIST);
    } else {
      const valLower = value.toLowerCase();
      const filteredList = DEGREES_LIST.filter(s =>
        s.toLowerCase().includes(valLower)
      );
      setFiltered(filteredList);
    }
  }, [value]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} style={{ position: "relative", width: "100%" }}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsOpen(true)}
        placeholder={placeholder}
        required={required}
        style={{ width: "100%" }}
      />
      {isOpen && filtered.length > 0 && (
        <ul
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            marginTop: "4px",
            maxHeight: "160px",
            overflowY: "auto",
            background: "#100f20",
            border: "1px solid rgba(124, 58, 237, 0.3)",
            borderRadius: "var(--radius)",
            padding: "0.25rem 0",
            margin: 0,
            listStyle: "none",
            zIndex: 1000,
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.5)"
          }}
          className="custom-scrollbar"
        >
          {filtered.map((s, idx) => (
            <li
              key={idx}
              onClick={() => {
                onChange(s);
                setIsOpen(false);
              }}
              style={{
                padding: "0.5rem 1rem",
                fontSize: "0.825rem",
                color: "#e2e8f0",
                cursor: "pointer",
                transition: "background 0.15s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(124, 58, 237, 0.2)";
                e.target.style.color = "var(--color-accent-light)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#e2e8f0";
              }}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const DatePickerInput = ({ value, onChange, placeholder, required }) => {
  const isCurrentOrPresent = value?.toLowerCase() === "present" || value?.toLowerCase() === "current";

  return (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", width: "100%" }}>
      <input
        type="text"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
        placeholder={placeholder}
        required={required && !isCurrentOrPresent}
        disabled={isCurrentOrPresent}
        style={{ flex: 1 }}
        className="date-picker-field"
      />

      <label style={{ display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.75rem", color: "#a0aec0", whiteSpace: "nowrap", cursor: "pointer" }}>
        <input
          type="checkbox"
          checked={isCurrentOrPresent}
          onChange={(e) => {
            if (e.target.checked) {
              onChange("Present");
            } else {
              onChange("");
            }
          }}
          style={{ width: "auto", cursor: "pointer" }}
        />
        Present
      </label>
    </div>
  );
};

function TagInput({ tags, onChange, placeholder }) {
  const [inputVal, setInputVal] = useState("");

  const addTag = () => {
    const val = inputVal.trim();
    if (val && !tags.includes(val)) {
      onChange([...tags, val]);
    }
    setInputVal("");
  };

  const removeTag = (tag) => onChange(tags.filter((t) => t !== tag));

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
    if (e.key === "Backspace" && !inputVal && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  return (
    <div className="tags-container">
      {tags.map((tag) => (
        <span key={tag} className="tag">
          {tag}
          <button type="button" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`}>
            <X size={10} />
          </button>
        </span>
      ))}
      <input
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder={placeholder || "Type and press Enter…"}
        aria-label={placeholder}
      />
    </div>
  );
}

function BulletListInput({ items, onChange, placeholder }) {
  const [inputVal, setInputVal] = useState("");

  const addItem = () => {
    const val = inputVal.trim();
    if (val) onChange([...items, val]);
    setInputVal("");
  };

  const removeItem = (index) => onChange(items.filter((_, i) => i !== index));

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addItem();
    }
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
        <input
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || "Add item and press Enter…"}
        />
        <button type="button" className="button secondary-button sm" onClick={addItem}>
          <Plus size={14} />
        </button>
      </div>
      {items.length > 0 && (
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
          {items.map((item, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.875rem",
                color: "var(--color-text-2)",
              }}
            >
              <span style={{ flex: 1 }}>• {item}</span>
              <button
                type="button"
                className="button icon-button sm danger-button"
                onClick={() => removeItem(i)}
                style={{ width: "20px", height: "20px" }}
              >
                <X size={11} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ResumeBuilderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const {
    loading,
    aiLoading,
    error,
    fetchResumeById,
    handleCreateResume,
    handleUpdateResume,
    generateSummary,
    improveText,
    generateProjectBullets,
    generateSkills,
    generateExperienceBullets,
  } = useResume();

  const [activeTab, setActiveTab] = useState("personal");
  const [formData, setFormData] = useState(defaultFormData);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (isEditing) {
      fetchResumeById(id).then((resume) => {
        if (resume) {
          setFormData({
            title: resume.title || "",
            personalInformation: resume.personalInformation || defaultFormData.personalInformation,
            professionalSummary: resume.professionalSummary || "",
            education: resume.education || [],
            workExperience: resume.workExperience || [],
            projects: resume.projects || [],
            skills: resume.skills || { technical: [], soft: [] },
            certifications: resume.certifications || [],
            achievements: resume.achievements || [],
            languages: resume.languages || [],
            interests: resume.interests || [],
            templateName: resume.templateName || "classic",
            themeColor: resume.themeColor || "#7c3aed",
          });
        }
      });
    }
  }, [id, isEditing, fetchResumeById]);

  const setField = (path, value) => {
    setFormData((prev) => {
      const keys = path.split(".");
      if (keys.length === 1) return { ...prev, [path]: value };
      if (keys.length === 2) {
        return { ...prev, [keys[0]]: { ...prev[keys[0]], [keys[1]]: value } };
      }
      return prev;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveError("");
    try {
      if (isEditing) {
        await handleUpdateResume(id, formData);
      } else {
        const resume = await handleCreateResume(formData);
        navigate(`/resume/${resume.id}`);
        return;
      }
      navigate(`/resume/${id}`);
    } catch (err) {
      setSaveError(err?.response?.data?.message || "Failed to save resume.");
    } finally {
      setSaving(false);
    }
  };

  const handleAiGenerate = useCallback(
    async (actionKey, currentFormData) => {
      const payload = {
        title: currentFormData.title,
        personalInformation: currentFormData.personalInformation,
        workExperience: currentFormData.workExperience,
        projects: currentFormData.projects,
        skills: currentFormData.skills,
        professionalSummary: currentFormData.professionalSummary,
      };

      switch (actionKey) {
        case "summary":
          return await generateSummary(payload);
        case "skills":
          return await generateSkills(payload);
        case "project":
          return await generateProjectBullets(payload);
        case "experience":
          return await generateExperienceBullets(payload);
        case "improve":
          return await improveText({ text: currentFormData.professionalSummary, context: payload });
        default:
          return null;
      }
    },
    [generateSummary, generateSkills, generateProjectBullets, generateExperienceBullets, improveText]
  );

  const handleAiApply = (actionKey, content) => {
    switch (actionKey) {
      case "summary":
        setField("professionalSummary", Array.isArray(content) ? content.join(" ") : content);
        break;
      case "skills":
        let skillsArray = [];
        if (Array.isArray(content)) {
          skillsArray = content;
        } else if (typeof content === "string") {
          skillsArray = content
            .split(",")
            .map((s) => s.trim())
            .filter((s) => s.length > 0);
        } else if (content && typeof content === "object") {
          if (Array.isArray(content.technical)) {
            skillsArray = content.technical;
          }
        }
        if (skillsArray.length > 0) {
          setFormData((prev) => ({
            ...prev,
            skills: { ...prev.skills, technical: skillsArray },
          }));
        }
        break;
      case "improve":
        setField("professionalSummary", Array.isArray(content) ? content.join(" ") : content);
        break;
      default:
        break;
    }
  };

  if (loading && isEditing) return <LoadingSpinner message="Loading resume…" />;

  return (
    <form className="resume-page" onSubmit={handleSubmit}>
      <PageHeader
        eyebrow={isEditing ? "Edit Resume" : "Resume Builder"}
        title={isEditing ? formData.title || "Edit Resume" : "Create New Resume"}
        description="Fill in your details and use AI to enhance every section."
        actions={
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <Link to="/resume" className="button secondary-button">
              <ArrowLeft size={16} />
              Back
            </Link>
            <button
              id="resume-save-btn"
              type="submit"
              className="button primary-button"
              disabled={saving}
            >
              <Save size={16} />
              {saving ? "Saving…" : isEditing ? "Save Changes" : "Create Resume"}
            </button>
          </div>
        }
      />

      {saveError && (
        <div
          style={{
            padding: "0.875rem 1rem",
            background: "var(--color-danger-dim)",
            border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: "var(--radius)",
            color: "var(--color-danger)",
            fontSize: "0.875rem",
            marginBottom: "0.5rem",
          }}
        >
          {saveError}
        </div>
      )}

      <div className="resume-builder">
        <div className="builder-main">
          {/* Title + Theme row */}
          <div className="builder-section">
            <div className="section-title">Resume Settings</div>
            <div className="form-row">
              <div className="input-group">
                <label htmlFor="resume-title">Resume Title *</label>
                <input
                  id="resume-title"
                  type="text"
                  value={formData.title}
                  onChange={(e) => setField("title", e.target.value)}
                  placeholder="e.g. Software Engineer Resume"
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="template-name">Template</label>
                <select
                  id="template-name"
                  value={formData.templateName}
                  onChange={(e) => setField("templateName", e.target.value)}
                >
                  <option value="modern">Modern</option>
                  <option value="classic">Classic (Recommended)</option>
                  <option value="minimal">Minimal</option>
                  <option value="professional">Professional</option>
                  <option value="developer">Developer</option>
                  <option value="executive">Executive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="builder-tabs">
            {TABS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                className={`tab-btn ${activeTab === key ? "active" : ""}`}
                onClick={() => setActiveTab(key)}
              >
                <Icon size={14} style={{ marginRight: "0.35rem", verticalAlign: "middle" }} />
                {label}
              </button>
            ))}
          </div>

          {/* ── Personal Info ── */}
          {activeTab === "personal" && (
            <div className="builder-section">
              <div className="section-title">
                <User size={16} /> Personal Information
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="pi-name">Full Name *</label>
                  <input
                    id="pi-name"
                    type="text"
                    value={formData.personalInformation.name}
                    onChange={(e) => setField("personalInformation.name", e.target.value)}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="pi-email">Email *</label>
                  <input
                    id="pi-email"
                    type="email"
                    value={formData.personalInformation.email}
                    onChange={(e) => setField("personalInformation.email", e.target.value)}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="pi-phone">Phone *</label>
                  <input
                    id="pi-phone"
                    type="tel"
                    value={formData.personalInformation.phone}
                    onChange={(e) => setField("personalInformation.phone", e.target.value)}
                    placeholder="+1 555 000 0000"
                    required
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="pi-address">Address</label>
                  <input
                    id="pi-address"
                    type="text"
                    value={formData.personalInformation.address}
                    onChange={(e) => setField("personalInformation.address", e.target.value)}
                    placeholder="City, State, Country"
                  />
                </div>
              </div>
              <div className="form-row-3">
                <div className="input-group">
                  <label htmlFor="pi-linkedin">LinkedIn</label>
                  <input
                    id="pi-linkedin"
                    type="url"
                    value={formData.personalInformation.linkedIn}
                    onChange={(e) => setField("personalInformation.linkedIn", e.target.value)}
                    placeholder="https://linkedin.com/in/john"
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="pi-github">GitHub</label>
                  <input
                    id="pi-github"
                    type="url"
                    value={formData.personalInformation.github}
                    onChange={(e) => setField("personalInformation.github", e.target.value)}
                    placeholder="https://github.com/john"
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="pi-portfolio">Portfolio</label>
                  <input
                    id="pi-portfolio"
                    type="url"
                    value={formData.personalInformation.portfolio}
                    onChange={(e) => setField("personalInformation.portfolio", e.target.value)}
                    placeholder="https://johndoe.dev"
                  />
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="pi-summary">Professional Summary</label>
                <textarea
                  id="pi-summary"
                  value={formData.professionalSummary}
                  onChange={(e) => setField("professionalSummary", e.target.value)}
                  placeholder="A brief overview of your professional background and key strengths…"
                  rows={4}
                />
              </div>
            </div>
          )}

          {/* ── Education ── */}
          {activeTab === "education" && (
            <div className="builder-section">
              <div className="section-title">
                <GraduationCap size={16} /> Education
              </div>
              {formData.education.map((edu, idx) => (
                <div key={idx} className="array-item">
                  <div className="array-item-header">
                    <span>Education #{idx + 1}</span>
                    <button
                      type="button"
                      className="button icon-button sm danger-button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          education: prev.education.filter((_, i) => i !== idx),
                        }))
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label>Institution *</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => {
                          const updated = [...formData.education];
                          updated[idx] = { ...updated[idx], institution: e.target.value };
                          setFormData((prev) => ({ ...prev, education: updated }));
                        }}
                        placeholder="University of Technology"
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>Degree *</label>
                      <DegreeSuggestionInput
                        value={edu.degree}
                        onChange={(val) => {
                          const updated = [...formData.education];
                          updated[idx] = { ...updated[idx], degree: val };
                          setFormData((prev) => ({ ...prev, education: updated }));
                        }}
                        placeholder="Bachelor of Science"
                        required={true}
                      />
                    </div>
                  </div>
                  <div className="form-row-3">
                    <div className="input-group">
                      <label>Field of Study</label>
                      <input
                        type="text"
                        value={edu.fieldOfStudy}
                        onChange={(e) => {
                          const updated = [...formData.education];
                          updated[idx] = { ...updated[idx], fieldOfStudy: e.target.value };
                          setFormData((prev) => ({ ...prev, education: updated }));
                        }}
                        placeholder="Computer Science"
                      />
                    </div>
                    <div className="input-group">
                      <label>Start Date</label>
                      <DatePickerInput
                        value={edu.startDate}
                        onChange={(val) => {
                          const updated = [...formData.education];
                          updated[idx] = { ...updated[idx], startDate: val };
                          setFormData((prev) => ({ ...prev, education: updated }));
                        }}
                        placeholder="2020"
                        required={false}
                      />
                    </div>
                    <div className="input-group">
                      <label>End Date</label>
                      <DatePickerInput
                        value={edu.endDate}
                        onChange={(val) => {
                          const updated = [...formData.education];
                          updated[idx] = { ...updated[idx], endDate: val };
                          setFormData((prev) => ({ ...prev, education: updated }));
                        }}
                        placeholder="2024 or Present"
                        required={false}
                      />
                    </div>
                  </div>
                  <div className="input-group">
                    <label>Percentage</label>
                    <input
                      type="text"
                      value={edu.grade}
                      onChange={(e) => {
                        const updated = [...formData.education];
                        updated[idx] = { ...updated[idx], grade: e.target.value };
                        setFormData((prev) => ({ ...prev, education: updated }));
                      }}
                      placeholder="95%"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="add-item-btn"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    education: [...prev.education, defaultEdu()],
                  }))
                }
              >
                <Plus size={16} /> Add Education
              </button>
            </div>
          )}

          {/* ── Work Experience ── */}
          {activeTab === "work" && (
            <div className="builder-section">
              <div className="section-title">
                <Briefcase size={16} /> Work Experience
              </div>
              {formData.workExperience.map((work, idx) => (
                <div key={idx} className="array-item">
                  <div className="array-item-header">
                    <span>Experience #{idx + 1}</span>
                    <button
                      type="button"
                      className="button icon-button sm danger-button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          workExperience: prev.workExperience.filter((_, i) => i !== idx),
                        }))
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label>Company *</label>
                      <input
                        type="text"
                        value={work.company}
                        onChange={(e) => {
                          const updated = [...formData.workExperience];
                          updated[idx] = { ...updated[idx], company: e.target.value };
                          setFormData((prev) => ({ ...prev, workExperience: updated }));
                        }}
                        placeholder="Acme Corp"
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>Position *</label>
                      <input
                        type="text"
                        value={work.position}
                        onChange={(e) => {
                          const updated = [...formData.workExperience];
                          updated[idx] = { ...updated[idx], position: e.target.value };
                          setFormData((prev) => ({ ...prev, workExperience: updated }));
                        }}
                        placeholder="Senior Engineer"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row-3">
                    <div className="input-group">
                      <label>Location</label>
                      <input
                        type="text"
                        value={work.location}
                        onChange={(e) => {
                          const updated = [...formData.workExperience];
                          updated[idx] = { ...updated[idx], location: e.target.value };
                          setFormData((prev) => ({ ...prev, workExperience: updated }));
                        }}
                        placeholder="Remote"
                      />
                    </div>
                    <div className="input-group">
                      <label>Start Date *</label>
                      <DatePickerInput
                        value={work.startDate}
                        onChange={(val) => {
                          const updated = [...formData.workExperience];
                          updated[idx] = { ...updated[idx], startDate: val };
                          setFormData((prev) => ({ ...prev, workExperience: updated }));
                        }}
                        placeholder="2022"
                        required={true}
                      />
                    </div>
                    <div className="input-group">
                      <label>End Date</label>
                      <DatePickerInput
                        value={work.endDate}
                        onChange={(val) => {
                          const updated = [...formData.workExperience];
                          updated[idx] = { ...updated[idx], endDate: val };
                          setFormData((prev) => ({ ...prev, workExperience: updated }));
                        }}
                        placeholder="Present"
                        required={false}
                      />
                    </div>
                  </div>
                  <div className="input-group">
                    <label>Responsibilities</label>
                    <BulletListInput
                      items={work.responsibilities}
                      onChange={(val) => {
                        const updated = [...formData.workExperience];
                        updated[idx] = { ...updated[idx], responsibilities: val };
                        setFormData((prev) => ({ ...prev, workExperience: updated }));
                      }}
                      placeholder="Add responsibility and press Enter…"
                    />
                  </div>
                  <div className="input-group">
                    <label>Achievements</label>
                    <BulletListInput
                      items={work.achievements}
                      onChange={(val) => {
                        const updated = [...formData.workExperience];
                        updated[idx] = { ...updated[idx], achievements: val };
                        setFormData((prev) => ({ ...prev, workExperience: updated }));
                      }}
                      placeholder="Add achievement and press Enter…"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="add-item-btn"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    workExperience: [...prev.workExperience, defaultWork()],
                  }))
                }
              >
                <Plus size={16} /> Add Work Experience
              </button>
            </div>
          )}

          {/* ── Projects ── */}
          {activeTab === "projects" && (
            <div className="builder-section">
              <div className="section-title">
                <Code2 size={16} /> Projects
              </div>
              {formData.projects.map((project, idx) => (
                <div key={idx} className="array-item">
                  <div className="array-item-header">
                    <span>Project #{idx + 1}</span>
                    <button
                      type="button"
                      className="button icon-button sm danger-button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          projects: prev.projects.filter((_, i) => i !== idx),
                        }))
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label>Project Name *</label>
                      <input
                        type="text"
                        value={project.name}
                        onChange={(e) => {
                          const updated = [...formData.projects];
                          updated[idx] = { ...updated[idx], name: e.target.value };
                          setFormData((prev) => ({ ...prev, projects: updated }));
                        }}
                        placeholder="My Awesome App"
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>Link</label>
                      <input
                        type="url"
                        value={project.link}
                        onChange={(e) => {
                          const updated = [...formData.projects];
                          updated[idx] = { ...updated[idx], link: e.target.value };
                          setFormData((prev) => ({ ...prev, projects: updated }));
                        }}
                        placeholder="https://github.com/…"
                      />
                    </div>
                  </div>
                  <div className="input-group">
                    <label>Description *</label>
                    <textarea
                      value={project.description}
                      onChange={(e) => {
                        const updated = [...formData.projects];
                        updated[idx] = { ...updated[idx], description: e.target.value };
                        setFormData((prev) => ({ ...prev, projects: updated }));
                      }}
                      placeholder="What did this project do and what impact did it have?"
                      rows={3}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Technologies</label>
                    <TagInput
                      tags={project.technologies}
                      onChange={(val) => {
                        const updated = [...formData.projects];
                        updated[idx] = { ...updated[idx], technologies: val };
                        setFormData((prev) => ({ ...prev, projects: updated }));
                      }}
                      placeholder="React, Node.js, MongoDB…"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="add-item-btn"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    projects: [...prev.projects, defaultProject()],
                  }))
                }
              >
                <Plus size={16} /> Add Project
              </button>
            </div>
          )}

          {/* ── Skills ── */}
          {activeTab === "skills" && (
            <div className="builder-section">
              <div className="section-title">
                <Layers size={16} /> Skills
              </div>
              <div className="input-group">
                <label>Technical Skills</label>
                <TagInput
                  tags={formData.skills.technical}
                  onChange={(val) =>
                    setFormData((prev) => ({
                      ...prev,
                      skills: { ...prev.skills, technical: val },
                    }))
                  }
                  placeholder="React, TypeScript, Python…"
                />
              </div>
              <div className="input-group">
                <label>Soft Skills</label>
                <TagInput
                  tags={formData.skills.soft}
                  onChange={(val) =>
                    setFormData((prev) => ({
                      ...prev,
                      skills: { ...prev.skills, soft: val },
                    }))
                  }
                  placeholder="Leadership, Communication…"
                />
              </div>
            </div>
          )}

          {/* ── Extra ── */}
          {activeTab === "extra" && (
            <div className="builder-section">
              <div className="section-title">
                <Star size={16} /> Additional Details
              </div>
              <div className="input-group">
                <label>
                  <Award size={14} style={{ marginRight: "0.4rem", verticalAlign: "middle" }} />
                  Certifications
                </label>
                <TagInput
                  tags={formData.certifications}
                  onChange={(val) => setField("certifications", val)}
                  placeholder="AWS Solutions Architect, Google Analytics…"
                />
              </div>
              <div className="input-group">
                <label>
                  <Star size={14} style={{ marginRight: "0.4rem", verticalAlign: "middle" }} />
                  Achievements
                </label>
                <TagInput
                  tags={formData.achievements}
                  onChange={(val) => setField("achievements", val)}
                  placeholder="Dean's list, Hackathon winner…"
                />
              </div>
              <div className="input-group">
                <label>
                  <Globe size={14} style={{ marginRight: "0.4rem", verticalAlign: "middle" }} />
                  Languages
                </label>
                <TagInput
                  tags={formData.languages}
                  onChange={(val) => setField("languages", val)}
                  placeholder="English, Spanish, Mandarin…"
                />
              </div>
              <div className="input-group">
                <label>
                  <Heart size={14} style={{ marginRight: "0.4rem", verticalAlign: "middle" }} />
                  Interests
                </label>
                <TagInput
                  tags={formData.interests}
                  onChange={(val) => setField("interests", val)}
                  placeholder="Open source, Photography, Chess…"
                />
              </div>
            </div>
          )}
        </div>

        {/* AI Assist Sidebar */}
        <AiAssistPanel
          formData={formData}
          onGenerate={handleAiGenerate}
          onApply={handleAiApply}
          aiLoading={aiLoading}
        />
      </div>
    </form>
  );
}
