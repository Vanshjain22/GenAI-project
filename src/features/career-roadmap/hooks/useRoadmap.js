import { useState, useCallback } from "react";
import {
  getAllCareerRoadmaps,
  getCareerRoadmapById,
  deleteCareerRoadmap,
} from "../../../lib/api";

export function useRoadmap() {
  const [roadmaps, setRoadmaps] = useState([]);
  const [currentRoadmap, setCurrentRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRoadmaps = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllCareerRoadmaps();
      setRoadmaps(data.careerRoadmaps || []);
      return data.careerRoadmaps || [];
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load roadmaps.");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRoadmapById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCareerRoadmapById(id);
      setCurrentRoadmap(data.careerRoadmap);
      return data.careerRoadmap;
    } catch (err) {
      setError(err?.response?.data?.message || "Roadmap not found.");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDelete = useCallback(async (id) => {
    setLoading(true);
    try {
      await deleteCareerRoadmap(id);
      setRoadmaps((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete roadmap.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    roadmaps,
    currentRoadmap,
    loading,
    error,
    fetchRoadmaps,
    fetchRoadmapById,
    handleDelete,
  };
}
