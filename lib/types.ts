export type Metrics = Record<string, number>;

export interface Results {
  target_column: string;
  task_type: string;
  best_model: string;
  accuracy: number;
  leaderboard: [model: string, score: number][];
  cv_results: Record<string, { cv_mean: number; cv_std: number }>;
  metrics: Record<string, Metrics>;
}

export interface Status {
  status: "pending" | "running" | "completed" | "failed";
  progress: number;
  error?: string;
}
