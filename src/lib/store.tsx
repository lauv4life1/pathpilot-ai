"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { LearningProgress } from "./types";

interface LearningContextType {
  progress: LearningProgress;
  setMastery: (domainId: string, nodeId: string, level: number) => void;
  getMastery: (domainId: string, nodeId: string) => number;
  getDomainProgress: (domainId: string, totalNodes: number) => number;
  getRecommended: (domainId: string, edges: { from: string; to: string }[], nodeIds: string[]) => string[];
  selectedNodeId: string | null;
  setSelectedNodeId: (id: string | null) => void;
}

const LearningContext = createContext<LearningContextType | null>(null);

const STORAGE_KEY = "mindmap-ai-progress";

function loadProgress(): LearningProgress {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress: LearningProgress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {}
}

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<LearningProgress>({});
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveProgress(progress);
  }, [progress, mounted]);

  const setMastery = useCallback((domainId: string, nodeId: string, level: number) => {
    setProgress((prev) => ({
      ...prev,
      [domainId]: { ...(prev[domainId] || {}), [nodeId]: Math.min(100, Math.max(0, level)) },
    }));
  }, []);

  const getMastery = useCallback((domainId: string, nodeId: string) => {
    return progress[domainId]?.[nodeId] ?? 0;
  }, [progress]);

  const getDomainProgress = useCallback((domainId: string, totalNodes: number) => {
    if (!progress[domainId] || totalNodes === 0) return 0;
    const sum = Object.values(progress[domainId]).reduce((a, b) => a + b, 0);
    return Math.round(sum / totalNodes);
  }, [progress]);

  const getRecommended = useCallback(
    (domainId: string, edges: { from: string; to: string }[], nodeIds: string[]) => {
      const domainProgress = progress[domainId] || {};
      const candidates = nodeIds.filter((id) => {
        const mastery = domainProgress[id] ?? 0;
        if (mastery >= 80) return false;
        const prerequisites = edges.filter((e) => e.to === id).map((e) => e.from);
        return prerequisites.every((p) => (domainProgress[p] ?? 0) >= 60);
      });
      return candidates.slice(0, 3);
    },
    [progress]
  );

  return (
    <LearningContext.Provider
      value={{ progress, setMastery, getMastery, getDomainProgress, getRecommended, selectedNodeId, setSelectedNodeId }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error("useLearning must be used within LearningProvider");
  return ctx;
}
