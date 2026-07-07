import { useState, useCallback } from "react";
import {
  getAllResumes,
  getResumeById,
  createResume,
  updateResume,
  deleteResume,
  generateResumeSummary,
  improveResumeText,
  generateProjectBullet,
  generateSkillsLine,
  generateExperienceBullet,
  analyzeResume,
} from "../../../lib/api";

export function useResume() {
  const [resumes, setResumes] = useState([]);
  const [currentResume, setCurrentResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchResumes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllResumes();
      setResumes(data.resumes || []);
      return data.resumes || [];
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load resumes.");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchResumeById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getResumeById(id);
      setCurrentResume(data.resume);
      return data.resume;
    } catch (err) {
      setError(err?.response?.data?.message || "Resume not found.");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCreateResume = useCallback(async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const data = await createResume(payload);
      setResumes((prev) => [data.resume, ...prev]);
      return data.resume;
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create resume.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleUpdateResume = useCallback(async (id, payload) => {
    setLoading(true);
    setError(null);
    try {
      const data = await updateResume(id, payload);
      setResumes((prev) =>
        prev.map((r) => (r.id === id ? data.resume : r))
      );
      setCurrentResume(data.resume);
      return data.resume;
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update resume.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteResume = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await deleteResume(id);
      setResumes((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete resume.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const generateSummary = useCallback(async (payload) => {
    setAiLoading(true);
    try {
      const data = await generateResumeSummary(payload);
      return data.content;
    } catch (err) {
      throw new Error(err?.response?.data?.message || "AI summary generation failed.");
    } finally {
      setAiLoading(false);
    }
  }, []);

  const improveText = useCallback(async (payload) => {
    setAiLoading(true);
    try {
      const data = await improveResumeText(payload);
      return data.content;
    } catch (err) {
      throw new Error(err?.response?.data?.message || "AI improve failed.");
    } finally {
      setAiLoading(false);
    }
  }, []);

  const generateProjectBullets = useCallback(async (payload) => {
    setAiLoading(true);
    try {
      const data = await generateProjectBullet(payload);
      return data.content;
    } catch (err) {
      throw new Error(err?.response?.data?.message || "AI project bullet generation failed.");
    } finally {
      setAiLoading(false);
    }
  }, []);

  const generateSkills = useCallback(async (payload) => {
    setAiLoading(true);
    try {
      const data = await generateSkillsLine(payload);
      return data.content;
    } catch (err) {
      throw new Error(err?.response?.data?.message || "AI skills generation failed.");
    } finally {
      setAiLoading(false);
    }
  }, []);

  const generateExperienceBullets = useCallback(async (payload) => {
    setAiLoading(true);
    try {
      const data = await generateExperienceBullet(payload);
      return data.content;
    } catch (err) {
      throw new Error(err?.response?.data?.message || "AI experience bullet generation failed.");
    } finally {
      setAiLoading(false);
    }
  }, []);

  const runResumeAnalysis = useCallback(async (payload) => {
    setAiLoading(true);
    try {
      const data = await analyzeResume(payload);
      return data.analysis;
    } catch (err) {
      throw new Error(err?.response?.data?.message || "Resume analysis failed.");
    } finally {
      setAiLoading(false);
    }
  }, []);

  return {
    resumes,
    currentResume,
    loading,
    aiLoading,
    error,
    fetchResumes,
    fetchResumeById,
    handleCreateResume,
    handleUpdateResume,
    handleDeleteResume,
    generateSummary,
    improveText,
    generateProjectBullets,
    generateSkills,
    generateExperienceBullets,
    runResumeAnalysis,
  };
}
