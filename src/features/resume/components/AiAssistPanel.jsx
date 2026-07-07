import { useState } from "react";
import { Sparkles, Wand2, Code2, Layers, Briefcase, Copy, Check } from "lucide-react";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import "../resume.scss";

const ACTIONS = [
  {
    key: "summary",
    label: "Generate Summary",
    desc: "AI professional summary based on your info",
    icon: Sparkles,
    bg: "var(--color-accent-dim)",
    color: "var(--color-accent-light)",
  },
  {
    key: "skills",
    label: "Generate Skills",
    desc: "Extract skills from role and experience",
    icon: Layers,
    bg: "var(--color-success-dim)",
    color: "var(--color-success)",
  },
  {
    key: "project",
    label: "Project Bullets",
    desc: "Impact-driven bullet points for your project",
    icon: Code2,
    bg: "var(--color-info-dim)",
    color: "var(--color-info)",
  },
  {
    key: "experience",
    label: "Experience Bullets",
    desc: "Quantified achievement bullets for a role",
    icon: Briefcase,
    bg: "var(--color-warning-dim)",
    color: "var(--color-warning)",
  },
  {
    key: "improve",
    label: "Improve Text",
    desc: "Refine selected text to be more impactful",
    icon: Wand2,
    bg: "var(--color-pink-dim)",
    color: "var(--color-pink-light)",
  },
];

export function AiAssistPanel({ formData, onApply, aiLoading, onGenerate }) {
  const [result, setResult] = useState(null);
  const [activeAction, setActiveAction] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleAction = async (actionKey) => {
    setActiveAction(actionKey);
    setResult(null);

    try {
      const content = await onGenerate(actionKey, formData);
      setResult({ key: actionKey, content });
    } catch (err) {
      setResult({ key: actionKey, content: null, error: err.message });
    }
  };

  const handleCopy = () => {
    if (result?.content) {
      navigator.clipboard.writeText(
        Array.isArray(result.content) ? result.content.join("\n") : result.content
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleApply = () => {
    if (result?.content && onApply) {
      onApply(result.key, result.content);
      setResult(null);
    }
  };

  const renderContent = (content) => {
    if (Array.isArray(content)) {
      return (
        <ul style={{ listStyle: "disc inside", lineHeight: 1.8 }}>
          {content.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    }
    return <p style={{ whiteSpace: "pre-line" }}>{content}</p>;
  };

  return (
    <div className="ai-assist-panel">
      <div className="panel-title">
        <div className="panel-title-icon">
          <Sparkles size={14} />
        </div>
        AI Writing Assistant
      </div>
      <p className="panel-description">
        Use AI to generate and improve your resume content. Click any action to get started.
      </p>

      {ACTIONS.map(({ key, label, desc, icon: Icon, bg, color }) => (
        <button
          key={key}
          className="assist-action-btn"
          onClick={() => handleAction(key)}
          disabled={aiLoading}
        >
          <div className="action-icon" style={{ background: bg, color }}>
            <Icon size={14} />
          </div>
          <div style={{ flex: 1, textAlign: "left" }}>
            <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{label}</div>
            <div style={{ fontSize: "0.75rem", color: "var(--color-text-3)", marginTop: "0.1rem" }}>
              {desc}
            </div>
          </div>
        </button>
      ))}

      {aiLoading && activeAction && (
        <div style={{ padding: "0.5rem 0" }}>
          <LoadingSpinner message="Generating…" size="sm" />
        </div>
      )}

      {result && !aiLoading && (
        <div className="ai-result">
          <div className="ai-result-header">
            AI Result
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <button
                className="button icon-button sm"
                onClick={handleCopy}
                title="Copy to clipboard"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
          </div>

          {result.error ? (
            <p style={{ color: "var(--color-danger)", fontSize: "0.85rem" }}>
              {result.error}
            </p>
          ) : (
            <>
              {renderContent(result.content)}
              {onApply && (
                <button
                  className="button primary-button sm full-width"
                  style={{ marginTop: "0.75rem" }}
                  onClick={handleApply}
                >
                  Apply to Form
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
