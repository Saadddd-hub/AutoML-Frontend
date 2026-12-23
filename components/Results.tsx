"use client";
import { useEffect, useState } from "react";
import { getResults } from "@/lib/api";
import { format } from "@/lib/metrics";
import type { Run } from "@/lib/run";
import type { Results as Data } from "@/lib/types";
import Alert from "./Alert";
import Glossary from "./Glossary";
import ModelTable from "./ModelTable";

export default function Results({ run }: { run: Run }) {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let stopped = false;
    getResults(run.jobId).then(
      (d) => !stopped && setData(d),
      (e: Error) => !stopped && setError(e.message),
    );
    return () => { stopped = true; };
  }, [run.jobId, attempt]);

  if (error)
    return (
      <Alert>
        Could not load the results: {error}
        <button type="button" className="btn btn-quiet ml-3 text-ink" onClick={() => { setError(""); setAttempt((a) => a + 1); }}>
          Try again
        </button>
      </Alert>
    );
  if (!data) return <p role="status" className="text-muted">Loading results…</p>;

  const test = data.metrics[data.best_model]?.accuracy;

  return (
    <section>
      <p className="text-muted break-all">{run.fileName}</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
        <span className="text-accent">{data.best_model}</span> did best
      </h1>
      <p className="mt-4 max-w-[65ch] text-lg">
        It predicts <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-base break-all">{data.target_column}</code> with
        a score of <strong>{format(data.accuracy)}</strong>
        {test != null && <>, and was right {format(test)} of the time on test rows</>}.
      </p>
      <p className="mt-2 max-w-[65ch] text-sm text-muted">
        Not the column you wanted to predict? It is chosen automatically, so these results only apply to{" "}
        <span className="break-all">{data.target_column}</span>.
      </p>

      <div className="mt-8 rounded-lg border border-line bg-panel">
        <ModelTable results={data} />
      </div>

      <h2 className="mb-4 mt-14 text-xl font-bold">What the scores mean</h2>
      <Glossary />
    </section>
  );
}
