import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { LoadingSpinner } from "../../../components/ui/LoadingSpinner";
import {
  Sparkles,
  Layers,
  Briefcase,
  Code2,
  ArrowRight,
  TrendingUp,
  Map,
  Mail,
  CheckCircle2,
  Zap,
  Globe,
  Award,
} from "lucide-react";
import "../landing.scss";

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner fullPage message="Loading CareerAI..." />;
  }

  const FEATURES = [
    {
      title: "AI Resume Builder",
      desc: "Build highly tailored, ATS-optimized professional resumes using next-gen generative models that match top industry standards.",
      icon: Layers,
      accent: "#9d5cf6",
      dim: "rgba(157, 92, 246, 0.08)",
      glow: "rgba(157, 92, 246, 0.15)",
    },
    {
      title: "AI Interview Prep",
      desc: "Generate custom, realistic interview practice sheets based on your specific job role, and get interactive readiness feedback.",
      icon: Briefcase,
      accent: "#e0267a",
      dim: "rgba(224, 38, 122, 0.08)",
      glow: "rgba(224, 38, 122, 0.15)",
    },
    {
      title: "Smart Job Matcher",
      desc: "Analyze and compare your resume with any job description to discover key skill gaps and view your compatibility ATS score.",
      icon: TrendingUp,
      accent: "#3b82f6",
      dim: "rgba(59, 130, 246, 0.08)",
      glow: "rgba(59, 130, 246, 0.15)",
    },
    {
      title: "AI Cover Letters",
      desc: "Create personalized, persuasive cover letters matching the target company tone and job requirements in single click.",
      icon: Mail,
      accent: "#10b981",
      dim: "rgba(16, 185, 129, 0.08)",
      glow: "rgba(16, 185, 129, 0.15)",
    },
    {
      title: "Career Roadmaps",
      desc: "Visualize your career goals with interactive milestone roadmaps detailing the path, skills, and certifications needed.",
      icon: Map,
      accent: "#f59e0b",
      dim: "rgba(245, 158, 11, 0.08)",
      glow: "rgba(245, 158, 11, 0.15)",
    },
  ];

  const STEPS = [
    { num: "01", title: "Create Profile", desc: "Sign up and input your basic experience and preferences." },
    { num: "02", title: "Upload Resume", desc: "Drop your existing details or generate a brand new resume using AI templates." },
    { num: "03", title: "Get AI Analysis", desc: "Run interview preps, analyze ATS match metrics, and identify critical skill gaps." },
    { num: "04", title: "Land the Job", desc: "Export clean PDFs, generate custom cover letters, and send applications." },
  ];

  return (
    <div className="landing-page">
      {/* Background Orbs */}
      <div className="landing-orb-1" aria-hidden="true" />
      <div className="landing-orb-2" aria-hidden="true" />
      <div className="landing-orb-3" aria-hidden="true" />

      {/* ── Navbar ── */}
      <nav className="landing-nav">
        <Link to="/" className="logo">
          <div className="logo-icon" style={{ overflow: "visible", position: "relative", marginRight: "6px" }}>
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes spinAtom1 {
                0% { transform: rotateX(60deg) rotateY(0deg) rotateZ(0deg); }
                100% { transform: rotateX(60deg) rotateY(360deg) rotateZ(360deg); }
              }
              @keyframes spinAtom2 {
                0% { transform: rotateX(-60deg) rotateY(360deg) rotateZ(360deg); }
                100% { transform: rotateX(-60deg) rotateY(0deg) rotateZ(0deg); }
              }
              @keyframes pulseAtomCore {
                0%, 100% { transform: scale(0.8); opacity: 0.8; }
                50% { transform: scale(1.25); opacity: 1; }
              }
            `}} />
            <div style={{ position: "relative", width: "18px", height: "18px", perspective: "400px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* Orbit 1 */}
              <div style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                border: "1.5px solid #ffffff",
                borderRadius: "50%",
                animation: "spinAtom1 3.5s linear infinite",
                transformStyle: "preserve-3d",
                opacity: 0.85,
              }} />
              {/* Orbit 2 */}
              <div style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                border: "1.5px dashed #ffffff",
                borderRadius: "50%",
                animation: "spinAtom2 4.5s linear infinite",
                transformStyle: "preserve-3d",
                opacity: 0.85,
              }} />
              {/* Core */}
              <div style={{
                position: "absolute",
                width: "6px",
                height: "6px",
                background: "#ffffff",
                borderRadius: "50%",
                boxShadow: "0 0 6px #ffffff, 0 0 12px #ffffff",
                animation: "pulseAtomCore 1.2s ease-in-out infinite",
              }} />
            </div>
          </div>
          Career<span>AI</span>
        </Link>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#workflow">Workflow</a>
        </div>
        <div className="nav-actions">
          {user ? (
            <Link to="/dashboard" className="btn-register btn-dashboard-nav">
              Dashboard <ArrowRight size={14} />
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-login">
                Sign In
              </Link>
              <Link to="/register" className="btn-register btn-signup-nav">
                Start for Free
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <header className="landing-hero" style={{ position: "relative" }}>
        {/* Floating Saturn Planet Animation */}
        <div className="landing-saturn-container">
          <div className="landing-saturn">
            <div className="saturn-ring-back" />
            <div className="saturn-planet" />
            <div className="saturn-ring-front" />
          </div>
        </div>

        <div className="hero-badge">
          <Sparkles size={12} /> Next-Gen AI Career Suite
        </div>
        <h1 className="hero-title">
          Supercharge Your Career with <span>AI Intelligence</span>
        </h1>
        <p className="hero-subtitle">
          Construct optimized resumes, simulate interview practice, map out milestones, and evaluate job description matches instantly.
        </p>

        <div className="hero-ctas">
          {user ? (
            <Link to="/dashboard" className="cta-primary">
              Go to Dashboard <ArrowRight size={15} />
            </Link>
          ) : (
            <>
              <Link to="/register" className="cta-primary">
                Get Started Free <ArrowRight size={15} />
              </Link>
              <Link to="/login" className="cta-secondary">
                Sign In
              </Link>
            </>
          )}
        </div>

        {/* Dashboard Preview Graphic */}
        <div className="hero-graphic">
          <div className="graphic-header">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <div className="graphic-layout">
            <div className="mock-left">
              <div className="mock-hero-banner">
                <div>
                  <div className="title">Good afternoon, Alex</div>
                  <div className="desc">Your AI career suite is ready. All modules loaded.</div>
                </div>
                <div className="badge">AI Ready</div>
              </div>
              <div className="mock-stats">
                <div className="mock-stat-card">
                  <span className="val" style={{ color: "#9d5cf6" }}>1</span>
                  <span className="lbl">Resumes</span>
                </div>
                <div className="mock-stat-card">
                  <span className="val" style={{ color: "#e0267a" }}>3</span>
                  <span className="lbl">Interviews</span>
                </div>
                <div className="mock-stat-card">
                  <span className="val" style={{ color: "#10b981" }}>2</span>
                  <span className="lbl">Cover Letters</span>
                </div>
              </div>
            </div>
            <div className="mock-right">
              <div className="mock-gauge-card">
                <div className="score">94%</div>
                <div className="lbl">Average ATS Match Score</div>
                <div className="sub">Based on latest job checks</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Features Section ── */}
      <section id="features" className="landing-features">
        <div className="section-header">
          <h2 className="title">Integrated Tools for Your Success</h2>
          <p className="desc">
            Stop relying on generic tools. Leverage purpose-built AI engines explicitly calibrated for recruiters and hiring managers.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div
              className="feature-card"
              key={i}
              style={{ "--f-accent": f.accent, "--f-dim": f.dim, "--f-glow": f.glow }}
            >
              <div className="card-icon">
                <f.icon size={22} />
              </div>
              <h3 className="card-title">{f.title}</h3>
              <p className="card-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Workflow Steps Section ── */}
      <section id="workflow" className="landing-steps">
        <div className="section-header">
          <h2 className="title">How CareerAI Works</h2>
        </div>
        <div className="steps-container">
          {STEPS.map((s, i) => (
            <div className="step-item" key={i}>
              <div className="step-num">{s.num}</div>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA Banner ── */}
      <section className="landing-cta-banner">
        <h2 className="cta-banner-title">Ready to Transform Your Job Search?</h2>
        <p className="cta-banner-desc">
          Join thousands of candidates who used AI matching to accelerate interviews and land positions at top-tier companies.
        </p>
        {user ? (
          <Link to="/dashboard" className="btn-cta">
            Go to Your Dashboard <Zap size={14} />
          </Link>
        ) : (
          <Link to="/register" className="btn-cta">
            Create Free Account <Zap size={14} />
          </Link>
        )}
      </section>

      {/* ── Footer ── */}
      <footer className="landing-footer">
        <div className="footer-left">
          <div className="landing-watermark-pill">
            &copy; {new Date().getFullYear()} CareerAI &bull; Built by Vansh Jain
          </div>
        </div>
        <div className="footer-right">
          <a href="#features">Privacy Policy</a>
          <a href="#workflow">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}