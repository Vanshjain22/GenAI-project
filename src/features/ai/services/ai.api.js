import axios from "axios";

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

export async function generateInterviewReport(payload) {
  const response = await api.post("/interview", payload);
  return response.data;
}

export async function analyzeJobMatch(payload) {
  const response = await api.post("/job-match/analyze", payload);
  return response.data;
}

export async function generateCoverLetter(payload) {
  const response = await api.post("/cover-letter/generate", payload);
  return response.data;
}

export async function generateCareerRoadmap(payload) {
  const response = await api.post("/career-roadmap/generate", payload);
  return response.data;
}

export async function createInterviewAnalysis(payload) {
  const response = await api.post("/interview/analysis", payload);
  return response.data;
}
