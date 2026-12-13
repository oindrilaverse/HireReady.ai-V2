import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CareerDomain, UniversalAnalysisResult } from "@/lib/universalAnalyzer";

export interface SavedScanEntry {
  id: string;
  domain: CareerDomain;
  inferredRole: string;
  matchScore: number;
  timestamp: string;
}

interface CareerState {
  resumeText: string | null;
  dashboardData: any | null;
  latestAnalysis: UniversalAnalysisResult | null;
  analysisHistory: SavedScanEntry[];
  isSynced: boolean;
  syncedUserId: string | null;
  user: any | null;
  setResumeText: (text: string) => void;
  setDashboardData: (data: any) => void;
  setLatestAnalysis: (analysis: UniversalAnalysisResult) => void;
  setSynced: (status: boolean, userId?: string | null) => void;
  setUser: (user: any) => void;
  clearStore: () => void;
}

export const useCareerStore = create<CareerState>()(
  persist(
    (set, get) => ({
      resumeText: null,
      dashboardData: null,
      latestAnalysis: null,
      analysisHistory: [],
      isSynced: false,
      syncedUserId: null,
      user: null,
      setResumeText: (text) => set({ resumeText: text }),
      setDashboardData: (data) => set({ dashboardData: data }),
      setLatestAnalysis: (analysis) => {
        const entry: SavedScanEntry = {
          id: `${Date.now()}`,
          domain: analysis.detectedDomain,
          inferredRole: analysis.inferredRole,
          matchScore: analysis.matchScore,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        const prev = get().analysisHistory || [];
        set({
          latestAnalysis: analysis,
          analysisHistory: [entry, ...prev].slice(0, 10),
        });
      },
      setSynced: (status, userId = null) => set({ isSynced: status, syncedUserId: userId }),
      setUser: (user) => set({ user }),
      clearStore: () =>
        set({
          resumeText: null,
          dashboardData: null,
          latestAnalysis: null,
          analysisHistory: [],
          isSynced: false,
          syncedUserId: null,
          user: null,
        }),
    }),
    {
      name: "career-storage",
    }
  )
);
