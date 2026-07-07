import { useState, useCallback } from "react";
import {
  getAllCoverLetters,
  getCoverLetterById,
  deleteCoverLetter,
  regenerateCoverLetter,
  improveCoverLetter,
} from "../../../lib/api";

export function useCoverLetter() {
  const [coverLetters, setCoverLetters] = useState([]);
  const [currentLetter, setCurrentLetter] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCoverLetters = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllCoverLetters();
      setCoverLetters(data.coverLetters || []);
      return data.coverLetters || [];
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load cover letters.");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCoverLetterById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCoverLetterById(id);
      setCurrentLetter(data.coverLetter);
      return data.coverLetter;
    } catch (err) {
      setError(err?.response?.data?.message || "Cover letter not found.");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDelete = useCallback(async (id) => {
    setLoading(true);
    try {
      await deleteCoverLetter(id);
      setCoverLetters((prev) => prev.filter((cl) => cl.id !== id));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete cover letter.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRegenerate = useCallback(async (id) => {
    setAiLoading(true);
    try {
      const data = await regenerateCoverLetter(id);
      setCurrentLetter(data.coverLetter);
      return data.coverLetter;
    } catch (err) {
      throw new Error(err?.response?.data?.message || "Regeneration failed.");
    } finally {
      setAiLoading(false);
    }
  }, []);

  const handleImprove = useCallback(async (id) => {
    setAiLoading(true);
    try {
      const data = await improveCoverLetter(id);
      setCurrentLetter(data.coverLetter);
      return data.coverLetter;
    } catch (err) {
      throw new Error(err?.response?.data?.message || "Improvement failed.");
    } finally {
      setAiLoading(false);
    }
  }, []);

  return {
    coverLetters,
    currentLetter,
    loading,
    aiLoading,
    error,
    fetchCoverLetters,
    fetchCoverLetterById,
    handleDelete,
    handleRegenerate,
    handleImprove,
  };
}
