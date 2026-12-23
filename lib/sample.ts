import type { Results } from "./types";

/** Real output from the backend for 200 made-up student records (predicting pass/fail). */
export const SAMPLE: Results = {
  target_column: "passed",
  task_type: "classification",
  best_model: "Logistic Regression",
  accuracy: 0.9099,
  leaderboard: [["Logistic Regression", 0.9099], ["Naive Bayes", 0.9021], ["XGBoost", 0.8951], ["SVM", 0.8927], ["Random Forest", 0.8799], ["KNN", 0.8728]],
  cv_results: {
    "Logistic Regression": { cv_mean: 0.8944, cv_std: 0.0294 },
    "Naive Bayes": { cv_mean: 0.8796, cv_std: 0.04 },
    "XGBoost": { cv_mean: 0.8894, cv_std: 0.0262 },
    "SVM": { cv_mean: 0.8846, cv_std: 0.0342 },
    "Random Forest": { cv_mean: 0.8843, cv_std: 0.0569 },
    "KNN": { cv_mean: 0.8693, cv_std: 0.0488 },
  },
  metrics: {
    "Logistic Regression": { accuracy: 0.925, precision: 0.9269, recall: 0.925, f1_score: 0.9253 },
    "Naive Bayes": { accuracy: 0.925, precision: 0.9253, recall: 0.925, f1_score: 0.9246 },
    "XGBoost": { accuracy: 0.9, precision: 0.9061, recall: 0.9, f1_score: 0.9008 },
    "SVM": { accuracy: 0.9, precision: 0.9061, recall: 0.9, f1_score: 0.9008 },
    "Random Forest": { accuracy: 0.875, precision: 0.8772, recall: 0.875, f1_score: 0.8756 },
    "KNN": { accuracy: 0.875, precision: 0.8872, recall: 0.875, f1_score: 0.8762 },
  },
};
