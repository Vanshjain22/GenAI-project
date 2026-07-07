import { useState, useCallback } from "react";
import {
  getAllInterviewReports,
  getInterviewReportById,
  deleteInterviewReport,
  deleteAllInterviewReports,
} from "../../../lib/api";

export function useInterview() {
  const [reports, setReports] = useState([]);
  const [currentReport, setCurrentReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllInterviewReports();
      setReports(data.reports || []);
      return data.reports || [];
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load interview reports.");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchReportById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getInterviewReportById(id);
      setCurrentReport(data.report);
      return data.report;
    } catch (err) {
      setError(err?.response?.data?.message || "Interview report not found.");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteReport = useCallback(async (id) => {
    setLoading(true);
    try {
      await deleteInterviewReport(id);
      setReports((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete report.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteAll = useCallback(async () => {
    setLoading(true);
    try {
      await deleteAllInterviewReports();
      setReports([]);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete all reports.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    reports,
    currentReport,
    loading,
    error,
    fetchReports,
    fetchReportById,
    handleDeleteReport,
    handleDeleteAll,
  };
}
