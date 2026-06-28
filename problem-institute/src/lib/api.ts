const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `API error ${res.status}`);
  }

  return res.json();
}

// ─── Types ──────────────────────────────────────────────────────────────────

export type Priority = 'CRITICAL' | 'HIGH' | 'ELEVATED' | 'MODERATE' | 'LOW';
export type ProblemStatus = 'PENDING' | 'PROCESSING' | 'UNDER_REVIEW' | 'PUBLISHED' | 'REJECTED';
export type Category =
  | 'HEALTHCARE' | 'EDUCATION' | 'CLIMATE_ENVIRONMENT'
  | 'AGRICULTURE_FOOD' | 'TECHNOLOGY_DIGITAL_RIGHTS'
  | 'TRANSPORTATION' | 'INFRASTRUCTURE' | 'FINANCE_ECONOMICS'
  | 'GOVERNANCE' | 'HUMAN_RIGHTS' | 'SECURITY' | 'OTHER';

export interface Evaluation {
  priorityScore: number;
  priority: Priority;
  overallGrade: string;
  socialImpact: number;
  economicImpact: number;
  environmentalImpact: number;
  technicalComplexity: number;
  urgency: number;
  scalability: number;
  ethicsRights: number;
  feasibility: number;
  innovationPotential: number;
  politicalComplexity: number;
  longTermSustainability: number;
  globalRelevance: number;
  executiveSummary: string | null;
  rootCauseAnalysis: string | null;
  recommendedActions: string | null;
  estimatedBudget: string | null;
  estimatedTimeline: string | null;
  publishedAt: string | null;
  reviewedBy: string | null;
}

export interface Problem {
  id: string;
  refId: string;
  title: string;
  description: string;
  category: Category;
  scope: string;
  country: string | null;
  affectedCount: string | null;
  status: ProblemStatus;
  createdAt: string;
  evaluation: Partial<Evaluation> | null;
}

export interface PaginatedProblems {
  data: Problem[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

export interface Stat { key: string; label: string; value: string; order: number; }
export interface Expert { id: string; initials: string; name: string; role: string; institution: string; }
export interface Partner { id: string; name: string; type: string; order: number; }

export interface DashboardData {
  totals: { problems: number; published: number; pending: number };
  byCategory: { category: string; count: number }[];
  byPriority: { priority: string; count: number }[];
  recentProblems: Problem[];
}

export interface SubmitProblemPayload {
  title: string;
  description: string;
  category: Category;
  scope?: string;
  country?: string;
  state?: string;
  city?: string;
  affectedCount?: string;
  severity?: number;
  references?: string[];
  stakeholders?: string[];
  existingSolutions?: string;
  expectedOutcome?: string;
  submitterEmail?: string;
  submitterOrg?: string;
  consentGiven: boolean;
}

// ─── API functions ───────────────────────────────────────────────────────────

export const api = {
  // Stats
  getStats: () => apiFetch<Stat[]>('/stats'),
  getDashboard: () => apiFetch<DashboardData>('/stats/dashboard'),
  getSubmissionsOverTime: () =>
    apiFetch<{ month: string; count: number }[]>('/stats/submissions-over-time'),

  // Problems
  getProblems: (params?: Record<string, string | number>) => {
    const qs = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return apiFetch<PaginatedProblems>(`/problems${qs}`);
  },
  getProblem: (id: string) => apiFetch<Problem & { evaluation: Evaluation }>(`/problems/${id}`),
  trackProblem: (refId: string) => apiFetch<Problem>(`/problems/track/${refId}`),
  submitProblem: (payload: SubmitProblemPayload) =>
    apiFetch<{ id: string; refId: string; status: string; message: string }>('/problems', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Experts
  getExperts: () => apiFetch<Expert[]>('/experts'),

  // Partners
  getPartners: () => apiFetch<Partner[]>('/partners'),

  // Health
  health: () => apiFetch<{ status: string; db: string }>('/health'),
};
