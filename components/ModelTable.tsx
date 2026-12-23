"use client";
import { useState } from "react";
import { METRICS, format, label } from "@/lib/metrics";
import type { Results } from "@/lib/types";

/** Every model on one row, so they can be compared column by column. */
export default function ModelTable({ results }: { results: Results }) {
  const [sort, setSort] = useState("score");
  const keys = [...new Set(Object.values(results.metrics).flatMap(Object.keys))];
  const rows = results.leaderboard.map(([name, score]) => ({
    name,
    values: { score, cv: results.cv_results[name]?.cv_mean, ...results.metrics[name] } as Record<string, number>,
  }));
  // Error metrics (MSE, MAE...) are better when lower; everything else when higher.
  const direction = /mse|mae|error|loss/i.test(sort) ? -1 : 1;
  rows.sort((a, b) => direction * ((b.values[sort] ?? -Infinity) - (a.values[sort] ?? -Infinity)));

  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Model comparison table">
      <table className="w-full min-w-[44rem] border-collapse text-left text-sm tabular-nums">
        <thead className="text-muted">
          <tr className="border-b border-line">
            <th scope="col" className="sticky left-0 bg-panel py-3 pl-4 pr-3 font-medium">Model</th>
            {["score", "cv", ...keys].map((k) => (
              <th key={k} scope="col" aria-sort={sort === k ? (direction > 0 ? "descending" : "ascending") : undefined}
                className={`px-3 font-medium ${k === "score" ? "w-1/4" : ""}`}>
                <button type="button" title={METRICS[k]?.meaning} onClick={() => setSort(k)}
                  className={`min-h-11 cursor-pointer whitespace-nowrap hover:text-ink ${sort === k ? "text-ink underline decoration-accent decoration-2 underline-offset-8" : ""}`}>
                  {label(k)}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ name, values }) => {
            const best = name === results.best_model;
            const cv = results.cv_results[name];
            return (
              <tr key={name} className="border-b border-line/60 last:border-0">
                <th scope="row" className="sticky left-0 bg-panel py-3.5 pl-4 pr-3 font-medium">
                  {name}
                  {best && <span className="block text-xs font-normal text-accent">Best</span>}
                </th>
                <td className="px-3">
                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 rounded-sm bg-raised" aria-hidden="true">
                      <div className={`bar h-full rounded-sm ${best ? "bg-accent" : "bg-muted"}`}
                        style={{ width: `${Math.max(0, Math.min(1, values.score)) * 100}%` }} />
                    </div>
                    <span className="w-12 text-right">{format(values.score)}</span>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3">
                  {cv ? <>{format(cv.cv_mean)} <span className="text-muted">±{format(cv.cv_std)}</span></> : "n/a"}
                </td>
                {keys.map((k) => <td key={k} className="px-3">{values[k] == null ? "n/a" : format(values[k])}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
