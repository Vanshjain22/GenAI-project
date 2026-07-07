import { Link } from "react-router-dom";
import { FileText, Edit, Trash2, Eye, Calendar } from "lucide-react";
import "../resume.scss";

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function ResumeCard({ resume, onDelete }) {
  const { id, title, personalInformation, templateName, themeColor, updatedAt } = resume;

  return (
    <div className="resume-card">
      <div className="rc-top">
        <div className="rc-icon">
          <FileText size={20} />
        </div>
        <div className="rc-actions">
          <Link
            to={`/resume/${id}`}
            className="button icon-button sm"
            title="View resume"
          >
            <Eye size={15} />
          </Link>
          <Link
            to={`/resume/${id}/edit`}
            className="button icon-button sm"
            title="Edit resume"
          >
            <Edit size={15} />
          </Link>
          <button
            className="button icon-button sm danger-button"
            title="Delete resume"
            onClick={() => onDelete(id)}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div>
        <div className="rc-title">{title}</div>
        <div className="rc-name">{personalInformation?.name || "—"}</div>
      </div>

      <div className="rc-meta">
        <span
          className="rc-color-dot"
          style={{ backgroundColor: "#3b82f6" }}
        />
        <span style={{ textTransform: "capitalize" }}>
          {templateName || "classic"}
        </span>
        <span>·</span>
        <Calendar size={12} />
        <span>{formatDate(updatedAt)}</span>
      </div>

      <div className="rc-footer">
        <Link to={`/resume/${id}`} className="button secondary-button sm">
          <Eye size={14} />
          View
        </Link>
        <Link to={`/resume/${id}/edit`} className="button primary-button sm">
          <Edit size={14} />
          Edit
        </Link>
      </div>
    </div>
  );
}
