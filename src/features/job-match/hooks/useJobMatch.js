import { useState, useCallback } from "react";
import {
  analyzeJobMatch,
  getAllJobMatches,
  getJobMatchById,
  deleteJobMatch,
} from "../../../lib/api";

export function useJobMatch() {
  const [jobMatches, setJobMatches] = useState([]);
  const [currentMatch, setCurrentMatch] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchJobMatches = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllJobMatches();
      setJobMatches(data.jobMatches || []);
      return data.jobMatches || [];
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load job match analysis records.");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchJobMatchById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getJobMatchById(id);
      setCurrentMatch(data.jobMatch);
      return data.jobMatch;
    } catch (err) {
      setError(err?.response?.data?.message || "Job match analysis not found.");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const runJobMatchAnalysis = useCallback(async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeJobMatch(payload);
      setJobMatches((prev) => [data.jobMatch, ...prev]);
      return data.jobMatch;
    } catch (err) {
      setError(err?.response?.data?.message || "Job match analysis failed.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteJobMatch = useCallback(async (id) => {
    setLoading(true);
    try {
      await deleteJobMatch(id);
      setJobMatches((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete job match analysis.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    jobMatches,
    currentMatch,
    loading,
    error,
    fetchJobMatches,
    fetchJobMatchById,
    runJobMatchAnalysis,
    handleDeleteJobMatch,
  };
}
