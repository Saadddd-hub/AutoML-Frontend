export const METRICS: Record<string, { label: string; meaning: string }> = {
  score: { label: "Score", meaning: "The number the models are ranked by. Higher is better." },
  cv: { label: "Cross-validation", meaning: "The average score when the model is re-tested on different slices of your data. The ± shows how much it moved; smaller is steadier." },
  accuracy: { label: "Accuracy", meaning: "How often the model was right on rows it had not seen." },
  precision: { label: "Precision", meaning: "When the model picked a category, how often that pick was correct." },
  recall: { label: "Recall", meaning: "Of the rows that really belong to a category, how many the model found." },
  f1_score: { label: "F1", meaning: "One number that balances precision and recall." },
};

export const label = (key: string) => METRICS[key]?.label ?? key.replace(/_/g, " ");

/** Scores between -1 and 1 read best as percentages; errors such as RMSE stay as numbers. */
export const format = (v: number) =>
  Math.abs(v) <= 1 ? `${(v * 100).toFixed(1)}%` : v.toLocaleString("en-US", { maximumFractionDigits: 2 });
