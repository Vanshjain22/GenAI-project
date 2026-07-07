import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/hooks/useAuth";
import { updateUserProfile, changeUserPassword } from "../../lib/api";
import { PageHeader } from "../../components/ui/PageHeader";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import {
  User,
  Settings,
  Lock,
  Mail,
  Briefcase,
  Layers,
  Map,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ChevronRight,
  Shield,
  KeyRound,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./ProfilePage.scss";

export default function ProfilePage() {
  const { user, setUser, loading: authLoading } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeTab = searchParams.get("tab") === "settings" ? "settings" : "profile";

  // Profile Form States
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Mid");
  const [profileLoading, setProfileLoading] = useState(false);

  // Security Form States
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);

  // Notification States
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Email notifications preferences (Mock state)
  const [notifSummary, setNotifSummary] = useState(true);
  const [notifTips, setNotifTips] = useState(false);

  // Load user data once available
  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setBio(user.bio || "");
      setTargetRole(user.targetRole || "");
      setExperienceLevel(user.experienceLevel || "Mid");
    }
  }, [user]);

  // Handle auto-clearing alerts
  useEffect(() => {
    if (successMsg || errorMsg) {
      const timer = setTimeout(() => {
        setSuccessMsg("");
        setErrorMsg("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [successMsg, errorMsg]);

  if (authLoading) {
    return <LoadingSpinner fullPage message="Loading your account details..." />;
  }

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const response = await updateUserProfile({
        fullName,
        bio,
        targetRole,
        experienceLevel,
      });
      setUser(response.user);
      setSuccessMsg("Profile details saved successfully!");
    } catch (err) {
      console.error(err);
      setErrorMsg(err?.response?.data?.message || "Failed to update profile.");
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (newPassword !== confirmPassword) {
      setErrorMsg("New passwords do not match.");
      return;
    }

    if (newPassword.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    setPasswordLoading(true);

    try {
      await changeUserPassword({
        oldPassword,
        newPassword,
      });
      setSuccessMsg("Password changed successfully!");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error(err);
      setErrorMsg(err?.response?.data?.message || "Failed to change password. Double check your old password.");
    } finally {
      setPasswordLoading(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="profile-settings-page">
      <PageHeader
        eyebrow="Account Hub"
        title="Settings & Profile"
        description="Customize your profile info, system preferences, and authentication settings."
      />

      {/* Inline Feedback Alerts */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            className="feedback-banner success"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >
            <CheckCircle2 size={16} /> {successMsg}
          </motion.div>
        )}
        {errorMsg && (
          <motion.div
            className="feedback-banner error"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >
            <AlertCircle size={16} /> {errorMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="profile-layout-grid">
        {/* Left Side: Avatar Card & Tab Buttons */}
        <div className="profile-sidebar-card">
          <div className="profile-user-summary">
            <div className="profile-avatar-wrap">
              <div className="profile-avatar-large">
                {getInitials(user?.username)}
              </div>
              <div className="avatar-sparkle">
                <Sparkles size={14} />
              </div>
            </div>
            <h3 className="profile-username">{user?.username}</h3>
            <p className="profile-email">{user?.email}</p>
            <div className="profile-user-badge">Verified Account</div>
          </div>

          <div className="profile-tab-menu">
            <button
              className={`profile-tab-btn ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setSearchParams({ tab: "profile" })}
            >
              <User size={15} />
              <span>Personal Profile</span>
              <ChevronRight size={14} className="chevron" />
            </button>
            <button
              className={`profile-tab-btn ${activeTab === "settings" ? "active" : ""}`}
              onClick={() => setSearchParams({ tab: "settings" })}
            >
              <Shield size={15} />
              <span>Settings & Security</span>
              <ChevronRight size={14} className="chevron" />
            </button>
          </div>
        </div>

        {/* Right Side: Tab Contents */}
        <div className="profile-content-card">
          {activeTab === "profile" && (
            <motion.div
              className="tab-content-wrapper"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="content-card-header">
                <h3>Personal Profile Details</h3>
                <p>Customize your workspace details and role criteria. This is used by the AI when generating resumes.</p>
              </div>

              <form className="profile-form" onSubmit={handleProfileSubmit}>
                <div className="form-row-grid">
                  <div className="form-group-wrap">
                    <label htmlFor="fullName">Full Name</label>
                    <div className="input-with-icon">
                      <User size={14} className="input-ico" />
                      <input
                        type="text"
                        id="fullName"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div className="form-group-wrap">
                    <label htmlFor="targetRole">Target Role</label>
                    <div className="input-with-icon">
                      <Briefcase size={14} className="input-ico" />
                      <input
                        type="text"
                        id="targetRole"
                        value={targetRole}
                        onChange={(e) => setTargetRole(e.target.value)}
                        placeholder="Software Engineer, Data Analyst..."
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group-wrap">
                  <label htmlFor="experienceLevel">Experience Level</label>
                  <div className="input-with-icon">
                    <Layers size={14} className="input-ico" />
                    <select
                      id="experienceLevel"
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                    >
                      <option value="Junior">Junior (0 - 2 years)</option>
                      <option value="Mid">Mid Level (2 - 5 years)</option>
                      <option value="Senior">Senior (5 - 8 years)</option>
                      <option value="Lead">Lead / Staff (8+ years)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group-wrap">
                  <label htmlFor="bio">Professional Bio</label>
                  <textarea
                    id="bio"
                    rows="4"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Describe your career goals, highlights, and expertise..."
                  />
                </div>

                <button
                  type="submit"
                  className="button primary-button flex-btn"
                  disabled={profileLoading}
                >
                  {profileLoading ? <LoadingSpinner size="xs" /> : "Save Profile Details"}
                </button>
              </form>
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              className="tab-content-wrapper"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Change Password Form */}
              <div className="content-card-section">
                <div className="content-card-header">
                  <h3>Security & Authentication</h3>
                  <p>Change your account password. Make sure to choose a secure, unique phrase.</p>
                </div>

                <form className="profile-form" onSubmit={handlePasswordSubmit}>
                  <div className="form-group-wrap">
                    <label htmlFor="oldPassword">Old Password</label>
                    <div className="input-with-icon">
                      <Lock size={14} className="input-ico" />
                      <input
                        type="password"
                        id="oldPassword"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row-grid">
                    <div className="form-group-wrap">
                      <label htmlFor="newPassword">New Password</label>
                      <div className="input-with-icon">
                        <KeyRound size={14} className="input-ico" />
                        <input
                          type="password"
                          id="newPassword"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group-wrap">
                      <label htmlFor="confirmPassword">Confirm New Password</label>
                      <div className="input-with-icon">
                        <Lock size={14} className="input-ico" />
                        <input
                          type="password"
                          id="confirmPassword"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="button primary-button flex-btn"
                    disabled={passwordLoading}
                  >
                    {passwordLoading ? <LoadingSpinner size="xs" /> : "Update Password"}
                  </button>
                </form>
              </div>

              <div className="db-dropdown-divider" style={{ margin: "2rem 0" }} />

              {/* Preferences Mock Section */}
              <div className="content-card-section">
                <div className="content-card-header">
                  <h3>Notification Preferences</h3>
                  <p>Select which types of automated updates you would like to receive from CareerAI.</p>
                </div>

                <div className="preferences-choices-list">
                  <label className="pref-checkbox-label">
                    <input
                      type="checkbox"
                      checked={notifSummary}
                      onChange={(e) => setNotifSummary(e.target.checked)}
                    />
                    <div className="pref-details">
                      <span className="pref-title">Weekly Resume & Interview Summaries</span>
                      <span className="pref-desc">Receive updates on ATS scores and recommended preps.</span>
                    </div>
                  </label>

                  <label className="pref-checkbox-label">
                    <input
                      type="checkbox"
                      checked={notifTips}
                      onChange={(e) => setNotifTips(e.target.checked)}
                    />
                    <div className="pref-details">
                      <span className="pref-title">Interactive AI Career Roadmaps Tips</span>
                      <span className="pref-desc">Receive notifications of milestones generated in roadmaps.</span>
                    </div>
                  </label>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
