import axios from "axios";

/**
 * Central Axios instance for the entire application.
 * All API calls use this instance so credentials (cookies) or Authorization header are sent.
 */
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api`,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("careerai_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("careerai_token");
    }
    return Promise.reject(error);
  }
);

// ─── Auth ────────────────────────────────────────────────────────────────────

export async function register({ username, email, password }) {
  const response = await api.post("/auth/register", { username, email, password });
  if (response?.data?.token) {
    localStorage.setItem("careerai_token", response.data.token);
  }
  return response.data;
}

export async function login({ email, password }) {
  const response = await api.post("/auth/login", { email, password });
  if (response?.data?.token) {
    localStorage.setItem("careerai_token", response.data.token);
  }
  return response.data;
}

export async function logout() {
  const response = await api.post("/auth/logout");
  localStorage.removeItem("careerai_token");
  return response.data;
}

export async function getUser() {
  const response = await api.get("/auth/get-user");
  return response.data;
}

export async function updateUserProfile(payload) {
  const response = await api.put("/auth/update-profile", payload);
  return response.data;
}

export async function changeUserPassword(payload) {
  const response = await api.put("/auth/change-password", payload);
  return response.data;
}

// ─── Resume ──────────────────────────────────────────────────────────────────

export async function getAllResumes() {
  const response = await api.get("/resume");
  return response.data;
}

export async function getResumeById(id) {
  const response = await api.get(`/resume/${id}`);
  return response.data;
}

export async function createResume(payload) {
  const response = await api.post("/resume/create", payload);
  return response.data;
}

export async function updateResume(id, payload) {
  const response = await api.put(`/resume/${id}`, payload);
  return response.data;
}

export async function deleteResume(id) {
  const response = await api.delete(`/resume/${id}`);
  return response.data;
}

export async function generateResumeSummary(payload) {
  const response = await api.post("/resume/summary", payload);
  return response.data;
}

export async function improveResumeText(payload) {
  const response = await api.post("/resume/improve", payload);
  return response.data;
}

export async function generateProjectBullet(payload) {
  const response = await api.post("/resume/project", payload);
  return response.data;
}

export async function generateSkillsLine(payload) {
  const response = await api.post("/resume/skills", payload);
  return response.data;
}

export async function generateExperienceBullet(payload) {
  const response = await api.post("/resume/experience", payload);
  return response.data;
}

export async function analyzeResume(payload) {
  const response = await api.post("/resume/analyze", payload);
  return response.data;
}

export async function exportResume(payload) {
  const response = await api.post("/resume/export", payload, { responseType: "blob" });
  return response;
}

// ─── Interview ───────────────────────────────────────────────────────────────

export async function generateInterviewReport(payload) {
  const response = await api.post("/interview", payload);
  return response.data;
}

export async function getAllInterviewReports() {
  const response = await api.get("/interview");
  return response.data;
}

export async function getInterviewReportById(id) {
  const response = await api.get(`/interview/${id}`);
  return response.data;
}

export async function deleteInterviewReport(id) {
  const response = await api.delete(`/interview/${id}`);
  return response.data;
}

export async function deleteAllInterviewReports() {
  const response = await api.delete("/interview");
  return response.data;
}

// ─── Interview Analysis ───────────────────────────────────────────────────────

export async function createInterviewAnalysis(payload) {
  const response = await api.post("/interview-analysis", payload);
  return response.data;
}

export async function getAllInterviewAnalyses() {
  const response = await api.get("/interview-analysis");
  return response.data;
}

export async function getInterviewAnalysisById(id) {
  const response = await api.get(`/interview-analysis/${id}`);
  return response.data;
}

export async function deleteInterviewAnalysis(id) {
  const response = await api.delete(`/interview-analysis/${id}`);
  return response.data;
}

// ─── Cover Letter ─────────────────────────────────────────────────────────────

export async function generateCoverLetter(payload) {
  const response = await api.post("/cover-letter/generate", payload);
  return response.data;
}

export async function getAllCoverLetters() {
  const response = await api.get("/cover-letter");
  return response.data;
}

export async function getCoverLetterById(id) {
  const response = await api.get(`/cover-letter/${id}`);
  return response.data;
}

export async function updateCoverLetter(id, payload) {
  const response = await api.put(`/cover-letter/${id}`, payload);
  return response.data;
}

export async function deleteCoverLetter(id) {
  const response = await api.delete(`/cover-letter/${id}`);
  return response.data;
}

export async function regenerateCoverLetter(id) {
  const response = await api.post(`/cover-letter/${id}/regenerate`);
  return response.data;
}

export async function improveCoverLetter(id) {
  const response = await api.post(`/cover-letter/${id}/improve`);
  return response.data;
}

// ─── Career Roadmap ───────────────────────────────────────────────────────────

export async function generateCareerRoadmap(payload) {
  const response = await api.post("/career-roadmap/generate", payload);
  return response.data;
}

export async function getAllCareerRoadmaps() {
  const response = await api.get("/career-roadmap");
  return response.data;
}

export async function getCareerRoadmapById(id) {
  const response = await api.get(`/career-roadmap/${id}`);
  return response.data;
}

export async function deleteCareerRoadmap(id) {
  const response = await api.delete(`/career-roadmap/${id}`);
  return response.data;
}

// ─── Job Match ────────────────────────────────────────────────────────────────

export async function analyzeJobMatch(payload) {
  const response = await api.post("/job-match/analyze", payload);
  return response.data;
}

export async function getAllJobMatches() {
  const response = await api.get("/job-match");
  return response.data;
}

export async function getJobMatchById(id) {
  const response = await api.get(`/job-match/${id}`);
  return response.data;
}

export async function deleteJobMatch(id) {
  const response = await api.delete(`/job-match/${id}`);
  return response.data;
}

export default api;
