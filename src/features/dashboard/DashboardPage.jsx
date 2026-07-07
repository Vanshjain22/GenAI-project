import { useEffect, useState, useRef, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  AreaChart, Area, Line, RadialBarChart, RadialBar, ResponsiveContainer,
  Tooltip, XAxis, YAxis, CartesianGrid,
} from "recharts";
import {
  FileText, MessageSquare, Mail, Map, Briefcase,
  Plus, ArrowRight, Sparkles, Bell, Search, ChevronDown,
  LogOut, User, Settings, TrendingUp, Zap, Clock,
  CheckCircle2, Circle, Target, BarChart3, Brain,
  Star, Building2, X, ChevronRight, Activity, Award,
} from "lucide-react";
import { useAuth } from "../auth/hooks/useAuth";
import {
  getAllResumes, getAllInterviewReports, getAllCoverLetters,
  getAllCareerRoadmaps, getAllJobMatches,
} from "../../lib/api";
import "./DashboardPage.scss";

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Motion Variants                                                            */
/* ─────────────────────────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = (delay = 0) => ({
  hidden: {},
  show:   { transition: { staggerChildren: 0.08, delayChildren: delay } },
});

const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

/* ─────────────────────────────────────────────────────────────────────────── */
/*  CountUp hook                                                               */
/* ─────────────────────────────────────────────────────────────────────────── */
function useCountUp(target, duration = 1000, start = false) {
  const [value, setValue] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    if (!start) return;
    if (target === 0) { setValue(0); return; }
    const begin = performance.now();
    const animate = (now) => {
      const p = Math.min((now - begin) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(eased * target));
      if (p < 1) raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, start]);

  return value;
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Skeleton Loader                                                            */
/* ─────────────────────────────────────────────────────────────────────────── */
function Skeleton({ w = "100%", h = "1rem", radius = "0.5rem", style = {} }) {
  return (
    <span
      className="db-skeleton"
      style={{ width: w, height: h, borderRadius: radius, display: "block", ...style }}
    />
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Top Navigation                                                             */
/* ─────────────────────────────────────────────────────────────────────────── */
function DashTopNav({ user, onLogout }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const tiltX = -(y / (rect.height / 2)) * 25;
    const tiltY = (x / (rect.width / 2)) * 25;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifOpen && notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (profileOpen && profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [notifOpen, profileOpen]);

  const notifications = [
    { id: 1, icon: CheckCircle2, color: "#10b981", text: "Resume analyzed successfully", time: "2m ago" },
    { id: 2, icon: Star, color: "#f59e0b", text: "Interview report ready", time: "1h ago" },
    { id: 3, icon: Target, color: "#9d5cf6", text: "New job match found", time: "3h ago" },
  ];

  const getInitials = (name) => (name ? name.slice(0, 2).toUpperCase() : "U");

  return (
    <motion.header
      className="db-topnav"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Brand */}
      <div className="db-topnav-brand">
        <div className="db-brand-icon" style={{ overflow: "visible", position: "relative" }}>
          <div style={{ position: "relative", width: "16px", height: "16px", perspective: "400px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {/* Orbit 1 */}
            <div style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              border: "1.2px solid #ffffff",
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
              border: "1.2px dashed #ffffff",
              borderRadius: "50%",
              animation: "spinAtom2 4.5s linear infinite",
              transformStyle: "preserve-3d",
              opacity: 0.85,
            }} />
            {/* Core */}
            <div style={{
              position: "absolute",
              width: "5px",
              height: "5px",
              background: "#ffffff",
              borderRadius: "50%",
              boxShadow: "0 0 5px #ffffff, 0 0 10px #ffffff",
              animation: "pulseAtomCore 1.2s ease-in-out infinite",
            }} />
          </div>
        </div>
        <span className="db-brand-text">Career<span>AI</span></span>
      </div>

      {/* Holographic AI Engine Gyroscope with 3D Mouse Parallax & Dynamic Spectrum Shifting */}
      <div 
        className="db-gyro-wrap" 
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.85rem",
          background: "rgba(6, 6, 15, 0.8)",
          border: "1px solid rgba(157, 92, 246, 0.25)",
          padding: "0.55rem 1.25rem",
          borderRadius: "30px",
          height: "42px",
          userSelect: "none",
          cursor: "default",
          transition: "border-color 0.22s, background 0.22s",
          animation: "hueRotateSpectrum 8s linear infinite",
          boxShadow: "0 0 15px rgba(124, 58, 237, 0.15)",
        }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes spin3d1 {
            0% { transform: rotateX(55deg) rotateY(0deg) rotateZ(0deg); }
            100% { transform: rotateX(55deg) rotateY(360deg) rotateZ(360deg); }
          }
          @keyframes spin3d2 {
            0% { transform: rotateX(-55deg) rotateY(360deg) rotateZ(360deg); }
            100% { transform: rotateX(-55deg) rotateY(0deg) rotateZ(0deg); }
          }
          @keyframes pulseCore {
            0% { transform: scale(0.8); opacity: 0.7; }
            100% { transform: scale(1.2); opacity: 1; }
          }
          @keyframes shimmerText {
            0%, 100% { filter: brightness(0.9) contrast(1.1) drop-shadow(0 0 4px rgba(157, 92, 246, 0.4)); }
            50% { filter: brightness(1.3) contrast(1.25) drop-shadow(0 0 8px rgba(224, 38, 122, 0.75)); }
          }
          @keyframes hueRotateSpectrum {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
          }
          @keyframes rippleExpanding {
            0% { transform: scale(0.6); opacity: 0.8; }
            100% { transform: scale(1.6); opacity: 0; }
          }
        `}} />
        <div style={{ position: "relative", width: "28px", height: "28px", perspective: "1000px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          
          {/* Wave Ripple 1 */}
          <div 
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              border: "1.5px solid rgba(157, 92, 246, 0.4)",
              borderRadius: "50%",
              animation: "rippleExpanding 2.4s cubic-bezier(0.215, 0.61, 0.355, 1) infinite",
            }}
          />
          {/* Wave Ripple 2 */}
          <div 
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              border: "1.5px solid rgba(224, 38, 122, 0.4)",
              borderRadius: "50%",
              animation: "rippleExpanding 2.4s cubic-bezier(0.215, 0.61, 0.355, 1) infinite",
              animationDelay: "1.2s",
            }}
          />

          {/* Outer Gyro Ring 1 */}
          <div 
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: "2px solid #9d5cf6",
              borderRadius: "50%",
              animation: "spin3d1 5s linear infinite",
              transformStyle: "preserve-3d",
              boxShadow: "0 0 6px rgba(157, 92, 246, 0.6), inset 0 0 6px rgba(157, 92, 246, 0.4)",
            }}
          />
          {/* Outer Gyro Ring 2 */}
          <div 
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: "2px dashed #e0267a",
              borderRadius: "50%",
              animation: "spin3d2 7s linear infinite",
              transformStyle: "preserve-3d",
              boxShadow: "0 0 6px rgba(224, 38, 122, 0.6)",
            }}
          />
          {/* Glowing Center Core */}
          <div 
            style={{
              position: "absolute",
              width: "12px",
              height: "12px",
              background: "radial-gradient(circle, #ffffff 10%, #9d5cf6 60%, #e0267a 100%)",
              borderRadius: "50%",
              boxShadow: "0 0 12px #9d5cf6, 0 0 24px #e0267a, 0 0 36px rgba(157, 92, 246, 0.6)",
              animation: "pulseCore 1.5s ease-in-out infinite alternate",
            }}
          />
        </div>
        
        <span 
          style={{
            fontSize: "0.78rem",
            fontWeight: 800,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            background: "linear-gradient(90deg, #9d5cf6, #e0267a)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "shimmerText 2.5s ease-in-out infinite",
          }}
        >
          AI Core Pulse
        </span>
      </div>

      {/* Right controls */}
      <div className="db-topnav-right">
        {/* Notifications */}
        <div className="db-nav-ctrl-wrap" ref={notifRef}>
          <motion.button
            className={`db-icon-btn ${notifOpen ? "active" : ""}`}
            whileTap={{ scale: 0.92 }}
            onClick={() => { setNotifOpen((p) => !p); setProfileOpen(false); }}
            aria-label="Notifications"
          >
            <Bell size={17} />
            <span className="db-notif-dot" />
          </motion.button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                className="db-dropdown"
                initial={{ opacity: 0, scale: 0.94, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="db-dropdown-header">
                  <span>Notifications</span>
                  <button className="db-dropdown-link">Mark all read</button>
                </div>
                {notifications.map((n) => (
                  <div className="db-notif-item" key={n.id}>
                    <span className="db-notif-ico" style={{ color: n.color }}>
                      <n.icon size={15} />
                    </span>
                    <div>
                      <p className="db-notif-text">{n.text}</p>
                      <p className="db-notif-time">{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="db-nav-ctrl-wrap" ref={profileRef}>
          <motion.button
            className={`db-profile-btn ${profileOpen ? "active" : ""}`}
            whileTap={{ scale: 0.95 }}
            onClick={() => { setProfileOpen((p) => !p); setNotifOpen(false); }}
          >
            <div className="db-avatar-sm">
              {getInitials(user?.username)}
            </div>
            <span className="db-profile-name">{user?.username || "User"}</span>
            <ChevronDown size={13} className={`db-chevron ${profileOpen ? "rotated" : ""}`} />
          </motion.button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                className="db-dropdown db-profile-dropdown"
                initial={{ opacity: 0, scale: 0.94, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="db-dropdown-user">
                  <div className="db-avatar-lg">{getInitials(user?.username)}</div>
                  <div>
                    <p className="db-dropdown-uname">{user?.username}</p>
                    <p className="db-dropdown-uemail">{user?.email}</p>
                  </div>
                </div>
                <div className="db-dropdown-divider" />
                <button
                  className="db-dropdown-item"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/profile");
                  }}
                >
                  <User size={14} /> Profile
                </button>
                <button
                  className="db-dropdown-item"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/profile?tab=settings");
                  }}
                >
                  <Settings size={14} /> Settings
                </button>
                <div className="db-dropdown-divider" />
                <button className="db-dropdown-item danger" onClick={onLogout}>
                  <LogOut size={14} /> Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Animated Stat Card                                                         */
/* ─────────────────────────────────────────────────────────────────────────── */
function StatCard({ label, count, icon: Icon, accentColor, glowColor, dimColor, to, loaded, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const displayCount = useCountUp(count, 1200, inView && loaded);

  return (
    <motion.div variants={scaleIn} ref={ref}>
      <Link
        to={to}
        className="db-stat-card"
        style={{ "--accent": accentColor, "--glow": glowColor, "--dim": dimColor }}
      >
        <div className="db-stat-glow" />
        <div className="db-stat-top">
          <div className="db-stat-icon"><Icon size={18} /></div>
          <ArrowRight size={13} className="db-stat-arrow" />
        </div>
        <div className="db-stat-val">
          {loaded ? displayCount : <Skeleton w="2.5rem" h="2.25rem" />}
        </div>
        <div className="db-stat-label">{label}</div>
      </Link>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  ATS Score Gauge                                                            */
/* ─────────────────────────────────────────────────────────────────────────── */
function ATSGauge({ score, loaded }) {
  const data = [{ name: "Score", value: score, fill: score >= 75 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444" }];
  const color = score >= 75 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";
  const label = score >= 75 ? "Excellent" : score >= 50 ? "Good" : "Needs Work";

  return (
    <div className="db-gauge-wrap">
      {loaded ? (
        <>
          <ResponsiveContainer width="100%" height={140}>
            <RadialBarChart cx="50%" cy="75%" innerRadius="65%" outerRadius="90%"
              data={data} startAngle={180} endAngle={0}>
              <RadialBar dataKey="value" cornerRadius={8} background={{ fill: "rgba(255,255,255,0.04)" }} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="db-gauge-center">
            <span className="db-gauge-score" style={{ color }}>{score}</span>
            <span className="db-gauge-pct">/ 100</span>
          </div>
          <div className="db-gauge-label" style={{ color }}>{label}</div>
        </>
      ) : (
        <div className="db-gauge-skeleton">
          <Skeleton w="120px" h="120px" radius="50%" style={{ margin: "0 auto" }} />
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Activity Area Chart                                                        */
/* ─────────────────────────────────────────────────────────────────────────── */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const filtered = payload.filter(p => !p.dataKey.endsWith("Target"));
  if (!filtered.length) return null;
  return (
    <div className="db-chart-tooltip">
      <p className="db-tt-label">{label}</p>
      {filtered.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="db-tt-val">
          {p.name}: <strong>{p.value !== null ? p.value : "—"}</strong>
        </p>
      ))}
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Recent Activity Timeline                                                   */
/* ─────────────────────────────────────────────────────────────────────────── */
function ActivityTimeline({ resumes, interviews, coverLetters, roadmaps, jobMatches, loaded }) {
  const events = [];

  if (resumes?.length) {
    resumes.slice(0, 2).forEach((r) => events.push({
      id: "res-" + (r.id || r._id), icon: FileText, color: "#9d5cf6",
      title: r.name || r.personalInfo?.name || "Resume", sub: "Resume updated", to: `/resume/${r.id || r._id}`,
      time: r.updatedAt || r.createdAt,
    }));
  }
  if (interviews?.length) {
    interviews.slice(0, 2).forEach((r) => events.push({
      id: "int-" + (r.id || r._id), icon: MessageSquare, color: "#e0267a",
      title: r.role || r.jobRole || "Interview Prep", sub: "Interview report generated", to: `/interview/${r.id || r._id}`,
      time: r.createdAt,
    }));
  }
  if (coverLetters?.length) {
    coverLetters.slice(0, 1).forEach((c) => events.push({
      id: "cl-" + (c.id || c._id), icon: Mail, color: "#10b981",
      title: c.jobTitle || "Cover Letter", sub: "Cover letter created", to: `/cover-letter/${c.id || c._id}`,
      time: c.createdAt,
    }));
  }
  if (jobMatches?.length) {
    jobMatches.slice(0, 1).forEach((j) => events.push({
      id: "jm-" + (j.id || j._id), icon: Briefcase, color: "#3b82f6",
      title: j.jobTitle || "Job Match", sub: `ATS Score: ${j.atsScore ?? "—"}%`, to: `/job-match/${j.id || j._id}`,
      time: j.createdAt,
    }));
  }

  const sorted = events
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 5);

  const fmt = (d) => {
    if (!d) return "—";
    const diff = Date.now() - new Date(d);
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  if (!loaded) return (
    <div className="db-timeline">
      {[0,1,2].map((i) => (
        <div className="db-timeline-item" key={i}>
          <Skeleton w="32px" h="32px" radius="50%" />
          <div style={{ flex: 1 }}>
            <Skeleton w="60%" h="0.85rem" style={{ marginBottom: "0.4rem" }} />
            <Skeleton w="40%" h="0.7rem" />
          </div>
        </div>
      ))}
    </div>
  );

  if (!sorted.length) return (
    <div className="db-empty-mini">
      <Activity size={28} className="db-empty-ico" />
      <p>No activity yet. Start creating!</p>
    </div>
  );

  return (
    <motion.div className="db-timeline" variants={staggerContainer(0.1)} initial="hidden" animate="show">
      {sorted.map((item) => (
        <motion.div variants={fadeUp} key={item.id}>
          <Link to={item.to} className="db-timeline-item">
            <div className="db-tl-dot" style={{ "--tl-color": item.color }}>
              <item.icon size={14} />
            </div>
            <div className="db-tl-body">
              <p className="db-tl-title">{item.title}</p>
              <p className="db-tl-sub">{item.sub}</p>
            </div>
            <span className="db-tl-time">{fmt(item.time)}</span>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Continue Working                                                           */
/* ─────────────────────────────────────────────────────────────────────────── */
function ContinueWorking({ resumes, interviews, roadmaps, loaded }) {
  const items = [];

  if (resumes?.length) {
    const r = resumes[0];
    items.push({
      id: "cw-res", to: `/resume/${r.id || r._id}`, icon: FileText, color: "#9d5cf6",
      title: r.name || r.personalInfo?.name || "Resume", sub: "Continue editing", progress: 72,
    });
  }
  if (interviews?.length) {
    const r = interviews[0];
    items.push({
      id: "cw-int", to: `/interview/${r.id || r._id}`, icon: MessageSquare, color: "#e0267a",
      title: r.role || r.jobRole || "Interview Prep", sub: "Review report", progress: 55,
    });
  }
  if (roadmaps?.length) {
    const r = roadmaps[0];
    items.push({
      id: "cw-rm", to: `/career-roadmap/${r.id || r._id}`, icon: Map, color: "#f59e0b",
      title: r.targetRole || "Roadmap", sub: "View milestones", progress: 38,
    });
  }

  if (!loaded) return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {[0,1].map((i) => (
        <div key={i} style={{ padding: "1rem", borderRadius: "var(--radius)", background: "var(--glass-bg)" }}>
          <Skeleton w="60%" h="0.9rem" style={{ marginBottom: "0.5rem" }} />
          <Skeleton w="100%" h="6px" radius="999px" />
        </div>
      ))}
    </div>
  );

  if (!items.length) return (
    <div className="db-empty-mini">
      <Clock size={28} className="db-empty-ico" />
      <p>Nothing in progress yet.</p>
    </div>
  );

  return (
    <motion.div className="db-continue" variants={staggerContainer()} initial="hidden" animate="show">
      {items.map((item) => (
        <motion.div variants={fadeUp} key={item.id}>
          <Link to={item.to} className="db-continue-item">
            <div className="db-ci-icon" style={{ "--ci-color": item.color }}>
              <item.icon size={15} />
            </div>
            <div className="db-ci-body">
              <div className="db-ci-top">
                <span className="db-ci-title">{item.title}</span>
                <span className="db-ci-pct">{item.progress}%</span>
              </div>
              <p className="db-ci-sub">{item.sub}</p>
              <div className="db-ci-bar-track">
                <motion.div
                  className="db-ci-bar-fill"
                  style={{ "--bar-color": item.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                />
              </div>
            </div>
            <ChevronRight size={14} className="db-ci-arrow" />
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  AI Insight Widget                                                          */
/* ─────────────────────────────────────────────────────────────────────────── */
function AIInsightWidget({ counts, loaded }) {
  const total = Object.values(counts).reduce((s, v) => s + v, 0);
  const insights = [];

  if (counts.resumes === 0) insights.push("Create your first resume to get started with ATS scoring.");
  else if (counts.interviews === 0) insights.push("Run an interview prep session to discover your skill gaps.");
  else if (counts.jobMatches === 0) insights.push("Analyze a job description to see your match score.");
  else insights.push(`You've completed ${total} career activities. Keep building your profile to maximize opportunities.`);

  if (counts.coverLetters === 0) insights.push("A personalized cover letter can boost your application by 40%.");
  if (counts.roadmaps === 0) insights.push("Generate a career roadmap to chart your path to your target role.");

  return (
    <div className="db-ai-widget">
      <div className="db-ai-header">
        <div className="db-ai-badge">
          <Brain size={13} />
          <span>AI Insights</span>
        </div>
        <Sparkles size={14} className="db-ai-sparkle" />
      </div>

      {loaded ? (
        <motion.div
          className="db-ai-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {insights.slice(0, 2).map((text, i) => (
            <div className="db-ai-insight" key={i}>
              <CheckCircle2 size={13} className="db-ai-check" />
              <p>{text}</p>
            </div>
          ))}
        </motion.div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <Skeleton w="100%" h="0.875rem" />
          <Skeleton w="80%" h="0.875rem" />
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Interview Readiness                                                        */
/* ─────────────────────────────────────────────────────────────────────────── */
function InterviewReadiness({ interviews, loaded }) {
  const score = interviews?.length ? Math.min(30 + interviews.length * 18, 98) : 0;
  const segments = [
    { label: "Questions Covered", value: Math.min(interviews?.length * 8 ?? 0, 40), max: 40, color: "#9d5cf6" },
    { label: "Skill Gaps Identified", value: Math.min(interviews?.length * 3 ?? 0, 12), max: 12, color: "#e0267a" },
    { label: "Prep Plans Generated", value: Math.min(interviews?.length ?? 0, 5), max: 5, color: "#10b981" },
  ];

  return (
    <div className="db-readiness">
      <div className="db-readiness-score">
        <motion.div
          className="db-readiness-circle"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
            <motion.circle
              cx="45" cy="45" r="38"
              fill="none"
              stroke="url(#readGrad)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 38}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 38 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 38 * (1 - score / 100) }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              transform="rotate(-90 45 45)"
            />
            <defs>
              <linearGradient id="readGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9d5cf6" />
                <stop offset="100%" stopColor="#e0267a" />
              </linearGradient>
            </defs>
          </svg>
          <div className="db-readiness-num">
            {loaded ? `${score}%` : "—"}
          </div>
        </motion.div>
        <div className="db-readiness-info">
          <p className="db-readiness-title">Readiness Score</p>
          <p className="db-readiness-sub">
            {score >= 80 ? "You're interview-ready! 🎉" :
             score >= 50 ? "Good progress — keep practicing" :
             "Complete more interview preps to improve"}
          </p>
        </div>
      </div>

      <div className="db-readiness-bars">
        {segments.map((seg) => (
          <div className="db-rseg" key={seg.label}>
            <div className="db-rseg-top">
              <span className="db-rseg-label">{seg.label}</span>
              <span className="db-rseg-val" style={{ color: seg.color }}>{seg.value}/{seg.max}</span>
            </div>
            <div className="db-rseg-track">
              <motion.div
                className="db-rseg-fill"
                style={{ background: seg.color }}
                initial={{ width: 0 }}
                animate={{ width: loaded ? `${(seg.value / seg.max) * 100}%` : "0%" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Career Progress                                                            */
/* ─────────────────────────────────────────────────────────────────────────── */
const MILESTONES = [
  { id: "resume",   label: "Build Resume",       key: "resumes",      icon: FileText },
  { id: "interview",label: "Interview Prep",     key: "interviews",   icon: MessageSquare },
  { id: "cover",    label: "Cover Letter",        key: "coverLetters", icon: Mail },
  { id: "roadmap",  label: "Career Roadmap",      key: "roadmaps",     icon: Map },
  { id: "job",      label: "Job Analysis",        key: "jobMatches",   icon: Briefcase },
];

function CareerProgress({ counts, loaded }) {
  const completed = MILESTONES.filter((m) => counts[m.key] > 0).length;
  const pct = Math.round((completed / MILESTONES.length) * 100);

  return (
    <div className="db-career-prog">
      <div className="db-cp-header">
        <div>
          <p className="db-cp-title">Career Profile</p>
          <p className="db-cp-sub">{completed} of {MILESTONES.length} completed</p>
        </div>
        <div className="db-cp-pct-badge">{loaded ? `${pct}%` : "—"}</div>
      </div>

      <div className="db-cp-track">
        <motion.div
          className="db-cp-fill"
          initial={{ width: 0 }}
          animate={{ width: loaded ? `${pct}%` : "0%" }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </div>

      <div className="db-milestones">
        {MILESTONES.map((m, i) => {
          const done = counts[m.key] > 0;
          return (
            <motion.div
              className={`db-milestone ${done ? "done" : ""}`}
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
            >
              <div className="db-ms-icon">
                {done ? <CheckCircle2 size={14} /> : <Circle size={14} />}
              </div>
              <span className="db-ms-label">{m.label}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Job Recommendations                                                        */
/* ─────────────────────────────────────────────────────────────────────────── */
const JOB_RECS = [
  { id: 1, title: "Senior Frontend Engineer", company: "Vercel", match: 92, type: "Remote", salary: "$140k–$180k", color: "#9d5cf6" },
  { id: 2, title: "Full-Stack Developer", company: "Linear", match: 87, type: "Hybrid", salary: "$120k–$155k", color: "#3b82f6" },
  { id: 3, title: "Product Engineer", company: "Notion", match: 81, type: "Remote", salary: "$130k–$170k", color: "#10b981" },
];

function JobRecommendations() {
  return (
    <motion.div className="db-job-recs" variants={staggerContainer()} initial="hidden" animate="show">
      {JOB_RECS.map((job) => (
        <motion.div className="db-job-card" key={job.id} variants={fadeUp} whileHover={{ y: -2 }}>
          <div className="db-job-top">
            <div className="db-job-co-icon" style={{ background: `${job.color}22`, color: job.color }}>
              <Building2 size={16} />
            </div>
            <div className="db-job-match" style={{ color: job.color, borderColor: `${job.color}44`, background: `${job.color}11` }}>
              {job.match}% match
            </div>
          </div>
          <p className="db-job-title">{job.title}</p>
          <p className="db-job-company">{job.company}</p>
          <div className="db-job-meta">
            <span className="db-job-tag">{job.type}</span>
            <span className="db-job-salary">{job.salary}</span>
          </div>
          <Link to="/job-match/new" className="db-job-cta">
            Analyze Match <ArrowRight size={12} />
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Quick Launch                                                               */
/* ─────────────────────────────────────────────────────────────────────────── */
const QUICK = [
  { label: "New Resume",      to: "/resume/new",        icon: FileText,     color: "#9d5cf6" },
  { label: "Interview Prep",  to: "/interview/new",     icon: MessageSquare,color: "#e0267a" },
  { label: "Cover Letter",    to: "/cover-letter/new",  icon: Mail,         color: "#10b981" },
  { label: "Career Roadmap",  to: "/career-roadmap/new",icon: Map,          color: "#f59e0b" },
  { label: "Analyze Job",     to: "/job-match/new",     icon: Target,       color: "#3b82f6" },
];

function QuickLaunch() {
  return (
    <motion.div className="db-quick" variants={staggerContainer(0.05)} initial="hidden" animate="show">
      {QUICK.map((item) => (
        <motion.div variants={scaleIn} key={item.to} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
          <Link to={item.to} className="db-quick-item" style={{ "--q-color": item.color }}>
            <div className="db-quick-icon"><item.icon size={20} /></div>
            <span className="db-quick-label">{item.label}</span>
            <Zap size={12} className="db-quick-zap" />
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Build weekly chart data from real counts                                  */
/* ─────────────────────────────────────────────────────────────────────────── */
function buildChartData(dashboardData) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const chartData = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    
    const dayLabel = days[d.getDay()];
    
    const countOnDay = (arr) => {
      if (!arr) return 0;
      return arr.filter(item => {
        const itemDateStr = item.createdAt || item.updatedAt;
        if (!itemDateStr) return false;
        const itemDate = new Date(itemDateStr);
        return (
          itemDate.getFullYear() === d.getFullYear() &&
          itemDate.getMonth() === d.getMonth() &&
          itemDate.getDate() === d.getDate()
        );
      }).length;
    };

    const resVal = countOnDay(dashboardData.resumes);
    const intVal = countOnDay(dashboardData.interviews);
    const matVal = countOnDay(dashboardData.jobMatches);

    chartData.push({
      day: dayLabel,
      resumes: resVal,
      interviews: intVal,
      matches: matVal,
      resumesTarget: resVal,
      interviewsTarget: intVal,
      matchesTarget: matVal,
    });
  }

  // Add 1-day progress target projection
  const tom = new Date();
  tom.setDate(tom.getDate() + 1);
  const tomLabel = days[tom.getDay()];

  const todayItem = chartData[chartData.length - 1] || { resumes: 0, interviews: 0, matches: 0 };

  chartData.push({
    day: tomLabel + " (Target)",
    resumes: null,
    interviews: null,
    matches: null,
    resumesTarget: todayItem.resumes + 1,
    interviewsTarget: todayItem.interviews + 1,
    matchesTarget: todayItem.matches + 1,
    isFuture: true,
  });

  return chartData;
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  MAIN DASHBOARD PAGE                                                        */
/* ─────────────────────────────────────────────────────────────────────────── */
export default function DashboardPage() {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState({
    resumes: [], interviews: [], coverLetters: [], roadmaps: [], jobMatches: [],
  });
  const [loaded, setLoaded] = useState(false);

  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const numParticles = 40;
    const particles = [];
    
    class Particle {
      constructor(w, h) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
      }
      
      update(w, h) {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(157, 92, 246, 0.35)";
        ctx.fill();
      }
    }

    for (let i = 0; i < numParticles; i++) {
      particles.push(new Particle(canvas.width, canvas.height));
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update(canvas.width, canvas.height);
        p.draw();
      });
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 85) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(157, 92, 246, ${0.15 * (1 - dist / 85)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      
      animationFrameId = requestAnimationFrame(drawFrame);
    };

    drawFrame();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    (async () => {
      const [r, i, c, rm, jm] = await Promise.allSettled([
        getAllResumes(), getAllInterviewReports(), getAllCoverLetters(),
        getAllCareerRoadmaps(), getAllJobMatches(),
      ]);
      setData({
        resumes:      r.status === "fulfilled" ? (r.value?.resumes ?? [])         : [],
        interviews:   i.status === "fulfilled" ? (i.value?.reports ?? [])         : [],
        coverLetters: c.status === "fulfilled" ? (c.value?.coverLetters ?? [])    : [],
        roadmaps:     rm.status === "fulfilled" ? (rm.value?.careerRoadmaps ?? []) : [],
        jobMatches:   jm.status === "fulfilled" ? (jm.value?.jobMatches ?? [])    : [],
      });
      setLoaded(true);
    })();
  }, []);

  const counts = {
    resumes:      data.resumes.length,
    interviews:   data.interviews.length,
    coverLetters: data.coverLetters.length,
    roadmaps:     data.roadmaps.length,
    jobMatches:   data.jobMatches.length,
  };

  const chartData = buildChartData(data);

  const atsScore = data.jobMatches.length
    ? Math.round(data.jobMatches.reduce((s, j) => s + (j.atsScore ?? 0), 0) / data.jobMatches.length)
    : 0;

  const getGreeting = () => {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  };

  const doLogout = useCallback(async () => {
    navigate("/");
    try { await handleLogout(); } catch {}
  }, [handleLogout, navigate]);

  const handleHeroMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
    e.currentTarget.style.setProperty("--spotlight-opacity", "1");
  }, []);

  const handleHeroMouseLeave = useCallback((e) => {
    e.currentTarget.style.setProperty("--spotlight-opacity", "0");
  }, []);

  const STAT_CONFIG = [
    { key: "resumes",      label: "Resumes",           icon: FileText,     accentColor: "#9d5cf6", glowColor: "rgba(157,92,246,0.35)",  dimColor: "rgba(157,92,246,0.1)",  to: "/resume" },
    { key: "interviews",   label: "Interviews",         icon: MessageSquare,accentColor: "#e0267a", glowColor: "rgba(224,38,122,0.35)",  dimColor: "rgba(224,38,122,0.1)",  to: "/interview" },
    { key: "coverLetters", label: "Cover Letters",      icon: Mail,         accentColor: "#10b981", glowColor: "rgba(16,185,129,0.35)",  dimColor: "rgba(16,185,129,0.1)",  to: "/cover-letter" },
    { key: "roadmaps",     label: "Roadmaps",           icon: Map,          accentColor: "#f59e0b", glowColor: "rgba(245,158,11,0.35)",  dimColor: "rgba(245,158,11,0.1)",  to: "/career-roadmap" },
    { key: "jobMatches",   label: "Job Analyses",       icon: Briefcase,    accentColor: "#3b82f6", glowColor: "rgba(59,130,246,0.35)",  dimColor: "rgba(59,130,246,0.1)",  to: "/job-match" },
  ];

  return (
    <div className="dashboard-v2">
      {/* ── Top Nav ──────────────────────────────────────────────────────── */}
      <DashTopNav user={user} onLogout={doLogout} />

      <div className="dashboard-v2-body">
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <motion.section
          className="db-hero"
          initial="hidden"
          animate="show"
          variants={staggerContainer()}
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
          style={{ position: "relative" }}
        >
          {/* Constellation Particle Web Canvas */}
          <canvas 
            ref={canvasRef} 
            style={{ 
              position: "absolute", 
              top: 0, 
              left: 0, 
              width: "100%", 
              height: "100%", 
              pointerEvents: "none", 
              zIndex: 1,
              opacity: 0.85
            }} 
          />

          <motion.div className="db-hero-text" variants={fadeUp}>
            <div className="db-hero-pill">
              <Sparkles size={11} /> AI-Powered Career Platform
            </div>
            <h1 className="db-hero-h1">
              {getGreeting()},<br />
              <span className="db-hero-name">{user?.username || "there"}</span>
            </h1>
            <p className="db-hero-sub">
              Your AI career suite is ready. {loaded
                ? Object.values(counts).reduce((s, v) => s + v, 0) > 0
                  ? `${Object.values(counts).reduce((s, v) => s + v, 0)} items tracked across all tools.`
                  : "Start by creating your first resume or running an interview prep."
                : "Loading your data…"
              }
            </p>
            <div className="db-hero-btns">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to="/resume/new" className="db-hero-cta primary">
                  <Plus size={15} /> New Resume
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to="/interview/new" className="db-hero-cta secondary">
                  <Zap size={14} /> Interview Prep
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Hero mini-stats and ATS progress gauge */}
          <motion.div className="db-hero-stats" variants={fadeUp}>
            <div className="db-hero-stats-list">
              {STAT_CONFIG.slice(0, 3).map((s) => (
                <div className="db-hero-stat" key={s.key} style={{ "--hs-color": s.accentColor }}>
                  <span className="db-hs-val">{loaded ? counts[s.key] : "—"}</span>
                  <span className="db-hs-label">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="db-hero-stats-sep" />

            <div className="db-hero-ats-gauge">
              <div className="db-hero-gauge-ring">
                <svg width="60" height="60" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4.5" />
                  <motion.circle
                    cx="32" cy="32" r="26"
                    fill="none"
                    stroke="url(#heroAtsGrad)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 26}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 26 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 26 * (1 - (loaded ? atsScore : 0) / 100) }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                    transform="rotate(-90 32 32)"
                  />
                  <defs>
                    <linearGradient id="heroAtsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="db-gauge-val">
                  {loaded ? `${atsScore}%` : "—"}
                </div>
              </div>
              <div className="db-gauge-info">
                <span className="db-gauge-label">Avg ATS</span>
                <span className="db-gauge-sub">Match Rate</span>
              </div>
            </div>
          </motion.div>

          {/* Ambient orbs */}
          <div className="db-hero-orb1" aria-hidden="true" />
          <div className="db-hero-orb2" aria-hidden="true" />
        </motion.section>

        {/* ── Stat Cards ────────────────────────────────────────────────── */}
        <motion.section
          className="db-stats-row"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {STAT_CONFIG.map((s, i) => {
            const { key: _key, ...rest } = s;
            return (
              <StatCard key={s.key} {...rest} count={counts[s.key]} loaded={loaded} index={i} />
            );
          })}
        </motion.section>

        {/* ── Main Grid ─────────────────────────────────────────────────── */}
        <div className="db-main-grid">

          {/* ── Left Column ──────────────────────────────────────────────── */}
          <div className="db-col-left">

            {/* Activity Chart */}
            <motion.div
              className="db-card db-chart-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="db-card-header">
                <div className="db-card-title">
                  <BarChart3 size={15} className="db-card-icon" />
                  Weekly Activity
                </div>
                <span className="db-card-badge">Last 7 days</span>
              </div>
              <div className="db-chart-area">
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -28, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gRes" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9d5cf6" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#9d5cf6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gInt" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#e0267a" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#e0267a" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gMatch" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                    <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis allowDecimals={false} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="resumes"    name="Resumes"    stroke="#9d5cf6" strokeWidth={3} fill="url(#gRes)"  dot={false} activeDot={{ r: 5, strokeWidth: 0 }} />
                    <Area type="monotone" dataKey="interviews" name="Interviews" stroke="#e0267a" strokeWidth={3} fill="url(#gInt)"  dot={false} activeDot={{ r: 5, strokeWidth: 0 }} />
                    <Area type="monotone" dataKey="matches"    name="Job Matches"stroke="#3b82f6" strokeWidth={3} fill="url(#gMatch)" dot={false} activeDot={{ r: 5, strokeWidth: 0 }} />
                    <Line type="monotone" dataKey="resumesTarget"    stroke="#9d5cf6" strokeDasharray="4 4" strokeWidth={2} dot={false} activeDot={false} legendType="none" />
                    <Line type="monotone" dataKey="interviewsTarget" stroke="#e0267a" strokeDasharray="4 4" strokeWidth={2} dot={false} activeDot={false} legendType="none" />
                    <Line type="monotone" dataKey="matchesTarget"    stroke="#3b82f6" strokeDasharray="4 4" strokeWidth={2} dot={false} activeDot={false} legendType="none" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="db-chart-legend">
                {[["#9d5cf6","Resumes"],["#e0267a","Interviews"],["#3b82f6","Job Matches"]].map(([c, l]) => (
                  <span key={l} className="db-legend-item">
                    <span className="db-legend-dot" style={{ background: c }} />{l}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* ATS + Readiness row */}
            <div className="db-two-col">
              {/* ATS Gauge */}
              <motion.div
                className="db-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
              >
                <div className="db-card-header">
                  <div className="db-card-title">
                    <Award size={15} className="db-card-icon" />
                    Avg ATS Score
                  </div>
                  <Link to="/job-match" className="db-card-link">View all <ChevronRight size={12} /></Link>
                </div>
                <ATSGauge score={atsScore} loaded={loaded} />
                {loaded && data.jobMatches.length === 0 && (
                  <p className="db-card-hint">Analyze a job to see your score</p>
                )}
              </motion.div>

              {/* Interview Readiness */}
              <motion.div
                className="db-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              >
                <div className="db-card-header">
                  <div className="db-card-title">
                    <Target size={15} className="db-card-icon" />
                    Interview Readiness
                  </div>
                  <Link to="/interview" className="db-card-link">Details <ChevronRight size={12} /></Link>
                </div>
                <InterviewReadiness interviews={data.interviews} loaded={loaded} />
              </motion.div>
            </div>

            {/* Job Recommendations */}
            <motion.div
              className="db-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="db-card-header">
                <div className="db-card-title">
                  <TrendingUp size={15} className="db-card-icon" />
                  Recommended Jobs
                </div>
                <span className="db-card-badge">AI curated</span>
              </div>
              <JobRecommendations />
            </motion.div>
          </div>

          {/* ── Right Column ─────────────────────────────────────────────── */}
          <div className="db-col-right">

            {/* AI Insights */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <AIInsightWidget counts={counts} loaded={loaded} />
            </motion.div>

            {/* Career Progress */}
            <motion.div
              className="db-card"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
            >
              <div className="db-card-header">
                <div className="db-card-title">
                  <Activity size={15} className="db-card-icon" />
                  Career Progress
                </div>
              </div>
              <CareerProgress counts={counts} loaded={loaded} />
            </motion.div>

            {/* Quick Launch */}
            <motion.div
              className="db-card"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              <div className="db-card-header">
                <div className="db-card-title">
                  <Zap size={15} className="db-card-icon" />
                  Quick Launch
                </div>
              </div>
              <QuickLaunch />
            </motion.div>

            {/* Continue Working */}
            <motion.div
              className="db-card"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            >
              <div className="db-card-header">
                <div className="db-card-title">
                  <Clock size={15} className="db-card-icon" />
                  Continue Working
                </div>
              </div>
              <ContinueWorking
                resumes={data.resumes}
                interviews={data.interviews}
                roadmaps={data.roadmaps}
                loaded={loaded}
              />
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              className="db-card"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              <div className="db-card-header">
                <div className="db-card-title">
                  <Clock size={15} className="db-card-icon" />
                  Recent Activity
                </div>
              </div>
              <ActivityTimeline
                resumes={data.resumes}
                interviews={data.interviews}
                coverLetters={data.coverLetters}
                roadmaps={data.roadmaps}
                jobMatches={data.jobMatches}
                loaded={loaded}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
